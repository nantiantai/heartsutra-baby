import difflib, json, pathlib, re, sys

DATA = re.compile(r'(<script id="data"[^>]*>)(.*?)(</script>)', re.S)
QAD = re.compile(r'<script id="qad" type="application/json">.*?</script>\n?', re.S)
MARK = re.compile('\u2028[\u2000-\u2009]+\u2029')
GAP = '⋯⋯'
W = re.compile(r'[^\W_]')
SRC = '_tools/問答.json'


def rows(d):
    out = []
    for b in d['blocks']:
        if b['t'] == 'ben':
            out += [(MARK.sub('', x), 'p') for it in b['items'] for x in it.get('segs') or []]
        else:
            out += [(MARK.sub('', x), b['t']) for x in b.get('segs') or []]
    return out


def caps(d):
    n, out = 0, []
    for b in d['blocks']:
        if b.get('cap') and b.get('segs'):
            out.append((n, b['cap']))
        n += sum(len(i.get('segs') or []) for i in b['items']) if b['t'] == 'ben' else len(b.get('segs') or [])
    return out


def times(d, n):
    b = list(d.get('auto') or [])
    if len(b) != n:
        return None
    y = {int(k): v for k, v in (d.get('sync') or {}).items() if 0 <= int(k) < n}
    ks = sorted(y)
    s = b[:]
    if ks:
        a, z = ks[0], ks[-1]
        for k in range(a):
            s[k] = b[k] + y[a] - b[a]
        for p, q in zip(ks, ks[1:]):
            w = (b[q] - b[p]) or 1
            for k in range(p, q):
                s[k] = y[p] + (y[q] - y[p]) * (b[k] - b[p]) / w
        for k in range(z, n):
            s[k] = b[k] + y[z] - b[z]
    j = set(d.get('joins') or [])
    for i in range(1, n):
        if i in j:
            s[i] = s[i - 1]
    return s


def clock(t):
    t = max(0, int(t))
    return f'{t // 3600}:{t % 3600 // 60:02d}:{t % 60:02d}' if t >= 3600 else f'{t // 60}:{t % 60:02d}'


class Page:
    def __init__(self, site, rel):
        self.f = site / (rel + '.html')
        self.d = json.loads(DATA.search(self.f.read_text(encoding='utf-8')).group(2))
        self.g = rows(self.d)
        self.o, t = [], ''
        for x, _ in self.g:
            self.o.append(len(t))
            t += x
        self.t = t
        self.s = times(self.d, len(self.g))

    def seg(self, p):
        i = 0
        for k, o in enumerate(self.o):
            if o > p:
                break
            if self.g[k][0]:
                i = k
        return i

    def find(self, x, at, lo):
        best, p = None, self.t.find(x, lo)
        while p >= 0:
            if best is None or abs(p - at) < abs(best - at):
                best = p
            p = self.t.find(x, p + 1)
        return best

    def like(self, x, at, lo):
        n, m, best = len(x), len(self.g), (0, None, None)
        gram = {x[i:i + 3] for i in range(max(1, n - 2))}
        have = [0]
        for g, _ in self.g:
            have.append(have[-1] + sum(g[i:i + 3] in gram for i in range(max(0, len(g) - 2))))
        cand = []
        for u in range(m):
            if self.o[u] < lo or not self.g[u][0]:
                continue
            v = u
            while v + 1 < m and self.o[v + 1] - self.o[u] < n * .97:
                v += 1
            cand.append((-(have[v + 1] - have[u]), abs(self.o[u] - at), u, v))
        for _, _, u, v in sorted(cand)[:6]:
            for e in (v - 1, v, v + 1):
                if u <= e < m:
                    y = ''.join(g for g, _ in self.g[u:e + 1])
                    r = difflib.SequenceMatcher(None, x, y, False).ratio()
                    if r > best[0]:
                        best = (r, self.o[u], y)
        return best


