import datetime, difflib, hashlib, json, pathlib, re, subprocess, sys, unicodedata

TOOLS = pathlib.Path(__file__).resolve().parent
VALUED = ('--only', '--site', '--out')
argv, opt, args = sys.argv[1:], {}, []
while argv:
    a = argv.pop(0)
    if a in VALUED:
        if not argv:
            sys.exit(f'{a} 後面要接內容')
        opt[a] = argv.pop(0)
    elif a.startswith('--'):
        opt[a] = True
    else:
        args.append(a)
unknown = set(opt) - {'--only', '--site', '--out', '--try', '--no-finish'}
if unknown:
    sys.exit('不認得這個選項：' + '、'.join(sorted(unknown)))
TRY = '--try' in opt
site = pathlib.Path(opt.get('--site', TOOLS.parent)).resolve()
if not (site / 'index.html').exists() or not (site / 'assets/reader.js').exists():
    sys.exit(f'找不到網站：{site}')
TOOLS = site / '_tools'
only = set(opt['--only'].split(',')) if '--only' in opt else None
sys.path.insert(0, str(TOOLS))
import bio
import lis
raw = pathlib.Path(args[0]).read_text(encoding='utf-8-sig') if args else sys.stdin.read()

DATA = re.compile(r'(<script id="data"[^>]*>)(.*?)(</script>)', re.S)
CAT = re.compile(r'(<script id="catalog"[^>]*>)(.*?)(</script>)', re.S)
MKS = '①②③④⑤⑥⑦⑧⑨⑩⑪⑫⑬⑭⑮⑯⑰⑱⑲⑳㉑㉒㉓㉔㉕㉖㉗㉘㉙㉚㉛㉜㉝㉞㉟㊱㊲㊳㊴㊵㊶㊷㊸㊹㊺㊻㊼㊽㊾㊿'
OPEN = '「『（《〈【［'
CLOSE = '」』）》〉】］'
dumps = lambda o: json.dumps(o, ensure_ascii=False, separators=(',', ':'))
vis = lambda s: ''.join(s.split())
today = datetime.datetime.now(datetime.timezone(datetime.timedelta(hours=8))).strftime('%Y-%m-%d %H:%M')

recheck = {}
changed, later, kept, look, log, times = [], [], [], [], [], []


class Page:
    def __init__(self, rel):
        self.rel = rel
        self.html = (site / rel).read_text(encoding='utf-8')
        m = DATA.search(self.html)
        self.d = json.loads(m.group(2)) if m else None
        self.dirty = False
        if self.d is None:
            return
        d = self.d
        self.dir = rel.split('/')[0]
        self.book = bool(d.get('book'))
        self.name = d.get('series', '') + ' ' + (f'第{d["vol"]}卷' if isinstance(d.get('vol'), int) else str(d.get('volName') or d.get('vol') or ''))
        self.mk = {t[0] for t in d.get('notes') or [] if t[:1] in MKS and t[:1]}
        self.index()

    def index(self):
        self.at, self.items = [], []
        for bi, b in enumerate(self.d['blocks']):
            if b['t'] == 'text':
                for k in (0, 1):
                    self.items.append({'b': b, 'ref': b['ref'], 'kind': 'ref', 'k': k, 'seg0': None})
                continue
            if 'segs' in b:
                parts = [(b, 'segs')]
            elif 'items' in b:
                parts = [(it, 'segs' if 'segs' in it else 'text') for it in b['items'] if 'segs' in it or it.get('k') == 'tbl']
            else:
                parts = []
            for it, key in parts:
                if b['t'] == 'ben':
                    self.items.append({'b': b, 'ref': b.get('ref') or ['', ''], 'kind': key, 'it': it, 'seg0': len(self.at)})
                for q in range(len(it['segs']) if key == 'segs' else 1):
                    self.at.append((it, key, q, bi, b['t']))
            if b['t'] == 'ben' and b.get('ref'):
                for k in (0, 1):
                    self.items.append({'b': b, 'ref': b['ref'], 'kind': 'ref', 'k': k, 'seg0': None})

    def get(self, i):
        it, key, q = self.at[i][:3]
        return it['segs'][q] if key == 'segs' else it['text']

    def put(self, i, s):
        it, key, q = self.at[i][:3]
        if key == 'segs':
            it['segs'][q] = s
        else:
            it['text'] = s
        self.dirty = True

    def item_of(self, i):
        for x in self.items:
            if x['seg0'] is not None and x['seg0'] <= i < x['seg0'] + (len(x['it']['segs']) if x['kind'] == 'segs' else 1):
                return x

    def item_text(self, x):
        if x['kind'] == 'ref':
            return x['b']['ref'][x['k']].split('｜')[0]
        return self.bare(''.join(x['it']['segs']) if x['kind'] == 'segs' else x['it']['text'])

    def bare(self, s):
        return ''.join(c for c in s if c not in self.mk)

    def splice(self, x, p, n, b):
        if x['kind'] == 'ref':
            head, tail = (x['b']['ref'][x['k']].split('｜', 1) + [None])[:2]
            lst = [head]
        elif x['kind'] == 'text':
            lst = [x['it']['text']]
        else:
            lst = x['it']['segs']
        pos = [(s, c) for s, t in enumerate(lst) for c, ch in enumerate(t) if not ch.isspace() and ch not in self.mk]
        if n:
            s0, c0 = pos[p]
        elif p == 0:
            s0, c0 = pos[0]
        elif p < len(pos) and b[:1] in OPEN:
            s0, c0 = pos[p]
        else:
            s0, c0 = pos[p - 1][0], pos[p - 1][1] + 1
        out = [list(t) for t in lst]
        for s, c in pos[p:p + n]:
            out[s][c] = ''
        if n:
            out[s0][c0] = b
        else:
            out[s0].insert(c0, b)
        new = [''.join(t) for t in out]
        if x['kind'] == 'ref':
            x['b']['ref'][x['k']] = new[0] + ('｜' + tail if tail is not None else '')
        elif x['kind'] == 'text':
            x['it']['text'] = new[0]
        else:
            x['it']['segs'][:] = new
        self.dirty = True
        return s0 + (x['seg0'] or 0) if x['kind'] != 'ref' else None

    def write(self):
        m = DATA.search(self.html)
        body = dumps(self.d)
        if '<\\/' in m.group(2):
            body = body.replace('</', '<\\/')
        html = self.html[:m.start(2)] + body + self.html[m.end(2):]
        (site / self.rel).write_text(html, encoding='utf-8')


