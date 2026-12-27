import re, sys, pathlib, html
BASE = 'https://nantiantai.github.io/heartsutra-baby/'
IMG = BASE + 'img/og.jpg'
DESC_READ = '南天台般若精舍　上開下心法師主講・影片與文字稿同步，聽到哪裡，讀到哪裡'
DESC_HOME = '南天台般若精舍　上開下心法師主講的心經講記：影片與文字稿同步，可搜尋整套講記'
root = pathlib.Path(sys.argv[1] if len(sys.argv) > 1 else '.')
START, END = '<!-- og:start -->', '<!-- og:end -->'
n = 0
for p in sorted(root.rglob('*.html')):
    if '.git' in p.parts or '_tools' in p.parts: continue
    s = p.read_text(encoding='utf-8')
    m = re.search(r'<title>(.*?)</title>', s, re.S)
    if not m: continue
    title = html.unescape(re.sub(r'\s+', ' ', m.group(1)).strip())
    rel = p.relative_to(root).as_posix()
    url = BASE + ('' if rel == 'index.html' else rel)
    desc = DESC_HOME if rel == 'index.html' else DESC_READ
    e = lambda x: html.escape(x, quote=True)
    block = (f'{START}\n<meta property="og:type" content="website">\n<meta property="og:site_name" content="心經講記">\n'
             f'<meta property="og:title" content="{e(title)}">\n<meta property="og:description" content="{e(desc)}">\n'
             f'<meta property="og:url" content="{e(url)}">\n<meta property="og:image" content="{IMG}">\n'
             f'<meta property="og:image:width" content="1200">\n<meta property="og:image:height" content="630">\n'
             f'<meta name="twitter:card" content="summary_large_image">\n<meta name="description" content="{e(desc)}">\n{END}')
    s2 = re.sub(re.escape(START) + r'.*?' + re.escape(END) + r'\n?', '', s, flags=re.S)
    s2 = s2.replace(m.group(0), m.group(0) + '\n' + block, 1)
    if s2 != s: p.write_text(s2, encoding='utf-8'); n += 1
print('updated', n)
