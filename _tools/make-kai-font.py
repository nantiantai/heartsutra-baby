import glob, os, re, struct, sys, zlib, hashlib, collections
sys.dont_write_bytecode = True
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import kai_subset as K

site, ttf = sys.argv[1], sys.argv[2]
FRESH = '--fresh' in sys.argv
CORE_SHARE = 0.15
DRIFT = 0.08
CHUNK = 50
FD = os.path.join(site, 'assets', 'fonts')
ok = lambda c: ord(c) >= 0x20 and not 0xFE00 <= ord(c) <= 0xFE0F and ord(c) != 0xFEFF and c not in '\n\r'
rd = lambda p: open(p, encoding='utf-8').read()

allc = set()
for pat in ('**/*.html', '**/*.js', '**/*.json', '**/*.txt'):
    for f in glob.glob(os.path.join(site, pat), recursive=True):
        if os.sep + 'fonts' + os.sep in f or os.sep + '_tools' + os.sep in f: continue
        try: allc |= set(rd(f))
        except Exception: pass
allc |= {chr(i) for i in range(0x20, 0x7f)}
cm = K.cmap_map(K.tables(open(ttf, 'rb').read())['cmap'])
allc = {c for c in allc if ok(c) and ord(c) in cm}

nostyle = lambda t: re.sub(r'<style.*?</style>', '', t, flags=re.S)

idx = rd(os.path.join(site, 'index.html'))
cat = re.search(r'<script id="catalog"[^>]*>(.*?)</script>', idx, re.S)
home = re.sub(r'<style.*?</style>|<script.*?</script>', '', idx, flags=re.S) + (cat.group(1) if cat else '') + rd(os.path.join(site, 'assets', 'eye.js'))
H = {c for c in home if c in allc} | {c for c in map(chr, range(0x20, 0x7f)) if c in allc}
ui = {c for c in rd(os.path.join(site, 'assets', 'reader.js')) if c in allc}

pages = {}
for f in sorted(glob.glob(os.path.join(site, '**', '*.html'), recursive=True)):
    rel = os.path.relpath(f, site).replace(os.sep, '/')
    if rel == 'index.html' or rel.startswith('_tools/') or os.path.basename(rel).startswith('zz-'): continue
    pages[rel] = {c for c in nostyle(rd(f)) if c in allc}
vols = [v for k, v in pages.items() if '/' in k]
cnt = collections.Counter(c for v in vols for c in v)
C = ({c for c in allc if cnt[c] >= CORE_SHARE * max(1, len(vols))} | ui) - H
names = sorted(pages)
occ = {c: tuple(i for i, n in enumerate(names) if c in pages[n]) for c in allc}
R = sorted(allc - H - C, key=lambda c: (occ[c], c))

def raw(b):
    n = struct.unpack('>H', b[12:14])[0]; D = [struct.unpack('>4sIIII', b[44 + 20 * k:64 + 20 * k]) for k in range(n)]
    return {t: zlib.decompress(b[o:o + c]) if c < l else b[o:o + c] for t, o, c, l, _ in D}
def chars(p):
    T = {(k.decode('latin1') if isinstance(k, bytes) else k): v for k, v in raw(open(p, 'rb').read()).items()}
    return {chr(u) for u in K.cmap_map(T['cmap'])}
css_p = os.path.join(site, 'assets', 'reader.css'); css = rd(css_p)
had = {}
for nm in re.findall(r'src:url\("fonts/kai/([a-z]+\d*-[0-9a-f]{8}\.woff)"\)', css):
    p = os.path.join(FD, 'kai', nm)
    if os.path.exists(p): had[nm[:-14]] = (nm, chars(p))