pages = {}


def page(rel):
    if rel not in pages:
        pages[rel] = Page(rel)
    return pages[rel]


all_rel = sorted(p.relative_to(site).as_posix() for p in site.glob('*/*.html') if not p.parent.name.startswith(('_', '.')))
for r in all_rel:
    page(r)
live = [p for p in pages.values() if p.d]
by_video = {p.d['video']: p for p in live if p.d.get('video')}


def short(s, n=26):
    s = vis(s)
    return s if len(s) <= n else s[:n] + '…'


def pg(ref):
    a = re.search(r'(\d+)頁\s*(\d+)行', ref[0])
    b = re.search(r'(\d+)頁\s*(\d+)行', ref[1])
    return (int(a.group(1)), int(b.group(1))) if a and b else None


GUESS = {}


def pages_of(x):
    r = pg(x['ref'])
    return r or GUESS.get(id(x['b']))


def refname(ref):
    r = pg(ref)
    return '' if not r else (f'課本{r[0]}頁' if r[0] == r[1] else f'課本{r[0]}–{r[1]}頁')


def guess():
    known = [(pg(x['ref']), vis(P.item_text(x))) for P in live for x in P.items if x['kind'] != 'ref' and pg(x['ref'])]
    for P in live:
        for x in P.items:
            if x['kind'] == 'ref' or pg(x['ref']):
                continue
            t = vis(P.item_text(x))
            for k in range(0, max(1, len(t) - 14), 7):
                r = [q for q, u in known if len(t) >= 8 and t[k:k + 14] in u]
                if r:
                    old = GUESS.get(id(x['b']), r[0])
                    GUESS[id(x['b'])] = (min(old[0], r[0][0]), max(old[1], r[0][1]))


guess()


def ops(o, n, both=False):
    out = []
    for t, p, q, r, u in difflib.SequenceMatcher(None, o, n, autojunk=False).get_opcodes():
        if t == 'equal':
            continue
        if out and p - out[-1][1] <= 1:
            out[-1][1], out[-1][3] = q, u
        else:
            out.append([p, q, r, u])
    if both:
        return [(o[max(0, p - 40):p], n[max(0, r - 40):r], o[p:q], n[r:u], o[q:q + 40], n[u:u + 40]) for p, q, r, u in out]
    return [(n[max(0, r - 40):r], o[p:q], n[r:u], o[q:q + 40]) for p, q, r, u in out]


def suffix(a, b):
    k = 0
    while k < len(a) and k < len(b) and a[-1 - k] == b[-1 - k]:
        k += 1
    return k


def prefix(a, b):
    k = 0
    while k < len(a) and k < len(b) and a[k] == b[k]:
        k += 1
    return k


def sort(c):
    return 1 if c in OPEN + CLOSE else 0 if unicodedata.category(c)[0] in 'LNM' else 2


def atoms(o, n):
    G = []
    for t, p, q, r, u in difflib.SequenceMatcher(None, o, n, autojunk=False).get_opcodes():
        if t == 'equal':
            continue
        if G and p - G[-1][1] <= 12:
            G[-1][1], G[-1][3] = q, u
        else:
            G.append([p, q, r, u])
    out = []
    for p, q, r, u in G:
        a, b = o[p:q], n[r:u]
        w, h = len(a) + 1, len(b) + 1
        C = [[0] * h for _ in range(w)]
        for i in range(w - 1, -1, -1):
            for j in range(h - 1, -1, -1):
                c = []
                if i < w - 1:
                    c.append(C[i + 1][j] + 1)
                if j < h - 1:
                    c.append(C[i][j + 1] + 1)
                if i < w - 1 and j < h - 1 and sort(a[i]) == sort(b[j]):
                    c.append(C[i + 1][j + 1] + (a[i] != b[j]))
                C[i][j] = min(c) if c else 0
        i = j = 0
        g = []
        while i < w - 1 or j < h - 1:
            if i < w - 1 and j < h - 1 and sort(a[i]) == sort(b[j]) and C[i][j] == C[i + 1][j + 1] + (a[i] != b[j]):
                if a[i] != b[j]:
                    g.append([p + i, a[i], b[j], True])
                else:
                    g.append(None)
                i, j = i + 1, j + 1
            elif i < w - 1 and C[i][j] == C[i + 1][j] + 1:
                g.append([p + i, a[i], '', False])
                i += 1
            else:
                g.append([p + i, '', b[j], False])
                j += 1
        for k in (0, 2):
            run = []
            for e in g + [None]:
                if e is None:
                    if any(x[3] for x in run):
                        for x in run:
                            x[3] = True
                    run = []
                elif sort(e[1] or e[2]) == k:
                    run.append(e)
        D = []
        for e, f in zip([None] + g, g):
            if f and not f[3]:
                if e and not e[3] and bool(e[1]) == bool(f[1]) and sort(e[1] or e[2]) == sort(f[1] or f[2]):
                    D[-1].append(f)
                else:
                    D.append([f])
        for x in D:
            for y in D:
                if x[0][1] and y[0][2] and not x[0][3] and not y[0][3] and [e[1] for e in x] == [e[2] for e in y]:
                    if sort(x[0][1]) == 0 or all(sort(c) for c in o[min(x[0][0], y[0][0]):max(x[-1][0], y[-1][0])]):
                        for e in x + y:
                            e[3] = True
        out += [e for e in g if e]
    return out


