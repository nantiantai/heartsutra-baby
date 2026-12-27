import json, pathlib, re, subprocess, sys

OWN = 'html:not(.cal-own) :is(#calb,#cal,#calx,.ed,.nt-ops,.rf-f)'
PARTS = re.compile(r'#cal[bx]?(?![\w-])|\.(?:ed|nt-ops|rf-f)(?![\w-])')
HID = ':not([hidden])'
STYLE = re.compile(r'<style\b[^>]*>(.*?)</style>', re.S)


def rules(css):
    css = re.sub(r'/\*.*?\*/', '', css, flags=re.S)
    out, stack, buf, i, n = [], [], '', 0, len(css)
    while i < n:
        c = css[i]
        if c in '"\'':
            j = i + 1
            while j < n and css[j] != c:
                j += 2 if css[j] == '\\' else 1
            buf += css[i:j + 1]
            i = j + 1
            continue
        if css.startswith('url(', i) and css[i + 4:i + 5] not in ('"', "'"):
            j = css.find(')', i)
            j = n if j < 0 else j
            buf += css[i:j + 1]
            i = j + 1
            continue
        if c == '{':
            stack.append(' '.join(buf.split()))
            buf = ''
        elif c == '}':
            if buf.strip() and stack:
                out.append((stack[:-1], stack[-1], buf.strip()))
            if stack:
                stack.pop()
            buf = ''
        elif c == ';' and not stack:
            out.append(([], buf.strip(), ''))
            buf = ''
        else:
            buf += c
        i += 1
    return out


def shows(body):
    for d in re.split(r';(?=(?:[^"\']|"[^"]*"|\'[^\']*\')*$)', body):
        k, _, v = d.partition(':')
        k, v = k.strip().lower(), re.sub(r'\s+', '', v.lower())
        if k in ('display', 'all') and v.endswith('!important') and v != 'none!important':
            return True
    return False


def split(sel):
    out, dep, cur = [], 0, ''
    for c in sel:
        dep += c in '([' or -(c in ')]')
        if c == ',' and dep == 0:
            out.append(cur.strip())
            cur = ''
        else:
            cur += c
    return out + [cur.strip()]


def css_bad(name, css, main=False):
    bad, rs = [], rules(css)
    if main:
        top = {(s, re.sub(r'[\s;]', '', b)) for w, s, b in rs if not w}
        if ('[hidden]', 'display:none!important') not in top:
            bad.append(f'{name}：少了「[hidden]{{display:none!important}}」這一行，設定要藏的按鈕在大螢幕會跑出來')
        if (OWN, 'display:none!important') not in top:
            bad.append(f'{name}：少了藏住「校」和校對面板的那一行（{OWN}），別人會看得到')
    for w, s, b in rs:
        if any(x.startswith(('@layer', '@import')) for x in w + [s]):
            bad.append(f'{name}：不要用 @layer 或 @import，會蓋過「藏起來」的設定')
        if not shows(b):
            continue
        for x in split(s):
            if PARTS.search(x) or not x.endswith(HID):
                bad.append(f'{name}：「{x[:90]}」用 display:…!important 硬是顯示，會蓋過「藏起來」；選擇器最後要加 {HID}，而且不能用在校對的按鈕和面板')
    return bad


