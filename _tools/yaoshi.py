import json, pathlib, re, sys

site = pathlib.Path(__file__).resolve().parent.parent
CHECK = '--check' in sys.argv
if len(sys.argv) > 1 and not sys.argv[-1].startswith('--'):
    site = pathlib.Path(sys.argv[-1]).resolve()
MARK = re.compile('\u2028[\u2000-\u2009]+\u2029')
ZW = re.compile(r'[「」『』\s]')
out, bad = [], []
files = sorted((site / 'yaoshi').glob('*.html'))
text, tp = {}, {}
for f in files:
    d = json.loads(re.search(r'<script id="data"[^>]*>(.*?)</script>', f.read_text(encoding='utf-8'), re.S).group(1))
    n, cur, tx = 0, None, []
    for b in d['blocks']:
        rows = b['items'] if b['t'] == 'ben' else [b] if 'segs' in b else []
        for it in rows:
            if it.get('x') is not None:
                cur = str(it['x'])
            for s in it['segs']:
                s = MARK.sub('', s)
                out.append([d['book'], n, s])
                n += 1
                tx.append(s)
                if cur is not None:
                    text[cur] = text.get(cur, '') + s
        if b['t'] == 'tb':
            h = ZW.sub('', re.sub('<[^>]+>', '', b['h']))
            tx.append(h)
            if cur is not None:
                text[cur] = text.get(cur, '') + h
    tp.update(d['tp'])
    whole = ZW.sub('', ''.join(tx))
    for k, j in (d.get('jz') or {}).items():
        for q in (j.get('q') or '').split('……'):
            if ZW.sub('', q) not in whole:
                bad.append(f'{f.name} 校{k}：書上的引文跟課文不一樣了：{q[:20]}')
    for x, t in d['tp'].items():
        for k in ('a38', 'a46', 'b46', 'a70', 'a71', 'a77'):
            for v, s in t[k]:
                p = site / k[1:] / f'{v:02d}.html'
                if not p.exists():
                    bad.append(f'{f.name}「{t["t"]}」連到的 {k[1:]}/{v:02d}.html 不存在')
for x, t in tp.items():
    body = ZW.sub('', text.get(x, ''))
    whole = ZW.sub('', t['t'])
    if whole not in body and any(p not in body for p in whole.split('、')):
        bad.append(f'標題「{t["t"]}」裡的字，那一段課文裡已經沒有了（書上第{t["p"]}頁）')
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