def swapped(o, n):
    out, i = [], 0
    for p, a, b, y in atoms(o, n):
        out += [o[i:p], b if y else a]
        i = p + len(a)
    return ''.join(out) + o[i:]


def swaps(o, n):
    return any(e[3] for e in atoms(o, n))


CTX = 6


def find(T, pre, mid, post):
    hits = []
    starts = range(len(T) + 1) if not mid else [m.start() for m in re.finditer('(?=' + re.escape(mid) + ')', T)]
    for p in starts:
        L, R = suffix(pre, T[:p]), prefix(post, T[p + len(mid):])
        cutL = L == p or T[:p - L].endswith('……') or L == len(pre)
        cutR = p + len(mid) + R == len(T) or T[p + len(mid) + R:].startswith('……') or R == len(post)
        if (L >= CTX or cutL) and (R >= CTX or cutR) and L + len(mid) + R >= 8 and L + R >= 5:
            hits.append((p, L + R))
    if len(hits) > 1:
        best = max(h[1] for h in hits)
        top = [h for h in hits if h[1] == best]
        if len(top) == 1 and best >= 2 * CTX and all(h[1] < best - 4 for h in hits if h != top[0]):
            hits = top
    return [h[0] for h in hits]


def near(T, pre, post, n):
    if len(pre) < CTX or len(post) < CTX:
        return None
    i = T.find(pre[-CTX:])
    while i >= 0:
        j = T.find(post[:CTX], i + CTX)
        if 0 <= j - i - CTX <= n + 8:
            return T[i + CTX:j]
        i = T.find(pre[-CTX:], i + 1)
    return None


pf = TOOLS / '課文保護.json'
PROTECT = json.loads(pf.read_text(encoding='utf-8')) if pf.exists() else []


def guarded(T, p, n):
    for g in PROTECT:
        w = g['w']
        k = T.find(g.get('p', '') + w + g.get('q', ''))
        while k >= 0:
            a = k + len(g.get('p', ''))
            z = a + len(w)
            if (p < z and p + n > a) or (n == 0 and a <= p <= z) or (not w and p <= a <= p + n):
                return g
            k = T.find(g.get('p', '') + w + g.get('q', ''), k + 1)
    return None


def note(pageobj, i, old, new, kind, ref='', pre='', post='', first=''):
    e = {'d': today, 'p': pageobj.rel, 'i': i, 'k': kind, 'pre': pre[-20:], 'old': old, 'new': new, 'post': post[:20]}
    if ref:
        e['ref'] = ref
    if first:
        e['from'] = first
    log.append(e)


def show(pre, a, b, post):
    return f'「{pre[-8:]}【{a or "（空）"}→{b or "（刪掉）"}】{post[:8]}」'


def unsure(P, y, pres, b, posts, line):
    look.append(line)
    recheck.setdefault(line, []).append((P, y, pres, b, posts))


def full(P):
    return P.dir == '46' or P.book


def plain(s):
    return ''.join(c for c in s if sort(c) == 0)


def locate(T, pre, a, post):
    at = [k for k, c in enumerate(T) if sort(c) == 0]
    t, W, z = plain(T), pre + a + post, len(pre)
    best, seen = (0, 0, 0), set()
    for g in range(len(W) - 1):
        k = t.find(W[g:g + 2])
        while k >= 0:
            seen.add(max(0, k - g - 4))
            k = t.find(W[g:g + 2], k + 1)
    for u in sorted(seen):
        M = [m for m in difflib.SequenceMatcher(None, W, t[u:u + len(W) + 8], autojunk=False).get_matching_blocks() if m.size > 1 or m.size and m.a <= z < m.a + m.size + 1]
        n = sum(m.size for m in M) / len(W)
        if n <= best[0]:
            continue
        L = [u + m.b + min(m.size, z - m.a) for m in M if m.a < z]
        R = [u + m.b + max(0, z + len(a) - m.a) for m in M if m.a + m.size > z + len(a)]
        lo = L[-1] if L else max(0, R[0] - len(a)) if R else u
        hi = R[0] if R else min(len(t), lo + len(a))
        if lo <= hi:
            best = (n, at[lo] if lo < len(at) else len(T), at[hi - 1] + 1 if hi > lo else at[lo] if lo < len(at) else len(T))
    return best