JS = r'''
const fs=require('fs'),s=fs.readFileSync(process.argv[2],'utf8');
const a=s.indexOf('const store = {'),b=s.indexOf("classList.toggle('cal-own', EDIT);",a);
const cut=s.slice(a,b+"classList.toggle('cal-own', EDIT);".length);
const out=[];
for(const [hash,ls] of JSON.parse(process.argv[3])){
  const set=new Set(),L={...ls};
  const localStorage={getItem:k=>k in L?L[k]:null,setItem:(k,v)=>{L[k]=String(v)}};
  const document={documentElement:{classList:{toggle:(c,v)=>{v?set.add(c):set.delete(c)}}}};
  new Function('localStorage','document','location','addEventListener',cut)(localStorage,document,{hash},()=>{});
  out.push(set.has('cal-own'));
}
process.stdout.write(JSON.stringify(out));
'''
PUB = r'''
const fs=require('fs'),s=fs.readFileSync(process.argv[1],'utf8'),h=fs.readFileSync(process.argv[2],'utf8');
const cut=(a,b,from)=>{const i=s.indexOf(a),j=s.indexOf(b,i);if(i<0||j<0)throw new Error('找不到 '+a);return s.slice(i,j+(from?b.length:0))};
const line=a=>cut(a,'\n');
const code=[line('const isOwn = '),line('const EDIT = '),cut("let KEY = 'xj-sync-'",'\nlocInit();\n',1),cut('function validEdits(t) {','\n}\n',1),line('function refNums(r)'),line('function refBase(k)'),line('function validRefs('),line('function validNotes('),line('const editsOut = '),line('function save() {')].join('\n');
const ci=h.indexOf('function calib(v) {'),calib=h.slice(ci,h.indexOf('\n}\n',ci)+3);
const D={video:'VID',segVer:4,m3:[[0,2]],sync:{0:1,1:9},joins:[2],excl:[3],ps:[1],lis:[{i:0,j:0,a:'甲，',b:'公布的聽解'}]};
const T=['甲，','乙，','丙，','丁。'],K='xj-sync-VID-v4',O='xj-sync-VID-v3';
const his={v:'VID',at:5,base:JSON.stringify(D.sync),a:{0:2,1:7,3:12},j:[1],x:[],xb:[3],t:{1:['乙，','改過，']},ps:[2],psb:[1],pm:[1],mv:{q:1},n:{'①':'加的附註'},nb:{},r:{a:[1,2,3,4]},rb:{a:'9頁 1行|9頁 5行'},l:{3:{i:3,j:3,a:'丁。',b:'加的聽解',t:[1,2]}},lb:{}};
const run=L=>{
  const set=[],store={get:k=>k in L?L[k]:null,set:(k,v)=>{set.push(k);L[k]=v;return true}};
  const mk=`let pm=new Set(),mv={},ps=new Set(D.ps),rfs={},nts={},head=[],REFS={a:['9頁 1行','9頁 5行']},NB={},MKS=['①'],MKRE=/①/g,N=T.length,canMerge=()=>true,applyRefs=()=>{},dispatchEvent=()=>{},Event=function(){},setTimeout=f=>f();const segs=T.map(t=>({textContent:t}));`;
  return new Function('store','D','T',mk+code+`;save();return JSON.stringify([anchors,[...joins],[...excl],[...ps],edits,rfs,nts,[...pm],mv,lis])`)(store,D,T)+'|'+set.join();
};
const cal=L=>new Function('store','v',calib+';return calib(v)')({get:k=>k in L?L[k]:null},{c:.1,k:K,na:4});
const old={v:'VID',base:'',a:{0:3},j:[],t:{}},pub=run({});
const out=[];
for(const [ls,want] of JSON.parse(process.argv[3])){
  const L={...ls,[K]:JSON.stringify(his)},M={...ls,[O]:JSON.stringify(old)},b=JSON.stringify(M);
  const r=run(L),q=run(M),same=JSON.stringify(his)===L[K];
  if(!pub.includes('公布的聽解'))throw new Error('公布的另一種聽解沒有顯示');out.push(want?r!==pub&&r.includes('改過')&&r.includes('加的附註')&&r.includes('加的聽解')&&r.includes('公布的聽解')&&q!==pub&&K in M&&cal({...ls,[K]:JSON.stringify(his)})>.5:r===pub&&q===pub&&same&&JSON.stringify(M)===b&&cal({...ls,[K]:JSON.stringify(his)})===.1);
}
process.stdout.write(JSON.stringify(out));
'''
CASES = [('沒有設定過的裝置', '', {}, False), ('關掉校對的裝置', '', {'xj-edit': '0'}, False), ('一般網址帶句號', '#s=12', {}, False), ('同步碼不是您的裝置', '', {'xj-own': '0'}, False), ('同步碼不是您的、又用 #edit 打開的裝置', '#edit', {'xj-own': '0'}, False),
         ('您自己的裝置', '', {'xj-own': '1'}, True), ('只用 #edit 打開、沒有您同步碼的裝置', '#edit', {}, False), ('以前用 #edit 打開過的裝置', '', {'xj-edit': '1'}, False), ('您用 #noedit 關掉的裝置', '#noedit', {'xj-own': '1'}, False)]


