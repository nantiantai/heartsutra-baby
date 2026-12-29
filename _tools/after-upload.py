import json, math, pathlib, re, subprocess, sys, tempfile, unicodedata

TOOLS = pathlib.Path(__file__).resolve().parent
args = [a for a in sys.argv[1:] if not a.startswith('--')]
CHECK = '--check' in sys.argv
site = pathlib.Path(args[0]).resolve() if args else TOOLS.parent
if not (site / 'index.html').exists() or not (site / 'assets/reader.js').exists():
    sys.exit(f'找不到網站：{site}')

problems, notes = [], []

def page_data(p):
    h = p.read_text(encoding='utf-8')
    g = lambda k: (re.search(r'"%s"\s*:\s*"([^"]*)"' % k, h) or [None, None])[1]
    a = re.search(r'"audioDur"\s*:\s*([\d.]+)', h)
    u = re.search(r'<meta property="og:url" content="[^"]*/heartsutra-baby/([^"]+)"', h)
    return {'video': g('video'), 'series': g('series'), 'audioDur': float(a.group(1)) if a else None, 'og': h.count('<!-- og:start -->') == 1 and bool(u) and u.group(1) == p.relative_to(site).as_posix()}

idx = (site / 'index.html').read_text(encoding='utf-8')
m = re.search(r'<script id="catalog"[^>]*>(.*?)</script>', idx, re.S)
if not m:
    sys.exit('index.html 裡找不到 catalog')
cat = json.loads(m.group(1))
vols = []
for s in cat['series']:
    for v in s['vols']:
        p = site / v['p']
        if not p.exists():
            problems.append(f'{s["name"]} 第{v["n"]}卷：目錄有，但頁面 {v["p"]} 不存在')
            continue
        d = page_data(p)
        if d['series'] and d['series'] != s['name']:
            problems.append(f'{v["p"]}：頁面寫的系列是 {d["series"]}，目錄是 {s["name"]}')
        vols.append((s, v, d))

if (site / 'yaoshi').is_dir():
    y = subprocess.run([sys.executable, '-I', '-B', str(TOOLS / 'yaoshi.py')] + (['--check'] if CHECK else []) + [str(site)], capture_output=True, text=True)
    problems += [x[2:] for x in y.stdout.splitlines() if x.startswith('✗ ')]
    notes += [x for x in y.stdout.splitlines() if x.endswith('已更新')]
    if y.returncode not in (0, 1) or y.stderr.strip():
        problems.append('《心經要釋》的檢查沒有跑完：' + y.stderr.strip()[-200:])

sys.path.insert(0, str(TOOLS))
import bio
q, same = bio.check(site)
problems += q
notes += same

import hidden
q, same = hidden.check(site)
problems += q
notes += same

import lis
q, same = lis.sync(site, CHECK)
problems += q
notes += same

import qa
q, same = qa.sync(site, CHECK)
problems += q
notes += same

listed = {v['p'] for s in cat['series'] for v in s['vols']}
for s in cat['series']:
    for d in {pathlib.PurePosixPath(v['p']).parent for v in s['vols']}:
        for p in sorted((site / str(d)).glob('*.html')):
            r = p.relative_to(site).as_posix()
            if r not in listed:
                problems.append(f'{r}：頁面存在，但首頁目錄沒有列出（首頁看不到、也不會被「下載N卷」下載）')

rj = (site / 'assets/reader.js').read_text(encoding='utf-8')
sd = (site / 'assets/seriesdl.js').read_text(encoding='utf-8')
A, B = "const N70 = [", "const name = !D.video"
a = rj.find(A)
b = rj.find(B, a) if a >= 0 else -1
if b < 0:
    sys.exit('reader.js 裡找不到音檔名稱規則（const N70 = [ … const name = !D.video），首頁「下載N卷」會只剩文字。請先修好再跑。')
if A not in sd or B not in sd:
    problems.append('assets/seriesdl.js 不是用 const N70 = [ … const name = !D.video 讀音檔名稱，首頁「下載N卷」可能只剩文字')

job = [{'s': s['name'], 'n': v['n'], 'p': v['p'], 'nv': bool(v.get('nv')), 'video': d['video']} for s, v, d in vols]
with tempfile.TemporaryDirectory() as td:
    js = pathlib.Path(td) / 'n.js'
    js.write_text(rj[a:b] + '\nconst J=JSON.parse(require("fs").readFileSync(0,"utf8"));\n'
                  'process.stdout.write(JSON.stringify(J.map(x=>{let r="";try{r=(x.nv||!x.video)?"":(nameFor(x.s,x.n,x.p)||"")}catch(e){r=""}return r})));\n', encoding='utf-8')
    try:
        out = subprocess.run(['node', str(js)], input=json.dumps(job), capture_output=True, text=True, check=True).stdout
    except FileNotFoundError:
        sys.exit('這台電腦沒有 node，無法算音檔名稱')
    except subprocess.CalledProcessError as e:
        sys.exit('音檔名稱規則執行失敗：' + e.stderr[-500:])