def sync(site, check=False):
    site = pathlib.Path(site)
    src = site / SRC
    bad, notes, moved = [], [], 0
    files = sorted((site / 'yaoshi').glob('*.html'))
    if not src.exists():
        return [f'找不到 {SRC}，《心經要釋》的「相關的問答」沒辦法更新'], notes
    raw = src.read_text(encoding='utf-8')
    try:
        L = json.loads(raw)
    except ValueError as e:
        return [f'{SRC} 的格式壞了：{e}'], notes
    pages, out, used, total = {}, {}, {}, 0

    def page(rel):
        if rel not in pages:
            pages[rel] = Page(site, rel) if (site / (rel + '.html')).exists() else None
        return pages[rel]

    for r in L:
        name = f'「{r["段"]}」'
        rel = f'yaoshi/{r["頁"]:02d}'
        P = page(rel)
        if P is None:
            bad.append(f'問答 {name}：{rel}.html 不存在')
            continue
        ends = []
        if '圖名' in r:
            hit = [i for i, c in caps(P.d) if c == r['圖名']]
            if hit:
                ends = [hit[0], hit[0]]
            else:
                bad.append(f'問答 {name}：《心經要釋》裡找不到這張圖：{r["圖名"]}')
        for key, k in () if '圖名' in r else (('頭', 0), ('尾', 1)):
            x, at = r[key], r['句'][k]
            hit = [i for i, (g, _) in enumerate(P.g) if (g.startswith(x) if not k else g.rstrip().endswith(x))]
            if not hit:
                near = [(difflib.SequenceMatcher(None, x, (g[:len(x)] if not k else g.rstrip()[-len(x):]), False).ratio(), -abs(i - at), i) for i, (g, _) in enumerate(P.g) if g.strip()]
                q, _, i = max(near)
                if q < .7:
                    bad.append(f'問答 {name}：《心經要釋》裡找不到這一段的{"開頭" if not k else "結尾"}：{x}')
                    break
                g = P.g[i][0]
                r[key] = g[:len(x)] if not k else g.rstrip()[-len(x):]
                notes.append(f'問答 {name} 的課文改過，跟著改了：{x} → {r[key]}')
                hit = [i]
            ends.append(min(hit, key=lambda i: abs(i - at)))
        if len(ends) < 2:
            continue
        if ends[1] < ends[0]:
            bad.append(f'問答 {name}：開頭在結尾後面')
            continue
        r['句'] = ends
        got = []
        for z in r['問答']:
            V = page(z['卷'])
            if V is None:
                bad.append(f'問答 {name}：{z["卷"]}.html 不存在')
                continue
            if not z['問'].strip(GAP) or not z['答'].strip(GAP):
                bad.append(f'問答 {name}：{z["卷"]} 的問或答是空的')
                continue
            lo, at, first, ok = 0, V.o[min(z['第幾句'], len(V.o) - 1)], None, True
            for key, role in (('問', 'q'), ('答', 'a')):
                now = []
                for x in z[key].split(GAP):
                    if not x:
                        now.append(x)
                        continue
                    p = V.find(x, at, lo)
                    if p is None:
                        q, p, y = V.like(x, at, lo)
                        if q < .85:
                            bad.append(f'問答 {name}：{z["卷"]} 裡找不到這一句，請看課文是不是換了：{x[:40]}')
                            ok = False
                            break
                        moved += 1
                        same = [o[1:3] + o[3:] for o in difflib.SequenceMatcher(None, x, y, False).get_opcodes() if o[0] != 'equal']
                        notes.append(f'問答 {name}：{z["卷"]} 的字改過，跟著改了：' + '、'.join(f'{x[a:b] or "（無）"}→{y[c:e] or "（無）"}' for a, b, c, e in same[:6]))
                        x = y
                    s = V.seg(p)
                    if first is None:
                        first = s
                    if V.g[s][1] != role:
                        bad.append(f'問答 {name}：{z["卷"]} 這一句不是{key}：{x[:30]}')
                    now.append(x)
                    lo = at = p + len(x)
                if not ok:
                    break
                z[key] = GAP.join(now)
            if not ok:
                continue
            z['第幾句'] = first
            k = (z['卷'], first)
            if k in used:
                bad.append(f'問答 {name} 和 {used[k]} 用了同一則：{z["卷"]} 第 {first} 句')
            used[k] = name
            v = V.d.get('volName') or ''
            v = v if '-' in v else f'第{int(v or V.d["vol"])}卷'
            got.append({'u': f'{z["卷"]}.html#s={first}', 'v': f'{V.d["series"]} {v}', 't': clock(V.s[first]) if V.s else '', 'q': z['問'], 'a': z['答']})
            total += 1
        if got:
            out.setdefault(rel, []).append({'a': ends[0], 'b': ends[1], 'h': r['段'], 'q': got})
    for f in files:
        rel = 'yaoshi/' + f.stem
        t = f.read_text(encoding='utf-8')
        G = sorted(out.get(rel, []), key=lambda x: x['b'])
        for x, y in zip(G, G[1:]):
            if x['b'] == y['b']:
                bad.append(f'問答「{x["h"]}」和「{y["h"]}」的記號在同一句')
        u = QAD.sub('', t)
        if G:
            tag = '<script id="qad" type="application/json">' + json.dumps(G, ensure_ascii=False, separators=(',', ':')).replace('</', '<\\/') + '</script>\n'
            u = DATA.sub(lambda m: m.group(0) + '\n' + tag.rstrip('\n'), u, count=1)
        if u != t:
            if check:
                bad.append(f'{rel}.html 的「相關的問答」是舊的（要跑 after-upload.py）')
            elif not bad:
                f.write_text(u, encoding='utf-8')
    new = dump(L)
    if new != raw and not check and not bad:
        src.write_text(new, encoding='utf-8')
    if moved and check:
        bad.append(f'有 {moved} 句問答要跟著課文改（要跑 after-upload.py）')
    if not bad:
        notes.append(f'「相關的問答」{sum(len(x) for x in out.values())} 段、{total} 則，都跟原來那一卷一樣')
    return bad, notes


def dump(L):
    s = lambda x: json.dumps(x, ensure_ascii=False)
    out = []
    for r in L:
        h = ', '.join(f'{s(k)}: {s(v)}' for k, v in r.items() if k != '問答')
        out.append(' {' + h + ', "問答": [\n' + ',\n'.join('  ' + s(z) for z in r['問答']) + '\n ]}')
    return '[\n' + ',\n'.join(out) + '\n]\n'


if __name__ == '__main__':
    A = [a for a in sys.argv[1:] if not a.startswith('--')]
    b, n = sync(A[0] if A else pathlib.Path(__file__).resolve().parent.parent, '--check' in sys.argv)
    print('\n'.join(['・' + x for x in n] + ['✗ ' + x for x in b]))
    sys.exit(1 if b else 0)
