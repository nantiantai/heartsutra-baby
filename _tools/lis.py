import difflib, hashlib, json, pathlib, re, sys

DATA = re.compile(r'(<script id="data"[^>]*>)(.*?)(</script>)', re.S)
CAT = re.compile(r'(<script id="catalog"[^>]*>)(.*?)(</script>)', re.S)
MARK = re.compile('[\u2460-\u2473\u3251-\u325f\u32b1-\u32bf]')
STORE = '_tools/聽解.json'
dumps = lambda o: json.dumps(o, ensure_ascii=False, separators=(',', ':'))
norm = lambda s: re.sub(r'\s+', '', MARK.sub('', s))
short = lambda s, n=20: s if len(s) <= n else s[:n] + '…'


def segs(d):
    out = []
    for b in d['blocks']:
        if 'segs' in b:
            out += b['segs']
        else:
            for it in b.get('items') or []:
                if 'segs' in it:
                    out += it['segs']
                elif it.get('k') == 'tbl':
                    out.append(it['text'])
    return out


def find(S, o):
    a = norm(o.get('a') or '')
    n = len(S)
    if not a:
        return None
    i0 = o.get('i') if isinstance(o.get('i'), int) and o['i'] >= 0 else 0
    j0 = o.get('j')
    if isinstance(j0, int) and i0 <= j0 < n and norm(''.join(S[i0:j0 + 1])) == a:
        return i0, j0
    for i in sorted(range(n), key=lambda k: abs(k - i0)):
        if not norm(S[i]):
            continue
        t, j = '', i
        while j < n and len(t) < len(a) and a.startswith(t):
            t += norm(S[j])
            j += 1
        if t == a:
            return i, j - 1
    return None


def near(S, o):
    a = norm(o.get('a') or '')
    if len(a) < 6:
        return None
    N, sm, best = [norm(x) for x in S], difflib.SequenceMatcher(None, '', a, False), (0, 0, None)
    i0 = o.get('i') if isinstance(o.get('i'), int) else 0
    for i in range(len(N)):
        t = ''
        for j in range(i, len(N)):
            t += N[j]
            if len(t) > len(a) * 1.3 + 2:
                break
            if not N[i] or not N[j] or len(t) < len(a) * 0.7 - 2:
                continue
            sm.set_seq1(t)
            if sm.real_quick_ratio() < 0.8 or sm.quick_ratio() < 0.8:
                continue
            r = (round(sm.ratio(), 4), -abs(i - i0), (i, j))
            if r[0] >= 0.8 and r > best:
                best = r
    return best[2]


def entry(q, S, o):
    e = {'i': q[0], 'j': q[1], 'a': ''.join(S[q[0]:q[1] + 1]).strip(), 'b': o['b'].strip()}
    t = o.get('t')
    if isinstance(t, list) and len(t) == 2 and all(isinstance(x, (int, float)) and x >= 0 for x in t) and t[1] > t[0]:
        e['t'] = t
    return e


def store(site):
    p = pathlib.Path(site) / STORE
    return json.loads(p.read_text(encoding='utf-8')) if p.exists() else {}


def keep(site, pages):
    st = store(site)
    for rel, L in pages.items():
        if L:
            st[rel] = L
        else:
            st.pop(rel, None)
    p = pathlib.Path(site) / STORE
    if st or p.exists():
        p.write_text(json.dumps(dict(sorted(st.items())), ensure_ascii=False, indent=1) + '\n', encoding='utf-8')