names = json.loads(out)

rows, missing = [], []
for x, nm in zip(job, names):
    if x['nv'] or not x['video']:
        rows.append(f"{x['s']}\t第{x['n']}卷\t{x['p']}\t（沒有影片，不用音檔）")
    elif nm:
        rows.append(f"{x['s']}\t第{x['n']}卷\t{x['p']}\t{nm}")
    else:
        rows.append(f"{x['s']}\t第{x['n']}卷\t{x['p']}\t（沒有音檔名稱）")
        missing.append(f"{x['s']} 第{x['n']}卷（{x['p']}）")
if missing:
    problems.append('這些卷算不出音檔名稱，收聽和離線下載都不會有聲音（多半是新系列，要在 reader.js 的 nameFor 加規則）：\n    ' + '\n    '.join(missing))
table = '系列\t卷\t頁面\tR2 音檔名稱\n' + '\n'.join(rows) + '\n'
tp = TOOLS / '音檔對照表.txt'
if not CHECK:
    tp.write_text(table, encoding='utf-8')
    notes.append(f'音檔對照表已更新：{tp.name}（{sum(1 for n in names if n)} 卷有音檔）')

seen = {}
for s, v, d in vols:
    if d['video']:
        seen.setdefault(d['video'], []).append(v['p'])
for vid, ps in seen.items():
    if len(ps) > 1:
        problems.append(f'同一支影片 {vid} 用在好幾頁：{"、".join(ps)}')

vp = site / 'assets/vdur.json'
vraw = vp.read_text(encoding='utf-8')
vd = json.loads(vraw)
add = {}
for s, v, d in vols:
    if s['name'] == '心經70問答' and d['video'] and d['video'] not in vd:
        if d['audioDur']:
            add[d['video']] = math.ceil(d['audioDur'])
        else:
            problems.append(f'{v["p"]}：沒有 audioDur，無法補 vdur.json')
if add:
    vd.update(add)
    if not CHECK:
        vp.write_text(json.dumps(vd, separators=(',', ':'), ensure_ascii=False) + ('\n' if vraw.endswith('\n') else ''), encoding='utf-8')
    notes.append(f'vdur.json {"需要" if CHECK else "已"}補上 {len(add)} 卷心經70問答的影片長度')

no_og = [v['p'] for s, v, d in vols if not d['og']]
if CHECK:
    if no_og:
        problems.append('這些頁還沒有分享預覽（要跑 add-og.py）：' + '、'.join(no_og))
    for s, v, d in vols:
        h = (site / v['p']).read_text(encoding='utf-8')
        mm = re.search(r'fonts/pg/([^"]+)\.woff', h)
        stem = pathlib.PurePosixPath(v['p']).with_suffix('').as_posix().replace('/', '-')
        if not mm or not mm.group(1).startswith(stem + '-') or not (site / 'assets/fonts/pg' / (mm.group(1) + '.woff')).exists():
            problems.append(f'{v["p"]}：楷體字檔不是這一卷自己的（要跑 make-kai-font.py）')
