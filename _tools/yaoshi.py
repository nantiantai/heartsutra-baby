import json, pathlib, re, sys

site = pathlib.Path(__file__).resolve().parent.parent
CHECK = '--check' in sys.argv
if len(sys.argv) > 1 and not sys.argv[-1].startswith('--'):
    site = pathlib.Path(sys.argv[-1]).resolve()
MARK = re.compile('\u2028[\u2000-\u2009]+\u2029')
ZW = re.compile(r'[「」『』\s]')
NW = re.compile(r'[\W_]')
def near(sg, w, i, c):
    if i < len(sg) and sg[i].startswith(w, max(c, 0)):
        return [i, c]
    L = [[j, m.start()] for j, s in enumerate(sg) for m in re.finditer(re.escape(w), s)]
    return min(L, key=lambda p: (abs(p[0] - i), abs(p[1] - c)), default=None)
out, bad, more = [], [], []
files = sorted((site / 'yaoshi').glob('*.html'))
text, tp = {}, {}
for f in files:
    page = f.read_text(encoding='utf-8')
    d = json.loads(re.search(r'<script id="data"[^>]*>(.*?)</script>', page, re.S).group(1))
    q = re.search(r'<script id="tpd"[^>]*>(.*?)</script>', page, re.S)
    if q:
        d['tp'] = json.loads(q.group(1))
    n, cur, tx, head, run, sg = 0, None, [], '', False, []
    for b in d['blocks']:
        rows = b['items'] if b['t'] == 'ben' else [b] if 'segs' in b else []
        for it in rows:
            if it.get('x') is not None:
                cur = str(it['x'])
            for i, s in enumerate(it['segs']):
                s = MARK.sub('', s)
                L = [x.strip() for x in s.split('\n')]
                if s:
                    out.append([d['book'], n, L[0]])
                more += [(len(out), [d['book'], n, x]) for x in L[1:]]
                n += 1
                tx.append(s)
                sg.append(s)
                p = 0
                for y in it.get('y') or []:
                    if y[0] != i:
                        continue
                    c = s.find(y[2]) if len(y) > 2 else 0
                    if c < 0:
                        bad.append(f'{f.name}「{d["tp"][str(y[1])]["t"]}」開頭的字找不到了：{y[2]}')
                        c = p
                    if cur is not None:
                        text[cur] = text.get(cur, '') + s[p:c]
                    p, cur = c, str(y[1])
                if cur is not None:
                    text[cur] = text.get(cur, '') + s[p:]
        if b['t'] == 'img' and cur is not None:
            text[cur] = text.get(cur, '') + ''.join((d.get('alt') or {}).values())
        if b['t'] == 'h':
            head = head + b['l'] if run else b['l']
        run = b['t'] == 'h' or run and b['t'] == 'tb' and b.get('x') is None
        if b['t'] in ('h', 'tb', 'note', 'img') and b.get('x') is not None:
            cur = str(b['x'])
            text[cur] = text.get(cur, '') + head + b.get('text', '')
        if b['t'] == 'tb':
            tp0 = d['tp']
            h = ZW.sub('', re.sub(r'<[^>]+>|\ue000\d+\ue001', '', b['h']))
            tx.append(h)
            if cur is not None:
                text[cur] = text.get(cur, '') + (h if h.strip() else tp0[cur]['t'])
    tp.update(d['tp'])
    whole = ZW.sub('', ''.join(tx))
    for k, j in (d.get('jz') or {}).items():
        for q in (j.get('q') or '').split('……'):
            if ZW.sub('', q) not in whole:
                bad.append(f'{f.name} 校{k}：書上的引文跟課文不一樣了：{q[:20]}')
    yz = [list(y) for y in d.get('yz') or []]
    for y in yz:
        a, b = near(sg, y[6], y[0], y[1] + 1 - len(y[6])), near(sg, y[7], y[2], y[3])
        if a is None or b is None or b > [a[0], a[1] + len(y[6]) - 1]:
            bad.append(f'{f.name} 引文的箭頭找不到位置了，{y[5]}：{y[7]}…{y[6]}')
        else:
            y[:4] = [a[0], a[1] + len(y[6]) - 1, *b]
    if yz != (d.get('yz') or []):
        if CHECK:
            bad.append(f'{f.name} 引文箭頭的位置是舊的')
        else:
            f.write_text(re.sub(r'"yz":\[\[.*?\]\]', lambda _: '"yz":' + json.dumps(yz, ensure_ascii=False, separators=(',', ':')), page, count=1, flags=re.S), encoding='utf-8')
            print(f'{f.name} 引文箭頭的位置已更新')
    for x, t in d['tp'].items():
        for k in ('a38', 'a46', 'b46', 'a70', 'a71', 'a77'):
            for v, s in t[k]:
                p = site / k[1:] / f'{v:02d}.html'
                if not p.exists():
                    bad.append(f'{f.name}「{t["t"]}」連到的 {k[1:]}/{v:02d}.html 不存在')