def missed(pr, pre, pre0, a, b, post, done, fixed, listed):
    o, n = plain(a), plain(b)
    if o == n:
        return
    tail = plain(post.split('……')[0])[:10]
    heads = list(dict.fromkeys(plain(u.split('……')[-1])[-10:] for u in (pre, pre0)))
    size = len(heads[0] + o + tail)
    team = [P for P in live if full(P) and (only is None or P.dir in only)]
    seen = any(P.name in fixed | listed for P in team if P.book)
    best = (0,)

    def tell(P, y, T, lo, hi):
        where = f'{P.name}（{refname(y["ref"])}）'
        if plain(T[lo:hi]) == n:
            done.append((where, '已經是新的字', show(pre, a, b, post)))
        else:
            unsure(P, y, (pre, pre0), b, (post, post), (where, f'前後的字不一樣，沒有改，那邊現在寫的是「{T[max(0, lo - 10):hi + 10]}」', show(pre, a, b, post)))

    for P in team:
        if P.name in listed:
            continue
        for y in P.items:
            q = pages_of(y)
            if y['kind'] == 'ref' or pr and not (q and q[0] <= pr[1] and pr[0] <= q[1]) or not pr and not P.book:
                continue
            T = vis(P.item_text(y))
            h = max(locate(T, u, o, tail) for u in heads)
            if P.book and h[0] > best[0]:
                best = h + (P, y, T)
            if h[0] >= 0.7 and (P.name not in fixed or h[0] >= 0.9 and size > 9 and plain(T[h[1]:h[2]]) == o):
                seen = seen or P.book
                tell(P, y, T, h[1], h[2])
    if not seen and team and (only is None or 'yaoshi' in only):
        if best[0] >= 0.5:
            tell(best[3], best[4], best[5], best[1], best[2])
        else:
            look.append((f'《心經要釋》（課本{pr[0]}–{pr[1]}頁）' if pr else '《心經要釋》', '找不到同一句，沒有改，可能在標題或表格裡，請看一下', show(pre, a, b, post)))


def quoted(pr, pre, pre0, a, b, post, listed):
    o = plain(a)
    if not o or o == plain(b) or not pr:
        return
    tail = plain(post.split('……')[0])[:10]
    heads = list(dict.fromkeys(plain(u.split('……')[-1])[-10:] for u in (pre, pre0)))
    for P in live:
        if P.dir != '70' or only is not None and P.dir not in only:
            continue
        for y in P.items:
            q = pages_of(y)
            where = f'{P.name}（{refname(y["ref"])}）起訖句'
            if y['kind'] != 'ref' or not q or q[0] > pr[1] or pr[0] > q[1] or where.removesuffix('起訖句') in listed:
                continue
            T = vis(P.item_text(y))
            at = 0
            for t in T.split('……'):
                k = [i for i, c in enumerate(t) if sort(c) == 0]
                w, best = plain(t), (0,)
                for u in heads:
                    for m in re.finditer('(?=' + re.escape(o) + ')', w):
                        z = m.start()
                        L, R = suffix(u, w[:z]), prefix(tail, w[z + len(o):])
                        if (L > 2 or L in (z, len(u))) and (R > 2 or R in (len(w) - z - len(o), len(tail))) and L + len(o) + R > 4:
                            best = max(best, (L + R, k[z], k[z + len(o) - 1] + 1))
                    h = locate(t, u, o, tail)
                    if h[0] >= 0.7 and plain(t[h[1]:h[2]]) == o:
                        best = max(best, (1, h[1], h[2]))
                if best[0]:
                    lo, hi = at + best[1], at + best[2]
                    unsure(P, y, (pre, pre0), b, (post, post), (where, f'沒有跟著改，那邊現在寫的是「{T[max(0, lo - 10):hi + 10]}」', show(pre, a, b, post)))
                at += len(t) + 2


def spread(src, x, before, after, done):
    pr = pages_of(x)
    word = swapped(before, after)
    every = ops(before, after, True)
    for whole, (pre0, pre, a, b, post, post2) in [(True, e) for e in every] + [(False, e) for e in ops(before, word, True)]:
        rows = [len(L) for L in (done, kept, look)]
        for P in live:
            if P.dir != src.dir and only is not None and P.dir not in only:
                continue
            for y in P.items:
                if P is src and y is x or whole != (full(src) and full(P) or P is src and y['kind'] == 'ref'):
                    continue
                r = pages_of(y)
                over = bool(pr and r and r[0] <= pr[1] and pr[0] <= r[1])
                T = vis(P.item_text(y))
                hit = nh = []
                for u in dict.fromkeys((pre, pre0)):
                    hit = hit or (find(T, u, a, post) if a or over else [])
                    nh = nh or find(T, u, b, post) or (find(T, u, b, post2) if not hit else [])
                where = f'{P.name}（{refname(y["ref"])}）'
                if nh and not (a and hit and len(a) > len(b)):
                    if over and y['kind'] != 'ref':
                        done.append((where, '已經是新的字', show(pre, a, b, post)))
                    continue
                if not over:
                    if hit and y['kind'] != 'ref' and len(a) + len(pre) + len(post) > 12:
                        unsure(P, y, (pre, pre0), b, (post, post2), (where, '別的頁也有同樣的句子，沒有改', show(pre, a, b, post)))
                    continue
                if len(hit) == 1:
                    p = hit[0]
                    if not a and b and all(c in CLOSE for c in b) and (p == 0 or T[:p].endswith('……')):
                        continue
                    g = guarded(T, p, len(a)) if P.book else None
                    if g:
                        kept.append((where, g.get('t', '保護的字'), show(pre, a, b, post)))
                        continue
                    i = P.splice(y, p, len(a), b)
                    if y['kind'] == 'ref':
                        note(P, None, a, b, '起訖句', refname(y['ref']), T[:p], T[p + len(a):] + vis(y['ref'][y['k']].split('｜')[-1]), src.rel)
                        if y['b']['t'] == 'text':
                            done.append((where, '一起改好', show(T[:p], a, b, T[p + len(a):])))
                    else:
                        note(P, i, a, b, '本文', refname(y['ref']), T[:p], T[p + len(a):], src.rel)
                        done.append((where, '一起改好', show(T[:p], a, b, T[p + len(a):])))
                elif len(hit) > 1:
                    if y['kind'] == 'ref' and not swaps(a, b):
                        continue
                    unsure(P, y, (pre, pre0), b, (post, post2), (where, f'同一段裡有{len(hit)}個地方一樣，不知道是哪一個', show(pre, a, b, post)))
                elif y['kind'] != 'ref':
                    w = near(T, pre, post, len(a))
                    if w is None:
                        w = near(T, pre0, post, len(a))
                    if w is None and full(P) and full(src):
                        if (len(pre0[-36:-16]) >= 12 and pre0[-36:-16] in T) or (len(post[16:36]) >= 12 and post[16:36] in T):
                            unsure(P, y, (pre, pre0), b, (post, post2), (where, '前後的字不一樣，找不到確定的位置，沒有改', show(pre, a, b, post)))
                    if w is not None and not full(P) and not (swaps(w, a) and swaps(w, b)):
                        continue
                    if w is not None:
                        if P.book and guarded(T, T.find(w + post[:CTX]), len(w)):
                            kept.append((where, f'那邊原本的字不一樣，寫的是「{w}」，沒有改', show(pre, a, b, post)))
                        else:
                            unsure(P, y, (pre, pre0), b, (post, post2), (where, f'那邊原本的字不一樣，寫的是「{w}」，沒有改', show(pre, a, b, post)))
        if not whole:
            quoted(pr, pre, pre0, a, b, post, {t[0] for t in look[rows[2]:] if not t[1].startswith('別的頁')})
        if not whole and not full(src):
            name = lambda L: {t[0].rsplit('（', 1)[0] for t in L if not t[1].startswith('別的頁')}
            missed(pr, pre, pre0, a, b, post, done, name(done[rows[0]:]), name(kept[rows[1]:] + look[rows[2]:]))
        for P in live:
            if only is not None and P.dir not in only:
                continue
            if whole != (full(src) and full(P)):
                continue
            for n, t in enumerate(P.d.get('notes') or []):
                if '要釋' in t and a and find(vis(t), pre, a, post):
                    look.append((f'{P.name} 附註{MKS[n]}', '附註引用了這一句，沒有改', show(pre, a, b, post)))