else:
    for cmd in (['python3', '-I', '-B', str(TOOLS / 'add-og.py'), str(site)],
                ['python3', '-I', '-B', str(TOOLS / 'make-kai-font.py'), str(site), str(TOOLS / 'TW-Kai.ttf')]):
        r = subprocess.run(cmd, capture_output=True, text=True)
        if r.returncode:
            sys.exit(f'{pathlib.Path(cmd[3]).name} 失敗：' + r.stderr[-800:])
        notes.append(f'{pathlib.Path(cmd[3]).name}：' + r.stdout.strip().splitlines()[-1] if r.stdout.strip() else pathlib.Path(cmd[3]).name + '：完成')
    r = subprocess.run(['python3', '-I', '-B', str(TOOLS / 'make-kai-all.py'), str(site), str(TOOLS / 'TW-Kai.ttf')], capture_output=True, text=True)
    if r.returncode:
        sys.exit('make-kai-all.py 失敗：' + r.stderr[-800:])
    notes.append('make-kai-all.py：' + (r.stdout.strip().splitlines() or ['完成'])[-1])

    vt = site / 'version.txt'
    old = vt.read_text().strip()
    if not old.isdigit():
        sys.exit('version.txt 不是數字')
    new = str(int(old) + 1)
    n = 0
    for p in site.rglob('*'):
        if p.suffix not in ('.html', '.js', '.css') or 'fonts' in p.parts or '.git' in p.parts or '_tools' in p.parts:
            continue
        t = p.read_text(encoding='utf-8')
        u = t.replace('?v=' + old + '"', '?v=' + new + '"').replace("?v=" + old + "'", "?v=" + new + "'")
        if p.name in ('index.html', 'reader.js'):
            u = u.replace("var V='" + old + "'", "var V='" + new + "'")
        if u != t:
            p.write_text(u, encoding='utf-8')
            n += 1
    vt.write_text(new + '\n' if vt.read_text().endswith('\n') else new)
    left = [p.relative_to(site).as_posix() for p in site.rglob('*') if p.suffix in ('.html', '.js', '.css') and 'fonts' not in p.parts and '.git' not in p.parts and '_tools' not in p.parts and ('?v=' + old) in p.read_text(encoding='utf-8')]
    if left:
        problems.append('這些檔還有舊版本號：' + '、'.join(left[:10]))
    for f in ('index.html', 'assets/reader.js'):
        if "var V='" + new + "'" not in (site / f).read_text(encoding='utf-8'):
            problems.append(f'{f} 的 var V= 沒有改到 {new}')
    notes.append(f'版本號已加一（改了 {n} 個檔）')

cnt = (site / 'assets/eye.js').read_text(encoding='utf-8')
if 'static.cloudflareinsights.com/beacon.min.js' not in cnt or 'data-cf-beacon' not in cnt:
    problems.append('assets/eye.js 裡的使用量統計不見了，Cloudflare 會算不到瀏覽次數')
no_cnt = [p.relative_to(site).as_posix() for p in sorted(site.rglob('*.html')) if '_tools' not in p.parts and '.git' not in p.parts and p.relative_to(site).as_posix() != 'about.html' and not re.search(r'<script[^>]*src="[^"]*assets/eye\.js\?v=', p.read_text(encoding='utf-8'))]
if no_cnt:
    problems.append('這些頁沒有載入 assets/eye.js，不會算進使用量統計：' + '、'.join(no_cnt[:10]))

import kai_subset as K
kcm = K.cmap_map(K.tables((TOOLS / 'TW-Kai.ttf').read_bytes())['cmap'])
css = (site / 'assets/reader.css').read_text(encoding='utf-8')
kb = css[css.find('/* KAI-FONT'):css.find('/* KAI-FONT-END */')]
cov = set()
for a, b in re.findall(r'U\+([0-9A-Fa-f]+)(?:-([0-9A-Fa-f]+))?', kb):
    cov.update(range(int(a, 16), int(b or a, 16) + 1))
lack, odd = {}, {}
for p in sorted(site.rglob('*')):
    if p.suffix not in ('.html', '.js', '.json', '.txt') or 'fonts' in p.parts or '_tools' in p.parts or '.git' in p.parts:
        continue
    try:
        t = p.read_text(encoding='utf-8')
    except Exception:
        continue
    for c in set(t):
        u = ord(c)
        if u < 0x80 or 0xFE00 <= u <= 0xFE0F or u == 0xFEFF or c in '\n\r':
            continue
        if u in kcm:
            if u not in cov:
                lack.setdefault(c, p.relative_to(site).as_posix())
        elif 0xE000 <= u <= 0xF8FF or u > 0xFFFF and unicodedata.category(c) in ('Co', 'Cn'):
            odd.setdefault(c, []).append(p.relative_to(site).as_posix())
if lack:
    problems.append(f'網站有 {len(lack)} 個字還沒有楷體字檔（會用別的字型顯示），要跑 after-upload.py（不加 --check）：' + ''.join(sorted(lack))[:80])
if not (site / 'assets/kaiall.js').exists():
    problems.append('assets/kaiall.js 不存在（手機上打的少見字不會變楷體），要跑 after-upload.py（不加 --check）')
for c, ps in sorted(odd.items()):
    notes.append(f'U+{ord(c):04X} 是 Word 的造字或亂碼，任何字型都沒有，在這些檔裡會顯示成怪符號，請在原稿改成正確的字：' + '、'.join(sorted(set(ps))[:6]))

print('\n'.join('・' + x for x in notes) or '・沒有要改的')
if problems:
    print('\n要處理的問題：')
    print('\n'.join('✗ ' + x for x in problems))
    sys.exit(1)
print('\n全部正常。' + ('（只檢查，沒有改檔）' if CHECK else '接著照網站的 git 規則提交、推上去，再量開頁速度。'))