def sync(site, check=False):
    site = pathlib.Path(site)
    bad, notes, st, new = [], [], store(site), {}
    idx = (site / 'index.html').read_text(encoding='utf-8')
    cat = json.loads(CAT.search(idx).group(2))
    have, total, moved = {}, 0, 0
    for s in cat['series']:
        for v in s['vols']:
            rel, f = v['p'], site / v['p']
            if not f.exists():
                continue
            h = f.read_text(encoding='utf-8')
            if '"lis":' not in h and rel not in st:
                continue
            m = DATA.search(h)
            d = json.loads(m.group(2))
            name = f'{s["name"]} {rel}'
            S, was = segs(d), d.get('lis') or []
            out, miss = [], []
            back = [o for o in st.get(rel) or [] if not any(norm(x.get('b', '')) == norm(o['b']) for x in was)]
            for n, o in enumerate(was + back):
                q = find(S, o)
                if not q:
                    alt = next((x for x in st.get(rel) or [] if norm(x['b']) == norm(o['b']) and find(S, x)), None)
                    if alt:
                        o, q = alt, find(S, alt)
                if not q:
                    q = near(S, o)
                    if q:
                        notes.append(f'{name}：課文那一句改過幾個字，「另一種聽解」已跟著改到新的那一句，請看一眼：課文「{"".join(S[q[0]:q[1] + 1]).strip()}」，另一種「{o["b"]}」')
                if q and n >= len(was) and any(x['i'] == q[0] for x in out):
                    back = [x for x in back if x is not o]
                    continue
                if q:
                    out = [x for x in out if x['i'] != q[0]] + [entry(q, S, o)]
                else:
                    miss.append(o)
                    bad.append(f'{name}：這一則「另一種聽解」對不到課文，多半是課文那一句改得很多或拿掉了。請把 _tools/聽解.json 裡這一則的 a 改成現在的句子，再跑一次（不要了就整則刪掉，頁面資料 lis 裡的那一則也刪掉）：課文「{short(o.get("a", ""))}」，另一種「{short(o["b"])}」')
            out.sort(key=lambda x: x['i'])
            if back and len(back) > len([o for o in miss if o in back]):
                notes.append(f'{name}：重新上傳時少了的「另一種聽解」已補回')
            full = out + miss
            total += len(out)
            have[rel] = [[x['i'], x['b']] for x in out]
            new[rel] = full
            if full != was:
                moved += 1
                if check:
                    bad.append(f'{name}：「另一種聽解」的位置還沒更新（要跑 after-upload.py）')
                else:
                    d['lis'] = full
                    if not full:
                        d.pop('lis')
                    body = dumps(d)
                    if '<\\/' in m.group(2):
                        body = body.replace('</', '<\\/')
                    f.write_text(h[:m.start(2)] + body + h[m.end(2):], encoding='utf-8')
    for rel in st:
        if rel not in new:
            bad.append(f'{rel}：有「另一種聽解」，但首頁目錄找不到這一卷')
    dirty = False
    for s in cat['series']:
        f = site / 'search' / (s['id'] + '.json')
        if not f.exists():
            continue
        t = f.read_text(encoding='utf-8')
        if '"l":' not in t and not any(v['p'] in have for v in s['vols']):
            continue
        j, ch = json.loads(t), False
        for v in j['vols']:
            L = have.get(v['p']) or []
            if (v.get('l') or []) != L:
                ch = True
                v.pop('l', None)
                if L:
                    v['l'] = L
        if not ch:
            continue
        if check:
            bad.append(f'search/{s["id"]}.json：搜尋還沒有收進最新的「另一種聽解」（要跑 after-upload.py）')
            continue
        t = dumps(j) + ('\n' if t.endswith('\n') else '')
        f.write_text(t, encoding='utf-8')
        s['sv'] = hashlib.md5(t.encode('utf-8')).hexdigest()[:8]
        dirty = True
    if not check:
        if dirty:
            m = CAT.search(idx)
            (site / 'index.html').write_text(idx[:m.start(2)] + dumps(cat) + idx[m.end(2):], encoding='utf-8')
        if new != {k: st.get(k) for k in new}:
            keep(site, new)
    if total:
        notes.append(f'「另一種聽解」共 {total} 則，都對得到課文' if not bad else f'「另一種聽解」共 {total} 則對得到課文')
    return bad, notes


if __name__ == '__main__':
    A = [a for a in sys.argv[1:] if not a.startswith('--')]
    b, n = sync(A[0] if A else pathlib.Path(__file__).resolve().parent.parent, '--check' in sys.argv)
    print('\n'.join(['・' + x for x in n] + ['✗ ' + x for x in b]) or '・目前沒有「另一種聽解」')
    sys.exit(1 if b else 0)
