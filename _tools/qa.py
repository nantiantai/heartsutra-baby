import bisect, collections, difflib, json, pathlib, re, sys

DATA = re.compile(r'(<script id="data"[^>]*>)(.*?)(</script>)', re.S)
QAD = re.compile(r'<script id="qad" type="application/json">.*?</script>\n?', re.S)
MARK = re.compile('\u2028[\u2000-\u2009]+\u2029')
GAP = '⋯⋯'
W = re.compile(r'[^\W_]')
SRC = '_tools/問答.json'
VOL = '_tools/問答_各卷.json'
SER = ('38', '46', '70', '71', '77')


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

    def seg(self, p):
        i = 0
        for k, o in enumerate(self.o):
            if o > p:
                break
            if self.g[k][0]:
                i = k
        return i

    def spot(self, x, at):
        if not hasattr(self, 'w'):
            self.w = [i for i, c in enumerate(self.t) if W.match(c)]
            self.n = ''.join(self.t[i] for i in self.w)
        y = ''.join(W.findall(x))
        hits = lambda z: [m.start() + len(z) for m in re.finditer('(?=' + re.escape(z) + ')', self.n)]
        a = bisect.bisect_left(self.w, at)
        h = hits(y) if y else []
        if h:
            e = min(h, key=lambda i: abs(i - a))
        else:
            n, best = len(y), (0, 0, None)
            c = collections.Counter()
            for i in range(max(1, n - 2)):
                for e in hits(y[i:i + 3]) if len(y) > 5 else []:
                    c[(e + n - i - 3) // 4] += 1
            for k, _ in c.most_common(12):
                for e in range(max(1, k * 4 - 6), min(len(self.n), k * 4 + 10) + 1):
                    z = self.n[max(0, e - n):e]
                    q = difflib.SequenceMatcher(None, y, z, False).ratio()
                    best = max(best, (q + (.02 if z[-2:] == y[-2:] else 0), -abs(e - a), e))
            if best[0] < .7:
                return None
            e = best[2]
        return self.seg(self.w[e - 1])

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


def fix(V, z, name, notes):
    lo, at, first, moved = 0, V.o[min(z['第幾句'], len(V.o) - 1)], None, 0
    err = []
    for box, key, role in [(z, '問', 'q'), (z, '答', 'a')] + [(t, k, 'qa'[k]) for t in z.get('接', []) for k in (0, 1)]:
        now = []
        for x in box[key].split(GAP):
            if not x:
                now.append(x)
                continue
            p = V.find(x, at, lo)
            if p is None:
                q, p, y = V.like(x, at, lo)
                if q < .85:
                    return None, 0, [f'{name}：{z["卷"]} 裡找不到這一句，請看課文是不是換了：{x[:40]}']
                moved += 1
                same = [o[1:3] + o[3:] for o in difflib.SequenceMatcher(None, x, y, False).get_opcodes() if o[0] != 'equal']
                notes.append(f'{name}：{z["卷"]} 的字改過，跟著改了：' + '、'.join(f'{x[a:b] or "（無）"}→{y[c:e] or "（無）"}' for a, b, c, e in same[:6]))
                x = y
            s = V.seg(p)
            if first is None:
                first = s
            if V.g[s][1] != role:
                err.append(f'{name}：{z["卷"]} 這一句不是{"問" if role == "q" else "答"}：{x[:30]}')
            now.append(x)
            lo = at = p + len(x)
        box[key] = GAP.join(now)
    z['第幾句'] = first
    return first, moved, err


def show(V, z):
    v = V.d.get('volName') or ''
    v = v if '-' in v else f'第{int(v or V.d["vol"])}卷'
    return {'u': f'{z["卷"]}.html#s={z["第幾句"]}', 'v': f'{V.d["series"]} {v}', 'q': z['問'], 'a': z['答'], **({'m': z['接']} if z.get('接') else {})}


def put(f, G, check, bad, rel):
    t = f.read_text(encoding='utf-8')
    u = QAD.sub('', t)
    if G:
        tag = '<script id="qad" type="application/json">' + json.dumps(G, ensure_ascii=False, separators=(',', ':')).replace('</', '<\\/') + '</script>\n'
        u = DATA.sub(lambda m: m.group(0) + '\n' + tag.rstrip('\n'), u, count=1)
    if u == t:
        return
    if check:
        bad.append(f'{rel}.html 的「相關的問答」是舊的（要跑 after-upload.py）')
    elif not bad:
        f.write_text(u, encoding='utf-8')


def vols(site, check, page, bad, notes):
    src = site / VOL
    if not src.exists():
        return
    raw = src.read_text(encoding='utf-8')
    try:
        A = json.loads(raw)
    except ValueError as e:
        bad.append(f'{VOL} 的格式壞了：{e}')
        return
    B, gone, miss, n = {}, set(), [], 0
    for k, z in A['問答'].items():
        V = page(z['卷'])
        first, m, err = fix(V, z, f'各卷的問答 {k}', notes) if V else (None, 0, [f'各卷的問答 {k}：{z["卷"]}.html 不存在'])
        if m and check:
            bad.append(f'各卷的問答 {k} 要跟著課文改（要跑 after-upload.py）')
        if err or first is None:
            miss += err
            gone.add(k)
        else:
            B[k] = show(V, z)
    for ser in SER:
        for f in sorted((site / ser).glob('*.html')):
            rel = f'{ser}/{f.stem}'
            G = {}
            L = A['卷'].get(rel, [])
            P = page(rel) if L else None
            for r in L:
                x = r['尾']
                i = P.spot(x, r.get('字', 0) or P.o[min(r['句'], len(P.o) - 1)])
                if i is None:
                    miss.append(f'{rel} 找不到這一句，圖示先不放：{x}')
                    continue
                r['句'], r['尾'], r['字'] = i, tail(P, i), P.o[i] + len(P.g[i][0].rstrip())
                if P.g[i][1] not in 'pab':
                    miss.append(f'{rel} 第 {i} 句不是講解，圖示先不放：{x}')
                    continue
                q = [B[k] for k in r['用'] if k not in gone]
                if q:
                    g = G.setdefault(i, {'a': i, 'b': i, 'h': re.split('[。？！]', q[0]['q'])[0][:24], 'q': []})
                    g['q'] += q
                    n += len(q)
            put(f, [G[i] for i in sorted(G)], check, bad, rel)
    for x in miss:
        notes.append('請看一眼：' + x)
    new = dumpv(A)
    if new != raw and not check and not bad:
        src.write_text(new, encoding='utf-8')
    notes.append(f'各卷「相關的問答」{sum(1 for v in A["卷"].values() if v)} 卷、{n} 處，都跟原來那一卷一樣')


def tail(P, i):
    e = P.o[i] + len(P.g[i][0].rstrip())
    return P.t[max(0, e - 30):e]


def dumpv(A):
    s = lambda x: json.dumps(x, ensure_ascii=False)
    return '{"問答": {\n' + ',\n'.join(f' {s(k)}: {s(v)}' for k, v in A['問答'].items()) + '\n}, "卷": {\n' + ',\n'.join(f' {s(k)}: [\n' + ',\n'.join('  ' + s(r) for r in v) + '\n ]' for k, v in A['卷'].items()) + '\n}}\n'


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
            first, m, err = fix(V, z, f'問答 {name}', notes)
            moved += m
            bad += err
            if first is None:
                continue
            k = (z['卷'], first)
            if k in used:
                bad.append(f'問答 {name} 和 {used[k]} 用了同一則：{z["卷"]} 第 {first} 句')
            used[k] = name
            got.append(show(V, z))
            total += 1
        if got:
            out.setdefault(rel, []).append({'a': ends[0], 'b': ends[1], 'h': r['段'], 'q': got})
    for f in files:
        rel = 'yaoshi/' + f.stem
        G = sorted(out.get(rel, []), key=lambda x: x['b'])
        for x, y in zip(G, G[1:]):
            if x['b'] == y['b']:
                bad.append(f'問答「{x["h"]}」和「{y["h"]}」的記號在同一句')
        put(f, G, check, bad, rel)
    new = dump(L)
    if new != raw and not check and not bad:
        src.write_text(new, encoding='utf-8')
    if moved and check:
        bad.append(f'有 {moved} 句問答要跟著課文改（要跑 after-upload.py）')
    vols(site, check, page, bad, notes)
    if not bad:
        notes.append(f'《心經要釋》「相關的問答」{sum(len(x) for x in out.values())} 段、{total} 則，都跟原來那一卷一樣')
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
