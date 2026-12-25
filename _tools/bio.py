import difflib, json, pathlib, re, sys

TWIN = [('bio/binzong.html', 'yaoshi/00.html', '斌宗大師略傳'), ('bio/kaixin.html', 'yaoshi/23.html', '開心法師生平簡介')]
DATA = re.compile(r'<script id="data"[^>]*>(.*?)</script>', re.S)


def cells(d):
    out, on = [], not d.get('book')
    for b in d['blocks']:
        if b['t'] == 'h' and b.get('lv') == 1:
            on = True
        elif on and b['t'] == 'h':
            out.append(('標題', b['segs'], b))
        elif on and b['t'] == 'sig':
            out.append(('署名', b['lines'], b))
        elif on and 'segs' in b and b['t'] != 'img':
            out.append(('段落', b['segs'], b))
        elif on and 'items' in b:
            out += [('段落', x['segs'], x) for x in b['items'] if 'segs' in x]
    return out


def texts(d):
    return [(k, ''.join(s)) for k, s, b in cells(d)]


def diff(a, b, x, y):
    A, B = texts(a), texts(b)
    out = []
    if [k for k, s in A] != [k for k, s in B]:
        out.append(f'段落的分法不一樣（{len(A)} 段和 {len(B)} 段）')
        A, B = [('', ''.join(s for k, s in A))], [('', ''.join(s for k, s in B))]
    for (k, s), (_, t) in zip(A, B):
        for op, p, q, r, u in difflib.SequenceMatcher(None, s, t, autojunk=False).get_opcodes():
            if op != 'equal':
                out.append(f'「{s[max(0, p - 8):p]}【{s[p:q] or "（沒有）"}】{s[q:q + 8]}」在 {y} 是「{t[max(0, r - 8):r]}【{t[r:u] or "（沒有）"}】{t[u:u + 8]}」')
    for d in (a, b):
        out += [f'標題「{b["l"]}」和「{"".join(s)}」不一樣' for k, s, b in cells(d) if k == '標題' and 'l' in b and b['l'] != ''.join(s)]
    return out


def card(idx, x):
    m = re.search(r'<a class="mst-a" href="' + re.escape(x) + r'"[^>]*><span class="mst-t"><span>(.*?)</span>', idx, re.S)
    return m.span(1) if m else None


def intro(d, s):
    t, n = '', 0
    for k, u in texts(d):
        if k == '段落' and len(t) < len(s):
            t, n = t + u, n + 1
    return n if t == s else 0


def retext(segs, new):
    old = ''.join(segs)
    at = [(i, j) for i, s in enumerate(segs) for j in range(len(s))]
    out = [list(s) for s in segs]
    done = []
    for op, p, q, r, u in difflib.SequenceMatcher(None, old, new, autojunk=False).get_opcodes():
        if op == 'equal':
            continue
        done.append((old[max(0, p - 20):p], old[p:q], new[r:u], old[q:q + 20]))
        for i, j in at[p:q]:
            out[i][j] = ''
        if q > p:
            out[at[p][0]][at[p][1]] = new[r:u]
        elif p < len(at) and new[r:u][-1:] in '「『（《〈【' and new[r:u]:
            out[at[p][0]][at[p][1]] = new[r:u] + out[at[p][0]][at[p][1]]
        else:
            out[at[p - 1][0]][at[p - 1][1]] += new[r:u]
    segs[:] = [''.join(s) for s in out]
    assert ''.join(segs) == new
    return done


def check(site):
    bad, ok = [], []
    idx = (site / 'index.html').read_text(encoding='utf-8')
    for x, y, n in TWIN:
        if not (site / x).exists() or not (site / y).exists():
            bad.append(f'{n}：找不到 {x} 或 {y}')
            continue
        a, b = (json.loads(DATA.search((site / f).read_text(encoding='utf-8')).group(1)) for f in (x, y))
        d = diff(a, b, x, y)
        bad += [f'{n}在 {x} 和 {y} 不一樣：{t}' for t in d]
        c = card(idx, x)
        if not c or not intro(a, idx[c[0]:c[1]]):
            bad.append(f'{n}：首頁卡片的字跟 {x} 的開頭不一樣')
        if not d:
            ok.append(f'{n}：{x} 和 {y} 一字不差（{sum(k == "段落" for k, s in texts(a))} 段，{sum(len("".join(s.split())) for k, s in texts(a))} 字）')
    return bad, ok


if __name__ == '__main__':
    args = [a for a in sys.argv[1:] if not a.startswith('--')]
    bad, ok = check(pathlib.Path(args[0]).resolve() if args else pathlib.Path(__file__).resolve().parent.parent)
    print('\n'.join(ok + ['✗ ' + b for b in bad]))
    sys.exit(1 if bad else 0)