def edit(P, pairs, label):
    ok, again, miss, same = {}, {}, 0, 0
    what = '生平' if P.d.get('bio') else '講解'
    N = len(P.at)
    for i, (old, new) in sorted(pairs.items()):
        if not 0 <= i < N:
            miss += 1
            look.append((P.name, f'第{i}段不存在（網頁可能重新上傳過）', show('', old, new, '')))
        elif P.get(i) == old:
            ok[i] = new
        elif P.get(i) == new:
            same += 1
            again[i] = old
        else:
            miss += 1
            look.append((P.name, f'網頁上這一段現在是「{short(P.get(i))}」，跟複製的原文不同，沒有改', show('', old, new, '')))
    runs, items = [], {}
    for i in sorted(ok):
        bt = P.at[i][4]
        if bt == 'ben':
            x = P.item_of(i)
            items.setdefault(id(x), (x, vis(P.item_text(x)), []))[2].append(i)
        elif runs and runs[-1][-1] == i - 1:
            runs[-1].append(i)
        else:
            runs.append([i])
    for r in runs:
        lo, hi = max(0, r[0] - 6), min(N, r[-1] + 7)
        pre, post = ''.join(P.get(k) for k in range(lo, r[0])), ''.join(P.get(k) for k in range(r[-1] + 1, hi))
        o, n = ''.join(P.get(k) for k in r), ''.join(ok[k] for k in r)
        for a, b, c, e in ops(vis(o), vis(n)):
            note(P, r[0], b, c, what, '', vis(pre) + a, e + vis(post))
        for k in r:
            P.put(k, ok[k])
        changed.append((P.name, f'{what} 第{r[0]}段', [show(vis(pre) + a, b, c, e + vis(post)) for a, b, c, e in ops(vis(o), vis(n))] or ['只是把字移到前後句'], []))
    jobs = []
    for x, before, ks in items.values():
        for k in ks:
            P.put(k, ok[k])
        after = vis(P.item_text(x))
        done = []
        for a, b, c, e in ops(before, after):
            note(P, ks[0], b, c, '本文', refname(x['ref']), a, e)
        changed.append((P.name, f'本文（{refname(x["ref"])}）', [show(a, b, c, e) for a, b, c, e in ops(before, after)] or ['字沒有變，只動了空格，或把字移到前後句'], done))
        jobs.append((x, before, after, done))
    past = {}
    for i in again:
        if P.at[i][4] == 'ben':
            x = P.item_of(i)
            if id(x) not in items:
                past.setdefault(id(x), (x, []))[1].append(i)
    for x, ks in past.values():
        n = len(x['it']['segs']) if x['kind'] == 'segs' else 1
        before = vis(P.bare(''.join(again.get(k, P.get(k)) for k in range(x['seg0'], x['seg0'] + n))))
        done = []
        later.append((P.name, f'本文（{refname(x["ref"])}）', ['先前已經改好，再對一次其他地方'], done))
        jobs.append((x, before, vis(P.item_text(x)), done))
    return jobs, miss, same