sets = [('h', H), ('c', C)] + [('r%02d' % (k // CHUNK), R[k:k + CHUNK]) for k in range(0, len(R), CHUNK)]
if not FRESH and 'h' in had and 'c' in had:
    h0, c0 = had['h'][1], had['c'][1] - had['h'][1]
    if len(C ^ (c0 - (H - h0))) <= DRIFT * len(c0) and len(H - h0) <= 60:
        U = (H - h0) | (ui - h0 - c0)
        H, C, sets, seen = h0, c0 - U, [('h', h0), ('c', c0 - U)], h0 | c0 | U
        if U: sets.append(('u', U))
        for k in sorted(k for k in had if k[0] == 'r'):
            sets.append((k, had[k][1] - seen)); seen |= had[k][1]
        new = sorted(allc - seen, key=lambda c: (occ[c], c))
        if new and len(sets[-1][1]) + len(new) <= CHUNK and sets[-1][0][0] == 'r':
            sets[-1] = (sets[-1][0], sets[-1][1] | set(new)); new = []
        n0 = 1 + max([int(k[1:]) for k in had if k[0] == 'r'] or [-1])
        sets += [('r%02d' % (n0 + k // CHUNK), new[k:k + CHUNK]) for k in range(0, len(new), CHUNK)]
        sets = [(k, x) for k, x in sets if x]
        C |= U

def ur(cs):
    cps = sorted(ord(c) for c in cs); out = []; i = 0
    while i < len(cps):
        j = i
        while j + 1 < len(cps) and cps[j + 1] == cps[j] + 1: j += 1
        out.append('U+%X' % cps[i] if i == j else 'U+%X-%X' % (cps[i], cps[j])); i = j + 1
    return ','.join(out)
made = set(); kept = 0
def build(cs, sub, stem):
    global kept
    for q in [] if FRESH else sorted(glob.glob(os.path.join(FD, sub, stem + '-????????.woff'))):
        x = chars(q)
        if set(cs) <= x and (stem in ('h', 'c') or len(x) - len(cs) <= max(6, .1 * len(x))):
            made.add(sub + '/' + os.path.basename(q)); kept += 1; return os.path.basename(q), os.path.getsize(q)
    out, n, N = K.subset(ttf, {ord(c) for c in cs}); w, _ = K.to_woff(out)
    h = hashlib.sha1(w).hexdigest()[:8]; name = f'{stem}-{h}.woff'
    os.makedirs(os.path.join(FD, sub), exist_ok=True)
    p = os.path.join(FD, sub, name)
    if not os.path.exists(p):
        for q in glob.glob(os.path.join(FD, sub, stem + '-????????.woff')):
            if raw(open(q, 'rb').read()) == raw(w): p = q; name = os.path.basename(q); break
    if not os.path.exists(p): open(p, 'wb').write(w)
    made.add(sub + '/' + name); return name, len(w)

faces = []; tot = 0
for stem, cs in sets:
    nm, sz = build(cs, 'kai', stem); tot += sz
    faces.append('@font-face{font-family:"TW-Kai Web";src:url("fonts/kai/%s") format("woff");font-display:block;unicode-range:%s}' % (nm, ur(cs)))
block = '/* KAI-FONT 由 make-kai-font.py 產生，請勿手改 */\n' + '\n'.join(faces) + '\n/* KAI-FONT-END */'
if '/* KAI-FONT ' in css:
    css = re.sub(r'/\* KAI-FONT .*?/\* KAI-FONT-END \*/', lambda m: block, css, flags=re.S)
else:
    css, n = re.subn(r'@font-face\{font-family:"TW-Kai Web";src:url\("fonts/tw-kai\.woff[^}]*\}', lambda m: block, css)
    assert n == 1, '找不到 reader.css 裡舊的 TW-Kai Web 字型設定'
css = css.replace('"TW-Kai","TW-Kai Web"', '"TW-Kai","TW-Kai Pg","TW-Kai Web"')
open(css_p, 'w', encoding='utf-8').write(css)

pgn = 0; pgtot = 0
for rel, cs in pages.items():
    f = os.path.join(site, rel); t0 = rd(f); own = cs - H - C
    t = re.sub(r'<style id="kai-pg">.*?</style>\n?', '', t0, flags=re.S)
    if own and 'reader.css' in t:
        nm, sz = build(own, 'pg', re.sub(r'[^0-9A-Za-z]+', '-', rel[:-5]))
        pre = '../' * rel.count('/')
        tag = '<style id="kai-pg">@font-face{font-family:"TW-Kai Pg";src:url("%sassets/fonts/pg/%s") format("woff");font-display:block;unicode-range:%s}</style>\n' % (pre, nm, ur(own))
        t, n = re.subn(r'(<link rel="stylesheet" href="[^"]*reader\.css[^"]*">\n?)', lambda m: m.group(1) + tag, t, count=1)
        if n: pgn += 1; pgtot += sz
    if t != t0: open(f, 'w', encoding='utf-8').write(t)

for sub in ('kai', 'pg'):
    for p in glob.glob(os.path.join(FD, sub, '*.woff')):
        if sub + '/' + os.path.basename(p) not in made: os.remove(p)
old = os.path.join(FD, 'tw-kai.woff')
if os.path.exists(old): os.remove(old)
print(f'全部 {len(allc)} 字；首頁檔 {len(H)} 字、常用字檔 {len(C)} 字，共 {len(faces)} 個檔 {tot // 1024}K；每卷自己的字檔 {pgn} 個，共 {pgtot // 1024}K；沒有新字的 {kept} 個檔照舊')
