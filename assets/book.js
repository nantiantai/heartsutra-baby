(function(){
const X = window.xjBook; if (!X) return;
let D = X.D; const PGT = [[-1,5,0],[-1,16,29],[-1,31,0],[-1,43,57],[-1,61,0],[-1,73,21],[-1,87,80],[-1,107,0],[-1,123,15],[-1,134,0],[-1,154,12],[-1,173,28],[-1,185,0],[-1,197,5],[-1,207,80],[-1,220,0],[-1,235,0],[-1,248,39],[1,0,0],[1,15,71],[1,27,7],[1,33,0],[1,49,20],[1,68,4],[2,0,0],[2,22,0],[2,23,0],[2,36,0],[3,1,0],[3,18,6],[3,29,0],[3,44,30],[3,62,11],[3,83,-1],[3,99,-1],[3,108,0],[3,136,64],[3,149,110],[3,166,20],[3,188,12],[3,203,81],[3,217,0],[3,234,39],[3,254,39],[3,270,72],[3,292,29],[3,308,0],[3,330,0],[3,351,0],[3,367,0],[4,0,0],[4,18,40],[4,37,31],[4,47,39],[4,63,0],[5,0,0],[5,13,7],[5,33,123],[5,47,5],[5,70,13],[5,86,10],[5,106,13],[5,122,42],[6,14,10],[6,34,80],[7,14,5],[7,33,0],[7,53,60],[7,69,0],[7,90,48],[7,109,39],[7,130,10],[7,153,4],[7,174,5],[7,186,1],[8,8,0],[8,25,63],[8,34,0],[8,53,12],[8,71,0],[9,3,0],[9,25,7],[9,48,5],[9,62,39],[9,86,21],[9,103,4],[9,124,39],[9,149,19],[10,5,19],[10,30,5],[10,57,10],[10,73,0],[10,93,0],[10,114,55],[10,133,33],[10,153,28],[10,165,7],[10,190,19],[10,205,27],[10,227,24],[10,240,-1],[11,14,7],[11,30,7],[11,56,4],[11,75,71],[11,96,65],[11,114,14],[11,141,31],[11,160,10],[11,177,40],[11,199,10],[11,238,0],[11,260,28],[11,277,0],[11,294,-1],[12,0,0],[12,16,0],[12,36,0],[12,59,29],[12,79,16],[12,96,81],[12,115,1],[12,129,36],[12,148,7],[12,165,28],[12,184,27],[12,198,29],[13,14,14],[13,30,13],[13,50,14],[13,75,0],[14,14,5],[14,32,26],[14,50,10],[14,69,0],[14,93,10],[14,119,3],[14,134,39],[14,155,7],[14,178,0],[14,198,0],[14,218,21],[15,1,0],[15,30,6],[15,49,0],[15,70,1],[15,87,0],[15,106,0],[15,126,7],[16,2,0],[16,24,8],[16,44,10],[16,59,7],[16,77,44],[16,97,11],[16,122,12],[17,0,0],[17,18,2],[17,38,1],[18,16,0],[18,34,0],[18,53,39],[18,70,0],[18,82,48],[18,110,10],[19,2,13],[19,22,13],[19,45,8],[19,61,24],[19,84,44],[19,102,9],[19,120,0],[19,138,6],[19,151,0],[19,166,21],[19,184,24],[19,196,32],[19,208,81],[19,223,6],[19,237,-1],[19,238,0],[20,8,33],[20,30,18],[20,53,0],[20,73,0],[20,96,0],[20,118,24],[20,142,3],[20,161,6],[20,165,0],[20,169,22],[21,0,0],[22,0,0],[22,8,1],[22,18,69],[23,0,0],[23,10,0],[23,23,60]], TOC = [["斌宗大師略傳",1,-1,5,"",1],["斌宗和尚塔銘",1,1,0,"",19],["序",1,1,33,"",22],["《心經》全文",1,2,0,"",25],["總科分判表",1,2,22,"",26],["前言",1,2,24,"",27],["正釋",1,2,47,"",28],["般若波羅密多心經",1,3,1,"甲初：經題（分二）",29],["般若",2,3,5,"",29],["四例翻經、五種不翻",2,3,28,"",30],["明白真理，認識事實，叫做智慧",2,3,29,"",31],["實相般若、觀照般若、文字般若",2,3,42,"",31],["三般若、三德、三因佛性",2,3,84,"",34],["共般若、不共般若、八部般若",2,3,100,"",35],["一切智、道種智、一切種智",2,3,116,"",36],["四智、轉識成智",2,3,134,"",36],["到底般若是什麼",2,3,153,"",38],["波羅密多",2,3,174,"",39],["般若與波羅密多合攏來講",2,3,203,"",40],["六度、六蔽",2,3,209,"",41],["般若是正行，餘五度是助行",2,3,217,"",42],["心有多種",2,3,242,"",43],["真如心",2,3,257,"",44],["六即",2,3,291,"",45],["中心、心要、七字合攏來講",2,3,300,"",46],["經的意思",2,3,316,"",47],["八字總合起來講",2,3,361,"",49],["經題八字，義有四對",2,3,374,"",50],["唐三藏法師玄奘譯",1,4,0,"甲二：譯人",51],["唐、三藏、法師",2,4,1,"",51],["玄奘",2,4,31,"",52],["譯者易也、先後共有八譯",2,4,55,"",54],["正文",1,5,0,"甲三：正文（分二）",56],["序、正宗、流通三分",2,5,1,"",56],["觀自在菩薩",1,5,20,"丁初：明能觀人",57],["怎樣叫觀自在，又名觀世音",2,5,23,"",57],["空觀、假觀、中觀",2,5,72,"",60],["自在亦有三種",2,5,82,"",60],["菩薩、覺有情",2,5,99,"",61],["行深般若波羅密多時",1,6,0,"丁二：明所修行",63],["虛妄之空、第一義空",2,7,1,"",65],["照見五蘊皆空",1,7,30,"丁三：明所觀境",66],["照見、五蘊",2,7,30,"",66],["色蘊、受蘊、想蘊、行蘊、識蘊",2,7,49,"",67],["五蘊為什麼皆空",2,7,89,"",69],["空的意義",2,7,124,"",71],["是空相，還是空性",2,7,144,"",72],["五蘊無自性故說空",2,7,175,"",74],["五蘊如室，煩惱如門，執著如鎖",2,7,182,"",74],["度一切苦厄",1,8,0,"丁四：明所得益",75],["苦苦、壞苦、行苦",2,8,13,"",76],["八苦",2,8,32,"",77],["天上明月、水底月影",2,8,72,"",80],["色不異空，空不異色；色即是空，空即是色",1,9,3,"丁初：遣執",81],["舍利子、舍利弗",2,9,7,"",81],["色不異空、空不異色",2,9,21,"",81],["緣起、性空",2,9,33,"",82],["緣起不離真如",2,9,63,"",84],["不異、即是",2,9,73,"",84],["約三觀發揮、色空不二",2,9,90,"",85],["依金製器、知波是水",2,9,124,"",86],["受想行識，亦復如是",2,9,156,"",88],["是諸法空相，不生不滅，不垢不淨，不增不減",1,10,0,"丁二：顯性",88],["不生不滅，不垢不淨，不增不減",2,10,1,"",88],["是故空中無色，無受、想、行、識",1,10,60,"己初：破五蘊",91],["空中無色，無受、想、行、識",2,10,63,"",91],["無眼、耳、鼻、舌、身、意；無色、聲、香、味、觸、法",1,10,82,"己二：破十二入",92],["六根",2,10,83,"",92],["扶塵根、淨色根",2,10,104,"",93],["六塵",2,10,118,"",94],["無字，有兩種說法",2,10,151,"",95],["無眼界，乃至無意識界",1,10,162,"己三：破十八界",96],["十八界",2,10,163,"",96],["六識",2,10,195,"",98],["根塵脫粘，識無所寄",2,10,221,"",99],["無無明，亦無無明盡；乃至無老死，亦無老死盡",1,11,0,"己初：破緣覺十二因緣法",101],["十二因緣、獨覺、緣覺",2,11,2,"",101],["流轉門、還滅門",2,11,23,"",102],["無明、行、識、名色、六入、觸、受、愛、取、有、生、老死",2,11,43,"",103],["流轉的意思",2,11,119,"",107],["過去因、現在果、現在因、未來果",2,11,164,"",109],["惑、業、苦",2,11,177,"",109],["還滅門、生死的根源",2,11,194,"",110],["斷無明為下手功夫",2,11,238,"",112],["順著生死潮流、逆了生死潮流",2,11,261,"",113],["無無明、亦無無明盡",2,11,277,"",114],["無苦、集、滅、道",1,12,0,"己二：破聲聞四諦法",116],["四諦、聲聞",2,12,1,"",116],["苦諦",2,12,16,"",117],["集諦",2,12,31,"",117],["滅諦、道諦",2,12,36,"",118],["世間有漏因果、出世間的無漏因果",2,12,60,"",119],["先說果而後說因、諦是什麼意思",2,12,78,"",119],["三轉法輪",2,12,98,"",121],["初果、二果、三果、四果",2,12,111,"",121],["大乘小乘之分",2,12,120,"",122],["怎樣叫做無苦集滅道",2,12,134,"",123],["四諦法乃為佛教的根本思想",2,12,147,"",123],["四種四諦、四弘誓願",2,12,179,"",125],["無智亦無得",1,13,0,"戊三：破權教菩薩法相",127],["權教菩薩、實教菩薩",2,13,23,"",128],["染淨雙亡，凡聖情盡",2,13,54,"",130],["以無所得故",1,14,0,"戊初：明菩薩得斷果",131],["無所得",2,14,2,"",131],["有所得、無所得",2,14,27,"",132],["心無罣礙，無罣礙故，無有恐怖",1,14,51,"戊初：明菩薩得斷果",134],["罣礙、恐怖",2,14,51,"",134],["遠離顛倒夢想",1,14,74,"戊初：明菩薩得斷果",135],["遠離顛倒、四念處",2,14,74,"",135],["夢想",2,14,105,"",136],["究竟涅槃",1,14,126,"戊初：明菩薩得斷果",137],["有餘涅槃、無餘涅槃",2,14,126,"",137],["小乘和大乘涅槃的分野",2,14,137,"",138],["性淨涅槃、無住涅槃",2,14,168,"",139],["涅槃、圓寂",2,14,178,"",140],["究竟涅槃",2,14,208,"",141],["三世諸佛，依般若波羅密多故，得阿耨多羅三藐三菩提",1,15,0,"戊二：明諸佛得智果",143],["佛陀、覺者",2,15,1,"",143],["自覺、覺他、覺滿",2,15,38,"",144],["無上、正等、正覺",2,15,75,"",146],["空而不空，不空又空",2,15,106,"",148],["故知般若波羅密多，是大神咒",1,16,0,"丙初：出名嘆益",150],["有顯有密",2,16,2,"",150],["大神咒、大明咒、無上咒、無等等咒",2,16,30,"",151],["能除一切苦、真實不虛",2,16,49,"",152],["即說咒曰：揭諦揭諦",1,16,71,"丙二：正說咒語",153],["凡是咒語，均不可解釋",2,16,78,"",154],["揭諦，華言去也，度也",2,16,93,"",154],["顯即是密，密即是顯",2,16,133,"",156],["結論",1,17,0,"",157],["本經五重玄義",1,18,0,"",159],["五重玄義、釋名",2,18,1,"",159],["顯體、明宗",2,18,78,"",163],["論用",2,18,114,"",165],["判教、五時",2,19,1,"",165],["化儀四教",2,19,114,"",171],["化法四教",2,19,172,"",175],["五時中何時攝何教",2,19,206,"",177],["附註",1,20,0,"",181],["三觀妙用、義理分齊",1,21,0,"",192],["自跋",1,22,0,"",193],["開心法師生平簡介",1,23,0,"",196]], $ = id => document.getElementById(id);
const esc = s => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const IX = '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18"/></svg>';
let sh = null, back = null;
const close = () => { if (sh) { sh.remove(); sh = null; document.querySelectorAll('.jk.on,.jks.on').forEach(b => { if (!(op && b.matches('.jk') && b.dataset.x === String(op[0]))) b.classList.remove('on'); }); unlit(); if (back) { back.setAttribute('aria-expanded', String(!!(op && back.dataset.x === String(op[0])))); back.focus({ preventScroll: true }); } } };
const sheet = (ttl, sub, extra, body, from) => {
  close(); jzClose(); X.closeMenus(); back = from;
  sh = document.createElement('div'); sh.className = 'ys'; sh.setAttribute('role', 'dialog'); sh.setAttribute('aria-modal', 'true'); sh.setAttribute('aria-label', ttl);
  sh.innerHTML = `<div class="ys-bg"></div><div class="ys-pn"><div class="ys-hd"><h3>${esc(ttl)}${sub ? `<small>${esc(sub)}</small>` : ''}</h3><button type="button" class="ys-x" aria-label="關閉">${IX}</button></div>${extra}<div class="ys-bd">${body}</div></div>`;
  document.body.appendChild(sh); if (from) from.setAttribute('aria-expanded', 'true');
  sh.addEventListener('click', e => { if (e.target.closest('.ys-bg,.ys-x')) close(); });
  return sh;
};
addEventListener('keydown', e => { if (e.key === 'Escape') { close(); jzClose(); } if ((e.key === 'Enter' || e.key === ' ') && e.target.matches && e.target.matches('.yz')) { e.preventDefault(); jz(e.target); } });
const DIR = { a38: '38', a46: '46', b46: '46', a70: '70', a71: '71', a77: '77' }, p2 = n => String(Math.max(0, n)).padStart(2, '0');
const tiles = (k, L, lab) => `<div class="yt">${lab ? `<span>${lab}</span>` : ''}${L.map(([v, s]) => `<a href="../${DIR[k]}/${p2(v)}.html#s=${s}" aria-label="第${v}卷">${v}</a>`).join('')}</div>`;
let IDX0 = {}; X.sync(() => { D = X.D; });
const atx = (x, f) => X.at(X.win().find(c => { const T = X.rec(c).D.tt; return T && x in T; }) || D.book, f);
const idx = () => {
  if (IDX0[D.book]) return IDX0[D.book];
  if (D._tp) { D.tp = JSON.parse(D._tp); D._tp = null; } else if (!D.tp) { const te = $('tpd'); D.tp = te ? JSON.parse(te.textContent) : {}; } const P = {}, mk = s => s.replace(/\ue000\d+\ue001/g, ''); let n = 0;
  D.blocks.forEach(b => { const L = b.segs || []; if (b.x != null && !(b.x in P)) P[b.x] = [n, 0, /^(tb|img|note)$/.test(b.t) ? $('tp' + b.x) : null]; (b.y || []).forEach(y => { P[y[1]] = [n + y[0], y[2] ? Math.max(0, mk(L[y[0]]).indexOf(mk(y[2]))) : 0, null]; }); n += L.length; });
  const PS = Object.keys(D.tp).map(Number).sort((a, b) => a - b), HD = [...new Set(X.rec(D.book).els.flatMap(e => [...e.querySelectorAll('.jk')]).map(b => +b.dataset.x))].sort((a, b) => a - b), ST = PS.filter(x => P[x]).map(x => [P[x][0] - (P[x][2] ? .5 : 0), String(x)]).sort((a, b) => a[0] - b[0] || a[1] - b[1]);
  return IDX0[D.book] = { P, PS, HD, ST };
};
const grp = x => { const { PS, HD } = idx(); let i = 0; HD.forEach((k, j) => { if (k <= x) i = j; }); const e = HD[i + 1] === undefined ? Infinity : HD[i + 1]; return PS.filter(k => k >= HD[i] && k < e); };
const tns = g => { const w = document.createTreeWalker(g, NodeFilter.SHOW_TEXT), T = []; let n; while ((n = w.nextNode())) if (n.data && !n.parentNode.closest('.jz,.jk')) T.push(n); return T; };
const part = x => {
  const { P, PS } = idx(), a = P[x], y = PS.find(k => k > x && P[k]), z = y === undefined ? [X.segs.length, 0] : P[y], o = []; if (!a) return o;
  for (let i = a[0]; i <= z[0] && i < X.segs.length; i++) { if (i === z[0] && !z[1]) break; if (X.segs[i].closest('h3')) continue; const p = i === a[0] ? a[1] : 0, q = i === z[0] ? z[1] : 1e9; let c = 0; for (const n of tns(X.segs[i])) { const u = Math.max(0, p - c), v = Math.min(n.length, q - c); if (v > u) o.push([n, u, v]); c += n.length; } }
  return o;
};
const tab = x => { const e = (idx().P[x] || [])[2]; if (!e) return null; for (let q = e.nextElementSibling; q && !q.matches('.para,.jl,h3'); q = q.nextElementSibling) if (q.matches('.tbw,.tw,.dx')) return q; return null; };
let lt = false, op = null;
const unlit = () => { if (!lt) return; lt = false; document.querySelectorAll('mark.jkq').forEach(m => { const p = m.parentNode; while (m.firstChild) p.insertBefore(m.firstChild, m); m.remove(); p.normalize(); }); document.querySelectorAll('.jkt').forEach(e => e.classList.remove('jkt')); };
const lit = x => {
  unlit(); const L = part(x), q = tab(x); lt = true;
  if (q) q.classList.add('jkt'); else if (!L.length) { const g = X.segs[(idx().P[x] || [])[0]]; if (g && g.closest('h3')) g.closest('h3').classList.add('jkt'); }
  for (const [n, a, b] of L) { let m = n; if (a) m = m.splitText(a); if (b - a < m.length) m.splitText(b - a); const k = document.createElement('mark'); k.className = 'jkq'; m.replaceWith(k); k.appendChild(m); }
};
let jv = null, ju = 0;
const jspot = x => { if (tab(x)) return [idx().P[x][2]]; for (const [n, a, b] of part(x)) { const m = /[\u3400-\u9fff]/.exec(n.data.slice(a, b)); if (m) return [n, a + m.index]; } return null; };
const jput = () => { if (op) atx(op[0], jput0); };
const jput0 = () => {
  if (!op) return; const B = $('body'), s = getComputedStyle(B), f = parseFloat(s.fontSize) || 20, lh = (parseFloat(s.lineHeight) || f * 1.95) / f;
  const c = document.createElement('canvas').getContext('2d'); c.font = `${f}px ${s.fontFamily}`; const m = c.measureText('國'); ju = m.fontBoundingBoxAscent ? Math.max(-.1, Math.min(.5, (m.fontBoundingBoxAscent - m.actualBoundingBoxAscent) / f - .05)) : 0;
  const gp = lh - (m.actualBoundingBoxAscent + m.actualBoundingBoxDescent || f * .95) / f - .11, h = f * Math.max(.32, Math.min(gp, lh < 1.95 ? .66 - (1.95 - lh) * .467 : .66 + (lh - 1.95) * .38)), W = op.map(jspot), b = B.getBoundingClientRect(), R = W.map(w => { if (!w) return null; if (w.length < 2) { const r = w[0].getBoundingClientRect(); return [r.left - b.left + h * .5, r.bottom - b.top - f * .1]; } const g = document.createRange(); g.setStart(w[0], w[1]); g.setEnd(w[0], w[1] + 1); const L = [...g.getClientRects()].filter(r => r.width > 1), r = L[L.length - 1]; return r ? [r.left - b.left + Math.min(r.width, f * 1.3) / 2, r.top - b.top + ju * parseFloat(getComputedStyle(w[0].parentNode).fontSize)] : null; });
  if (!jv || !jv.isConnected) { jv = document.createElement('div'); jv.className = 'jov'; B.appendChild(jv); }
  jv.style.setProperty('--sl', h.toFixed(1) + 'px'); jv.style.setProperty('--jf', f + 'px');
  jv.innerHTML = op.map((x, i) => R[i] ? `<button type="button" class="jks" data-x="${x}" aria-haspopup="dialog" aria-label="講解：${esc(D.tp[x].t)}" style="left:${R[i][0].toFixed(1)}px;top:${R[i][1].toFixed(1)}px"></button>` : '').join('');
};
X.after(on => { if (!op) return; if (on) jput(); else if (jv) jv.textContent = ''; });
if (window.ResizeObserver) new ResizeObserver(() => { if (op && !document.body.classList.contains('bk-on')) jput(); }).observe($('body'));
const setG = G => {
  unlit(); op = G; if (jv) { jv.remove(); jv = null; }
  document.querySelectorAll('#body .jk.on').forEach(b => { b.classList.remove('on'); b.setAttribute('aria-expanded', 'false'); });
  document.body.classList.toggle('jo', !!G);
  if (G) { jput(); document.querySelectorAll(`#body .jk[data-x="${G[0]}"]`).forEach(b => { b.classList.add('on'); b.setAttribute('aria-expanded', 'true'); }); }
  X.fresh();
};
const shown = () => { const sd = document.querySelector('.side').getBoundingClientRect(), t = sd.width > innerWidth * .8 ? sd.bottom : 0; return [...document.querySelectorAll('#body .jks')].some(b => { const r = b.getBoundingClientRect(); return r.width && r.left >= 0 && r.right <= innerWidth && r.bottom > t && r.top < innerHeight - 8; }); };
const tapG = (G, b, x) => {
  jzClose(); if (G.length < 2) return jk(G[0], b);
  const had = !!op && op[0] === G[0]; if (had && !x) return setG(null);
  if (!had) setG(G); if (!x) return;
  if (shown()) { if (had) setG(null); return; }
  if (!had) setG(null); jk(x, b);
};
const jk = (x, b) => {
  const t = D.tp[x], row = (n, h) => `<section class="yr"><h4>${n}</h4>${h}</section>`, no = s => `<p class="no">${s}</p>`, NO = '沒有單獨講這一段', YET = '講到這一段的卷還沒上線';
  sheet(t.t, `書上第 ${t.p} 頁${/–/.test(t.p) ? '' : '起'}`, '', [
    row('心經38卷', t.a38.length ? tiles('a38', t.a38) : no(NO)),
    row('心經46卷', t.a46.length || t.b46.length ? (t.a46.length ? tiles('a46', t.a46) : '') + (t.b46.length ? tiles('b46', t.b46, '承上啟下') : '') : no(NO)),
    row('心經70問答', t.a70.length ? tiles('a70', t.a70) : no(t.n70 ? '從「觀自在菩薩」開始講' : NO)),
    row('心經71卷', t.a71.length ? tiles('a71', t.a71) : no(t.n71 ? YET : NO)),
    row('心經77卷', t.a77.length ? tiles('a77', t.a77) : no(t.n77 ? YET : NO))
  ].join(''), b);
  if (b.matches('.jk,.jks')) b.classList.add('on'); lit(+x);
  sh.addEventListener('click', e => { if (e.target.closest('.yt a')) try { sessionStorage.setItem('xj-jo', op ? D.book + ':' + op[0] : ''); } catch (x) {} });
};
const jp = document.createElement('div'); jp.className = 'jzp'; jp.hidden = true; document.body.appendChild(jp);
let jb = null;
let jzT = 0;
new MutationObserver(() => { if (!jp.hidden) { clearTimeout(jzT); jzPut(); jzT = setTimeout(jzPut, 500); } }).observe(document.documentElement, { attributes: true, attributeFilter: ['style'] });
addEventListener('resize', () => { if (!jp.hidden) { clearTimeout(jzT); jzT = setTimeout(jzPut, 300); } });
function jzClose() { if (jp.hidden) return; jp.hidden = true; document.querySelectorAll('mark.jzq').forEach(m => { const p = m.parentNode; while (m.firstChild) p.insertBefore(m.firstChild, m); m.remove(); p.normalize(); }); jb = null; }
const quote = (b, q) => { if (q && q.includes('……')) { q.split('……').filter(Boolean).reverse().forEach(x => quote1(b, x)); if (document.querySelector('mark.jzq')) return; } quote1(b, q); };
const quote1 = (b, q) => {
  const par = b.closest('p'); if (!par || !q) return;
  const w = document.createTreeWalker(par, NodeFilter.SHOW_TEXT), ns = []; let n, off = 0, end = -1;
  while ((n = w.nextNode())) { if (n.parentNode.closest('.jk,.jz')) { if (n.parentNode === b) end = off; continue; } ns.push([n, off]); off += n.length; }
  const all = ns.map(x => x[0].data).join(''); if (end < 0) end = all.length;
  let a = all.lastIndexOf(q, end); if (a < 0) { const c = q.replace(/^[「『]|[」』。]+$/g, ''); a = all.lastIndexOf(c, end); if (a < 0) return; q = c; }
  const z = a + q.length;
  for (const [t, s] of ns) { const i = Math.max(a, s) - s, j = Math.min(z, s + t.length) - s; if (i >= j || j <= 0 || i >= t.length) continue; let m = t; if (i) m = m.splitText(i); if (j - i < m.length) m.splitText(j - i); const k = document.createElement('mark'); k.className = 'jzq'; m.replaceWith(k); k.appendChild(m); }
};
const yq = y => {
  const o = [];
  for (let i = y[2]; i <= y[0]; i++) { const p = i === y[2] ? y[3] : 0, q = i === y[0] ? y[1] + 1 : 1e9; let c = 0; for (const n of tns(X.segs[i])) { const u = Math.max(0, p - c), v = Math.min(n.length, q - c); if (v > u) o.push([n, u, v]); c += n.length; } }
  for (const [n, a, b] of o) { let m = n; if (a) m = m.splitText(a); if (b - a < m.length) m.splitText(b - a); const k = document.createElement('mark'); k.className = 'jzq'; m.replaceWith(k); k.appendChild(m); }
};
const jz = b => {
  if (jb === b) return jzClose(); jzClose(); X.closeMenus();
  const y = b.dataset.y && D.yz[b.dataset.y], o = y ? { o: `出處：${esc(y[5])}，引自CBETA線上閱讀`, u: y[4] } : D.jz[b.dataset.j]; if (!o) return; jb = b; if (y) yq(y); else quote(b, o.q);
  jp.innerHTML = `<div class="s"><p>${o.u ? o.o.replace('CBETA線上閱讀', `<a href="${esc(o.u)}" target="_blank" rel="noopener">CBETA線上閱讀\u00a0↗</a>`) : o.o}</p></div><button type="button" class="ys-x" aria-label="關閉">${IX}</button>`;
  jp.hidden = false; jzPut();
};
const jzPut = () => {
  if (!jb) return;
  jp.classList.toggle('big', (jp.clientWidth - 70) / parseFloat(getComputedStyle(jp.querySelector('p')).fontSize) < 9);
  const r = jb.getBoundingClientRect(), sd = document.querySelector('.side'), sb = sd ? sd.getBoundingClientRect() : { bottom: 0, width: 0 }, ft = document.querySelector('.bk-ft'), fr = document.body.classList.contains('bk-on') && ft ? ft.getBoundingClientRect().top : innerHeight;
  const top = sb.width > innerWidth * .8 ? Math.max(0, sb.bottom) : 0, all = fr - top - 16, on = r.width && r.bottom > top && r.top < fr && r.right > 0 && r.left < innerWidth, low = on ? r.top > (top + fr) / 2 : jp.style.bottom === 'auto';
  jp.style.maxHeight = Math.round(Math.min(all, Math.max(all * .55, on ? (low ? r.top - top : fr - r.bottom) - 12 : 0))) + 'px';
  jp.style.top = low ? top + 8 + 'px' : 'auto'; jp.style.bottom = low ? 'auto' : innerHeight - fr + 8 + 'px';
};
document.addEventListener('click', e => {
  const t = e.target, b = t.closest && t.closest('.jk'), z = t.closest && t.closest('.jz,.yz'), y = t.closest && t.closest('.zy');
  if (y) { e.preventDefault(); e.stopPropagation(); const z = +y.href.slice(-1); X.get(20).then(P => { const h = P && zHd(P.D).find(r => r[1] === z); X.open(20, h ? h[0] : 0, 0, { st: { zy: z } }); }); return; }
  const w = t.closest && t.closest('.jks'), v = w && e.clientY && document.elementsFromPoint(e.clientX, e.clientY).find(n => n.matches('.yz') && e.clientY < n.getBoundingClientRect().bottom - parseFloat(getComputedStyle(n).paddingBottom)); if (v) { e.preventDefault(); e.stopPropagation(); return jz(v); } if (w) { e.preventDefault(); e.stopPropagation(); return jk(w.dataset.x, w); }
  if (b) { e.preventDefault(); e.stopPropagation(); return tapG(grp(+b.dataset.x), b); }
  const kh = t.closest && t.closest('.kh'); if (kh && jp.hidden && getSelection().isCollapsed) { e.preventDefault(); e.stopPropagation(); return kpGo(+kh.dataset.k, kh); }
  if (z) { e.preventDefault(); e.stopPropagation(); return jz(z); }
  if (!jp.hidden && !t.closest('#ffb,.ffm') && (t.closest('.jzp .ys-x') || !jp.contains(t))) { jzClose(); if (t.closest('.txt') && !t.closest('a,button')) { e.preventDefault(); e.stopPropagation(); } }
}, true);
const mkb = (id, lab, ic) => { const b = document.createElement('button'); b.type = 'button'; b.className = 'btn'; b.id = id; b.innerHTML = ic; b.title = lab; b.setAttribute('aria-label', lab); b.setAttribute('aria-haspopup', 'dialog'); b.setAttribute('aria-expanded', 'false'); return b; };
const tb = mkb('ytoc', '目錄', '<span class="dt-t" aria-hidden="true">目錄</span>'), qb = mkb('yfind', '搜尋整本課文', '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><circle cx="10.5" cy="10.5" r="6.5"/><path d="M15.5 15.5 20.5 20.5"/></svg>');
tb.className = 'btn dt-b ly-b';
const kb = mkb('yjk', '講解', '<span class="lgi" aria-hidden="true"></span>'); kb.className = 'btn';
X.place(tb, kb, qb);
const bigC = () => { let b = D.book, m = 0; for (const c of X.win()) X.at(c, () => { let n = 0; for (const i of X.seen()) n += X.segs[i].textContent.length; if (n > m) { m = n; b = c; } }); return b; };
kb.onclick = e => {
  e.stopPropagation(); if (sh && back === kb) return close();
  X.use(bigC()); const x = here(); if (x === null) return X.toast('這一頁沒有對到的講解', 2500); tapG(grp(+x), kb, +x);
};
try { localStorage.setItem('xj-ys', p2(D.book)); } catch (e) {}
let jmp = null;
const mark = s => { jmp = null; setTimeout(() => { const v = X.seen(); let x = null; for (const r of idx().ST) { if (r[0] <= s) x = r[1]; if (r[0] === s) break; } if (x !== null && v.includes(s)) jmp = [v[0], x]; }, 450); };
try { const n = performance.getEntriesByType('navigation')[0], v = (sessionStorage.getItem('xj-jo') || '').split(':'); if (n && n.type === 'back_forward' && +v[0] === D.book && v[1]) setTimeout(() => setG(grp(+v[1])), 60); sessionStorage.removeItem('xj-jo'); } catch (e) {}
setTimeout(() => { new Image().src = '../img/shifu-s-' + ({ sepia: 'b', green: 'c', black: 'd', gray: 'd' }[document.documentElement.dataset.theme] || 'a') + '.webp'; }, 4000);
const here = () => {
  const { P, ST } = idx(); if (!ST.length) return null; const S = X.seen(), w = {}; let best = null; if (jmp && S[0] === jmp[0]) return jmp[1];
  const last = i => { let x = null; for (const r of ST) if (r[0] <= i) x = r[1]; else break; return x === null ? D.x0 != null ? String(D.x0) : ST[0][1] : x; };
  for (const i of S) { const x = last(i); w[x] = (w[x] || 0) + X.segs[i].textContent.length; }
  for (const x in P) if (P[x][2]) { const q = tab(x), c = q && q.getBoundingClientRect(); if (!c || !c.height || c.left >= innerWidth || c.right <= 0) continue; const f = Math.max(0, Math.min(innerHeight, c.bottom) - Math.max(0, c.top)) / c.height; if (f > .3) w[x] = (w[x] || 0) + f * q.textContent.trim().length + 1; }
  for (const x in w) if (best === null || w[x] > w[best]) best = x; return best;
};
window.xjHere = here;
const hs0 = /[#&]s=(\d+)/.exec(location.hash); if (hs0) setTimeout(() => mark(+hs0[1]), 400);
const link = (c, s) => c ? `${p2(c)}.html#s=${s}` : s;
const goto = (c, s) => { if (c === D.book) { close(); history.replaceState(null, '', '#s=' + s); X.go(s); mark(s); return true; } if (!c) return false; close(); X.open(c, s).then(ok => { if (ok) mark(s); }); return true; };
const toc = y => {
  const now = X.now(); let cur = -1; TOC.forEach((r, i) => { if (r[2] && (r[2] < D.book || r[2] === D.book && r[3] <= now)) cur = i; });
  const hx = here(), hs = hx === null ? -1 : (idx().ST.find(r => r[1] === String(hx)) || [-1])[0]; if (hs >= 0) TOC.forEach((r, i) => { if (r[2] && (r[2] < D.book || r[2] === D.book && r[3] <= Math.ceil(hs))) cur = i; });
  sheet('《心經要釋》目錄', '', '<button type="button" class="kmb"><i class="kmi" aria-hidden="true"></i>科判表</button>', `<ul class="yl">${TOC.map((r, i) => `<li><a class="a${r[1]}" href="${link(r[2], r[3])}" data-i="${i}"${i === cur ? ' aria-current="true"' : ''}><span>${esc(r[0])}</span>${r[4] ? `<small>${esc(r[4])}</small>` : ''}</a></li>`).join('')}</ul>`, tb);
  sh.querySelector('.kmb').onclick = e => { e.stopPropagation(); kpGo(Math.max(0, kpAt(D.book || 0, X.now())), null, bd.scrollTop); };
  const bd = sh.querySelector('.ys-bd'), c = bd.querySelector('[aria-current]'); if (y !== undefined) bd.scrollTop = y; else if (c) bd.scrollTop = Math.max(0, c.offsetTop - bd.offsetTop - bd.clientHeight * .35);
  bd.addEventListener('click', e => { const a = e.target.closest('a'); if (a && goto(TOC[+a.dataset.i][2], TOC[+a.dataset.i][3])) e.preventDefault(); });
};
tb.onclick = e => { e.stopPropagation(); if (sh && back === tb) return close(); toc(); };
const KP = [[1,"甲初：經題","般若波羅密多心經",3,0],[1,"甲二：譯人","唐三藏法師玄奘譯",4,0],[1,"甲三：正文（分二）","",5,0],[2,"乙初：顯說般若（分二）","",5,0],[3,"丙初：總示菩薩修證境界（分四）","",5,0],[4,"丁初：明能觀人","觀自在菩薩",5,22],[4,"丁二：明所修行","行深般若波羅密多時",6,0],[4,"丁三：明所觀境","照見五蘊皆空",7,0],[4,"丁四：明所得益","度一切苦厄。",8,0],[3,"丙二：詳明般若真空實義（分四）","",9,0],[4,"丁初：遣執","舍利子！色不異空，空不異色，色即是空，空即是色；受想行識，亦復如是。",9,1],[4,"丁二：顯性","舍利子！是諸法空相：不生不滅，不垢不淨，不增不減。",10,0],[4,"丁三：破妄（分三）","",10,60],[5,"戊初：破凡夫我相（分三）","",10,60],[6,"己初：對迷心重者破五蘊","是故空中無色，無受想行識。",10,62],[6,"己二：對迷色重者破十二入","無眼耳鼻舌身意；無色聲香味觸法。",10,82],[6,"己三：對心色並迷者破十八界","無眼界，乃至無意識界。",10,162],[5,"戊二：破二乘法相（分二）","",11,0],[6,"己初：破緣覺十二因緣法","無無明，亦無無明盡；乃至無老死，亦無老死盡。",11,1],[6,"己二：破聲聞四諦法","無苦集滅道。",12,0],[5,"戊三：破權教菩薩法相","無智，亦無得。",13,0],[4,"丁四：證果（分二）","",14,0],[5,"戊初：明菩薩得斷果","以無所得故！菩提薩埵，依般若波羅密多故，心無罣礙，無罣礙故，無有恐怖，遠離顛倒、夢想，究竟涅槃。",14,1],[5,"戊二：明諸佛得智果","三世諸佛，依般若波羅密多故，得阿耨多羅三藐三菩提！",15,0],[2,"乙二：密說般若（分二）","",16,0],[3,"丙初：出名嘆益","故知般若波羅密多，是大神咒，是大明咒，是無上咒，是無等等咒。能除一切苦！真實不虛！",16,1],[3,"丙二：正說咒語","故說般若波羅密多咒，即說咒曰：揭諦，揭諦，波羅揭諦，波羅僧揭諦，菩提娑婆訶！",16,71]];
const kpAt = (c, s) => { let i = -1, p = ''; KP.forEach((r, j) => { if (r[3] < c || r[3] === c && r[4] <= s) { const k = r[3] + ':' + r[4]; if (k !== p) i = j; p = k; } }); return i; };
const kpGo = (i, from, y) => {
  const up = new Set(); for (let j = i, l = KP[i][0]; j >= 0; j--) if (KP[j][0] < l) { up.add(j); l = KP[j][0]; }
  let h = '', d = 0;
  KP.forEach((r, j) => { while (d < r[0]) { h += '<ul>'; d++; } while (d > r[0]) { h += '</li></ul>'; d--; } if (j && KP[j - 1][0] >= r[0]) h += '</li>'; h += `<li${up.has(j) ? ' class="up"' : ''}><a href="${link(r[3], r[4])}" data-i="${j}"${j === i ? ' aria-current="true"' : ''}><b>${esc(r[1])}</b>${j === i ? '<em>您讀到這裡</em>' : ''}${r[2] ? `<span>${esc(r[2])}</span>` : ''}</a>`; });
  while (d) { h += '</li></ul>'; d--; }
  sheet('《心經》科判表', '總科分判表，書上第26頁', '', `<div class="km">${h}</div>`, null); back = from;
  if (y !== undefined) { const b = document.createElement('button'); b.type = 'button'; b.className = 'ys-k'; b.setAttribute('aria-label', '回到目錄'); b.innerHTML = '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14.5 5.5 8 12l6.5 6.5"/></svg>目錄'; b.onclick = e => { e.stopPropagation(); toc(y); }; sh.querySelector('.ys-x').before(b); sh.classList.add('ky'); }
  const bd = sh.querySelector('.ys-bd'), c = bd.querySelector('[aria-current]'); if (c) bd.scrollTop = Math.max(0, c.offsetTop - bd.offsetTop - bd.clientHeight * .38);
  bd.addEventListener('click', e => { const a = e.target.closest('a'); if (a && goto(KP[+a.dataset.i][3], KP[+a.dataset.i][4])) e.preventDefault(); });
};
X.part(P => P.els.flatMap(e => [...(e.matches('h3.sec') ? e.querySelectorAll(':scope>.seg') : e.querySelectorAll('h3.sec>.seg'))]).forEach(e => { const n = +e.dataset.i, i = KP.findIndex(r => r[3] === D.book && r[4] === n); if (i >= 0) { e.classList.add('kh'); e.dataset.k = i; e.setAttribute('role', 'button'); e.setAttribute('aria-haspopup', 'dialog'); const m = document.createElement('i'); m.className = 'kmi'; m.setAttribute('aria-hidden', 'true'); const q = e.querySelector('.ki'), l = q ? q.previousSibling : e.lastChild; if (l && l.nodeType === 1 && l.classList.contains('fx')) l.appendChild(m); else if (l && l.nodeType === 3 && l.length > 3) { const w = document.createElement('span'); w.className = 'fx'; w.appendChild(l.splitText(l.length - 2)); w.appendChild(m); e.insertBefore(w, q); } else e.insertBefore(m, q); } }));
X.part(P => { if (D.book > 2 && D.book < 17) P.els.flatMap(e => [...e.querySelectorAll('.tv .gn,.tv .lf')]).forEach(e => { const w = e.textContent.trim(), i = KP.findIndex(r => (r[1] === w || r[1].replace(/（分.）$/, '') === w) && Math.abs(kpAt(D.book, 1e4) - KP.indexOf(r)) < 14); if (/^[甲乙丙丁戊己][初二三四]：/.test(w) && i >= 0) { const s = document.createElement('span'); s.className = 'kh'; const w0 = e.closest('.tv').querySelector('.gn').textContent.trim(); s.dataset.k = KP.findIndex(r => r[1] === w0); const q = e.firstElementChild && e.firstElementChild.tagName === 'SPAN' && e.children.length === 1 && e.classList.contains('gn') ? e.firstElementChild : e; while (q.firstChild) s.appendChild(q.firstChild); q.appendChild(s); } }); });
let IDX = null, qT = 0;
qb.onclick = e => {
  e.stopPropagation(); if (sh && back === qb) return close();
  sheet('搜尋整本課文', '', '<div class="yq"><input type="search" enterkeyhint="search" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" placeholder="輸入要找的字" aria-label="要找的字"></div><p class="yq-n" aria-live="polite"></p>', '<div class="yf"></div>', qb);
  sh.classList.add('full');
  const box = sh, bd = sh.querySelector('.ys-bd'), out = sh.querySelector('.yf'), inp = sh.querySelector('input'), n = sh.querySelector('.yq-n');
  const names = c => { const r = TOC.filter(r => r[2] === c && r[1] === 1)[0]; return r ? r[0] : ''; };
  const secOf = (c, s) => { let l = names(c); for (const r of TOC) if (r[2] === c && r[3] <= s) l = r[0]; return l; };
  const run = async () => {
    const q = inp.value.trim();
    if (!q) { out.innerHTML = n.textContent = ''; return; }
    if (!IDX) { try { IDX = await fetch('../search/yaoshi.json').then(r => r.json()); } catch (e) { n.textContent = '現在連不上網路，沒辦法搜尋。'; return; } if (inp.value.trim() !== q) return; }
    const R = IDX.filter(r => r[2].includes(q)); n.textContent = R.length ? `找到 ${R.length} 句` : '課文裡沒有找到，可以少打幾個字。';
    out.innerHTML = R.slice(0, 200).map(r => { const i = r[2].indexOf(q), a = Math.max(0, i - 16); return `<a href="${link(r[0], r[1])}" data-c="${r[0]}" data-s="${r[1]}"><small>${esc(secOf(r[0], r[1]))}</small>${a ? '…' : ''}${esc(r[2].slice(a, i))}<mark>${esc(q)}</mark>${esc(r[2].slice(i + q.length, i + 60))}</a>`; }).join(''); bd.scrollTop = 0;
  };
  inp.addEventListener('input', () => { clearTimeout(qT); qT = setTimeout(run, 200); });
  inp.addEventListener('keydown', e => { if (e.key === 'Enter') { clearTimeout(qT); run(); inp.blur(); } });
  bd.addEventListener('click', e => { const a = e.target.closest('a'); if (a && goto(+a.dataset.c, +a.dataset.s)) e.preventDefault(); });
  const vv = window.visualViewport, fit = () => { if (!box.isConnected) { vv.removeEventListener('resize', fit); vv.removeEventListener('scroll', fit); return; } const k = vv.scale < 1.05 && innerHeight - vv.height > 120; box.classList.toggle('kb', k); if (k) { box.style.setProperty('--vt', vv.offsetTop + 'px'); box.style.setProperty('--vh', vv.height + 'px'); } };
  if (vv) { vv.addEventListener('resize', fit); vv.addEventListener('scroll', fit); }
  inp.focus({ preventScroll: true });
};
const zb = $('zyb'), zHd = D => { const H = []; D.blocks.reduce((n, b) => { const k = b.t === 'h' ? /^【註([一二三四五])/.exec(b.l) : null; if (k) H.push([n, '一二三四五'.indexOf(k[1]) + 1]); return n + (b.segs || []).length; }, 0); return H; };
const zpt = () => { const b = document.body.classList.contains('bk-on') && document.querySelector('.book') || document.body; if (zb.parentNode !== b) b.append(zb); };
zb.onclick = e => {
  e.preventDefault(); X.use(20); const P = X.rec(20), H = zHd(P.D), zOf = i => { let z = 1; for (const [n, k] of H) if (n <= i) z = k; return z; }, w = {}, f = history.state && history.state.zy || 0; let z = 0;
  for (const i of X.seen()) { const k = zOf(i); w[k] = (w[k] || 0) + X.segs[i].textContent.length; }
  if (f && w[f]) z = f; else for (const k in w) if (!z || w[k] > w[z]) z = +k;
  if (z === f) return history.back(); const [c, s] = P.D.zy[z || 1];
  X.get(c).then(Q => { const g = Q && Q.segs[s], y = g && g.querySelector('.zy[href$="=' + (z || 1) + '"]'); let o = 0; if (y) { const r = document.createRange(); r.setStart(g, 0); r.setEndBefore(y); o = r.toString().length; } X.open(c, s, o); });
};
zb.hidden = D.book !== 20; zpt(); X.zf(zpt); X.on(c => { zb.hidden = c !== 20; zpt(); });
X.pt = { T: PGT, L: TOC.filter(r => r[2]).map(r => [null, r[0], r[5], r[1], r[2], r[3]]), at: () => { const n = X.now(); let k = -1; X.pt.L.forEach((r, j) => { if (r[4] < D.book || r[4] === D.book && r[5] <= n) k = j; }); return k; } };
X.on((c, tap) => { if (tap || !op) return; if (!X.win().some(q => String(op[0]) in (X.rec(q).D.tt || {}))) setG(null); });
})();