def structure(P, o):
    d, N = P.d, len(P.at)
    bl = d['blocks']
    out = []
    pm = {int(k) for k in o.get('pm') or []}
    ps = {int(k) for k in o.get('ps') or []}
    did = [0, 0]
    k = 0
    for bi, b in enumerate(bl):
        n = sum(1 for a in P.at if a[3] == bi) if (pm or ps) else 0
        if b['t'] == 'p' and n:
            cuts = [q for q in range(1, n) if k + q in ps]
            parts, z = [], 0
            for c in cuts + [n]:
                parts.append(dict(b, segs=b['segs'][z:c]))
                z = c
            did[1] += len(cuts)
            if k in pm and k not in ps and out and out[-1]['t'] == 'p':
                out[-1] = dict(out[-1], segs=out[-1]['segs'] + parts[0]['segs'])
                parts = parts[1:]
                did[0] += 1
            out += parts
        else:
            out.append(b)
        k += n
    if any(did):
        d['blocks'] = out
        P.index()
        P.dirty = True
        times.append(f'{P.name}：合併段落 {did[0]} 處，分段 {did[1]} 處')


def timing(P, o):
    d, N = P.d, len(P.at)
    a = {int(k): float(v) for k, v in (o.get('a') or {}).items() if 0 <= int(k) < N}
    j = sorted({int(k) for k in o.get('j') or [] if 0 < int(k) < N})
    x = sorted({int(k) for k in o.get('x') or [] if 0 <= int(k) < N})
    old = {int(k): v for k, v in (d.get('sync') or {}).items()}
    js, xs, msg = set(j), set(x), []
    lost = [k for k in old if k not in a and k not in js and k not in xs]
    new = {k: (int(v) if v == int(v) else v) for k, v in a.items()}
    for k in lost:
        new[k] = old[k]
    diff = sum(1 for k in new if old.get(k) != new[k]) + sum(1 for k in old if k not in new)
    if diff:
        d['sync'] = {str(k): new[k] for k in sorted(new)}
        msg.append(f'句子時間 {len(old)} → {len(new)} 個')
    if 'j' in o and j != sorted(d.get('joins') or []):
        msg.append(f'併句 {len(d.get("joins") or [])} → {len(j)}')
        d['joins'] = j
    if x != sorted(d.get('excl') or []) and ('x' in o or d.get('excl')):
        msg.append(f'不放逐字幕 {len(d.get("excl") or [])} → {len(x)}')
        if x or 'excl' in d:
            d['excl'] = x
    if lost:
        msg.append(f'網頁上有 {len(lost)} 個時間點不在這次複製的內容裡，保留網頁的（要刪請說）')
    if msg:
        P.dirty = P.dirty or diff > 0 or len(msg) > (1 if lost else 0)
        times.append(f'{P.name}：' + '，'.join(msg))


def notes(P, n):
    d = P.d
    cur = {}
    for i, t in enumerate(d.get('notes') or []):
        m = re.match(r'^([' + MKS + r'])\s*[：:]\s*(.*)$', t, re.S)
        cur[m.group(1) if m else MKS[i]] = m.group(2) if m else t
    want = dict(cur)
    want.update({k: v for k, v in (n or {}).items() if k in MKS and isinstance(v, str) and v.strip()})
    if not want:
        return
    order = []
    for i in range(len(P.at)):
        for c in P.get(i):
            if c in want and c not in order:
                order.append(c)
    other = {c for i in range(len(P.at)) for c in P.get(i) if c in MKS and c not in want}
    ren = {c: MKS[k] for k, c in enumerate(order)}
    if other & set(ren.values()):
        ren = {c: c for c in order}
    out = [f'{ren[c]}：{want[c]}' for c in order]
    if out == (d.get('notes') or []):
        return
    if any(k != v for k, v in ren.items()):
        for i in range(len(P.at)):
            s = P.get(i)
            t = ''.join(ren.get(c, c) for c in s)
            if s != t:
                P.put(i, t)
    d['notes'] = out
    P.mk |= set(ren.values())
    if d.get('nu'):
        d['nu'] = {ren[c]: d['nu'][c] for c in order if c in d['nu']}
    P.dirty = True
    times.append(f'{P.name}：附註 {len(cur)} → {len(out)} 則')
    for c in order:
        if cur.get(c) != want[c]:
            log.append({'d': today, 'p': P.rel, 'i': next(i for i in range(len(P.at)) if ren[c] in P.get(i)), 'k': '附註', 'old': cur.get(c, ''), 'new': want[c], 'mark': ren[c]})
    for c in cur:
        if c not in order:
            log.append({'d': today, 'p': P.rel, 'i': None, 'k': '附註', 'old': cur[c], 'new': '', 'mark': c})


def hears(P, l):
    S, cur, did = [P.get(i) for i in range(len(P.at))], [dict(e) for e in P.d.get('lis') or []], [0, 0, 0]
    for k, o in sorted((l or {}).items(), key=lambda x: int(x[0])):
        if not isinstance(o, dict) or not o.get('x') and not str(o.get('b') or '').strip():
            continue
        q = lis.find(S, o)
        if not q:
            look.append((P.name, '「另一種聽解」對不到課文，沒有改', f'課文「{short(o.get("a") or "")}」，另一種「{short(o.get("b") or "（刪除）")}」'))
            continue
        was = next((e for e in cur if e['i'] == q[0]), None)
        now = None if o.get('x') else lis.entry(q, S, o)
        if was == now or was and now and (was['b'], was.get('t')) == (now['b'], now.get('t')):
            continue
        cur = [e for e in cur if e is not was] + ([now] if now else [])
        did[0 if not was else 1 if now else 2] += 1
        log.append({'d': today, 'p': P.rel, 'i': q[0], 'k': '聽解', 'pre': vis(''.join(S[q[0]:q[1] + 1])), 'old': was['b'] if was else '', 'new': now['b'] if now else '', 'post': ''})
    if any(did):
        P.d['lis'] = sorted(cur, key=lambda e: e['i'])
        if not cur:
            P.d.pop('lis')
        P.heard = P.dirty = True
        times.append(f'{P.name}：另一種聽解 加 {did[0]} 則、改 {did[1]} 則、刪 {did[2]} 則')