def js_bad(site):
    p = site / 'assets/reader.js'
    t = p.read_text(encoding='utf-8')
    bad = []
    if len(re.findall(r"cal-own", t)) != 1 or "document.documentElement.classList.toggle('cal-own', EDIT);" not in t:
        bad.append('reader.js：「cal-own」只能在一個地方、照 EDIT 決定')
    if len(re.findall(r"'calmode'\s*,", t)) != 1 or not re.search(r"\$\('calb'\)\.onclick = \(\) => \{ if \(!EDIT\) return;[^\n]*toggle\('calmode', on\)", t) or re.search(r"add\([^)]*'calmode'", t):
        bad.append('reader.js：校對模式只能由「校」按鈕打開，而且第一件事要先看是不是您的裝置（if (!EDIT) return;）')
    for f in ('openEd(i)', 'fnEdit(c)', 'fnDel(c)'):
        if f'function {f} {{\n  if (!EDIT) return;\n' not in t:
            bad.append(f'reader.js：{f} 開頭少了 if (!EDIT) return;，別人可能打得開校對面板')
    if len(re.findall(r'store\.(?:get|set)\(KEY\b', t)) != 8 or len(re.findall(r"'xj-sync-", t)) != 3 or len(re.findall(r'`xj-sync-', t)) != 1:
        bad.append('reader.js：讀寫校對內容（xj-sync-…）的地方變多或變少了；每一處都要先看是不是您的裝置（EDIT），確認後再改這裡的數目')
    if "  if (!EDIT || !ks.includes('cal:' + KEY.slice(" not in t:
        bad.append('reader.js：同步進來的校對內容，要先看是不是您的裝置（EDIT）才能換上')
    if bad:
        return bad
    r = subprocess.run(['node', '-e', JS.replace('process.argv[2]', 'process.argv[1]').replace('process.argv[3]', 'process.argv[2]'), str(p), json.dumps([[h, s] for _, h, s, _ in CASES])], capture_output=True, text=True)
    if r.returncode:
        return ['reader.js：判斷是不是您的裝置的那一段跑不起來：' + r.stderr.strip()[-200:]]
    for (n, _, _, want), got in zip(CASES, json.loads(r.stdout)):
        if got != want:
            bad.append(f'reader.js：{n}{"看不到" if want else "看得到"}「校」，應該{"看得到" if want else "看不到"}')
    r = subprocess.run(['node', '-e', PUB, str(p), str(site / 'index.html'), json.dumps([[dict(s, **({'xj-edit': '1' if h == '#edit' else '0'} if h in ('#edit', '#noedit') else {})), w] for _, h, s, w in CASES])], capture_output=True, text=True)
    if r.returncode:
        return bad + ['存在裝置上的校對內容有沒有被擋住，這一段檢查跑不起來：' + r.stderr.strip()[-300:]]
    for (n, _, _, want), good in zip(CASES, json.loads(r.stdout)):
        if not good:
            bad.append(f'{n}：' + ('存在裝置上的校對內容沒有換上' if want else '存在裝置上的校對內容還會顯示出來，或被改掉了；應該顯示公布的原文，而且一筆都不能動'))
    return bad


def check(site):
    bad, n = [], 0
    for p in sorted((site / 'assets').glob('*.css')):
        bad += css_bad(p.relative_to(site).as_posix(), p.read_text(encoding='utf-8'), p.name == 'reader.css')
    for p in sorted((site / 'assets').glob('*.js')):
        t = p.read_text(encoding='utf-8')
        if re.search(r'''setProperty\(\s*['"](?:display|all)['"]''', t) or re.search(r'display\s*:\s*(?!none)[\w-]+\s*!important', t):
            bad.append(f'assets/{p.name}：程式裡用 display:…!important 硬是顯示，會蓋過「藏起來」')
        if p.name != 'reader.js' and 'cal-own' in t:
            bad.append(f'assets/{p.name}：不能在這裡打開校對（cal-own）')
    bad += js_bad(site)
    for p in sorted(site.rglob('*.html')):
        r = p.relative_to(site)
        if r.parts[0] in ('_tools', '.git'):
            continue
        h, f = p.read_text(encoding='utf-8'), r.as_posix()
        for x in STYLE.findall(h):
            bad += css_bad(f, x)
        cal = 'id="calb"' in h
        n += cal
        if (cal or re.search(r'<[^>]*\shidden[\s>=]', h) or '.hidden' in h) and 'assets/reader.css?v=' not in h:
            bad.append(f'{f}：沒有用 assets/reader.css，要藏的東西會跑出來')
        if cal and 'assets/reader.js?v=' not in h:
            bad.append(f'{f}：沒有用 assets/reader.js')
        if 'cal-own' in h or re.search(r'style="[^"]*display\s*:[^";]*!important', h):
            bad.append(f'{f}：頁面裡不能寫 cal-own，也不能用 style 硬是顯示')
    return list(dict.fromkeys(bad)), ([] if bad else [f'「校」按鈕：{n} 頁都預設藏好，任何螢幕大小都一樣；其他設定要藏的按鈕也都藏得住', '別人的裝置就算存了改過的內容，也只會看到公布的原文；那些內容都沒有動'])


if __name__ == '__main__':
    args = [a for a in sys.argv[1:] if not a.startswith('--')]
    bad, ok = check(pathlib.Path(args[0]).resolve() if args else pathlib.Path(__file__).resolve().parent.parent)
    print('\n'.join(ok + ['✗ ' + b for b in bad]))
    sys.exit(1 if bad else 0)
