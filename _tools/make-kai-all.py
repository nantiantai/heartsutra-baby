import glob, hashlib, os, re, sys
sys.dont_write_bytecode = True
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import kai_subset as K

site, ttf = sys.argv[1], sys.argv[2]
N = 64
FD = os.path.join(site, 'assets', 'fonts', 'all')
JS = os.path.join(site, 'assets', 'kaiall.js')
raw = open(ttf, 'rb').read()
src = hashlib.sha1(raw).hexdigest()[:12]

if os.path.exists(JS):
    old = open(JS, encoding='utf-8').read()
    m = re.search(r"var H = '([0-9a-f]*)'", old)
    if ("var F = '%s'" % src) in old and m and all(os.path.exists(os.path.join(FD, m.group(1)[i:i + 8] + '.woff')) for i in range(0, len(m.group(1)), 8)):
        print('全字庫楷體備用字檔不用重做（%d 塊）' % (len(m.group(1)) // 8))
        sys.exit(0)

cm = K.cmap_map(K.tables(raw)['cmap'])
cps = sorted(u for u in cm if u >= 0x80 and not 0xD800 <= u <= 0xDFFF)
parts = [cps[k:k + N] for k in range(0, len(cps), N)]
os.makedirs(FD, exist_ok=True)
hs, made, tot = [], set(), 0
for p in parts:
    out, _, _ = K.subset(ttf, set(p))
    w, _ = K.to_woff(out)
    h = hashlib.sha1(w).hexdigest()[:8]
    while h in made:
        h = hashlib.sha1((h + 'x').encode()).hexdigest()[:8]
    made.add(h); hs.append(h); tot += len(w)
    f = os.path.join(FD, h + '.woff')
    if not os.path.exists(f) or open(f, 'rb').read() != w:
        open(f, 'wb').write(w)
for f in glob.glob(os.path.join(FD, '*.woff')):
    if os.path.basename(f)[:-5] not in made:
        os.remove(f)

def b36(n):
    s = ''
    while True:
        n, r = divmod(n, 36); s = '0123456789abcdefghijklmnopqrstuvwxyz'[r] + s
        if not n: return s

js = """(function () {
  if (window.XJKA) return;
  var me = document.currentScript && document.currentScript.src;
  if (!me || typeof FontFace === 'undefined' || !document.fonts) return;
  var F = '%s';
  var B = new URL('fonts/all/', me).href;
  var S = '%s'.split(',').map(function (x) { return parseInt(x, 36); });
  var H = '%s';
  var Z = %d;
  var done = {};
  var end = function (i) { return i + 1 < S.length ? S[i + 1] - 1 : Z; };
  var find = function (u) {
    var lo = 0, hi = S.length - 1;
    if (u < S[0] || u > Z) return -1;
    while (lo < hi) { var mid = (lo + hi + 1) >> 1; if (S[mid] <= u) lo = mid; else hi = mid - 1; }
    return lo;
  };
  window.XJKA = { need: function (cs) {
    cs.forEach(function (c) {
      var i = find(c.codePointAt(0));
      if (i < 0 || done[i]) return;
      done[i] = 1;
      try {
        var f = new FontFace('TW-Kai All', 'url("' + B + H.substr(i * 8, 8) + '.woff") format("woff")', { unicodeRange: 'U+' + S[i].toString(16) + '-' + end(i).toString(16), display: 'swap' });
        document.fonts.add(f);
        f.load().catch(function () {});
      } catch (e) {}
    });
  } };
})();
""" % (src, ','.join(b36(p[0]) for p in parts), ''.join(hs), cps[-1])
open(JS, 'w', encoding='utf-8').write(js)
print('全字庫楷體備用字檔：%d 字分 %d 塊，共 %dK（只在畫面出現網站字檔沒有的字時才下載那一塊）' % (len(cps), len(parts), tot // 1024))