def refs(P, r):
    bs = [b for b in P.d['blocks'] if b['t'] in ('text', 'ben')]
    n = 0
    for k, v in (r or {}).items():
        i = int(k) - 1
        if not (0 <= i < len(bs)) or not isinstance(v, list) or len(v) != 4 or not all(isinstance(q, int) and 0 < q < 10000 for q in v):
            look.append((P.name, '本文頁碼行號', f'第{k}段的資料不對，沒有改'))
            continue
        for h in (0, 1):
            t = re.sub(r'\d+頁(\s*)\d+行', lambda m: f'{v[h * 2]:02d}頁{m.group(1)}{v[h * 2 + 1]:02d}行', bs[i]['ref'][h], count=1)
            if t != bs[i]['ref'][h]:
                bs[i]['ref'][h] = t
                n += 1
    if n:
        P.dirty = True
        times.append(f'{P.name}：本文頁碼行號改了 {n} 處')


def inputs(text):
    dec, i, out = json.JSONDecoder(), 0, []
    text = text.replace('\u00a0', ' ')
    while True:
        m = re.search(r'[\[{]', text[i:])
        if not m:
            return out
        i += m.start()
        try:
            o, e = dec.raw_decode(text, i)
        except ValueError:
            i += 1
            continue
        if isinstance(o, dict) and 'v' in o and 'a' in o:
            out.append(o)
            i = e
        elif isinstance(o, dict) and isinstance(o.get('changes'), list):
            out += o['changes']
            i = e
        elif isinstance(o, list) and o and all(isinstance(q, dict) and 'old' in q for q in o):
            out += o
            i = e
        else:
            i += 1


found = inputs(raw)
if not found:
    sys.exit('貼上的內容裡沒有校正資料。請在校對模式按「匯出」再按「複製」，把整段貼上（開頭是 {"v":）。')

cards = {}
idx0 = (site / 'index.html').read_text(encoding='utf-8')
for a, b, n in bio.TWIN:
    c = bio.card(idx0, a)
    if a in pages and c:
        cards[a] = bio.intro(pages[a].d, idx0[c[0]:c[1]])

work = []
listed = {}
for o in found:
    if 'v' in o and 'a' in o:
        P = by_video.get(o['v'])
        if not P:
            look.append(('（找不到卷）', f'影片編號 {o["v"]} 不在網站上', ''))
            continue
        P.mk |= {k for k in o.get('n') or {} if k in MKS}
        jobs, miss, same = edit(P, {int(k): v for k, v in (o.get('t') or {}).items() if isinstance(v, list) and len(v) == 2}, '')
        work.append((P, jobs))
        if same:
            times.append(f'{P.name}：有 {same} 句先前已經改好')
        if miss:
            times.append(f'{P.name}：有 {miss} 句跟網頁對不起來，所以句子時間、併句、分段都先不動，請人看過再處理')
        else:
            timing(P, o)
            refs(P, o.get('r'))
            notes(P, o.get('n'))
            if o.get('pm') or o.get('ps'):
                work[-1] = (P, jobs, o)
        hears(P, o.get('l'))
    else:
        if 'note' in o:
            P = page(o.get('p') or f'{o["series"]}/{int(o["vol"]):02d}.html')
            c, L = MKS[int(o['note']) - 1], P.d.get('notes') or []
            hit = [i for i, t in enumerate(L) if t.startswith(c) and t.count(o['old']) == 1]
            if len(hit) != 1:
                look.append((f'{P.name} 附註{c}', '找不到要改的字，沒有改', show('', o['old'], o['new'], '')))
                continue
            was = L[hit[0]]
            L[hit[0]] = was.replace(o['old'], o['new'])
            P.dirty = True
            log.append({'d': today, 'p': P.rel, 'i': None, 'k': '附註', 'pre': '', 'old': was[2:], 'new': L[hit[0]][2:], 'post': '', 'mark': c})
            changed.append((P.name, f'附註{c}', [show('', o['old'], o['new'], '')], []))
            continue
        rel = o.get('p') or f'{o.get("series", "46")}/{int(o["vol"]):02d}.html'
        listed.setdefault(rel, {})[int(o['seg'])] = (o['old'], o['new'])
for rel, pairs in listed.items():
    jobs, miss, same = edit(page(rel), pairs, '')
    if same:
        times.append(f'{page(rel).name}：有 {same} 處先前已經改好')
    work.append((page(rel), jobs))

for w in work:
    for x, before, after, done in w[1]:
        spread(w[0], x, before, after, done)
look[:] = [x for x in look if not (x in recheck and all(any(find(vis(P.item_text(y)), u, b, v) for u in pres for v in posts) for P, y, pres, b, posts in recheck[x]))]
for w in work:
    if len(w) > 2:
        structure(w[0], w[2])