f = site / 'assets/book.js'
s = f.read_text(encoding='utf-8')
P = [tuple(x) for x in json.loads(re.search(r'PGT = (\[\[.*?\]\])[,;]', s).group(1))]
C = json.JSONDecoder().raw_decode(s, s.index('TOC = ') + 6)[0]
key = lambda r: (r[2], r[3], -r[7] * 1e6 if len(r) > 7 else 0)
leaf = [r for k, r in enumerate(C) if r[1] == 2 or k + 1 == len(C) or C[k + 1][1] == 1]
for r in C:
    p = max((k + 1 for k, x in enumerate(P) if (x[0], x[1], 1e9 if x[2] < 0 else x[2]) <= (r[2], r[3], 1e9 if len(r) > 7 else 0)), default=0)
    if r[5] != p:
        bad.append(f'目錄「{r[0]}」寫第{r[5]}頁，照位置是第{p}頁')
if [key(r) for r in C] != sorted(key(r) for r in C):
    bad.append('目錄的順序跟課文不一樣')
if leaf[0][5] or leaf[-1][6] != len(P) or any(b[5] - a[6] not in (0, 1) or a[6] < a[5] for a, b in zip(leaf, leaf[1:])):
    bad.append('目錄的頁碼中間有缺頁')
names = {r[0] for r in C}
for x, t in tp.items():
    if t['t'] in names:
        continue
    body = NW.sub('', text.get(x, ''))
    if any(NW.sub('', p) not in body for p in re.split('[、，；：？。與]', t['t'])):
        bad.append(f'標題「{t["t"]}」裡的字，那一段課文裡已經沒有了（書上第{t["p"]}頁）')
Z = {}
for c, n, s in out:
    for k in re.findall('註([一二三四五])(?=）)', s):
        if c != 20:
            Z[str('一二三四五'.index(k) + 1)] = [c, n]
f = site / 'yaoshi/20.html'
if f.exists():
    t = f.read_text(encoding='utf-8')
    d = json.loads(re.search(r'<script id="data"[^>]*>(.*?)</script>', t, re.S).group(1))
    for k in '一二三四五':
        if not any(b['t'] == 'h' and b['l'].startswith('【註' + k) for b in d['blocks']):
            bad.append(f'附註頁找不到【註{k}】的標題，課文裡的註{k}點了跳不過去')
    if d.get('zy') != dict(sorted(Z.items())):
        if CHECK:
            bad.append('附註頁的「回到課文」位置是舊的')
        else:
            f.write_text(re.sub(r'"zy":\{[^}]*\}', '"zy":' + json.dumps(dict(sorted(Z.items())), separators=(',', ':')), t, count=1), encoding='utf-8')
            print('《心經要釋》附註的「回到課文」已更新')
have = {r[2] for r in out}
for i, r in reversed(more):
    if r[2] not in have:
        out.insert(i, r)
new = json.dumps(out, ensure_ascii=False, separators=(',', ':'))
p = site / 'search/yaoshi.json'
old = p.read_text(encoding='utf-8') if p.exists() else ''
if new != old:
    if CHECK:
        bad.append('《心經要釋》的搜尋還是舊的字')
    else:
        p.write_text(new, encoding='utf-8')
        print('《心經要釋》的搜尋已更新')
print('\n'.join('✗ ' + b for b in bad) or f'《心經要釋》{len(files)} 頁、{len(tp)} 段正常')
sys.exit(1 if bad else 0)