for a, b, n in bio.TWIN:
    if a not in pages or b not in pages:
        continue
    use = [P for P in (pages[a], pages[b]) if any(w[0] is P for w in work)] or [P for P in (pages[a], pages[b]) if P.dirty]
    if not use:
        continue
    src = use[0]
    dst = pages[b] if src.rel == a else pages[a]
    s, t = bio.cells(src.d), bio.cells(dst.d)
    if [k for k, _, _ in s] != [k for k, _, _ in t] or len(use) > 1 and bio.texts(src.d) != bio.texts(dst.d):
        look.append((n, f'{a} 和 {b} 改得不一樣，兩篇要一字不差，請先看過', ''))
        continue
    done = []
    for (k, x, p), (_, y, q) in zip(s, t):
        new = ''.join(x)
        if ''.join(y) != new:
            for u, o, w, v in bio.retext(y, new):
                note(dst, None, o, w, '生平', '', u, v, src.rel)
                done.append((dst.name, '一起改好', show(u, o, w, v)))
            dst.dirty = True
        if k == '標題':
            for h, P in ((p, src), (q, dst)):
                if h.get('l', new) != new:
                    h['l'], P.dirty = new, True
    if done:
        c = next((c for c in changed if c[0] == src.name), None)
        if not c:
            c = (src.name, '生平', ['先前已經改好，另一篇補上'], [])
            changed.append(c)
        c[3].extend(done)

touched = [P for P in live if P.dirty]
for P in touched:
    for e in P.d.get('lis') or []:
        if 0 <= e['i'] <= e['j'] < len(P.at):
            e['a'] = ''.join(P.get(i) for i in range(e['i'], e['j'] + 1)).strip()
idx = idx0
for a, k in cards.items():
    c = bio.card(idx, a)
    if k:
        idx = idx[:c[0]] + ''.join([s for q, s in bio.texts(pages[a].d) if q == '段落'][:k]) + idx[c[1]:]
cat = json.loads(CAT.search(idx).group(2))


def entries(P, old):
    segs = [P.get(i) for i in range(len(P.at))]
    st = [e[0] for e in old]
    out = []
    for a, z, e in zip(st, st[1:] + [len(segs)], old):
        t = re.sub(r'\s+', ' ', ''.join(segs[a:z])).strip()
        if t:
            out.append([a, t] + e[2:])
    return out


stale = []
for s in cat['series']:
    f = site / 'search' / (s['id'] + '.json')
    if not f.exists():
        continue
    t = f.read_text(encoding='utf-8')
    mine = {P.rel: P for P in touched}
    if any(v['p'] in mine for v in s['vols']):
        j = json.loads(t)
        for v in j['vols']:
            if v['p'] in mine:
                v['s'] = entries(mine[v['p']], v['s'])
        t = dumps(j) + ('\n' if t.endswith('\n') else '')
        if not TRY:
            f.write_text(t, encoding='utf-8')
    sv = hashlib.md5(t.encode('utf-8')).hexdigest()[:8]
    if s.get('sv') != sv:
        stale.append(s['name'])
        s['sv'] = sv
    for v in s['vols']:
        if v['p'] in mine:
            P = mine[v['p']]
            js = set(P.d.get('joins') or [])
            heads = sum(1 for i in range(len(P.at)) if i == 0 or i not in js)
            if 'c' in v:
                v['c'] = round(len(P.d.get('sync') or {}) / heads, 3)

if not TRY and (touched or stale):
    for P in touched:
        auto = P.d.get('auto')
        if auto is not None and len(auto) != len(P.at):
            sys.exit(f'{P.rel}：句數變了（{len(auto)} → {len(P.at)}），停下來，沒有寫入')
    for P in touched:
        P.write()
    heard = {P.rel: P.d.get('lis') or [] for P in touched if P.d.get('lis') or getattr(P, 'heard', False)}
    if heard:
        lis.keep(site, heard)
    m = CAT.search(idx)
    (site / 'index.html').write_text(idx[:m.start(2)] + dumps(cat) + idx[m.end(2):], encoding='utf-8')
    if log:
        with open(TOOLS / '校正紀錄.jsonl', 'a', encoding='utf-8') as fh:
            fh.write(''.join(dumps(e) + '\n' for e in log))

uniq = lambda L: list(dict.fromkeys(L))
for c in later:
    c[3][:] = [d for d in c[3] if d[1] == '一起改好']
changed += [c for c in later if any(d[1] == '一起改好' for d in c[3])]
R = []
R.append(('（試算，沒有改檔）' if TRY else '') + f'改了 {len(changed) - sum(1 for c in changed if c in later)} 段，一起改到其他地方 {sum(1 for c in changed for d in c[3] if d[1] == "一起改好")} 處。')
for name, kind, shows, done in changed:
    R.append(f'\n・{name} {kind}')
    R += ['    ' + s for s in shows]
    R += [f'    → {w} {what} {s}' for w, what, s in uniq(done)]
if times:
    R.append('\n時間、附註和段落：')
    R += ['・' + t for t in times]
if kept:
    R.append('\n勾選過的字和校註，保留沒有改：')
    R += [f'・{w}：{k} {s}' for w, k, s in uniq(kept)]
if look:
    R.append('\n要請您看的地方（沒有改）：')
    R += [f'・{w}：{k} {s}' for w, k, s in uniq(look)]
R.append('\n改到的頁面：' + ('、'.join(P.rel for P in touched) or '沒有'))
print('\n'.join(R))
if '--out' in opt:
    pathlib.Path(opt['--out']).write_text(dumps({'changed': changed, 'kept': uniq(kept), 'look': uniq(look), 'times': times, 'log': log, 'pages': [P.rel for P in touched]}), encoding='utf-8')
if not TRY and touched and '--no-finish' not in opt:
    print('\n收尾工具：')
    sys.stdout.flush()
    r = subprocess.run([sys.executable, '-I', '-B', str(TOOLS / 'after-upload.py'), str(site)])
    sys.exit(r.returncode)
