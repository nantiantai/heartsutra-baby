(function(){var XJU;try{XJU=new URL('../version.txt',document.currentScript&&document.currentScript.src||location.href)}catch(e){return}var V='529',k=0;XJU.search='?p='+V;function hold(){var c=document.body.classList;return c.contains('calmode')||c.contains('xj-pl')||!!window.xjStop||!!(window.xjHold&&window.xjHold())}function bar(){if(document.getElementById('xjupd'))return;var b=document.createElement('button');b.id='xjupd';b.type='button';b.textContent='有新內容，點此更新';b.style.cssText='position:fixed;left:50%;top:calc(env(safe-area-inset-top,0px) + 10px);transform:translateX(-50%);z-index:2147483000;padding:10px 20px;border:0;border-radius:999px;background:#2742c4;color:#fff;font:inherit;font-size:17px;box-shadow:0 4px 16px rgba(0,0,0,.35);cursor:pointer';b.onclick=function(){location.reload()};document.body.appendChild(b)}if(navigator.serviceWorker)navigator.serviceWorker.addEventListener('message',function(e){if(!e.data||!e.data.xjupd)return;var g='xj-upd-'+e.data.xjupd;try{if(sessionStorage.getItem(g))return;sessionStorage.setItem(g,'1')}catch(x){}if(hold())bar();else location.reload()});function ck(f){if(document.hidden||!window.fetch)return;var n=Date.now();if(n-k<3e5)return;k=n;fetch(XJU,{cache:'no-store'}).then(function(r){return r.ok?r.text():''}).then(function(t){t=(t||'').trim();if(!t||t===V||document.documentElement.hasAttribute('data-xj-saved'))return;if(f||hold())return bar();var g='xj-upd-'+t;try{if(sessionStorage.getItem(g))return;sessionStorage.setItem(g,'1')}catch(e){return}fetch(location.href.split('#')[0],{cache:'reload'}).catch(function(){}).then(function(){location.reload()})}).catch(function(){})}addEventListener('pageshow',function(e){if(e.persisted)k=0;ck()});document.addEventListener('visibilitychange',function(){if(!document.hidden){k=0;ck()}});setInterval(function(){ck(1)},3e5)})();
(function(){var de=document.documentElement,F=document.fonts;
  if(de.hasAttribute('data-xj-kf')){de.classList.add('kai');return;}
  var kai=function(){requestAnimationFrame(function(){de.classList.add('kai');});};
  if(!F||!F.load){kai();return;}
  var b=document.body,u=b?Array.from(new Set((b.textContent||'').replace(/\s+/g,''))).join(''):'';
  Promise.all([F.load('17px "TW-Kai Pg"',u),F.load('17px "TW-Kai Web"',u)]).then(kai,function(){});
})();
(function(){
const LIFE = (() => {
  const obs = [], offs = [], W = window;
  const keep = K => K && class extends K { constructor(...a) { super(...a); obs.push(this); } };
  const own = t => { t.addEventListener = (n, f, o) => { EventTarget.prototype.addEventListener.call(t, n, f, o); offs.push(() => t.removeEventListener(n, f, o)); }; return t; };
  const end = () => {
    obs.forEach(o => { try { o.disconnect(); } catch (e) {} });
    offs.forEach(f => { try { f(); } catch (e) {} });
    for (let n = setTimeout(() => {}, 0); n > 0; n--) { clearTimeout(n); clearInterval(n); }
    for (let n = requestAnimationFrame(() => {}), k = 0; n > 0 && k < 5000; n--, k++) cancelAnimationFrame(n);
  };
  return { own, end, RO: keep(W.ResizeObserver), MO: keep(W.MutationObserver), mm: q => { const m = W.matchMedia(q); return m.addEventListener ? own(m) : m; } };
})();
const ResizeObserver = LIFE.RO, MutationObserver = LIFE.MO, matchMedia = LIFE.mm;
let D = JSON.parse(document.getElementById('data').textContent);
const unD = D => { const un = s => s.replace(/\u2028([\u2000-\u2009]+)\u2029/g, (m, d) => '\ue000' + [...d].map(c => c.charCodeAt(0) - 8192).join('') + '\ue001'); D.blocks = D.blocks.flatMap(b => b.t === 'ben' ? b.items.map(i => ({ ...i, t: i.k, segs: i.segs.map(un) })) : b.segs ? { ...b, segs: b.segs.map(un) } : b); return D; }; if (D.book) unD(D);
if (D.book) (() => {
  const a = document.createElement('a'), m = D.zy && /^#n=([1-5])$/.exec(location.hash); a.className = 'zyb'; a.id = 'zyb'; a.href = '#'; a.hidden = !D.zy;
  a.innerHTML = '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 6l-6 6 6 6"/></svg>回到課文';
  document.body.appendChild(a);
  if (!m) return; let n = 0, z = ''; try { z = sessionStorage.getItem('xj-zy'); sessionStorage.removeItem('xj-zy'); } catch (e) {}
  for (const b of D.blocks) { if (b.t === 'h' && b.l.startsWith('【註' + '一二三四五'[m[1] - 1])) { history.replaceState(z === m[1] ? { zy: 1 } : null, '', '#s=' + n + '&z=' + m[1]); break; } n += (b.segs || []).length; }
})();
const $ = id => document.getElementById(id);
function mX(x, w) {
  const t = $('calb') && $('calb').parentElement, b = t && t.getBoundingClientRect();
  let lo = 8, hi = innerWidth - w - 8;
  if (b && b.width >= w) { lo = Math.max(lo, b.left); hi = Math.min(hi, b.right - w); }
  return Math.max(lo, Math.min(hi, x));
}
function mY(btn, menu) {
  const bar = btn.closest('.bar') || btn, b = bar.getBoundingClientRect();
  menu.style.maxHeight = ''; menu.style.overflowY = '';
  const sk = bar !== btn && $('seek') && $('seek').parentElement, st = sk && sk.offsetHeight ? Math.min(b.top, sk.getBoundingClientRect().top) : b.top;
  const h = menu.offsetHeight, w = menu.offsetWidth, below = innerHeight - b.bottom - 14, above = st - 14;
  const side = bar !== btn && bar.closest('.side'), sr = side && side.getBoundingClientRect();
  const lim = px => { menu.style.maxHeight = px + 'px'; menu.style.overflowY = 'auto'; };
  let top;
  if (h <= below) top = b.bottom + 6;
  else if (sr && sr.left - 16 >= w) {
    menu.style.left = '8px'; menu.style.left = Math.max(8, sr.left - menu.offsetWidth - 8) + 'px';
    if (h > innerHeight - 16) lim(innerHeight - 16);
    top = Math.max(8, Math.min(b.bottom, innerHeight - 8) - Math.min(h, innerHeight - 16));
  }
  else if (below >= 150 || below >= above) { lim(below); top = b.bottom + 6; }
  else if (h <= above) top = st - 6 - h;
  else { lim(above); top = 8; }
  menu.style.top = top + 'px';
  menu.scrollTop = 0;
  if (menu.style.maxHeight && menu.classList.contains('lym') && !menu.querySelector('.ly-dir')) { const c = menu.querySelector('.lh-g [aria-checked="true"]'); menu.scrollTop = c ? Math.max(0, c.offsetTop - (menu.clientHeight - c.offsetHeight) / 2) : 0; }
  menu._mY = () => mY(btn, menu);
}
function mP(btn, menu, rt) {
  menu.style.left = '8px'; const r = btn.getBoundingClientRect(), w = menu.offsetWidth;
  menu.style.left = mX(rt ? r.right - w : r.left, w) + 'px';
  mY(btn, menu); menu._mY = () => mP(btn, menu, rt); menu._bt = () => btn.getBoundingClientRect().top; menu._by = menu._bt();
  menu._re = (rot, end) => { if (!btn.offsetWidth) { if (!end) return; menu.hidden = true; btn.setAttribute('aria-expanded', 'false'); return; } const y = menu.scrollTop; if (menu._bd) menu._bd(); mP(btn, menu, rt); menu.scrollTop = y; const q = menu.getBoundingClientRect(); if (end) if (q.top < -1 || q.bottom > innerHeight + 1) { menu.hidden = true; btn.setAttribute('aria-expanded', 'false'); } };
}
let mrT = 0, mrW = innerWidth, mrA = 0, mrL = innerWidth;
const turning = () => Date.now() - mrA < 1800 || Math.abs(innerWidth - mrL) > 40 && !(window.visualViewport && visualViewport.scale > 1.02);
addEventListener('orientationchange', () => { mrA = Date.now(); });
addEventListener('resize', () => {
  const rot = innerWidth !== mrW, go = end => document.querySelectorAll('.thm:not([hidden])').forEach(m => { if (m._re) m._re(rot, end === true); }); if (innerWidth !== mrL) { mrL = innerWidth; mrA = Date.now(); }
  clearTimeout(mrT); requestAnimationFrame(go); mrT = setTimeout(() => { go(); mrT = setTimeout(() => { mrW = innerWidth; go(true); }, 800); }, 320);
});
let msR = 0; const THM = document.getElementsByClassName('thm'), thmOn = () => { for (let i = 0; i < THM.length; i++) if (!THM[i].hidden) return true; return false; };
addEventListener('scroll', () => { if (msR || !thmOn()) return; msR = requestAnimationFrame(() => { msR = 0; document.querySelectorAll('.thm:not([hidden])').forEach(m => { const q = m._bt && m._bt(); if (q == null || Math.abs(q - m._by) < 2) return; const y = m.scrollTop; m._by = q; if (m._mY) m._mY(); else if (m._re) m._re(false); m.scrollTop = y; }); }); }, { passive: true });
function qTip(menu, head) {
  const tip = menu.querySelector(':scope > .thm-tip'); if (!tip || !head || head.querySelector('.qt-b')) return;
  tip.classList.add('t2-help'); tip.hidden = true;
  const b = document.createElement('button'); b.type = 'button'; b.className = 't2-q qt-b'; b.textContent = '?';
  b.setAttribute('aria-label', '說明'); b.setAttribute('aria-expanded', 'false');
  head.classList.add('qt-h'); head.appendChild(b);
}
document.addEventListener('click', e => {
  const b = e.target.closest && e.target.closest('.qt-b'); if (!b) return;
  e.stopPropagation();
  const m = b.closest('.thm'), t = m && m.querySelector(':scope > .t2-help'); if (!t) return;
  const on = t.hidden; t.hidden = !on; b.setAttribute('aria-expanded', on);
  if (m._mY) m._mY(); else { const r = m.getBoundingClientRect(); if (r.bottom > innerHeight - 8) m.style.top = Math.max(8, innerHeight - 8 - m.offsetHeight) + 'px'; }
}, true);
const esc = s => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const MKS = [...'①②③④⑤⑥⑦⑧⑨⑩⑪⑫⑬⑭⑮⑯⑰⑱⑲⑳㉑㉒㉓㉔㉕㉖㉗㉘㉙㉚㉛㉜㉝㉞㉟㊱㊲㊳㊴㊵㊶㊷㊸㊹㊺㊻㊼㊽㊾㊿'], MKRE = /[\u2460-\u2473\u3251-\u325f\u32b1-\u32bf]/g, MKT = /[\u2460-\u2473\u3251-\u325f\u32b1-\u32bf]/;
const NB = {}; (D.notes || []).forEach((x, i) => { const m = /^([\u2460-\u2473\u3251-\u325f\u32b1-\u32bf])\s*[：:]\s*([\s\S]*)$/.exec(String(x)); if (m && !(m[1] in NB)) NB[m[1]] = m[2]; else if (MKS[i] && !(MKS[i] in NB)) NB[MKS[i]] = String(x); });
let REFS = {}; let rfs = {};
let nts = {}, NUM = {}; Object.keys(NB).forEach(c => { NUM[c] = MKS.indexOf(c) + 1; });
const isMk = c => c in NB || c in nts;
const NU = D.nu || {}, nLk = (c, h) => /^https:\/\/cbetaonline\.dila\.edu\.tw\/[\w\/-]+$/.test(NU[c] || '') ? h.replace(/CBETA線上閱讀(?=）$)/, `<a class="nlk" href="${NU[c]}" target="_blank" rel="noopener">$& ↗</a>`) : h;
const noteBody = c => c in nts ? nts[c] : c in NB ? NB[c] : '';
const fn0 = s => { s = esc(s); if (!Object.keys(NB).length && !Object.keys(nts).length) return s; return s.replace(MKRE, m => { if (!isMk(m)) return m; const k = NUM[m] || 0, d = MKS[k - 1] || m; return d === m ? `<a class="fn" href="#n${k}">${m}</a>` : `<a class="fn rn" href="#n${k}" data-n="${d}"><span class="fni">${m}</span></a>`; }); };
const ZN = '一二三四五', zyf = h => D.book && !D.zy ? h.replace(/註([一二三四五])(?=）)/g, (m, k) => `<a class="zy" href="20.html#n=${ZN.indexOf(k) + 1}" aria-label="看註${k}">${m}</a>`) : h;
const jzf = h => zyf(D.jz ? h.replace(/\ue000(\d+)\ue001/g, (m, k) => `<button type="button" class="jz" data-j="${k}">〔校${k}〕</button>`) : h);
const fn = s => D.bio ? fn0(s).replace(/[\u3400-\u4DBF]/g, m => `<span class="rare">${m}</span>`).replace(/（音[^）]{1,12}）/g, m => `<small class="yin">${m}</small>`) : fn0(s);
const kil = h => D.book ? h.replace(/\n(　*)([^\n]*)/g, '<span class="ki">\n<i>$1</i>$2</span>').replace(/（分[二三四]）/g, '<span class="fx">$&</span>') : h;
const sp0 = s => kil(jzf(fn(s)));
let joF = null;
const ttV = [];
const jkb = x => `<button type="button" class="jk" data-x="${x}" aria-label="講解：${esc(D.tt[x])}"></button>`;
const fmt = t => { if (!isFinite(t)) return '--:--'; t = Math.max(0, Math.floor(t)); const h = Math.floor(t/3600), m = Math.floor(t%3600/60), s = String(t%60).padStart(2,'0'); return h ? `${h}:${String(m).padStart(2,'0')}:${s}` : `${m}:${s}`; };
const store = { m: {}, get(k){ if (k in store.m) return store.m[k]; try { return localStorage.getItem(k); } catch(e) { return null; } }, set(k,v){ try { localStorage.setItem(k,v); delete store.m[k]; return true; } catch(e) { if (/^xj-(imm|vhide|vsmall|vt|layout|lh2?|tw.*|page|pp|fs|font|follow|hlc|ulc|focus|theme|contrast|aud2|rate|open|bmfold|rlg-open)$/.test(k)) store.m[k] = String(v); return false; } } };
if (location.hash === '#edit') store.set('xj-edit', '1');
if (location.hash === '#noedit') store.set('xj-edit', '0');
const isOwn = () => store.get('xj-own') === '1' && store.get('xj-edit') !== '0';
const EDIT = isOwn();
addEventListener('pageshow', e => { if (e.persisted && isOwn() !== EDIT) location.reload(); });
const ownChk = () => { if (isOwn() === EDIT) return; const c = document.body.classList; if (c.contains('calmode') || c.contains('pl') || c.contains('xj-pl') || (window.xjHold && window.xjHold())) setTimeout(ownChk, 3000); else location.reload(); };
addEventListener('xj-cs-own', ownChk);
addEventListener('storage', e => { if (e.key === 'xj-own' || e.key === 'xj-edit') ownChk(); });
addEventListener('hashchange', () => { if (/^#(no)?edit$/.test(location.hash)) location.reload(); });
document.documentElement.classList.toggle('cal-own', EDIT);
const VT = !!D.vt, isVt = () => VT && document.documentElement.classList.contains('vt'); if (VT && store.get('xj-vt') === '1') document.documentElement.classList.add('vt');
const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;

$('disc').textContent = D.disclaimer || '';
$('disc').style.setProperty('--dn', [...(D.disclaimer || '')].length);
$('ytl').href = 'https://www.youtube.com/watch?v=' + encodeURIComponent(D.video);
const cnum = k => { const d = '〇一二三四五六七八九'; if (k <= 10) return k === 10 ? '十' : d[k]; if (k < 20) return '十' + d[k - 10]; if (k < 100) return d[Math.floor(k / 10)] + '十' + (k % 10 ? d[k % 10] : ''); return String(k); };
const range = r => { const a = r[0].match(/(\d+)頁\s*(\d+)行/), b = r[1].match(/(\d+)頁\s*(\d+)行/); if (!a || !b) return ''; return a[1] === b[1] ? `${a[1]}頁 ${+a[2]}–${+b[2]}行` : `${a[1]}頁${+a[2]}行–${b[1]}頁${+b[2]}行`; };
const wt = s => s.replace(/[\s─━│┃┌┐└┘├┤┬┴┼═║╔╗╚╝]/g, '').length + (s.match(/（……）/g) || []).length * 12;
let W = [], toc = []; let html = '', n = 0, nb = 0, qaDone = false, inPoem = false;
const BXC = { '─': 'xh', '━': 'xh', '│': 'xv', '┃': 'xv', '┌': 'xdr', '┐': 'xdl', '└': 'xur', '┘': 'xul', '├': 'xvr', '┤': 'xvl', '┼': 'xvh', '┬': 'xhd', '┴': 'xhu', '║': 'xvv' };
const flat = s => s.replace(/\s*\n\s*/g, ' ');
const gfmt = s => [...String(s)].map(c => c === ' ' ? '<i class="hs"> </i>' : /[0-9.\-]/.test(c) ? `<i class="hw">${c}</i>` : BXC[c] ? `<i class="bx ${BXC[c]}">${c}</i>` : fn0(c)).join('');
const spans = list => list.map(s => { W.push(wt(s)); return `<span class="seg" data-i="${n++}"${s ? ' tabindex="0"' : ''}>${sp0(s)}</span>`; }).join('');
const vbr = (h, hd) => h.replace(/>([^<]+)</g, (m, t) => '>' + (hd ? t.replace(/\s*[:：]\s*/, x => `<span class="hc">${x}</span><span class="hg"></span>`) : t).replace(/[【】]/g, '<span class="vbr">$&</span>') + '<');
const phV = s => s.split(/ +(?![:：)）]|.$)/), emV = x => [...x].reduce((a, c) => a + (c > '~' ? 1 : .5), 0), brV = (p, y) => p[0][0] === '(' && emV(p[0]) < y.a - 1, lbV = s => /^【[^【】]+】$|[:：]$/.test(s);
let VY = null;
const mkVY = B => { const y = { a: 0, b: 0, t: 0, m: 0 }; for (const b of B) { const P = b.segs.map(phV), k = b.y || 'c', put = (p, q) => { y.a = Math.max(y.a, emV(p)); y.b = Math.max(y.b, emV(q)); }; if (k === 'c') { if (P.every(p => p.length < 2)) for (let i = 0; i + 1 < P.length; i += 2) put(P[i][0], P[i + 1][0]); else P.forEach(p => { if (!brV(p, y) && !(p.length % 2 && p.length > 1)) for (let i = 0; i + 1 < p.length; i += 2) put(p[i], p[i + 1]); }); } if (k === 'l') P.forEach(p => { const w = p.reduce((a, x) => a + emV(x) + .8, -.8); y.m = Math.max(y.m, w); if (p.length === 2) y.t = Math.max(y.t, w); }); } return y; };
const vcV = (x, c, st) => `<span class="vc${c ? ' ' + c : ''}"${st ? ` style="--w:${emV(x)}em;${st}"` : ''}>${fn(x)}</span>`, VG = ' ', VB = '<br class="vb">';
const segV = (h, c) => `<span class="seg${c ? ' ' + c : ''}" data-i="${n++}" tabindex="0">${h}</span>`;
const spansV = b => {
  const k = b.y || 'c', P = b.segs.map(phV), one = k === 'c' && P.length > 1 && P.every(p => p.length < 2);
  return P.map((p, i) => {
    W.push(wt(b.segs[i]));
    if (lbV(b.segs[i])) return segV(vcV(b.segs[i]), 'vl' + (i ? '' : ' v0'));
    if (one) return (i % 2 ? '' : '<span class="vp">') + segV(fn(p[0]), i % 2 ? 've' : i < P.length - 1 ? 'vo' : '') + (i % 2 || i === P.length - 1 ? '</span>' : '');
    if (k === 'c' && !brV(p, VY) && !(p.length % 2 && p.length > 1)) { const C = p.map((x, j) => vcV(x, j % 2 ? 've' : j < p.length - 1 ? 'vo' : '')); if (p.length < 3) return segV(C.join(VG)); const Q = []; for (let j = 0; j < C.length; j += 2) Q.push('<span class="vp">' + C.slice(j, j + 2).join(VG) + '</span>'); return segV(Q.join(VG + VB), 'vf'); }
    if (p.length < 2) return segV(fn(p[0]), 'v1' + ((b.g || []).includes(i) ? ' vgp' : '') + ((b.j || []).includes(i) ? ' vj' : ''));
    if (k === 's') return segV(p.map(x => vcV(x)).join(VG + VB), (b.g || []).includes(i) ? 'vgp' : '');
    if (k === 'l') { const w = p.reduce((a, x) => a + emV(x) + .8, -.8); return segV(p.map((x, j) => vcV(x, j < p.length - 1 ? 'vm' : j === 1 && VY.t > w ? 'vq' : '', j && j === p.length - 1 && j === 1 && VY.t > w ? `--p:${(VY.t - w).toFixed(2)}em` : '')).join(VG), (b.j || []).includes(i) ? 'vj' : ''); }
    if (k === 't' && p.length > 1 && !/【/.test(p[0])) { const h = b.k || 1, H = [p.slice(0, h), p.slice(h)]; return segV(H.map((q, j) => `<span class="vh vh${j}">${q.map((x, m) => vcV(x, (j ? 'q' : 'p') + m)).join(VG)}</span>`).join(VG)); }
    return segV(p.map((x, j) => vcV(x, j < p.length - 1 ? 'vm' : '')).join(VG));
  }).join('');
};
const vSt = b => { const k = b.y || 'c', z = x => x.toFixed(2).replace(/\.?0+$/, ''); return k === 'c' && VY.b ? ` style="--va:${z(VY.a + .04)}em;--vb:${z(VY.b + .04)}em"` : k === 'l' ? ` style="--vt:${z(VY.m)}em"` : ''; };
const mkHtml = () => {
VY = null; W = []; toc = []; html = ''; n = nb = 0; qaDone = inPoem = false;
if (D.book) D.blocks.forEach((b, i, B) => { if (!/^(tb|img)$/.test(b.t)) return; let a = i; while (a && (B[a - 1].t === 'note' || B[a - 1].ct || b.t === 'tb' && B[a - 1].t === 'h') && !B[a - 1].ge) a--; if (a < i || b.m) { B[a]._g = 1; B[a]._p = b.p; b._e = 1; } });
let bi = -1;
for (const b of D.blocks) {
  bi++; if (b.in) continue;
  if (b._g) html += `<div class="tk"${b._p ? ` data-p="${b._p}"` : ''}>`;
  if (b.t === 'text' || b.t === 'ben') {
    nb++; const id = 'b' + nb;
    toc.push([id, `本文${cnum(nb)}`]); REFS[nb] = b.ref;
    let inner;
    if (b.t === 'text') inner = b.ref.map(x => `<p>${esc(x.split('｜')[0])}</p>`).join('');
    else inner = b.items.map(it => {
      if (it.k === 'img') return `<figure class="bimg"><a href="${esc(it.src)}" target="_blank" rel="noopener" title="點開看大圖"><img src="${esc(it.src)}" alt="${esc(it.alt || '')}" loading="lazy"${it.w ? ` width="${it.w}" height="${it.h}"` : ''}></a>${it.alt ? `<figcaption>${esc(it.alt)}（點圖可放大）</figcaption>` : ''}</figure>`;
      if (it.k === 'tbl') { W.push(wt(it.text)); return `<div class="tbl seg" data-i="${n++}" tabindex="0">${esc(it.text)}</div>`; }
      if (it.k === 'grid') {
        const base = n; it.segs.forEach(s => W.push(wt(s))); n += it.segs.length;
        const part = x => typeof x === 'number' ? `<span class="seg gs" data-i="${base + x}" tabindex="0">${gfmt(it.segs[x])}</span>` : gfmt(x);
        return `<div class="grid" style="--gw:${it.gw || 24}">` + it.lines.map(L => `<div class="gl"><span class="gl-a">${L.a.map(part).join('')}</span>${L.b.length ? `<span class="gl-b">${L.b.map(part).join('')}</span>` : ''}</div>`).join('') + `</div>`;
      }
      return `<p class="bp${it.segs.some(s => /\n/.test(s)) ? ' kp' : ''}">${spans(it.segs)}</p>`;
    }).join('');
    html += `<section class="ben${b.t === 'ben' ? ' timed' : ''}" id="${id}"><div class="ben-h">本文${D.benSource ? ` <span class="src">出自${esc(D.benSource).replace('斌宗法師述', '<sup>上</sup>斌<sup>下</sup>宗法師<span class="gap"></span>述')}</span>` : ''} <span class="bref" data-b="${nb}">${esc(range(b.ref))}</span></div>${inner}</section>`;
    continue;
  }
  if (b.t === 'cv') { const u = b.l.map(x => `<span class="cv-${x[0]}">${esc(x[1])}</span>`).join(''); html += `<div class="cv cv${b.k}" role="img" aria-label="${esc(b.l.map(x => x[1]).join('　'))}"><i class="sg1">${spans(b.segs)}</i><div class="cvi">${u}</div></div>`; toc.push(['cv', b.n]); continue; }
  if (b.t === 'hr') { if (inPoem) { html += '</div></div>'; inPoem = false; } if (!D.vt) html += '<hr class="sep">'; continue; }
  if (D.book && b.m && /^(tb|img|note)$/.test(b.t)) { toc.push(['tp' + b.x, D.tt[b.x]]); html += `<div class="jl" id="tp${b.x}" data-m="${b.x}"${b.p ? ` data-p="${b.p}"` : ''}>${jkb(b.x)}</div>`; }
  if (D.book && b.segs && !b.top && /^(tb|img)$/.test(b.t)) html += `<p class="sg0">${spans(b.segs)}</p>`;
  if (b.t === 'sig') { html += `<p class="sig${b.pb ? ' pbk' : ''}">${b.lines.map(x => `<span>${esc(x)}</span>`).join('')}</p>${D.book && bi && D.blocks[bi - 1].t === 'h' ? '</div>' : ''}`; continue; }
  if (b.t === 'img') { html += `<figure class="dx${b.top ? ' dxt' : ''}">${b.top ? `<i class="sg1">${spans(b.segs)}</i>` : ''}<img${b.top ? ' loading="lazy"' : ''} src="${esc(b.src)}" alt="${esc(b.alt || '')}" decoding="sync"${b.w ? ` width="${b.w}" height="${b.h}"` : ''}>${b.cap ? `<figcaption>${esc(b.cap).replace(/\^(.)\^/g, '<sup>$1</sup>')}</figcaption>` : ''}</figure>`; if (b._e) html += '</div>'; continue; }
  if (b.t === 'v') { html += b.sp ? `<p class="para vsp vy-${b.y || 'c'}${b.k ? ' vk' + b.k : ''}"${vSt(b)}>${vbr(spansV(b))}</p>` : `<p class="para verse">${spans(b.segs)}</p>`; continue; }
  if (b.t === 'note') { html += `<p class="enote${b.k ? ' tth' + b.k : ''}"><span>${esc(b.text)}</span></p>`; continue; }
  if (b.t === 'tb') { html += !b.v ? `<div class="tbw" tabindex="0">${b.h}</div>` : `${jzf(b.v[0].T ? b.ex ? `<div class="tw"${b.p ? ` data-p="${b.p}"` : ''}><div class="tt txw"><div class="td"></div><hr class="tdl"><div class="tx">${D.blocks.slice(bi + 1, bi + 1 + b.ex).map(x => `<p class="para">${spans(x.segs)}</p>`).join('')}</div></div></div>` : `<div class="tw"${b.p ? ` data-p="${b.p}"` : ''}><div class="tt td"></div></div>` : b.h).replace('"tw"', `"tw" data-v="${ttV.push([b.v[0].T && b.h.split('\n'), b.v]) - 1}"`)}${b.dl && !b.ex ? '<hr class="tdl">' : ''}${b.cap ? `<p class="tcp">${esc(b.cap)}</p>` : ''}`; if (b._e) html += '</div>'; continue; }
  if (b.t === 'h' && D.book) {
    const id = 'sec' + D.book + '_' + (toc.length + 1), x = b.x; toc.push([id, b.l]);
    const nx = D.blocks[bi + 1]; html += `${b.g ? '<div class="hk">' : nx && nx.t === 'sig' ? '<div class="hk ttl">' : ''}<h3 class="sec lv${b.lv}${b.pb ? ' pbk' : ''}${/^[甲乙丙丁戊己][初一二三四]：/.test(b.l) ? ' kph' : ''}${b.ct ? ' ctr' : ''}" id="${id}">${x != null ? jkb(x) : ''}${spans(b.segs)}</h3>`; continue;
  }
  if (D.book) {
    const x = b.x; let id = '';
    if (x != null) { if (!b.c) { id = ` id="tp${x}"`; toc.push(['tp' + x, D.tt[x]]); } if (b.m) html += `<div class="jl" data-m="${x}">${jkb(x)}</div>`; }
    html += `<p class="para${b.t === 'k' ? b.segs.join('') === '般若波羅密多心經' ? ' kj kt' : ' kj' : b.t === 'v' ? ' verse' : b.t === 'li' ? ' li' : ''}${b.ct ? ' tct' : ''}"${id}>${spans(b.segs)}</p>${b.ge ? '</div>' : ''}`; continue;
  }
  if (b.t === 'h') {
    const id = 'sec' + (toc.length + 1); toc.push([id, b.segs.join('').replace(/[【】]/g, '')]);
    if (D.vt) { if (inPoem) html += '</div></div>'; html += '<div class="poem">'; }
    html += `<h3 class="sec" id="${id}">${D.vt ? vbr(spans(b.segs), 1) : spans(b.segs)}</h3>`;
    if (D.vt) { html += '<div class="pb">'; inPoem = true; const L = []; for (let j = bi + 1; j < D.blocks.length && D.blocks[j].t !== 'h'; j++) if (D.blocks[j].t === 'v') L.push(D.blocks[j]); VY = mkVY(L); }
    continue;
  }
  const segs = spans(b.segs);
  if (b.t === 'p') html += `<p class="para">${segs}</p>`;
  else {
    let cls = b.t, id = '';
    if (b.t === 'q' && !qaDone) { qaDone = true; cls += ' qa0'; id = ' id="qa"'; toc.push(['qa', '問答']); }
    html += `<p class="${cls}"${id}><b class="lb">${b.t === 'q' ? '問' : '答'}</b><span>${segs}</span></p>`;
  }
}
if (inPoem) html += '</div></div>';
if (D.notes && D.notes.length) {
  toc.push(['notes', '附註']);
  html += `<section class="notes" id="notes"><h2>附註</h2>${D.notes.map((x,i) => `<p id="n${i+1}">${esc(x)}</p>`).join('')}</section>`;
}
return html;
};
$('body').innerHTML = mkHtml(); if (D.book && store.get('xj-page') !== '0') $('body').style.display = 'none';
const PT = {}; let WIN = D.book ? [D.book] : []; const tagC = (L, c) => { L.forEach(e => { e.dataset.c = c; e._c = c; }); return L; }; if (D.book) tagC([...$('body').children], D.book);
const tdT = (s, b, d, P) => { let o = '', q = 0, j = 0; for (let i = 0; i < s.length; i++, j++) { if (b[q] === i) { o += '\n'; q++; j = 0; } if (d && '（）〈〉《》「」─'.includes(s[i])) { P.push([s[i], q, j]); o += `<i>${s[i]}</i>`; } else o += s[i]; } return o; };
const tdH = (S, v) => v.T.map(([x, y, d, l, z, ...b], i) => { const P = [], f = z !== 100 ? ';font-size:' + z / 100 + 'em' : '', X = d ? x - (l - 100) * z / 200 : x, g = b.length ? (/^[一二三四五六七八九十]+、/.exec(S[i]) || [''])[0].length : 0; return `<span class="${d ? 'dv' : 'dh'}" style="left:${(X / z).toFixed(3)}em;top:${((d ? y : y - (l - 100) * z / 200) / z).toFixed(3)}em;line-height:${l / 100}${f}${g ? `;padding-inline-start:${g}em;text-indent:-${g}em` : ''}">${tdT(S[i], b, d, P)}</span>` + P.map(([c, q, j]) => `<b class="pu" data-v="${c}" aria-hidden="true" style="left:${(X / z + (b.length + .5 - q) * l / 100 - .5).toFixed(3)}em;top:${(y / z + j + (q && g)).toFixed(3)}em${f}"></b>`).join(''); }).join('') + `<svg viewBox="0 0 ${Math.round(v.w * 100)} ${Math.round(v.h * 100)}" aria-hidden="true"><path d="${v.d}"/>${v.l ? `<path class="dl" d="${v.l}"/>` : ''}${v.o ? `<path class="do" d="${v.o}"/>` : ''}</svg>`;
const ttSet = (t, [S, V], W, H, cap) => {
  const p = innerHeight > innerWidth; let m, k = 0, q = -1;
  for (const v of V) { const z = Math.min(cap, W / v.w, H / (v.h + (v.e || 0))), y = z * (1 - (v.b || 0)) * (p ? v.u ? 1 : .8 : v.u ? W < H * 1.1 ? .93 : .8 : 1); if (y > q) { q = y; m = v; k = z; } }
  if (t.ttv !== m) { t.ttv = m; if (S) { (t.matches('.txw') ? t.firstElementChild : t).innerHTML = tdH(S, m); t.classList.toggle('tu', !!m.u); t.style.setProperty('--w', m.w); t.style.setProperty('--h', m.h); } else t.classList.toggle('hz', m.c === 'hz'); }
  t.style.setProperty('--tz', (k < 9 ? Math.floor(k * 10) / 10 : Math.floor(k + .01)) + 'px');
};
const ttFit = (root, H, w0, L0) => {
  const L = L0 || root.querySelectorAll('.tw'); if (!L.length) return; const fs = parseFloat(getComputedStyle(root).fontSize), W = w0 || root.clientWidth, de = document.documentElement, ih = Math.min(innerHeight, de.clientHeight || 1e5);
  const h = H || Math.max(220, ih - (ih < 541 ? 59 : de.clientWidth < 603 ? 121 : 70) - 24);
  L.forEach(w => { let q = w.previousElementSibling, x = 6 + fs * (w.nextElementSibling && w.nextElementSibling.matches('.tcp') ? innerHeight < 520 ? 1.8 : 2.5 : .4); const cc = e => e && e.closest('[data-c]') && e.closest('[data-c]').dataset.c, up = e => e.previousElementSibling || (e.parentNode.matches('.tk') ? e.parentNode.previousElementSibling : null); while (q && q.matches('.sg0,.jl,.enote,.nt,.tct,.tk>h3')) { if (!q.matches('.sg0')) x += q.matches('h3') ? fs * (innerHeight < 520 ? 1.6 : 2.8) : q.matches('.jl') ? Math.max(fs * 1.9, 58) + (up(q) && cc(up(q)) === cc(q) ? 0 : 20) : fs * (q.matches('.enote') && innerHeight < 520 ? .4 : 2.7 + 2 * (Math.ceil(q.textContent.length * fs * 1.03 / W) - 1)); q = q.previousElementSibling; } ttSet(w.firstElementChild, ttV[w.dataset.v], W, Math.floor(h - x), fs); });
};
if (D.book) (() => { const b0 = $('body'); let W = 0, F = 0, I = 0; if (store.get('xj-page') === '0') { ttFit(b0); W = b0.clientWidth; F = getComputedStyle(b0).fontSize; I = innerHeight; } if (window.ResizeObserver) new ResizeObserver(() => { const b = $('body'), w = b.clientWidth, f = getComputedStyle(b).fontSize, i = innerHeight; if (w !== W || f !== F || Math.abs(i - I) > 120) { W = w; F = f; I = i; requestAnimationFrame(() => { if (!(book && book.active())) ttFit(b); }); } }).observe(b0); })();
const ttLs = c => (PT[c] && PT[c].els || [...$('body').children]).flatMap(e => e.matches('.tw') ? [e] : [...e.querySelectorAll('.tw')]);
const ttZoom = tw => {
  const z = document.createElement('div'); z.className = 'zt'; z.setAttribute('role', 'dialog'); z.setAttribute('aria-modal', 'true'); z.setAttribute('aria-label', '放大看表格');
  z.innerHTML = '<div class="zs"></div><button type="button" class="ys-x" aria-label="關閉"><svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18"/></svg></button><div class="zh">兩指放大，拖著看</div>';
  const s = z.firstChild, t = tw.firstElementChild.cloneNode(true), V = ttV[tw.dataset.v]; t.querySelectorAll('.jz').forEach(e => { e.tabIndex = -1; }); t.querySelectorAll('.tx .para').forEach(e => { e.textContent = e.textContent; }); s.appendChild(t); document.body.appendChild(z);
  const P = new Map(); let k = 1, x = 0, y = 0, w = 1, h = 1, tap = 0, rt = 0, sz = '';
  const put = () => { const W = innerWidth, H = innerHeight, a = w * k, b = h * k; x = Math.min(Math.max(W - a - 12, W / 2), Math.max(Math.min(12, W / 2 - a), x)); y = Math.min(Math.max(H - b - 12, H / 2), Math.max(Math.min(12, H / 2 - b), y)); s.style.transform = `translate(${x}px,${y}px) scale(${k})`; };
  const fit = () => { const W = innerWidth - 20, H = innerHeight - (innerWidth < innerHeight ? 116 : 20); const Z = W - (innerWidth < innerHeight ? 0 : 60); ttSet(t, V, Z, H, 60); w = t.offsetWidth; h = t.offsetHeight; sz = innerWidth + 'x' + innerHeight; mid(); };
  const mid = () => { k = 1; x = (innerWidth - w) / 2; y = (innerHeight - h) / 2; put(); };
  const rsz = () => { fit(); clearTimeout(rt); rt = setTimeout(() => { if (sz !== innerWidth + 'x' + innerHeight) fit(); }, 400); };
  const zoom = (n, cx, cy) => { n = Math.min(6, Math.max(1, n)); x = cx - (cx - x) * n / k; y = cy - (cy - y) * n / k; k = n; put(); };
  const hint = z.querySelector('.zh'); setTimeout(() => { hint.style.opacity = 0; }, 2600);
  const shut = () => { z.remove(); clearTimeout(rt); removeEventListener('resize', rsz); removeEventListener('keydown', key, true); };
  const key = e => { if (e.key === 'Escape') { e.stopPropagation(); shut(); } };
  addEventListener('resize', rsz); addEventListener('keydown', key, true); z.querySelector('.ys-x').onclick = e => { e.stopPropagation(); shut(); };
  z.addEventListener('pointerdown', e => { if (e.target.closest('.ys-x')) return; P.set(e.pointerId, [e.clientX, e.clientY]); try { z.setPointerCapture(e.pointerId); } catch (_) {} if (P.size === 1) { const n = Date.now(); if (n - tap < 320) { if (k > 1.05) mid(); else zoom(2.2, e.clientX, e.clientY); tap = 0; } else tap = n; } });
  z.addEventListener('pointermove', e => { const o = P.get(e.pointerId); if (!o) return; const L = [...P.values()]; if (P.size === 2) { const q = L.find(v => v !== o), d0 = Math.hypot(o[0] - q[0], o[1] - q[1]), d1 = Math.hypot(e.clientX - q[0], e.clientY - q[1]), mx = (e.clientX + q[0]) / 2, my = (e.clientY + q[1]) / 2; x += (e.clientX - o[0]) / 2; y += (e.clientY - o[1]) / 2; if (d0 > 0) zoom(k * d1 / d0, mx, my); tap = 0; } else { if (Math.hypot(e.clientX - o[0], e.clientY - o[1]) > 6) tap = 0; x += e.clientX - o[0]; y += e.clientY - o[1]; put(); } P.set(e.pointerId, [e.clientX, e.clientY]); });
  const up = e => P.delete(e.pointerId); z.addEventListener('pointerup', up); z.addEventListener('pointercancel', up);
  z.addEventListener('wheel', e => { e.preventDefault(); zoom(k * Math.exp(-e.deltaY / 400), e.clientX, e.clientY); }, { passive: false });
  z.addEventListener('click', e => e.stopPropagation());
  fit(); z.querySelector('.ys-x').focus({ preventScroll: true });
};
if (D.book) document.addEventListener('click', e => { const w = e.target.closest && e.target.closest('.tw'); if (!w || e.button || e.target.closest('.jz,.kh,.tx,a,button') || !getSelection().isCollapsed || document.querySelector('.jzp:not([hidden]),.qap')) return; const r = w.closest('.book'), x = r ? (e.clientX - r.getBoundingClientRect().left) / r.offsetWidth : .5; if (x < .12 || x > .88) return; e.preventDefault(); e.stopPropagation(); ttZoom(w); }, true);
const tocHtml = toc.map(([id, l]) => `<a href="#${id}" data-go="${id}">${esc(l)}</a>`).join('');
$('toc1').innerHTML = tocHtml;
$('toc2').innerHTML = D.book ? '' : D.bio && toc.length > 24 ? `<details class="tocd"><summary>目錄<small>共 ${toc.length} 首</small><svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 9l6 6 6-6"/></svg></summary><div class="tocl">${tocHtml}</div></details>` : tocHtml;
let segs, N, cum, PARAS, PARA_OF;
const segInit = (root, kids) => {
segs = [...root.querySelectorAll('.seg')].sort((a, b) => a.dataset.i - b.dataset.i);
if (D.yz) D.yz.forEach((y, j) => {
  const g = segs[y[0]]; if (!g) return; const w = document.createTreeWalker(g, NodeFilter.SHOW_TEXT); let n, o = y[1];
  while ((n = w.nextNode())) { if (n.parentNode.closest('.jz,.jk')) continue; if (o < n.length) break; o -= n.length; } if (!n) return;
  const c = o ? n.splitText(o) : n; if (c.length > 1) c.splitText(1); const e = document.createElement('span'); e.className = 'yz'; e.dataset.y = j; e.tabIndex = 0; e.setAttribute('role', 'button'); e.setAttribute('aria-label', '出處'); c.replaceWith(e); e.appendChild(c);
});
N = segs.length;
cum = [0]; for (let i = 0; i < N; i++) cum.push(cum[i] + W[i]);
PARAS = kids.flatMap(el => el.matches('.tk') ? [...el.querySelectorAll('.tx>.para')] : [el]).filter(el => el.matches('p.para, p.q, p.a')).map(el => {
  const box = el.matches('.para') ? el : el.querySelector(':scope > span');
  const at = [...box.querySelectorAll(VT ? '.seg' : ':scope > .seg')].map(e => +e.dataset.i);
  return { el, box, type: el.matches('.para') ? 'p' : el.matches('.q') ? 'q' : 'a', at, first: at[0] };
}).filter(P => P.at.length);
PARAS.forEach((P, n) => { P.n = n; P.adj = n > 0 && P.el.previousElementSibling === PARAS[n - 1].el; });
PARA_OF = {}; PARAS.forEach(P => P.at.forEach(k => { PARA_OF[k] = P; }));
};
segInit(document, [...$('body').children]);
let pm = new Set(), mv = {};
let ps = new Set(D.ps || []);
const canSplit = k => { const P = PARA_OF[k]; return !!P && P.type === 'p' && segs[k].parentElement && segs[k].parentElement.firstElementChild !== segs[k]; };
const canMerge = k => { const P = PARA_OF[k]; return !!P && P.first === k && P.type === 'p' && P.adj; };
const linked = x => !!PARA_OF[x] && !!PARA_OF[x + 1] && (PARA_OF[x] === PARA_OF[x + 1] || PARA_OF[x + 1].adj);
let npRe = null, npOff = false;
function applyMerges() {
  if (npRe) { document.querySelectorAll('#body .npn').forEach(e => e.remove()); npOff = true; }
  let tgt = null;
  if (!VT || pm.size || ps.size || vMv) for (const P of PARAS) { if (VT) vMv = 1;
    if (tgt && pm.has(P.first) && canMerge(P.first)) { P.at.forEach(k => tgt.box.appendChild(segs[k])); P.el.style.display = 'none'; }
    else { P.at.forEach(k => P.box.appendChild(segs[k])); P.el.style.display = ''; tgt = P; }
  }
  document.querySelectorAll('p.psplit').forEach(e => { if (!e.children.length) e.remove(); });
  for (const k of [...ps].sort((a, b) => a - b)) {
    const el = segs[k] && segs[k].parentElement; if (!el || el.firstElementChild === segs[k]) continue;
    const np = document.createElement('p'); np.className = 'para psplit';
    let n = segs[k]; while (n) { const nx = n.nextSibling; np.appendChild(n); n = nx; }
    el.after(np);
  }
  try { if (book && book.active() && !pAdd) book.relayout(); } catch (e) {}
}
let pAdd = false, vMv = 0;

let KEY = 'xj-sync-' + (D.video || `nov-${D.series}-${D.volName || D.vol}`) + (D.segVer ? '-v' + D.segVer : '');
let anchors = Object.assign({}, D.sync || {});
let joins = new Set(D.joins || []);
let excl = new Set(D.excl || []);
const isX = i => excl.has(head[i] ?? i);
let orig = segs.map(e => e.textContent);
let edits = {};
let lis = {}, earW = [];
const lsN = t => String(t).replace(MKRE, '').replace(/\s+/g, '');
const lsTx = (i, j, e) => { let t = ''; for (let k = i; k <= j; k++) t += e && k in e ? e[k] : orig[k]; return lsN(t); };
const lsAt = (o, e) => {
  const a = lsN(o.a || ''), i0 = Math.round(+o.i), j0 = Math.round(+o.j); if (!a || !(i0 >= 0)) return null;
  if (j0 >= i0 && j0 < N && lsTx(i0, j0, e) === a) return [i0, j0];
  for (let d = 0; d < N; d++) for (const i of d ? [i0 - d, i0 + d] : [i0]) {
    if (!(i >= 0 && i < N) || !lsTx(i, i, e)) continue;
    let t = '', j = i; while (j < N && t.length < a.length && a.startsWith(t)) { t += lsTx(j, j, e); j++; }
    if (t === a) return [i, j - 1];
  }
  return null;
};
const lsT = t => Array.isArray(t) && t.length === 2 && t.every(x => typeof x === 'number' && isFinite(x) && x >= 0) && t[1] > t[0] ? [t[0], t[1]] : null;
const lsMk = (q, o) => ({ i: q[0], j: q[1], b: o.b.trim().slice(0, 500), t: lsT(o.t) });
const lsS = o => o ? JSON.stringify([o.b, o.t]) : '';
const lsBase = () => { const m = {}; if (!D.book) for (const o of D.lis || []) { const q = o && typeof o.b === 'string' && o.b.trim() && lsAt(o); if (q) m[q[0]] = lsMk(q, o); } return m; };
function lsMap(l, lb, e) {
  const m = lsBase(), B = { ...m };
  for (const [k, o] of Object.entries(l && typeof l === 'object' && !D.book ? l : {})) {
    if (!o || typeof o !== 'object' || !o.x && !(typeof o.b === 'string' && o.b.trim())) continue;
    const q = lsAt(o, e) || lsAt(o); if (!q) continue;
    if (lb !== true && lsS(B[q[0]]) !== ((lb || {})[k] || '')) continue;
    if (o.x) delete m[q[0]]; else m[q[0]] = lsMk(q, o);
  }
  return m;
}
function lsOut() {
  const B = lsBase(), l = {}, lb = {};
  for (const k of [...new Set([...Object.keys(B), ...Object.keys(lis)])].sort((x, y) => x - y)) {
    const o = lis[k], w = B[k]; if (lsS(o) === lsS(w)) continue;
    const c = o || w, a = lsTx(c.i, c.j, edits);
    l[k] = o ? { i: o.i, j: o.j, a, b: o.b, ...(o.t ? { t: o.t } : {}) } : { i: w.i, j: w.j, a, x: 1 }; lb[k] = lsS(w);
  }
  return Object.keys(l).length ? { l, lb } : null;
}
let BASE = JSON.stringify(D.sync || {});
if (EDIT && D.m3 && D.segVer >= 4 && !store.get(KEY)) try {
  const old = JSON.parse(store.get(KEY.replace(/-v(\d+)$/, (_, n) => '-v' + (n - 1))) || 'null');
  if (old) {
    const add = new Map(D.m3.map(([i, n]) => [i, n]));
    const M = i => { let k = i; for (const [j, n] of add) if (j < i) k += n - 1; return k; };
    const a = {}; for (const [k, v] of Object.entries(old.a || {})) a[M(+k)] = v;
    const j = new Set((old.j || []).map(k => M(+k)));
    const st = new Set(D.m3s || []);
    for (const [i, n] of add) for (let q = 1; q < n; q++) if (!st.has(M(i) + q)) j.add(M(i) + q);
    const t = {};
    for (const [k, v] of Object.entries(old.t || {})) {
      const i = +k, n = add.get(i) || 1, b = M(i);
      if (n === 1) { t[b] = v; continue; }
      const parts = []; let rest = v[0];
      for (let q = 0; q < n; q++) parts.push(orig[b + q]);
      if (parts.join('') !== v[0]) continue;
      t[b] = [orig[b], v[1]]; for (let q = 1; q < n; q++) t[b + q] = [orig[b + q], ''];
    }
    store.set(KEY, JSON.stringify({ v: old.v, base: '', a, j: [...j].sort((x, y) => x - y), t }));
  }
} catch (e) {}
const locInit = () => { lis = D.lis ? lsBase() : {}; if (!EDIT) return; try {
  const s = JSON.parse(store.get(KEY) || 'null');
  if (s && Array.isArray(s.j)) joins = new Set(s.j.map(Number));
  if (s && Array.isArray(s.x)) { excl = new Set(s.x.map(Number).filter(k => k >= 0 && k < N)); const xb = new Set((s.xb || []).map(Number)); for (const k of D.excl || []) if (!xb.has(k)) excl.add(k); }
  if (s && s.t && typeof s.t === 'object') edits = validEdits(s.t);
  if (s && s.l) lis = lsMap(s.l, s.lb, edits);
  if (s && s.r && typeof s.r === 'object') { rfs = validRefs(s.r, s.rb || {}); applyRefs(); }
  if (s && s.n && typeof s.n === 'object') { nts = validNotes(s.n, s.nb || {}); if (Object.keys(nts).length !== Object.keys(s.n).length) setTimeout(() => { try { save(); } catch (e) {} }, 1500); }
  if (s && Array.isArray(s.pm)) pm = new Set(s.pm.map(Number).filter(canMerge));
  if (s && Array.isArray(s.ps)) { ps = new Set(s.ps.map(Number).filter(k => k > 0 && k < N)); const pb = new Set((s.psb || []).map(Number)); for (const k of D.ps || []) if (!pb.has(k)) ps.add(k); }
  if (s && s.mv && typeof s.mv === 'object') mv = s.mv;
  if (s && s.a) {
    const loc = Object.fromEntries(Object.entries(s.a).map(([k,v]) => [+k, +v]));
    if (s.base === BASE) anchors = loc;
    else {
      const baked = Object.fromEntries(Object.entries(D.sync || {}).map(([k,v]) => [+k, +v]));
      const lk = Object.keys(loc).map(Number);
      anchors = Object.assign({}, loc);
      for (const [k, v] of Object.entries(baked)) {
        const i = +k; if (i in loc) continue;
        if (lk.every(j => (j < i && loc[j] < v) || (j > i && loc[j] > v))) anchors[i] = v;
      }
    }
  }
} catch(e) {} };
locInit();
function validEdits(t) {
  const out = {};
  for (const [k, v] of Object.entries(t || {})) {
    const i = +k; if (!(i >= 0 && i < N) || !Array.isArray(v) || v[0] !== orig[i] || typeof v[1] !== 'string' || v[1] === v[0]) continue;
    out[i] = v[1];
  }
  return out;
}
const fnRef = k => { const a = document.querySelector(`a.fn[href="#n${k}"]`); return a ? (a.closest('.seg') || a) : null; };
const fnHit = el => { el.classList.remove('fn-hit'); void el.offsetWidth; el.classList.add('fn-hit'); setTimeout(() => el.classList.remove('fn-hit'), 2200); };
document.addEventListener('click', e => {
  const a = e.target.closest && e.target.closest('a.fnb'); if (!a) return;
  e.preventDefault();
  const el = fnRef(a.dataset.k); if (!el) return;
  if (book && book.active()) return;
  e.stopPropagation(); lastUser = Date.now();
  jmp(el, innerHeight * .25); window.scrollTo({ top: Math.max(0, scrollY + el.getBoundingClientRect().top - stick() - innerHeight * .25), behavior: reduced ? 'auto' : 'smooth' });
  fnHit(el);
}, true);
function refNums(r) { const a = r[0].match(/(\d+)頁\s*(\d+)行/), b = r[1].match(/(\d+)頁\s*(\d+)行/); return a && b ? [+a[1], +a[2], +b[1], +b[2]] : null; }
function refBase(k) { return (REFS[k] || []).join('|'); }
function rangeN(v) { return v[0] === v[2] ? `${v[0]}頁 ${v[1]}–${v[3]}行` : `${v[0]}頁${v[1]}行–${v[2]}頁${v[3]}行`; }
function validRefs(r, rb) { const out = {}; for (const [k, v] of Object.entries(r || {})) { const o = REFS[k] && refNums(REFS[k]); if (!o || !Array.isArray(v) || v.length !== 4 || !v.every(x => Number.isInteger(x) && x > 0 && x < 10000)) continue; if (rb !== true && (rb || {})[k] !== refBase(k)) continue; if (v.join() !== o.join()) out[k] = v; } return out; }
function applyRefs() { document.querySelectorAll('.bref').forEach(el => { const k = el.dataset.b, v = rfs[k]; el.textContent = v ? rangeN(v) : range(REFS[k]); el.classList.toggle('rf-ch', !!v); }); }
function validNotes(n, nb) { const out = {}; for (const [c, v] of Object.entries(n || {})) if (MKS.includes(c) && typeof v === 'string' && v.trim() && (nb === true || (nb && c in nb ? (NB[c] || '') === nb[c] : !(c in NB)))) out[c] = v; return out; }
let nSig = '';
function refreshNotes(force) {
  const ks = new Set([...Object.keys(NB), ...Object.keys(nts)]), order = [], num = {};
  if (ks.size) for (let i = 0; i < N; i++) for (const c of (i in edits ? edits[i] : orig[i])) if (ks.has(c) && !(c in num)) num[c] = order.push(c);
  const sig = JSON.stringify([order, order.map(noteBody)]);
  if (sig === nSig && !force) return order;
  nSig = sig; NUM = num;
  for (let i = 0; i < N; i++) { const t = i in edits ? edits[i] : orig[i]; if (MKT.test(t)) setText(i, t); }
  earPut();
  let sec = $('notes');
  if (!order.length) { if (sec) sec.hidden = true; return order; }
  if (!sec) { sec = document.createElement('section'); sec.className = 'notes'; sec.id = 'notes'; $('body').appendChild(sec); }
  sec.hidden = false;
  const canEd = EDIT;
  sec.innerHTML = '<h2>附註</h2>' + order.map((c, k) => `<p id="n${k + 1}" data-c="${c}"><a class="fnb" href="#" data-k="${k + 1}" title="回到原文">${MKS[k]}</a>${nLk(c, esc('：' + noteBody(c)))}${canEd ? `<span class="nt-ops"><button type="button" class="btn sm" data-ne="${c}">修改</button><button type="button" class="btn sm" data-nd="${c}">刪除</button></span>` : ''}</p>`).join('');
  try { if (book && book.active()) book.relayout(); } catch (e) {}
  return order;
}
function setText(i, t) { segs[i].innerHTML = segs[i].classList.contains('tbl') ? esc(t) : segs[i].classList.contains('gs') ? gfmt(t) : fn(t); }
function applyTexts() {
  for (let i = 0; i < N; i++) {
    const want = i in edits ? edits[i] : orig[i];
    if (segs[i].textContent !== want) setText(i, want);
    segs[i].classList.toggle('edt', i in edits);
  }
  refreshNotes(); earPut();
}
const QIC = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4.6 2.9h9.2a2.4 2.4 0 0 1 2.4 2.4v4.4a2.4 2.4 0 0 1-2.4 2.4H8.4l-3.3 2.8v-2.8h-.5a2.4 2.4 0 0 1-2.4-2.4V5.3a2.4 2.4 0 0 1 2.4-2.4z"/><path d="M19.3 8.6a2.4 2.4 0 0 1 2.5 2.4v4.6a2.4 2.4 0 0 1-2.4 2.4h-.5v2.9L15.5 18h-4.6a2.4 2.4 0 0 1-2.4-2.2"/></svg>', QT = '相關的問答'; let qaV = [], qaL = [];
function qaWrap(t) {
  const s = t.data.replace(/[\s\ue000-\uf8ff]+$/, ''), c = [...s].pop(), a = s.length - c.length, m = a ? t.splitText(a) : t, o = document.createElement('span');
  if (m.length > c.length) m.splitText(c.length); o.className = 'qaw' + (/[。，、」』]/.test(c) ? ' lo' : ''); m.replaceWith(o); o.append(m); return o;
}
function qaBtn(id, h) { const b = document.createElement('button'); b.type = 'button'; b.className = 'qam'; b.dataset.q = id; b.setAttribute('aria-haspopup', 'dialog'); b.setAttribute('aria-expanded', 'false'); b.setAttribute('aria-label', `${QT}：${h}`); b.innerHTML = QIC; return b; }
function qaClr() {
  qaL.forEach(w => { const b = w.querySelector('.qam'), p = w.parentNode; if (b) b.remove(); if (w.matches('.earw')) return w.classList.remove('qaw'); if (!p) return; while (w.firstChild) p.insertBefore(w.firstChild, w); w.remove(); p.normalize(); }); qaL = [];
}
function qaMark() {
  qaV.forEach((q, k) => {
    let j = q.b; while (j > 0 && q.b - j < 40 && segs[j] && !segs[j].textContent.trim()) j--; const e = segs[j]; if (!e || e.matches('.tbl,.gs')) return; const w = document.createTreeWalker(e, NodeFilter.SHOW_TEXT); let n, t = null;
    while ((n = w.nextNode())) if (/[^\s\ue000-\uf8ff]/.test(n.data) && !n.parentElement.closest('.fn')) t = n; if (!t) return;
    let o = t.parentElement.closest('.earw'); if (o) o.classList.add('qaw'); else o = qaWrap(t); o.append(qaBtn('0:' + k, q.h)); qaL.push(o);
  });
}
const EAR = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 10C4.6 5.3 7.7 2.2 12 2.2c4.5 0 7.7 3.2 7.7 7.3 0 3.3-1.8 4.9-3.3 6.5-1.2 1.3-1.3 2.4-1.9 3.7-.6 1.3-1.7 2.1-3.2 2.1-2.2 0-3.5-1.5-3.9-3.7C7 15.9 5.4 13.9 5 10z"/><path d="M15.6 10.3c.3-2.7-1.3-4.3-3.5-4.3-2.3 0-3.8 1.8-3.4 4.2 1.5-.6 3.1.2 3.1 1.8 0 1.4-1 1.9-1 3.2"/></svg>';
function earPut() { qaClr(); earPut0(); qaMark(); }
function earPut0() {
  const ks = Object.keys(lis); if (!ks.length && !earW.length) return;
  earW.forEach(w => { const b = w.querySelector('.ear'), p = w.parentNode; if (b) b.remove(); if (!p) return; while (w.firstChild) p.insertBefore(w.firstChild, w); w.remove(); p.normalize(); });
  earW = [];
  for (const k of ks) {
    const o = lis[k]; let last = null;
    for (let i = o.j; i >= o.i && !last; i--) {
      const e = segs[i]; if (!e || e.matches('.tbl,.gs')) break;
      const w = document.createTreeWalker(e, NodeFilter.SHOW_TEXT); let n;
      while ((n = w.nextNode())) if (n.data.trim() && !n.parentElement.closest('.fn,.xj-hit')) last = n;
    }
    if (!last) continue;
    const c = [...last.data.trimEnd()], z = c[c.length - 1], at = last.data.trimEnd().length - z.length, t = at ? last.splitText(at) : last;
    if (t.length > z.length) t.splitText(z.length);
    const w = document.createElement('span'); w.className = 'earw' + (/[。，、」』]/.test(z) ? ' lo' : ''); t.replaceWith(w); w.append(t);
    const b = document.createElement('button'); b.type = 'button'; b.className = 'ear'; b.dataset.k = k; b.setAttribute('aria-label', '這一句有另一種聽解'); b.innerHTML = EAR; w.append(b); earW.push(w);
  }
}
applyTexts(); applyMerges();
let head = [], ord = []; let dur = NaN, S = [], cur = -1, player = null, ready = false, lastUser = 0, flwT = 0, hist = [];
const usrScr = () => !turning() && (Date.now() - flwT > 2500 || Date.now() - lastUser < 1200);
const estDur = () => isFinite(dur) && dur > 0 ? dur : cum[N] / 3.2;
function compute() {
  for (let i = 0; i < N; i++) head[i] = (i > 0 && joins.has(i)) ? head[i-1] : i;
  for (const k of [...excl]) if (head[k] !== k) excl.delete(k);
  for (const k of Object.keys(anchors).map(Number)) if (isX(k)) delete anchors[k];
  const cum = [0]; for (let i = 0; i < N; i++) cum.push(cum[i] + (isX(i) ? 0 : W[i]));
  const keys = Object.keys(anchors).map(Number).filter(k => k >= 0 && k < N).sort((a,b) => a - b);
  if (D.auto && D.auto.length === N) {
    const off = (D.audioDur && dur > 0 && dur - D.audioDur > 3 && dur - D.audioDur < 900) ? dur - D.audioDur : 0;
    const B = D.auto.concat([D.autoEnd]).map(x => x + off);
    if (!keys.length) for (let k = 0; k < N; k++) S[k] = B[k];
    else {
      const a0 = keys[0], aL = keys[keys.length-1];
      for (let k = 0; k < a0; k++) S[k] = B[k] + anchors[a0] - B[a0];
      for (let p = 0; p < keys.length - 1; p++) {
        const a = keys[p], b = keys[p+1], ta = anchors[a], tb = anchors[b], span = (B[b] - B[a]) || 1;
        for (let k = a; k < b; k++) S[k] = ta + (tb - ta) * (B[k] - B[a]) / span;
      }
      for (let k = aL; k < N; k++) S[k] = B[k] + anchors[aL] - B[aL];
    }
  } else {
    const pts = []; if (keys[0] !== 0) pts.push([0, 0]);
    for (const k of keys) pts.push([k, anchors[k]]);
    const end = estDur(); pts.push([N, Math.max(end, pts[pts.length-1][1] + 1)]);
    for (let p = 0; p < pts.length - 1; p++) {
      const [a, ta] = pts[p], [b, tb] = pts[p+1], span = (cum[b] - cum[a]) || 1;
      for (let k = a; k < b; k++) S[k] = ta + (tb - ta) * (cum[k] - cum[a]) / span;
    }
  }
  for (let i = 0; i < N; i++) { head[i] = (i > 0 && joins.has(i)) ? head[i-1] : i; if (head[i] !== i) S[i] = S[head[i]]; }
  segs.forEach((el, i) => { el.classList.toggle('jn', head[i] !== i); el.classList.toggle('nx', isX(i)); });
  { let n = 0; for (let i = 0; i < N; i++) { if (head[i] === i && !isX(i)) n++; ord[i] = n; } }
  segs.forEach((el, i) => { el.dataset.t = isX(i) ? '不計時' : fmt1(S[i]); el.classList.toggle('anc', i in anchors); });
  const c = Object.keys(anchors).length;
  const ne = new Set(Object.keys(edits).map(k => head[+k] ?? +k)).size;
  $('cnt').textContent = `已校對 ${c} / ${ord[N-1]} 句` + (ne ? `，改字 ${ne} 句` : '');
  if (npRe && (npOff || calOn())) { npOff = false; npRe(); }
}
const editsOut = () => Object.fromEntries(Object.entries(edits).map(([i, t]) => [i, [orig[i], t]]));
function save() { if (!EDIT) return; const o = { v: D.video, base: BASE, a: anchors, j: [...joins].sort((a,b) => a - b), t: editsOut() }; if (pm.size) o.pm = [...pm].sort((a,b) => a - b); if (Object.keys(mv).length) o.mv = mv; if (excl.size) o.x = [...excl].sort((a,b) => a - b); else if (D.excl && D.excl.length) o.x = []; if (ps.size) o.ps = [...ps].sort((a,b) => a - b); else if (D.ps && D.ps.length) o.ps = []; if (o.x && D.excl) o.xb = D.excl; if (o.ps && D.ps) o.psb = D.ps; if (Object.keys(nts).length) { o.n = nts; o.nb = Object.fromEntries(Object.keys(nts).map(c => [c, NB[c] || ''])); } if (Object.keys(rfs).length) { o.r = rfs; o.rb = Object.fromEntries(Object.keys(rfs).map(k => [k, refBase(k)])); } const lo = lsOut(); if (lo) { o.l = lo.l; o.lb = lo.lb; } const js = JSON.stringify(o); let pv = null; try { pv = JSON.parse(store.get(KEY) || 'null'); } catch (e) {} if (pv && typeof pv === 'object') { delete pv.at; if (JSON.stringify(pv) === js) return; } o.at = Date.now(); if (!store.set(KEY, JSON.stringify(o))) setTimeout(() => flash('這台裝置的空間滿了，剛才改的沒有存進去。請先按「匯出時間表」把內容複製下來'), 0); try { dispatchEvent(new Event('xj-cs-soon')); } catch (e) {} }
function snap() { const q = s => [...s].sort((a, b) => a - b); return JSON.stringify({ a: anchors, j: q(joins), e: edits, pm: q(pm), mv, x: q(excl), ps: q(ps), n: nts, r: rfs, l: lis }); }
function fromStored(s) {
  const o = { a: {}, j: [...(D.joins || [])], e: {}, pm: [], mv: {}, x: [...(D.excl || [])], ps: [...(D.ps || [])], n: {}, r: {}, l: lsBase() };
  if (!s || typeof s !== 'object') { o.a = Object.assign({}, D.sync || {}); return o; }
  if (Array.isArray(s.j)) o.j = s.j.map(Number);
  if (Array.isArray(s.x)) { const x = new Set(s.x.map(Number).filter(k => k >= 0 && k < N)), xb = new Set((s.xb || []).map(Number)); for (const k of D.excl || []) if (!xb.has(k)) x.add(k); o.x = [...x]; }
  if (s.t && typeof s.t === 'object') o.e = validEdits(s.t);
  if (s.l) o.l = lsMap(s.l, s.lb, o.e);
  if (Array.isArray(s.pm)) o.pm = s.pm.map(Number).filter(canMerge);
  if (Array.isArray(s.ps)) { const q = new Set(s.ps.map(Number).filter(k => k > 0 && k < N)), pb = new Set((s.psb || []).map(Number)); for (const k of D.ps || []) if (!pb.has(k)) q.add(k); o.ps = [...q]; }
  if (s.mv && typeof s.mv === 'object') o.mv = s.mv;
  if (s.n && typeof s.n === 'object') o.n = validNotes(s.n, s.nb || {});
  if (s.r && typeof s.r === 'object') o.r = validRefs(s.r, s.rb || {});
  const loc = Object.fromEntries(Object.entries(s.a || {}).map(([k,v]) => [+k, +v]));
  if (s.base === BASE) o.a = loc;
  else {
    const baked = Object.fromEntries(Object.entries(D.sync || {}).map(([k,v]) => [+k, +v])), lk = Object.keys(loc).map(Number);
    o.a = Object.assign({}, loc);
    for (const [k, v] of Object.entries(baked)) { const i = +k; if (i in loc) continue; if (lk.every(j => (j < i && loc[j] < v) || (j > i && loc[j] > v))) o.a[i] = v; }
  }
  return o;
}
addEventListener('xj-cs-applied', e => {
  const ks = (e.detail && e.detail.keys) || [];
  if (!EDIT || !ks.includes('cal:' + KEY.slice('xj-sync-'.length))) return;
  try {
    const now = JSON.parse(store.get(KEY) || 'null');
    const was = snap(); restore(JSON.stringify(fromStored(now)));
    if (snap() === was) return;
    compute(); cur = -1;
    if (typeof ed !== 'undefined' && !ed.hidden && edI >= 0) openEd(edI);
    let bk = false; try { bk = Date.now() - (JSON.parse(store.get(KEY.replace('xj-sync-', 'xj-calbak-')) || 'null') || {}).at < 15000; } catch (x) {}
    flash(bk ? '已換上另一台裝置的校對（這台原本的已備份）' : '已換上另一台裝置的校對');
  } catch (x) {}
});
function restore(s) { const o = JSON.parse(s); const a = o.a; anchors = Object.fromEntries(Object.entries(a || {}).map(([k,v]) => [+k, +v])); joins = new Set((o.j || []).map(Number)); edits = o.e || {}; pm = new Set((o.pm || []).map(Number)); mv = o.mv || {}; excl = new Set((o.x || []).map(Number)); ps = new Set((o.ps || []).map(Number)); nts = o.n || {}; rfs = o.r || {}; lis = o.l || {}; applyRefs(); applyTexts(); applyMerges(); }
function setAnchor(i, t) {
  hist.push(snap()); if (hist.length > 200) hist.shift();
  let n = 0; t = Math.max(0, Math.round(t * 10) / 10);
  for (const k of Object.keys(anchors).map(Number)) if ((k < i && anchors[k] >= t) || (k > i && anchors[k] <= t)) { delete anchors[k]; n++; }
  anchors[i] = t; compute(); save(); cur = -1; return n;
}
function idxAt(t) { let lo = 0, hi = N - 1, r = 0; while (lo <= hi) { const m = (lo + hi) >> 1; if (S[m] <= t + 0.15) { r = m; lo = m + 1; } else hi = m - 1; } while (r > 0 && isX(r)) r--; return r; }

const side = $('side');
const WIDE = '(min-width:900px) and (min-height:541px)';
const phoneW = () => !matchMedia(WIDE).matches;
const vidH = () => { const v = document.querySelector('.vid'); return v ? v.offsetHeight : 0; };
const isImm = () => document.body.classList.contains('imm');
const syncAll = () => document.body.classList.toggle('immall', !!D.video && document.body.classList.contains('imm') && document.body.classList.contains('v-hide'));
const allOff = () => { const b = $('imma'); return !!b && getComputedStyle(b).display !== 'none'; };
const stick = () => (!phoneW() && !document.body.classList.contains('lay-top')) ? 0
  : allOff() ? 0
  : side.getBoundingClientRect().height - (document.body.classList.contains('v-hide') ? vidH() : 0);
const sideRO = new ResizeObserver(() => document.documentElement.style.setProperty('--stick', stick() + 'px'));
sideRO.observe(side);
const FOLLOW = [['scroll', '反白，畫面跟著捲動', '跟著捲動'], ['plain', '畫底線，畫面跟著捲動', '底線捲動'], ['bare', '不反白，畫面跟著捲動', '只捲動'], ['hl', '只反白，畫面不動', '只反白'], ['ul', '畫底線，畫面不動', '只底線'], ['off', '不反白，畫面也不動', '不反白'], ['shu', '反白加底線，畫面跟著捲動', '反白底線捲動'], ['hu', '反白加底線，畫面不動', '反白底線']];
const M2F = { scroll: 'sh', plain: 'su', bare: 's', hl: 'h', ul: 'u', off: '', shu: 'shu', hu: 'hu' };
const F2M = Object.fromEntries(Object.entries(M2F).map(([m, f]) => [f, m]));
const ULC = [['gold', '金色'], ['amber', '琥珀'], ['rose', '豆沙紅'], ['green', '草綠'], ['teal', '湖水綠'], ['sky', '天藍'], ['lav', '薰衣草紫']];
let ulc = store.get('xj-ulc'); if (!ULC.some(c => c[0] === ulc)) ulc = 'gold';
document.documentElement.dataset.ulc = ulc;
const HLC = [['gold', '淡金黃'], ['peach', '杏桃'], ['rose', '淡粉'], ['green', '嫩綠'], ['mint', '薄荷'], ['blue', '淡藍'], ['lav', '淡紫']];
let hlc = store.get('xj-hlc'); if (!HLC.some(c => c[0] === hlc)) hlc = 'gold';
document.documentElement.dataset.hlc = hlc;
const SCROLLS = m => M2F[m] != null && M2F[m].includes('s');
let fmodeR = store.get('xj-follow'); if (!FOLLOW.some(f => f[0] === fmodeR)) fmodeR = 'scroll';
const fm = () => fmodeR;
let followShow = () => {};
let pageOn = store.get('xj-page') !== '0';
let dtOn = false, dtShow = () => {};
let dtStick = false;
const dtUse = () => { if (dtOn && !dtStick && !calOn()) { dtOn = false; dtShow(); } };
let book = null;
document.body.dataset.follow = fmodeR;
function inView(el) { if (book && book.active()) return book.inView(el); const r = el.getBoundingClientRect(), top = stick(); return r.bottom > top + 8 && r.top < innerHeight - 8; }
function follow(el, force, now) {
  if (!force && (!SCROLLS(fm()) || Date.now() - lastUser < 6000)) return;
  const h = head[+el.dataset.i] ?? +el.dataset.i;
  let rt = Infinity, rb = -Infinity;
  for (const k of (isFinite(h) ? group(h) : [])) { const e = segs[k]; if (!e) continue; const r = e.getBoundingClientRect(); if (r.height) { rt = Math.min(rt, r.top); rb = Math.max(rb, r.bottom); } }
  if (!isFinite(rt)) { const r = el.getBoundingClientRect(); rt = r.top; rb = r.bottom; }
  const pane = document.querySelector('.ed'), top = stick(), bot = innerHeight - (pane && !pane.hidden ? pane.offsetHeight : 0);
  if (book && book.active()) { book.show(el, force); return; }
  let want = top + (bot - top) * 0.3;
  if (want + (rb - rt) > bot - 12) want = bot - 12 - (rb - rt);
  if (want < top + 12) want = top + 12;
  const dy = rt - want;
  if (!force && Math.abs(dy) < 24) return;
  flwT = Date.now();
  window.scrollTo({ top: scrollY + dy, behavior: now || reduced ? 'auto' : 'smooth' });
}
function group(h) { const g = [h]; while (g[g.length-1] + 1 < N && head[g[g.length-1] + 1] === h) g.push(g[g.length-1] + 1); return g; }
function setCur(i) {
  i = head[i] ?? i;
  if (i === cur) return;
  document.querySelectorAll('.seg.cur').forEach(e => e.classList.remove('cur', 'cur-s', 'cur-e'));
  const g = group(i); cur = i; g.forEach(k => segs[k].classList.add('cur'));
  segs[g[0]].classList.add('cur-s'); segs[g[g.length - 1]].classList.add('cur-e');
  follow(segs[i]);
  let sec = null; for (const [id] of toc) { const e = $(id); if (e && e.compareDocumentPosition(segs[i]) & Node.DOCUMENT_POSITION_FOLLOWING || e === segs[i]) sec = id; }
  document.querySelectorAll('.toc a').forEach(a => a.classList.toggle('on', a.dataset.go === sec));
}
['wheel','touchmove'].forEach(ev => addEventListener(ev, () => { lastUser = Date.now(); }, { passive: true }));
addEventListener('keydown', e => { if (/Arrow|Page|Home|End/.test(e.key)) lastUser = Date.now(); });
const playing = () => ready && player.getPlayerState && player.getPlayerState() === 1;
const nowT = () => ready && player.getCurrentTime ? player.getCurrentTime() : 0;
const tl = document.createElement('div'); tl.className = 'tl';
tl.innerHTML = '<input type="range" id="seek" min="0" max="100" step="0.1" value="0" aria-label="播放進度"><button class="btn tlb" id="vhb" type="button"></button><button class="btn tlb tli" id="immb" type="button" aria-label="收起工具列" title="收起工具列（影片照常顯示）"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 11l5-5 5 5M7 18l5-5 5 5"/></svg></button><div class="tl-tip" id="tip" hidden></div>';
document.querySelector('.vid').after(tl);
const seek = $('seek'), tip = $('tip'); let seeking = false, tipT = 0;
if (D.audioDur > 0) seek.max = Math.round(D.audioDur * 10) / 10;
{
  const IC = {
    ul: '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><path d="M5 9h14" stroke-width="1.8"/><path d="M5 15h14" stroke-width="3"/></svg>',
    bare: '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 6h10M4 11h7" stroke-dasharray="2 3"/><path d="M17 5v13"/><path d="M13.5 14.5 17 18l3.5-3.5"/></svg>',
    plain: '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 6h9" stroke-width="1.6"/><path d="M4 12.5h9" stroke-width="2.6"/><path d="M17 5v13"/><path d="M13.5 14.5 17 18l3.5-3.5"/></svg>',
    scroll: '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 6h10M4 11h7"/><path d="M17 5v13"/><path d="M13.5 14.5 17 18l3.5-3.5"/></svg>',
    hl: '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 5h16"/><rect x="2.5" y="9" width="19" height="6.5" rx="1.5" fill="currentColor" fill-opacity=".3" stroke="none"/><path d="M5 12.2h14"/><path d="M4 19.5h11"/></svg>',
    off: '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 9h14M5 14h9"/><path d="M4 4l16 16"/></svg>' };
  IC.shu = IC.scroll; IC.hu = IC.hl;
  const CK = '<span class="ckb" aria-hidden="true"><svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg></span>';
  const FL = [['s', '逐字幕自動捲動', IC.bare], ['h', '逐字幕反白', IC.hl], ['u', '逐字幕加底線', IC.ul]];
  const fb = document.createElement('button'); fb.className = 'btn tlf'; fb.id = 'flb'; fb.type = 'button';
  fb.setAttribute('aria-haspopup', 'true'); fb.setAttribute('aria-expanded', 'false'); fb.title = '逐字幕：播放時的逐字幕要不要捲動、反白或加底線';
  $('vhb').before(fb);
  const menu = document.createElement('div'); menu.className = 'thm flm'; menu.hidden = true; menu.setAttribute('role', 'menu'); menu.setAttribute('aria-label', '播放時的逐字幕');
  const ckb = ([f, name, ic]) => `<button type="button" role="menuitemcheckbox" class="fck" data-f="${f}">${CK}${ic}${name}</button>`;
  menu.innerHTML = '<p class="thm-tt">播放時的逐字幕</p><p class="fl-est" hidden>這一卷的時間是推估的，反白可能稍早或稍晚。</p>' + ckb(FL[0]) + ckb(FL[1])
    + '<div class="ulc-row fc-h"><span>反白顏色</span><div class="ulc-sw">' + HLC.map(([k, name]) => `<button type="button" class="ulc hlc" data-h="${k}" aria-label="反白：${name}" title="${name}"><i></i></button>`).join('') + '</div></div>'
    + ckb(FL[2])
    + '<div class="ulc-row fc-u"><span>底線顏色</span><div class="ulc-sw">' + ULC.map(([k, name]) => `<button type="button" class="ulc" data-c="${k}" aria-label="底線：${name}" title="${name}"><i></i></button>`).join('') + '</div></div>'
    + `<button type="button" role="menuitemcheckbox" class="fck fcs-b">${CK}<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><path d="M4 6h16" opacity=".35"/><path d="M4 12h16"/><path d="M4 18h16" opacity=".35"/></svg>突顯逐字幕段落</button>`
    + '<p class="thm-tip">沒勾「逐字幕自動捲動」時，可以自己慢慢往下讀，畫面不會被拉回去。勾「突顯逐字幕段落」，播放時只有正在講的那段最清楚。</p>';
  document.body.appendChild(menu);
  qTip(menu, menu.querySelector('.thm-tt'));
  const markC = () => { menu.querySelectorAll('[data-c]').forEach(b => b.setAttribute('aria-pressed', b.dataset.c === ulc)); menu.querySelectorAll('[data-h]').forEach(b => b.setAttribute('aria-pressed', b.dataset.h === hlc)); };
  const show = () => {
    const m = fm(), f = FOLLOW.find(x => x[0] === m);
    fb.innerHTML = '<span class="fl-t" aria-hidden="true">逐字幕</span>'; fb.setAttribute('aria-label', '逐字幕：' + f[1]); fb.title = '逐字幕：' + f[1];
    const fl = M2F[m];
    menu.querySelectorAll('button[data-f]').forEach(b => b.setAttribute('aria-checked', fl.includes(b.dataset.f)));
    menu.querySelector('.fcs-b').setAttribute('aria-checked', document.body.classList.contains('fcs'));
    menu.querySelector('.fl-est').hidden = Object.keys(anchors).length >= Math.min(20, N / 4);
    menu.querySelector('.fc-h').hidden = !fl.includes('h'); menu.querySelector('.fc-u').hidden = !fl.includes('u'); markC();
    document.body.dataset.follow = m;
  };
  const close = () => { menu.hidden = true; fb.setAttribute('aria-expanded', 'false'); };
  fb.onclick = e => {
    e.stopPropagation();
    if (!menu.hidden) return close();
    show(); menu.hidden = false; fb.setAttribute('aria-expanded', 'true');
    mP(fb, menu, 1);
  };
  menu.onclick = e => {
    const hb = e.target.closest('[data-h]');
    if (hb) { hlc = hb.dataset.h; store.set('xj-hlc', hlc); document.documentElement.dataset.hlc = hlc; markC(); return; }
    const c = e.target.closest('[data-c]');
    if (c) { ulc = c.dataset.c; store.set('xj-ulc', ulc); document.documentElement.dataset.ulc = ulc; markC(); return; }
    if (e.target.closest('.fcs-b')) { const on = !document.body.classList.contains('fcs'); document.body.classList.toggle('fcs', on); store.set('xj-focus', on ? '1' : '0'); show(); return; }
    const b = e.target.closest('button[data-f]'); if (!b) return;
    const was = M2F[fm()], fl = 'shu'.split('').filter(x => x === b.dataset.f ? !was.includes(x) : was.includes(x)).join(''), k = F2M[fl];
    fmodeR = k; store.set('xj-follow', fmodeR);
    show(); if (menu._mY) { const y = menu.scrollTop; menu._mY(); menu.scrollTop = y; }
    if (SCROLLS(fm()) && cur >= 0) { lastUser = 0; follow(segs[cur], true); }
  };
  document.addEventListener('click', e => { if (!menu.hidden && !menu.contains(e.target) && e.target !== fb) close(); });
  addEventListener('keydown', e => { if (e.key === 'Escape' && !menu.hidden) { close(); fb.focus(); } });
  document.body.classList.toggle('fcs', store.get('xj-focus') === '1');
  show(); followShow = show;
}
{
  const mq = matchMedia('(max-width:899px),(max-height:540px)'), lq = matchMedia('(orientation:landscape) and (max-height:540px)'); let lw = -1, ct = 0;
  const arrange = () => {
    const fb = $('flb'), now = $('now'), seekEl = $('seek'), bar = document.querySelector('.bar');
    if (!fb || !now || !seekEl || !bar) return;
    if ($('ppb')) { seekEl.after($('ppb')); $('ppb').after(now); } else seekEl.after(now); now.classList.add('now-tl'); fb.classList.add('flb-bar');
    const ORDER = [bar.querySelector('.homeb'), $('ffb'), $('lhb'), $('ytoc'), $('yjk'), fb, $('dtb'), $('thb'), $('yfind'), $('rateb'), $('pgb'), $('bmb'), $('layb'), $('colb'), $('fsb'), $('calb'), $('immb')];
    ORDER.forEach(e => { if (e && e.parentElement) bar.appendChild(e); });
    if (!bar.offsetWidth) { lw = -1; return; }
    fb.classList.remove('ico');
    bar.classList.remove('two', 'split'); bar.style.removeProperty('--cols');
    [...bar.children].forEach(e => { if (e.dataset.aw) { e.style.removeProperty('width'); delete e.dataset.aw; } });
    if (mq.matches && !lq.matches) {
      const vis = [...bar.children].filter(e => e.offsetWidth), n = vis.length;
      if (n > 1 && n * 50 + (n - 1) * 6 > bar.clientWidth) {
        bar.classList.add('two');
        const a = vis.indexOf($('dtb')) + 1, b = n - a;
        if (a >= 3 && b >= 2) {
          bar.classList.add('split');
          vis.forEach((e, i) => { const k = i < a ? a : b; e.style.width = `calc((100% - ${(k - 1) * 8}px) / ${k} - .5px)`; e.dataset.aw = '1'; });
        } else bar.style.setProperty('--cols', Math.ceil(n / 2));
        return;
      }
    }
    if (mq.matches) { const it = [...bar.children].filter(e => e.offsetWidth); if (new Set(it.map(e => Math.round(e.getBoundingClientRect().bottom / 8))).size > 1) fb.classList.add('ico'); }
  };
  setTimeout(arrange, 0);
  const chk = () => { const bar = document.querySelector('.bar'); if (!bar || !bar.offsetWidth || !mq.matches) return; const n = [...bar.children].filter(e => e.offsetWidth).length; if ((!lq.matches && n > 1 && n * 50 + (n - 1) * 6 > bar.clientWidth) !== bar.classList.contains('two')) arrange(); };
  const later = () => { clearTimeout(ct); ct = setTimeout(() => { chk(); ct = setTimeout(chk, 700); }, 250); };
  [mq, lq].forEach(q => q.addEventListener ? q.addEventListener('change', arrange) : q.addListener(arrange));
  addEventListener('resize', () => { if (mq.matches) arrange(); later(); }); addEventListener('orientationchange', later); addEventListener('pageshow', later);
  if (window.ResizeObserver) { const bar0 = document.querySelector('.bar'); if (bar0) new ResizeObserver(() => { const w = bar0.clientWidth; if (w && w !== lw) { lw = w; arrange(); } }).observe(bar0); }
  { let cal = document.body.classList.contains('calmode');
    new MutationObserver(() => { const c = document.body.classList.contains('calmode'); if (c !== cal) { cal = c; arrange(); } }).observe(document.body, { attributes: true, attributeFilter: ['class'] }); }
  window.__arrangeTl = arrange;
}
function seekBy(t) { jumpTo = hold = parked = null; lastUser = 0; player.seekTo(Math.max(0, t), true); if (!playing()) markStop(true); }
const paint = () => { const m = +seek.max || 1; seek.style.setProperty('--p', (100 * seek.value / m) + '%'); };
function updSeek(t) { if (dur > 0 && +seek.max !== Math.round(dur * 10) / 10) seek.max = Math.round(dur * 10) / 10; if (!seeking) { seek.value = t; paint(); } }
seek.addEventListener('input', () => {
  seeking = true; paint(); clearTimeout(tipT);
  const v = +seek.value, i = head[idxAt(v)] ?? idxAt(v);
  const tx = i >= 0 && segs[i] ? flat(group(i).map(k => segs[k].textContent).join('')) : '';
  tip.textContent = `${fmt(v)}　${tx.length > 28 ? tx.slice(0, 28) + '…' : tx}`; tip.hidden = false;
});
seek.addEventListener('change', () => {
  if (ready) seekBy(+seek.value);
  seeking = false; tipT = setTimeout(() => { tip.hidden = true; }, 1500);
});
['pointercancel', 'touchcancel'].forEach(ev => seek.addEventListener(ev, () => setTimeout(() => { if (seeking) { seeking = false; tip.hidden = true; } }, 50)));
{
  const vb = $('vhb'), root = document.documentElement;
  const setVid = () => { root.style.setProperty('--vidh', vidH() + 'px'); root.style.setProperty('--stick', stick() + 'px'); };
  const vidRO = new ResizeObserver(setVid); vidRO.observe(document.querySelector('.vid'));
  const applyV = () => {
    const on = store.get('xj-vhide') === '1';
    document.body.classList.toggle('v-hide', on);
    vb.innerHTML = on ? '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" aria-hidden="true"><path d="M6 9l6 6 6-6"/></svg>顯影'
                      : '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" aria-hidden="true"><path d="M6 15l6-6 6 6"/></svg>收影';
    vb.setAttribute('aria-pressed', on ? 'true' : 'false'); vb.setAttribute('aria-label', on ? '顯示影片' : '收起影片');   syncAll(); setVid();
  };
  vb.onclick = () => { store.set('xj-vhide', store.get('xj-vhide') === '1' ? '0' : '1'); layKeep(applyV, 200); };
  applyV();
}
{
  const ib = $('immb'), hb = document.createElement('button');
  hb.type = 'button'; hb.className = 'btn tlb tli imm-x'; hb.id = 'immh'; hb.hidden = true; hb.setAttribute('aria-label', '展開工具列'); hb.title = '展開工具列';
  hb.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5.5 5.5l6.5 6 6.5-6M5.5 12.5l6.5 6 6.5-6"/></svg>';
  if (D.video) tl.appendChild(hb); else { hb.className = 'imm-h'; document.body.appendChild(hb); }
  const ab = document.createElement('button');
  ab.type = 'button'; ab.className = 'imm-h imm-a'; ab.id = 'imma'; ab.setAttribute('aria-label', '展開工具列'); ab.title = '展開工具列';
  ab.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 8.5l7 7 7-7"/></svg>';
  if (D.video) document.body.appendChild(ab);
  const applyI = () => {
    const on = store.get('xj-imm') === '1';
    document.body.classList.toggle('imm', on); hb.hidden = !on; syncAll();
    document.documentElement.style.setProperty('--stick', stick() + 'px');
  };
  const setImm = v => { keepPlace(() => { store.set('xj-imm', v ? '1' : '0'); applyI(); }); if (calOn()) requestAnimationFrame(() => requestAnimationFrame(keepVisible)); if (v && !calOn() && +(store.get('xj-imm-tip2') || 0) < 2) setTimeout(() => { if (isImm()) { store.set('xj-imm-tip2', String(+(store.get('xj-imm-tip2') || 0) + 1)); toast('<span>' + (allOff() ? '已收起影片和工具列。要用工具時，點畫面右上角圓形向下的鍵' : D.video ? '已收起工具列，影片和進度列照常顯示。要用工具時，點進度列最右邊向下的雙箭頭' : '已收起工具列。要用工具時，點畫面右上角向下的雙箭頭') + (book && book.active() ? '，或點書頁正中間' : '') + (allOff() ? '；要看影片，再按「顯影」' : '') + '。</span>', 5000); } }, 60); else if (!v) setTimeout(() => $('immb').focus({ preventScroll: true }), 60); else setTimeout(() => (allOff() ? ab : hb).focus({ preventScroll: true }), 60); };
  window.__imm = setImm;
  ib.onclick = () => setImm(true);
  hb.onclick = e => { e.preventDefault(); e.stopPropagation(); setImm(false); };
  ab.onclick = e => { e.preventDefault(); e.stopPropagation(); setImm(false); };
  addEventListener('keydown', e => { if (e.key === 'Escape' && isImm() && !(calOn() && e.target.closest && e.target.closest('.ed,.rf-f,.calx')) && ![...document.querySelectorAll('.thm:not([hidden]),.ys,.zt,.npop,.qap,.jzp:not([hidden]),.earp:not([hidden])')].some(x => x.getClientRects().length)) setImm(false); }, true);
  applyI();
}
let twApi = null;
{
  const TW = [600, 680, 760, 840, 920, 1000, 1100, 1200, 1300, 1400, 1600, 1800], FULL = 0;
  const mk = (id, cls, html, label) => { const e = document.createElement('button'); e.type = 'button'; e.className = 'btn ' + cls; e.id = id; e.innerHTML = html; if (label) { e.setAttribute('aria-label', label); e.title = label; } return e; };
  const lb = mk('layb', 'wide-only lay-b', ''), cb = mk('colb', 'wide-only lay-b', '');
  lb.setAttribute('aria-haspopup', 'true'); lb.setAttribute('aria-expanded', 'false');
  const LAY_TOP = '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3.5" y="3" width="17" height="9" rx="1.6" fill="currentColor" fill-opacity=".28"/><path d="M4 16h16M4 20h16"/></svg>';
  const LAY_SIDE = '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="2.5" y="5" width="9" height="14" rx="1.6" fill="currentColor" fill-opacity=".28"/><path d="M14.5 7h7M14.5 12h7M14.5 17h7"/></svg>';
  const LAY_RS = '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2.5 7h7M2.5 12h7M2.5 17h7"/><rect x="12.5" y="5" width="9" height="14" rx="1.6" fill="currentColor" fill-opacity=".28"/></svg>';
  const LAYS = [['top', '上下排版', '影片在上、文字在下', LAY_TOP], ['side', '左右排版', '影片在左、文字在右', LAY_SIDE], ['rside', '右左排版', '文字在左、影片在右', LAY_RS]];
  const lay = () => { if (!D.video) return 'top';
    const v = store.get('xj-layout'); return LAYS.some(l => l[0] === v) ? v : 'side'; };
  const VS = sign => `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="2" y="4" width="16" height="11.5" rx="1.8"/><path d="M8.3 7.4v5.2l4.2-2.6z" fill="currentColor" stroke="none"/><circle cx="18" cy="17.6" r="4.8" style="fill:var(--bg)"/><path d="M15.7 17.6h4.6${sign ? 'M18 15.3v4.6' : ''}"/></svg>`;
  $('fsm').before(lb, cb);
  const wide = matchMedia(WIDE);
  const isTop = () => !D.video || store.get('xj-layout') === 'top';
  const key = () => !wide.matches ? 'xj-tw-n' : isTop() ? 'xj-tw-top' : 'xj-tw-side';
  const dflt = () => !wide.matches ? FULL : isTop() ? 1100 : 920;
  const getTw = () => { const r = store.get(key()); const v = r == null ? NaN : +r; return v === FULL || TW.includes(v) ? v : dflt(); };
  const room = () => {
    const pad = 2 * Math.max(16, innerWidth * (wide.matches ? .02 : .04));
    if (wide.matches && !isTop()) { const sd = document.querySelector('.side'); return innerWidth - pad - (sd ? sd.offsetWidth : 400) - 40; }
    return innerWidth - pad;
  };
  const apply = () => {
    const top = isTop(), small = store.get('xj-vsmall') === '1', tw = getTw();
    document.body.classList.toggle('lay-top', top); document.body.classList.toggle('v-small', small);
    if (wide.matches) document.documentElement.style.setProperty('--tw', (tw === FULL ? 9999 : tw) + 'px');
    else document.documentElement.style.removeProperty('--tw');
    document.documentElement.style.setProperty('--twn', !wide.matches && tw !== FULL ? tw + 'px' : 'none');
    const L = LAYS.find(l => l[0] === lay()); document.body.classList.toggle('lay-rs', L[0] === 'rside');
    lb.innerHTML = L[3]; lb.setAttribute('aria-label', '排版：' + L[1]); lb.title = '排版：' + L[1] + '（' + L[2] + '）';
    cb.innerHTML = VS(small); const cl = small ? '放大影片' : '縮小影片'; cb.setAttribute('aria-label', cl); cb.title = cl;
    document.documentElement.style.setProperty('--stick', stick() + 'px');
  };
  {
    const lm = document.createElement('div'); lm.className = 'thm laym'; lm.hidden = true; lm.setAttribute('role', 'menu'); lm.setAttribute('aria-label', '排版');
    lm.innerHTML = '<p class="thm-tt">排版</p>' + LAYS.map(([k, n, d, ic]) => `<button role="menuitemradio" data-l="${k}">${ic}<span>${n}<small>${d}</small></span></button>`).join('');
    document.body.appendChild(lm);
    const lclose = () => { lm.hidden = true; lb.setAttribute('aria-expanded', 'false'); };
    lb.onclick = e => {
      e.stopPropagation();
      if (!lm.hidden) return lclose();
      lm.querySelectorAll('[data-l]').forEach(b => b.setAttribute('aria-checked', b.dataset.l === lay()));
      lm.hidden = false; lb.setAttribute('aria-expanded', 'true');
      mP(lb, lm);
    };
    lm.onclick = e => { const b = e.target.closest('[data-l]'); if (!b) return; store.set('xj-layout', b.dataset.l); lclose(); layKeep(apply, 350); };
    document.addEventListener('click', e => { if (!lm.hidden && !lm.contains(e.target) && !lb.contains(e.target)) lclose(); });
    addEventListener('scroll', () => { if (!lm.hidden && usrScr()) lclose(); }, { passive: true });
    addEventListener('keydown', e => { if (e.key === 'Escape' && !lm.hidden) { lclose(); lb.focus(); } });
  }
  cb.onclick = () => { store.set('xj-vsmall', store.get('xj-vsmall') === '1' ? '0' : '1'); layKeep(apply, 350); };
  const narrow = matchMedia('(max-width:599px)');
  twApi = {
    ok: () => !narrow.matches && TW.some(v => v < room() - 20),
    html: () => {
      const max = room(), opts = TW.filter(v => v < max - 20), cur0 = getTw(), d = dflt();
      const dk = d === FULL ? '全' : String(opts.indexOf(d) + 1);
      return '<div class="ly-r" role="group" aria-label="欄寬"><p class="thm-tt">欄寬' + (d === FULL || opts.includes(d) ? `<span class="dfl">預設 ${dk}</span>` : '') + '</p>' + opts.map((v, k) => `<button role="menuitemradio" data-w="${v}" aria-checked="${v === cur0}" aria-label="欄寬第 ${k + 1} 級，約畫面的 ${Math.round(v / max * 100)}%${v === d ? '（預設）' : ''}"><span class="tw-n${v === d ? ' is-d' : ''}">${k + 1}</span><i class="tw-bar" style="width:${Math.max(14, Math.round(v / max * 96))}px"></i></button>`).join('')
        + `<button role="menuitemradio" data-w="0" aria-checked="${cur0 === FULL || (cur0 >= max - 20)}" aria-label="欄寬填滿畫面${d === FULL ? '（預設）' : ''}"><span class="tw-n${d === FULL ? ' is-d' : ''}">全</span><i class="tw-bar" style="width:96px"></i></button></div>`;
    },
    pick: v => { store.set(key(), v); layKeep(apply, 350); }
  };
  (wide.addEventListener ? wide.addEventListener('change', () => { apply(); fixVt(); }) : wide.addListener(() => { apply(); fixVt(); }));
  apply();
}
let lkR = null;
setInterval(() => {
  if (!ready) return;
  const d = player.getDuration && player.getDuration();
  if (d && d > 0 && Math.abs(d - (dur || 0)) > 1) { dur = d; compute(); }
  if (jumpTo && jumpTo.at) {
    jumpTo = null; lastUser = 0;
    const i = idxAt(nowT()); setCur(i); follow(segs[head[i] ?? i], true, true);
    return;
  }
  if (jumpTo) {
    const early = !(dur > 0); if (early && !AUD.aimOK()) return;
    const j = jumpTo, target = j.s != null ? S[j.s] : j.t, to = Math.max(0, target - PRE);
    if (j.s != null) { hold = { i: j.s, t: target }; parked = playing() ? null : j.s; }
    jumpTo = null; lastUser = 0; if (early) AUD.aim(to); else player.seekTo(to, true);
    if (j.s == null) { const i = idxAt(to); setCur(i); follow(segs[head[i] ?? i], true); }
    return;
  }
  const t = lkR ? lkR.t0 : nowT();
  $('now').innerHTML = `<b>${fmt(t)}</b><span class="tot"> / ${fmt(dur)}</span>`;
  updSeek(t);
  if (hold && !(t < hold.t && t > hold.t - PRE - 1.5)) hold = null;
  if (!lkR) setCur(hold ? hold.i : parked != null && !playing() ? parked : idxAt(t));
  if (!lkR && playing() && !AUD.fgVol() && Date.now() - lastSaved > 5000) {
    lastSaved = Date.now();
    const h = head[idxAt(t)] ?? idxAt(t), tx = flat(group(h).map(k => segs[k].textContent).join(''));
    store.set('xj-last', JSON.stringify({ p: PAGE, n: `${D.series || ''} ${D.volName || `第${D.vol || ''}卷`}`, t: Math.floor(t), s: tx.slice(0, 40), at: Date.now() }));
  }
  const bb = $('backb'); bb.hidden = !(!lkR && playing() && cur >= 0 && fm() !== 'off' && !inView(segs[cur]));
  if (!bb.hidden) { const f = book && book.active() && document.querySelector('.bk-ft'), q = f && f.getBoundingClientRect(), v = q && q.height && q.top > 0 && q.top < innerHeight ? Math.round(innerHeight - q.top + 10) + 'px' : ''; if (bb.style.bottom !== v) bb.style.bottom = v; }
}, 250);
$('backb').onclick = () => { lastUser = 0; if (cur >= 0) follow(segs[cur], true); };

const PRE = 0.9;
let hold = null;
function calOn() { return document.body.classList.contains('calmode'); }
function tap(el) {
  const i = head[+el.dataset.i] ?? +el.dataset.i;
  if (!calOn() && isX(i)) return;
  if (calOn()) {
    if (Date.now() - edShut < 350) return;
    if (isX(i)) { openEd(i); return; }
    if (ready && playing()) applyTime(i, nowT() - 0.4, store.get('xj-shiftall') === '1');
    openEd(i); return;
  }
  playFrom(i);
}
function playFrom(i) {
  if (!ready) return false; lkEnd(); jumpTo = null;
  i = head[i] ?? i; while (i < N - 1 && isX(i)) i++;
  let t = S[i]; for (let j = i; !isFinite(t) && j > 0;) t = S[--j]; if (!isFinite(t)) t = 0;
  parked = null; lastUser = 0; hold = { i, t }; player.seekTo(Math.max(0, t - PRE), true); player.playVideo(); setCur(i);
  return true;
}
function lkEnd() { if (lkR) { clearInterval(lkR.id); lkR = null; earBtn(); } }
function lkPlay(t) {
  if (!ready || !player.seekTo) { toast('<span>影片還在載入，請稍等一下再按。</span>', 4000); return; }
  const t0 = lkR ? lkR.t0 : jumpTo ? Math.max(0, (jumpTo.s != null ? S[jumpTo.s] : jumpTo.t) - PRE) : nowT(), pk = lkR ? lkR.pk : parked; lkEnd();
  const r = lkR = { t0, pk, on: false, at: Date.now(), id: 0 };
  jumpTo = hold = parked = null; lastUser = Date.now(); player.seekTo(t[0], true); player.playVideo();
  r.id = setInterval(() => {
    if (lkR !== r) return clearInterval(r.id);
    const n = nowT(); if (!r.on) { if (playing() && n >= t[0] - 1 && n < t[1]) r.on = true; else if (Date.now() - r.at > 25000) lkEnd(); return earBtn(); }
    if (n < t[0] - 2 || n > t[1] + 4) return lkEnd();
    if (n >= t[1]) { player.pauseVideo(); player.seekTo(r.t0, true); parked = r.pk; lkEnd(); }
  }, 80);
}
function earBtn() { const b = earP.querySelector('.earp-p'); if (b) b.classList.toggle('on', !!lkR); }
const earP = document.createElement('div'); earP.className = 'earp'; earP.hidden = true; earP.setAttribute('role', 'dialog'); earP.setAttribute('aria-label', '另一種聽解'); document.body.appendChild(earP);
let earK = '', earId = 0;
const earSee = () => { const h = innerHeight; let v = null; document.querySelectorAll(`.ear[data-k="${earK}"]`).forEach(b => { const r = b.getBoundingClientRect(); if (!v && r.width && r.bottom > stick() - 4 && r.top < h && r.right > 0 && r.left < innerWidth && (!book || !book.active() || book.inView(b.closest('.seg')))) v = b; }); return v; };
function earOff() { if (earP.hidden) return; earP.hidden = true; clearInterval(earId); document.querySelectorAll('.ear-on').forEach(e => e.classList.remove('ear-on')); document.querySelectorAll('.ear[aria-expanded]').forEach(e => e.removeAttribute('aria-expanded')); }
function earPos() {
  if (earP.hidden) return;
  const b = earSee(); if (!b) return earOff();
  const nar = innerWidth < 600, w0 = b.parentElement.getBoundingClientRect(), box = (b.closest('.bk-vp') || $('txt')).getBoundingClientRect(), L = nar ? 10 : Math.max(8, box.left), R = nar ? innerWidth - 10 : Math.min(innerWidth - 8, box.right);
  const w = Math.min(460, R - L); earP.style.width = w + 'px';
  const h = earP.offsetHeight, G = [...document.querySelectorAll('.seg.ear-on')].flatMap(e => [...e.getClientRects()]).filter(r => r.height && r.right > box.left && r.left < box.right), up = Math.min(w0.top, ...G.map(r => r.top)), dn = Math.max(w0.bottom, ...G.filter(r => r.top < w0.bottom + 4).map(r => r.bottom));
  const top = dn + 10 + h <= innerHeight - 8 ? dn + 10 : up - h - 12 >= 8 ? up - h - 12 : innerHeight - h - 8;
  earP.style.left = Math.round(Math.max(L, Math.min(R - w, w0.left + w0.width / 2 - w / 2))) + 'px'; earP.style.top = Math.round(top) + 'px';
}
function earOpen(k) {
  const o = lis[k]; if (!o) return;
  earOff(); earK = String(k);
  for (let i = o.i; i <= o.j; i++) document.querySelectorAll(`.seg[data-i="${i}"]`).forEach(e => e.classList.add('ear-on'));
  earP.innerHTML = `<div class="earp-h">${EAR}<b>另一種聽解</b><button type="button" class="earp-x" aria-label="關閉"><svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18"/></svg></button></div><p>${esc(o.b)}</p>` + (o.t && D.video ? '<button type="button" class="earp-p"><svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path d="M8 5.5v13l10.5-6.5z" fill="currentColor"/></svg>再聽這一句</button>' : '');
  earP.hidden = false; const b = earSee(); if (b) b.setAttribute('aria-expanded', 'true'); earPos(); clearInterval(earId); earId = setInterval(earPos, 400);
}
document.addEventListener('click', e => {
  const t = e.target; if (!t.closest) return; const b = t.closest('.ear');
  if (b) { e.preventDefault(); e.stopPropagation(); if (calOn()) { const o = lis[b.dataset.k]; if (o) { openEd(head[o.i] ?? o.i); lfOpen(); } return; } return !earP.hidden && earK === b.dataset.k ? earOff() : earOpen(b.dataset.k); }
  if (earP.hidden) return;
  if (t.closest('.earp-p')) { const o = lis[earK]; if (o && o.t) lkPlay(o.t); return; }
  if (t.closest('.earp-x')) return earOff();
  if (earP.contains(t)) return;
  earOff(); if (t.closest('.txt') && !t.closest('a,button,input,textarea,select,summary,label')) { e.preventDefault(); e.stopPropagation(); }
}, true);
addEventListener('keydown', e => { if (e.key === 'Escape') earOff(); });
addEventListener('scroll', earPos, { passive: true });
addEventListener('resize', earPos);
const QAW = (() => {
  let qp = null, qk = '', qId = 0, qT0 = 0, qRt = 0, qW = 0, qA = null, qS = [0, 0, 0], qB = null, H = null;
  const IX = '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18"/></svg>', CV = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 9l6 6 6-6"/></svg>', PL = '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M7 4.5v15l12-7.5z"/></svg>';
  const see = () => { const v = document.querySelector('.bk-vp').getBoundingClientRect(); return H.segs(qk).some(e => [...e.getClientRects()].some(r => r.width && r.left + r.width / 2 > v.left && r.left + r.width / 2 < v.right)); };
  const put = () => {
    if (!qp) return; const f = document.body.classList.contains('bk-on') && document.querySelector('.bk-ft'), fr = f && f.getBoundingClientRect(), tc = (f && document.querySelector('.bk-vp') || $('body')).getBoundingClientRect();
    const up = innerHeight > innerWidth, ie = document.querySelector('.imm-h'), ir = ie && ie.getBoundingClientRect(), ci = ir && ir.width && ir.bottom > 0 && getComputedStyle(ie).visibility !== 'hidden' ? ir : null, by = ci ? Math.ceil(ci.bottom) + 10 : 0;
    const L = Math.max(10, tc.left - 20), R = Math.min(innerWidth - 10, tc.right + 20), x = (L + R) / 2; let w = Math.min(680, R - L), bot = fr && fr.height && fr.top < innerHeight ? innerHeight - fr.top + 6 : 12, top = 0;
    if (!up && ci && ci.left - 10 > x && ci.left - 10 < x + w / 2) w = Math.max(280, (ci.left - 10 - x) * 2);
    const bar = Math.max(0, ...[...document.querySelectorAll(H.bar)].map(e => e.getBoundingClientRect()).filter(r => r.width && r.height && r.right > x - w / 2 && r.left < x + w / 2 && r.bottom > 0 && r.top < innerHeight * .8).map(r => r.bottom));
    const set = (k, v) => { if (qp.style[k] !== v) qp.style[k] = v; }, low = innerHeight - bot - bar - 10 < 170;
    if (up && !low) { const z = innerHeight - (f ? bot : 0), sa = ie ? parseFloat(getComputedStyle(ie).top) - 8 || 0 : 0, a = f && z - tc.top > 200 ? Math.max(bar, tc.top, sa) : Math.max(bar, sa), g = Math.min(52, Math.max(10, (z - Math.max(a, by - 52) - 300) / 2)); top = Math.max(a + g, by); bot = innerHeight - z + g; }
    else top = Math.max(low ? 8 : Math.max(8, bar + 10), ci && ci.left < x + w / 2 + 10 && ci.right > x - w / 2 - 10 ? by : 0);
    if (low) bot = 8; qp.classList.toggle('all', low);
    set('width', Math.round(w) + 'px'); set('left', Math.round(x) + 'px'); set('bottom', Math.round(bot) + 'px'); set('maxHeight', Math.max(150, Math.round(innerHeight - bot - top)) + 'px'); stay();
  };
  const rows = () => [...qp.lastChild.querySelectorAll('.qar,.qas')].filter(e => e.offsetHeight), topOf = e => e.getBoundingClientRect().top - qp.lastChild.getBoundingClientRect().top + qp.lastChild.scrollTop;
  const mem = () => { const b = qp && qp.lastChild; if (!b || b.clientWidth !== qS[0] || b.clientHeight !== qS[1] || Math.abs(b.scrollTop - qS[2]) < 2) return; qS[2] = b.scrollTop; qA = null; if (b.scrollTop > 1) for (const e of rows()) { const t = topOf(e), h = e.offsetHeight; if (t + h > b.scrollTop) { qA = [e, Math.max(0, (b.scrollTop - t) / h)]; break; } } };
  const stay = () => { const b = qp.lastChild; if (b.clientWidth === qS[0] && b.clientHeight === qS[1]) return; if (qS[0] && qA && qA[0].offsetHeight) b.scrollTop = topOf(qA[0]) + qA[1] * qA[0].offsetHeight; qS = [b.clientWidth, b.clientHeight, b.scrollTop]; };
  const bring = () => { if (!qp || !book || !book.active() || !document.querySelector('.bk-vp') || see() || H.keep && H.keep()) return; const L = H.segs(qk), e = L[L.length - 1]; if (e) book.show(e, true); };
  function off(back) {
    if (!qp) return; clearInterval(qId); qp.remove(); qp = null; document.querySelectorAll('.qa-on').forEach(e => e.classList.remove('qa-on')); document.querySelectorAll('.qam[aria-expanded=true]').forEach(e => e.setAttribute('aria-expanded', 'false')); if (back && qB && qB.isConnected) qB.focus({ preventScroll: true }); qB = null;
  }
  const open = (id, from) => {
    off(); H.pre(); qk = id; const q = H.q(id); if (!q) return; qB = from; qW = innerWidth; qA = null; qS = [0, 0, 0]; H.segs(id).forEach(e => e.classList.add('qa-on')); if (from) from.setAttribute('aria-expanded', 'true');
    const one = q.q.length < 2; qp = document.createElement('div'); qp.className = 'qap'; qp.tabIndex = -1; qp.setAttribute('role', 'dialog'); qp.setAttribute('aria-label', `${QT}：${q.h}`);
    qp.innerHTML = `<div class="qap-h">${QIC}<b>${QT}</b><button type="button" class="qap-x" aria-label="關閉">${IX}</button></div><div class="qap-b">` + q.q.map(r => `<div class="qai op">${one ? `<div class="qar q"><b>問</b><span>${esc(r.q)}</span></div>` : `<button type="button" class="qar q" aria-expanded="true"><b>問${CV}</b><span>${esc(r.q)}</span></button>`}<div class="qan">${[[0, r.a], ...r.m || []].map(([s, a]) => (s ? `<div class="qar q nx"><b>問</b><span>${esc(s)}</span></div>` : '') + `<div class="qar a"><b>答</b><span>${esc(a)}</span></div>`).join('')}<a class="qas" href="../${esc(r.u)}">${PL}<span>${esc(r.v)}</span><i>去聽</i></a></div></div>`).join('') + '</div>';
    document.body.appendChild(qp); put(); qp.focus({ preventScroll: true }); qId = setInterval(put, 400); qp.lastChild.addEventListener('scroll', mem, { passive: true }); requestAnimationFrame(() => { qT0 = Date.now(); }); qT0 = Date.now();
    qp.addEventListener('click', e => {
      const t = e.target; if (t.closest('.qap-x')) return Date.now() - qT0 < 400 ? e.preventDefault() : off(true); if (Date.now() - qT0 < 600) return e.preventDefault(); const h = t.closest('button.q'), a = t.closest('.qas');
      if (h) { const o = h.getAttribute('aria-expanded') !== 'true'; h.setAttribute('aria-expanded', String(o)); h.parentNode.classList.toggle('op', o); put(); if (o) { const b = qp.querySelector('.qap-b'), d = h.parentNode.getBoundingClientRect(), v = b.getBoundingClientRect(); if (d.bottom > v.bottom) b.scrollTop += Math.min(d.bottom - v.bottom, d.top - v.top); } return; }
      if (a) try { sessionStorage.setItem('xj-qb', JSON.stringify({ p: a.getAttribute('href').slice(3).split('#')[0], ...H.at(), t: Date.now() })); sessionStorage.setItem('xj-qo', H.at().u + '|' + qk); if (H.go) H.go(); } catch (x) {}
    });
  };
  addEventListener('resize', () => { if (!qp) return; put(); if (innerWidth === qW) return; qW = innerWidth; clearTimeout(qRt); qRt = setTimeout(bring, 700); }); addEventListener('keydown', e => { if (e.key === 'Escape') off(true); });
  const HT = '.jks,.qam,.jz,.yz,.ear,.npn button', hit = e => {
    if (e.xh) return e.xh; const t = e.target; if (!t.closest || !e.clientY || !t.closest('.jks,.qam')) return e.xh = t; let r = t, m = 1e9;
    for (const n of document.elementsFromPoint(e.clientX, e.clientY)) { const b = n.closest(HT); if (b) for (const c of b.getClientRects()) { const l = b.matches('.yz') ? parseFloat(getComputedStyle(b).paddingBottom) : 0, d = Math.hypot(Math.max(c.left - e.clientX, 0, e.clientX - c.right), Math.max(c.top - e.clientY, 0, e.clientY - c.bottom + l)); if (d < m) { m = d; r = b; } } }
    if (r.matches('.ear,.npn button')) { e.preventDefault(); e.stopImmediatePropagation(); r.click(); r = document.body; }
    return e.xh = r;
  };
  const start = h => {
    H = h;
    document.addEventListener('click', e => {
      const t = hit(e), b = t.closest && t.closest('.qam'); if (b) { e.preventDefault(); e.stopPropagation(); return qp && qk === b.dataset.q ? Date.now() - qT0 < 400 || off() : open(b.dataset.q, b); }
      if (!qp || !t.closest || qp.contains(t) || t.closest(H.free)) return; off(); if (t.closest('.txt') && !t.closest('a,button,.tw') || t.closest('.ed')) { e.preventDefault(); e.stopPropagation(); }
    }, true);
    setTimeout(() => { try { const n = performance.getEntriesByType('navigation')[0], w = (sessionStorage.getItem('xj-qo') || '').split('|'), v = w[1] || '', y = sessionStorage.getItem('xj-qy'); if (w[0] === H.at().u) { sessionStorage.removeItem('xj-qo'); sessionStorage.removeItem('xj-qy'); } if (w[0] === H.at().u && (y || n && n.type === 'back_forward') && /^\d+:\d+$/.test(v)) { let k = 0; const f = () => { const b = document.querySelector(`#body .qam[data-q="${v}"]`); if (b) { if (H.show) H.show(v, b); open(v, b); } else if (++k < 12) setTimeout(f, 400); }; setTimeout(f, 400); } } catch (e) {} }, 0);
    addEventListener('pageshow', e => { if (!e.persisted) return; try { if ((sessionStorage.getItem('xj-qo') || '').split('|')[0] === H.at().u) { sessionStorage.removeItem('xj-qo'); sessionStorage.removeItem('xj-qy'); } } catch (x) {} });
  };
  const fit = () => {
    const B = $('body'), c = document.createElement('canvas').getContext('2d'); c.font = `100px ${getComputedStyle(B).fontFamily}`; const m = c.measureText('國'), k = m.fontBoundingBoxAscent > 0, h = k ? Math.max(.8, Math.min(2, (m.fontBoundingBoxAscent + m.fontBoundingBoxDescent) / 100)) : 1, y = k ? Math.max(0, Math.min(.6, (m.fontBoundingBoxAscent - m.actualBoundingBoxAscent) / 100 - .05)) : .09;
    [['--jc', h.toFixed(3)], ['--jy', y.toFixed(3) + 'em']].forEach(([n, v]) => { if (B.style.getPropertyValue(n) !== v) B.style.setProperty(n, v); });
  };
  const fits = () => { if (window.ResizeObserver) new ResizeObserver(() => requestAnimationFrame(() => { if (!document.body.classList.contains('bk-on')) fit(); })).observe($('body')); if (document.fonts) { document.fonts.ready.then(fit); if (document.fonts.addEventListener) LIFE.own(document.fonts).addEventListener('loadingdone', fit); } fit(); };
  return { start, off, open, hit, fit, fits, on: () => !!qp };
})();
function qaGo() {
  if (D.book || qaV.length) return; try { const e = $('qad'); if (e) qaV = JSON.parse(e.textContent); } catch (x) {} if (!qaV.length) return; qaMark();
  QAW.fits(); QAW.start({ q: id => qaV[+id.split(':')[1]], segs: id => { const q = qaV[+id.split(':')[1]]; return q ? segs.slice(q.a, q.b + 1).filter(e => !e.closest('h3')) : []; }, pre: () => { earOff(); document.querySelectorAll('.thm:not([hidden])').forEach(m => { m.hidden = true; }); document.querySelectorAll('[aria-haspopup=true][aria-expanded="true"]').forEach(x => x.setAttribute('aria-expanded', 'false')); hideToast(); }, show: (id, b) => { const u = lastUser, f = () => { const e = b.closest('.seg'); if (lastUser !== u || !e || inView(b)) return; if (book && book.active()) book.show(e, true); else e.scrollIntoView({ block: 'center' }); }; f(); [300, 700, 1200, 2000].forEach(t => setTimeout(f, t)); }, go: () => { if (calOn()) { dfGo = true; dfKeep(true); } if (/^#s=/.test(location.hash)) history.replaceState(history.state, '', location.pathname + location.search); }, keep: () => playing(), bar: '.side button,.side a,.side input,.side iframe', free: '#ffb,.ffm,#seek,#ppb,.vid', at: () => ({ u: PAGE, n: ` ${D.series || ''} ${D.volName || `第${D.vol || ''}卷`}` }) });
}
(document.fonts && document.fonts.ready || Promise.resolve()).then(() => setTimeout(qaGo, 40)); setTimeout(qaGo, 1500);
function fmt1(t) { if (!isFinite(t)) return ''; t = Math.max(0, Math.round(t * 10) / 10); const m = Math.floor(t / 60), s = (t - m * 60).toFixed(1).padStart(4, '0'); return `${m}:${s}`; }
const parseT = s => { s = String(s).trim().replace(/：/g, ':').replace(/[^\d:.]/g, ''); if (!s) return NaN; const p = s.split(':').map(Number); if (p.some(x => !isFinite(x))) return NaN; return p.reduce((a, x) => a * 60 + x, 0); };
const ed = document.createElement('div');
ed.className = 'ed'; ed.hidden = true;
ed.innerHTML = `<div class="ed-in">
  <div class="ed-h"><b id="edn"></b><span class="ed-q" id="edq"></span><button class="btn sm" id="edx" aria-label="關閉">✕</button></div>
  <div class="ed-row"><input id="edt" inputmode="decimal" autocomplete="off" aria-label="開始時間" placeholder="12:34.5"><button class="btn sm" id="edm">−0.4秒</button><button class="btn sm" id="edp">＋0.4秒</button><button class="btn sm" id="eds">儲存</button><button class="btn sm" id="edplay" aria-label="從這裡播放">▶</button><span class="ed-br"></span><button class="btn sm" id="edc" title="用目前播放時間（直接存）">用目前時間</button><label class="ed-chk" title="之後全部一起移動"><input type="checkbox" id="edall">全移</label></div>
  <div class="ed-row"><button class="btn sm" id="edd" title="刪除這一句的校對點（時間改回推估）">刪校點</button><button class="btn sm" id="edjp" title="這一句併到前一句">併至前</button><button class="btn sm" id="edjn" title="後一句併入這一句">併入後</button><button class="btn sm" id="edmh">開頭移到上一句</button><button class="btn sm" id="edmt">結尾移到下一句</button><button class="btn sm" id="edun">分回兩段</button><button class="btn sm" id="edtx">修改文字</button><button class="btn sm" id="edfn" title="在這一句加附註（編號會自動排）">加註</button><button class="btn sm" id="edfv" title="修改或刪除這一句的附註" aria-pressed="false" disabled>修註</button><button class="btn sm" id="edlk" title="加上這一句另一種聽到的意思" aria-pressed="false">加聽解</button><button class="btn sm" id="edtr">還原原文</button><button class="btn sm" id="edxs" title="把這句移出逐字幕（沒有時間、不反白、不能點讀）">刪幕</button><button class="btn sm" id="edps" title="從這一句前面分成新的一段（兩段中間空一行）">分段</button></div>
  <div class="ed-cf" id="edcf" hidden><p id="edcfm"></p><div class="ed-row"><button class="btn sm pri" id="edcfy">合併成一段</button><button class="btn sm" id="edcfn">取消</button></div></div>
  <div class="ed-mv" id="edmv" hidden>
    <p class="mv-h" id="edmvh"></p>
    <div class="mv-t" id="edmvt"></div>
    <p class="mv-p" id="edmvp"></p>
    <div class="ed-row"><button class="btn sm pri" id="edmvs">移過去</button><button class="btn sm" id="edmvc">取消</button></div>
  </div>
  <div class="ed-txt" id="edtxa" hidden>
    <textarea id="edta" rows="3" aria-label="這一句的文字" spellcheck="false"></textarea>
    <div class="ed-row"><button class="btn sm pri" id="edts">儲存文字</button><button class="btn sm" id="edtc">取消</button></div>
  </div>
  <div class="ed-fn" id="edfa" hidden>
    <p class="fn-hint" id="edfh"></p>
    <label>要註解的詞<input id="edfw" autocomplete="off" placeholder="例如：無法度"></label>
    <label>說明<textarea id="edfx" rows="2" placeholder="例如：沒辦法、沒能力。"></textarea></label>
    <label>出處（可不填）<input id="edfs" autocomplete="off" placeholder="例如：教育部臺灣台語常用詞辭典"></label>
    <p class="fn-pv" id="edfp"></p>
    <div class="ed-row"><button class="btn sm pri" id="edfok">儲存附註</button><button class="btn sm" id="edfc">取消</button></div>
  </div>
  <div class="ed-fl" id="edfl" hidden></div>
  <div class="ed-fn ed-lf" id="edlf" hidden>
    <label>另一種聽到的句子<textarea id="edlb" rows="2" spellcheck="false"></textarea></label>
    <div class="ed-row lf-r"><span class="lf-g"><span>從</span><input id="edl0" inputmode="decimal" autocomplete="off" aria-label="這一句從幾分幾秒開始" placeholder="12:34.5"><button class="btn sm" id="edl0n">用現在時間</button></span><span class="lf-g"><span>到</span><input id="edl1" inputmode="decimal" autocomplete="off" aria-label="這一句到幾分幾秒結束" placeholder="12:39.0"><button class="btn sm" id="edl1n">用現在時間</button></span></div>
    <div class="ed-row"><button class="btn sm" id="edlp">▶ 試聽這一段</button><button class="btn sm pri" id="edls">儲存聽解</button><button class="btn sm" id="edld">刪除</button><button class="btn sm" id="edlc">取消</button></div>
  </div>
  <div class="ed-cut" id="edcut"></div>
</div>`;
document.body.appendChild(ed);
let edI = -1;
let fitR2 = () => {}, cutOpen = false, cutI = -1, fnOpen = false, edShut = 0;
const DF = {}; let df0 = null, dfK = '', dfB = '';
const dfF = k => (k === 'lf' ? ['edlb', 'edl0', 'edl1'] : k === 'tx' ? ['edta'] : ['edfw', 'edfx', 'edfs', 'edta']).map(x => $(x));
const dfV = () => JSON.stringify(dfF(dfK).map(e => e.value)), dfTx = i => group(i).map(curT).join('');
function dfOpen(k) {
  dfK = k; dfB = dfTx(edI); df0 = dfV(); const d = (DF[edI] || {})[k];
  if (d && (d.b === dfB || k !== 'tx' && k !== 'fn')) { dfF(k).forEach((e, n) => { e.value = d.v[n]; }); if (k === 'fn') { fnSel = d.s; fnAuto = d.u; } if (k !== 'lf' && k !== 'tx') fnPv(); }
}
function dfTake() {
  if (df0 === null || edI < 0) return false;
  const v = dfV(), on = v !== df0, o = DF[edI] || (DF[edI] = { k: '' });
  if (on) { o[dfK] = { v: JSON.parse(v), b: dfB, s: fnSel, u: fnAuto }; o.k = dfK; } else { delete o[dfK]; if (o.k === dfK) o.k = ''; }
  df0 = null; dfK = ''; return on;
}
function dfEnd() { const o = DF[edI]; if (o) { delete o[dfK]; if (o.k === dfK) o.k = ''; } df0 = null; dfK = ''; }
function dfBack(i) {
  const k = (DF[i] || {}).k, d = k && DF[i][k]; if (!d || (k === 'tx' || k === 'fn') && d.b !== dfTx(i)) return;
  if (k === 'tx') txOpen(); else if (k === 'fn') fnAdd(); else if (k === 'lf') lfOpen(); else if (group(i).some(x => curT(x).includes(k.slice(2)))) fnForm(k.slice(2));
}
const CK = () => 'xj-calback:' + PAGE, dfKeep = go => {
  if (!EDIT) return; const i = edI, half = df0 !== null, sel = calOn() && !ed.hidden ? i : -1; if (half) { const k = dfK, a = df0, b = dfB; dfTake(); dfK = k; df0 = a; dfB = b; }
  const o = Object.fromEntries(Object.entries(DF).filter(([, d]) => Object.keys(d).length > 1));
  try { if (sel < 0 && !Object.keys(o).length) sessionStorage.removeItem(CK()); else sessionStorage.setItem(CK(), JSON.stringify({ i: sel, d: o, go: !!go })); } catch (e) {}
};
function dfLoad() {
  if (!EDIT) return; let o = null; try { o = JSON.parse(sessionStorage.getItem(CK()) || 'null'); } catch (e) {} if (!o) return;
  Object.assign(DF, o.d || {}); let bf = false; try { const n = performance.getEntriesByType('navigation')[0]; bf = !!n && n.type === 'back_forward' || sessionStorage.getItem('xj-qy') === '1'; } catch (e) {}
  if (o.go && bf && o.i >= 0 && o.i < N) { if (!calOn()) $('calb').click(); openEd(o.i); }
}
const dfSay = i => setTimeout(() => flash(`第 ${ord[i]} 句寫到一半的字還在，點回那一句就能接著寫`), 0);
function openEd(i) {
  if (!EDIT) return;
  i = head[i] ?? i; const was = edI, half = dfTake();
  document.querySelectorAll('.seg.sel').forEach(e => e.classList.remove('sel'));
  edI = i; const g = group(i); g.forEach(k => segs[k].classList.add('sel'));
  const cut = $('edcut'), can = g.length >= 2; if (i !== cutI) cutOpen = fnOpen = false; cutI = i;
  cut.hidden = !(can && cutOpen);
  if ($('cutb')) { $('cutb').disabled = !can; $('cutb').setAttribute('aria-pressed', String(can && cutOpen)); }
  if (g.length > 1) cut.innerHTML = g.map((k, n) => (n && segs[k].textContent ? `<button class="cut" data-k="${k}" aria-label="從這裡拆開">✂</button>` : '') + `<span>${esc(segs[k].textContent)}</span>`).join(''); $('edjp').hidden = i === 0; $('edjn').hidden = g[g.length-1] + 1 >= N;
  $('edn').textContent = isX(i) ? '已移出逐字幕' : `第 ${ord[i]} 句` + (i in anchors ? '（已校）' : '（推估）');
  { const pb = $('edps'), on = ps.has(i); pb.textContent = on ? '合段' : '分段'; pb.title = on ? '取消分段：這一句和上一段合回同一段' : '從這一句前面分成新的一段（兩段中間空一行）'; pb.setAttribute('aria-label', pb.title); pb.classList.toggle('on', on); }
  { const xb = $('edxs'), x = isX(i); xb.textContent = x ? '回幕' : '刪幕'; xb.title = x ? '把這句加回逐字幕' : '把這句移出逐字幕（沒有時間、不反白、不能點讀）'; xb.setAttribute('aria-label', xb.title); xb.classList.toggle('on', x); }
  const tx = group(i).map(k => segs[k].textContent).join(''); $('edq').textContent = tx;
  $('edt').value = fmt1(S[i]); edFit(); $('edall').checked = store.get('xj-shiftall') === '1'; $('edd').hidden = !(i in anchors);
  $('edtxa').hidden = true; fnClose(); lfClose(); fnList(i); $('edtr').hidden = !group(i).some(k => k in edits);
  const len = g.map(k => segs[k].textContent).join('').length, last = g[g.length - 1];
  ['edd', 'edjp', 'edjn', 'edmh', 'edmt', 'edtx', 'edfn'].forEach(k => { $(k).inert = false; });
  $('edmh').hidden = !(i > 0 && linked(i - 1) && len >= 2);
  $('edmt').hidden = !(last + 1 < N && linked(last) && len >= 2);
  $('edun').hidden = !g.some(k => pm.has(k));
  $('edmv').hidden = true; $('edcf').hidden = true;
  ed.hidden = false; dfBack(i); fitR2(); edRoom(); keepVisible(); if (half && was !== i) dfSay(was);
}
function edRoom() { document.body.style.paddingBottom = ed.hidden ? '' : (ed.offsetHeight + 16) + 'px'; }
function keepVisible() {
  const L = [...document.querySelectorAll('.seg.sel')]; if (!L.length || ed.hidden) return;
  const a = L[0].getBoundingClientRect().top, b = L[L.length - 1].getBoundingClientRect().bottom, top = stick() + 8, lim = innerHeight - ed.offsetHeight - 12;
  const d = b > lim ? Math.max(0, Math.min(b - lim, Math.max(a - top, lim - top < 60 ? b - lim : 0))) : b < top + 16 ? a - top : 0;
  if (Math.abs(d) > 1) { flwT = Date.now(); window.scrollBy({ top: d, behavior: 'auto' }); }
}
const selSeg = () => { if (!calOn() || ed.hidden) return null; const e = document.querySelector('.seg.sel'); if (!e) return null; const r = e.getBoundingClientRect(); return r.height && r.bottom > stick() && r.top < innerHeight - ed.offsetHeight ? { i: +e.dataset.i, el: e } : null; };
function placeEd() {
  const side = $('side'), txt = $('txt');
  const two = innerWidth >= 900 && !document.body.classList.contains('lay-top') && side && txt && side.getBoundingClientRect().width < innerWidth * .7;
  ed.classList.toggle('ed-r', !!two);
  const rs = two && document.body.classList.contains('lay-rs'), sr = two ? side.getBoundingClientRect() : null;
  ed.style.left = two ? (rs ? '0px' : Math.max(0, sr.right + 12) + 'px') : '';
  ed.style.right = rs ? Math.max(0, innerWidth - sr.left + 12) + 'px' : '';
}
addEventListener('resize', placeEd);
if (window.ResizeObserver) { new ResizeObserver(edRoom).observe(ed); const ro = new ResizeObserver(placeEd); ['side', 'txt'].forEach(id => $(id) && ro.observe($(id))); }
new MutationObserver(placeEd).observe(document.body, { attributes: true, attributeFilter: ['class'] });
placeEd();
function closeEd() { const w = edI; if (dfTake()) dfSay(w); edShut = Date.now(); ed.hidden = true; fnOpen = false; edRoom(); document.querySelectorAll('.seg.sel').forEach(e => e.classList.remove('sel')); edI = -1; }
const sameP = (a, b) => segs[a].parentElement === segs[b].parentElement;
function afterJoin(h, msg) { compute(); save(); cur = -1; flash(msg); openEd(h); }
function edFit() { const e = $('edt'); e.classList.toggle('lg', e.value.length > 7); }
  $('edt').addEventListener('input', edFit);
  const bump = d => { const v = parseT($('edt').value); $('edt').value = fmt1(Math.max(0, Math.round(((isFinite(v) ? v : S[edI]) + d) * 10) / 10)); edFit(); };
$('edx').onclick = closeEd;
$('edm').onclick = () => bump(-0.4);
$('edp').onclick = () => bump(0.4);
$('edc').onclick = () => { if (!ready || edI < 0) return; applyTime(edI, nowT() - (playing() ? 0.4 : 0), $('edall').checked); openEd(edI); };
$('edplay').onclick = () => { const v = parseT($('edt').value); if (ready && isFinite(v)) { player.seekTo(Math.max(0, v - PRE), true); player.playVideo(); } };
const cutN = n => n ? `。前後有 ${n} 個校對點跟這個時間衝突，已拿掉；不對就按「復原」` : '';
function applyTime(i, v, all) {
  if (isX(i)) { flash('這句已移出逐字幕，要先按「回幕」才能校時間'); return; }
  v = Math.max(0, v);
  if (all) {
    const d = Math.round((v - S[i]) * 10) / 10;
    hist.push(snap());
    const next = {};
    for (const [k, t] of Object.entries(anchors)) { const j = +k; if (j < i) next[j] = t; else if (j > i) next[j] = Math.max(0, Math.round((t + d) * 10) / 10); }
    let n = 0; for (const k of Object.keys(next).map(Number)) if (k < i && next[k] >= v) { delete next[k]; n++; }
    next[i] = Math.round(v * 10) / 10;
    anchors = next; compute(); save(); cur = -1;
    flash(`第 ${ord[i]} 句改為 ${fmt1(v)}，之後全部${d >= 0 ? '延後' : '提前'} ${Math.abs(d)} 秒${cutN(n)}`);
  } else { const n = setAnchor(i, v); flash(`第 ${ord[i]} 句改為 ${fmt1(v)}${cutN(n)}`); }
}
$('edall').onchange = () => store.set('xj-shiftall', $('edall').checked ? '1' : '0');
$('eds').onclick = () => {
  if (edI < 0) return; const v = parseT($('edt').value);
  if (!isFinite(v)) return flash('時間格式看不懂，請輸入像 12:34.5');
  applyTime(edI, v, $('edall').checked);
  closeEd();
};
let cfK = -1, cfHead = -1;
function askMerge(k, keepHead) {
  if (ps.has(k)) { hist.push(snap()); ps.delete(k); joins.add(k); for (const x of group(k)) delete anchors[x]; applyMerges(); return afterJoin(keepHead, '已合回同一段，兩句也併成一句'); }
  const P = PARA_OF[k];
  if (!P || !PARA_OF[k - 1]) return flash('這裡不是講記的段落，不能合併');
  if (P.type !== 'p') return flash('「問」「答」各自是一段，不能合併');
  if (!P.adj) return flash('兩段中間隔著分隔線或標題，不能合併');
  cfK = k; cfHead = keepHead;
  $('edcfm').textContent = `第 ${ord[k - 1]} 句和第 ${ord[k]} 句在不同段落。要把這兩段合併成一段，兩句併成一句嗎？（Word 也會一起合併成一段）`;
  $('edmv').hidden = true; $('edcut').hidden = true; $('edcf').hidden = false; edRoom(); keepVisible();
}
$('edcfn').onclick = () => { $('edcf').hidden = true; cutBack(); edRoom(); };
$('edcfy').onclick = () => {
  const k = cfK, gk = group(k); if (k < 0) return;
  hist.push(snap()); pm.add(k); joins.add(k); for (const x of gk) delete anchors[x];
  applyMerges(); cfK = -1; $('edcf').hidden = true;
  afterJoin(cfHead, '兩段已合併成一段，兩句也併成一句（匯出時會一起帶出）');
};
$('edun').onclick = () => {
  const i = edI, k = group(i).find(x => pm.has(x)); if (k === undefined) return;
  hist.push(snap()); pm.delete(k); joins.delete(k); applyMerges();
  compute(); save(); cur = -1; flash('已分回兩段'); openEd(i);
};
$('edjp').onclick = () => {
  const i = edI; if (i <= 0) return;
  if (!sameP(i, i - 1)) return askMerge(i, head[i - 1]);
  hist.push(snap()); joins.add(i); delete anchors[i];
  afterJoin(head[i - 1], `第 ${ord[i]} 句已併到前一句`);
};
$('edjn').onclick = () => {
  const i = edI, g = group(i), nx = g[g.length-1] + 1; if (nx >= N) return;
  if (!sameP(nx, nx - 1)) return askMerge(nx, i);
  hist.push(snap()); joins.add(nx); for (const k of group(nx)) delete anchors[k];
  afterJoin(i, `後一句已併進第 ${ord[i]} 句`);
};
$('edcut').addEventListener('click', e => {
  const c = e.target.closest('.cut'); if (!c) return;
  const k = +c.dataset.k, h = edI; hist.push(snap()); joins.delete(k);
  afterJoin(h, `已拆開成兩句`);
});
let mvMode = '', mvCut = -1, mvCh = [];
const mvPunct = /[，、；：。！？」』）〕…]/;
const short = t => t.length > 12 ? t.slice(0, 12) + '…' : t;
function openMove(mode) {
  const g = group(edI); mvCh = Array.from(g.map(k => segs[k].textContent).join('')); const L = mvCh.length;
  if (L < 2) return;
  mvMode = mode;
  if (mode === 'tail') { let q = -1; for (let x = L - 2; x >= 0; x--) if (mvPunct.test(mvCh[x])) { q = x + 1; break; } mvCut = q > 0 && L - q <= 40 ? q : Math.max(1, L - 10); }
  else { let r = -1; for (let x = 0; x <= L - 2; x++) if (mvPunct.test(mvCh[x])) { r = x; break; } mvCut = r >= 0 && r <= 40 ? r : Math.min(L - 2, 9); }
  $('edmvh').textContent = mode === 'tail' ? '點一下要從哪個字開始搬：那個字和後面的字（紅底）會移到下一句的開頭。' : '點一下要搬到哪個字為止：那個字和前面的字（紅底）會移到上一句的結尾。';
  $('edmvt').innerHTML = mvCh.map((c, n) => `<span data-n="${n}">${esc(c)}</span>`).join('');
  dfTake(); lfClose(); fnClose(); $('edcf').hidden = true; $('edtxa').hidden = true; $('edcut').hidden = true; $('edmv').hidden = false; mvPaint(); edRoom(); keepVisible();
  const on = $('edmvt').querySelector('.on'); if (on) on.scrollIntoView({ block: 'nearest' });
}
function mvPaint() {
  const ch = $('edmvt').children, tail = mvMode === 'tail';
  for (let n = 0; n < ch.length; n++) ch[n].classList.toggle('on', tail ? n >= mvCut : n <= mvCut);
  const g = group(edI), last = g[g.length - 1];
  const moved = (tail ? mvCh.slice(mvCut) : mvCh.slice(0, mvCut + 1)).join('');
  const other = tail ? last + 1 : edI - 1, cross = !sameP(tail ? last : edI - 1, other);
  const where = tail ? `下一句（第 ${ord[edI] + 1} 句${cross ? '，在下一段' : ''}）的開頭` : `上一句（第 ${ord[edI] - 1} 句${cross ? '，在上一段' : ''}）的結尾`;
  $('edmvp').textContent = `這 ${[...moved].length} 個字「${short(moved)}」會移到${where}。` + (cross ? 'Word 會記成：這段刪掉、那段加上。' : '');
}
$('edmvt').addEventListener('click', e => {
  const sp = e.target.closest('span[data-n]'); if (!sp) return;
  const n = +sp.dataset.n, L = mvCh.length;
  mvCut = mvMode === 'tail' ? Math.max(1, n) : Math.min(L - 2, n); mvPaint();
});
const cutBack = () => { $('edcut').hidden = edI < 0 || group(edI).length < 2; };
$('edmvc').onclick = () => { $('edmv').hidden = true; cutBack(); edRoom(); };
$('edmh').onclick = () => openMove('head');
$('edmt').onclick = () => openMove('tail');
function putEdit(k, t, tag) { if (t === orig[k]) delete edits[k]; else edits[k] = t; (mv[k] = mv[k] || []).push(tag); }
function finishMove(h, est, msg) {
  $('edmv').hidden = true; compute(); save(); cur = -1; openEd(h);
  if (isFinite(est)) $('edt').value = fmt1(Math.max(0, est)); edFit();
  flash(msg);
}
$('edmvs').onclick = () => {
  const i = edI, g = group(i), last = g[g.length - 1];
  const tx = g.map(k => segs[k].textContent), all = tx.join(''), L = all.length;
  const offs = []; { let o = 0; for (const c of mvCh) { offs.push(o); o += c.length; } offs.push(o); }
  const at = q => { let acc = 0; for (let c = 0; c < g.length; c++) { if (q < acc + tx[c].length) return [c, q - acc]; acc += tx[c].length; } return [g.length - 1, tx[g.length - 1].length]; };
  const S0 = S.slice(), tag = Date.now();
  hist.push(snap()); if (hist.length > 200) hist.shift();
  if (mvMode === 'tail') {
    const p = offs[mvCut], T = all.slice(p), nb = last + 1;
    const [c, off] = at(p);
    if (off === 0 && c > 0 && sameP(last, nb)) {
      const k = g[c]; joins.delete(k); joins.add(nb); delete anchors[nb];
      return finishMove(k, NaN, `已把「${short(T)}」移到下一句。請播放確認這一句的開始時間`);
    }
    putEdit(g[c], tx[c].slice(0, off), tag);
    for (let x = c + 1; x < g.length; x++) putEdit(g[x], '', tag);
    putEdit(nb, T + segs[nb].textContent, tag);
    applyTexts();
    const est = S0[nb] - (S0[nb] - S0[i]) * T.length / L;
    return finishMove(nb, est, `已把「${short(T)}」移到下一句的開頭。開始時間先估成 ${fmt1(est)}，播放確認後按「儲存」`);
  }
  const q = offs[mvCut + 1], H = all.slice(0, q), pa = i - 1;
  const after = last + 1 < N ? S0[last + 1] : S0[i] + L / 3.2;
  const [c, off] = at(q);
  if (off === 0 && c > 0 && sameP(pa, i)) {
    const k = g[c]; joins.add(i); joins.delete(k); delete anchors[i];
    return finishMove(k, NaN, `已把「${short(H)}」移到上一句。請播放確認這一句的開始時間`);
  }
  putEdit(pa, segs[pa].textContent + H, tag);
  for (let x = 0; x < c; x++) putEdit(g[x], '', tag);
  putEdit(g[c], tx[c].slice(off), tag);
  applyTexts();
  const est = S0[i] + (after - S0[i]) * H.length / L;
  return finishMove(i, est, `已把「${short(H)}」移到上一句的結尾。這一句的開始時間先估成 ${fmt1(est)}，播放確認後按「儲存」`);
};
const lfOf = () => { const g = edI < 0 ? [] : group(edI); return Object.values(lis).find(o => g.includes(o.i) || g.includes(o.j)) || null; };
function lfClose() { $('edlf').hidden = true; const b = $('edlk'), o = lfOf(); b.setAttribute('aria-pressed', 'false'); b.textContent = o ? '改聽解' : '加聽解'; b.title = o ? '修改或刪除這一句的另一種聽解' : '加上這一句另一種聽到的意思'; b.disabled = edI < 0 || group(edI).some(k => segs[k].matches('.tbl,.gs')); }
function lfOpen() {
  if (edI < 0) return;
  dfTake(); fnClose(); $('edtxa').hidden = true; $('edmv').hidden = true; $('edcf').hidden = true;
  const o = lfOf(), g = group(edI), nx = g[g.length - 1] + 1;
  $('edlb').value = o ? o.b : '';
  const t = o ? o.t : edI in anchors && (nx >= N || nx in anchors) && nx < N ? [S[edI], S[nx]] : null;
  $('edl0').value = t ? fmt1(t[0]) : ''; $('edl1').value = t ? fmt1(t[1]) : ''; $('edld').hidden = !o;
  $('edlf').hidden = false; $('edlk').setAttribute('aria-pressed', 'true'); dfOpen('lf'); edRoom(); keepVisible();
}
const lfT = () => { const a = $('edl0').value.trim(), b = $('edl1').value.trim(); if (!a && !b) return null; const t = [parseT(a), parseT(b)].map(x => Math.round(x * 10) / 10); if (!t.every(isFinite)) return '要有開始和結束兩個時間，像 12:34.5'; if (t[1] <= t[0]) return '結束的時間要在開始之後'; if (t[1] - t[0] > 300) return '這一段超過5分鐘，請看看時間對不對'; return t; };
$('edlk').onclick = () => { if ($('edlf').hidden) lfOpen(); else { dfTake(); lfClose(); edRoom(); } };
$('edlc').onclick = () => { dfEnd(); lfClose(); edRoom(); };
$('edl0n').onclick = () => { if (!ready) return flash('影片還沒載入'); $('edl0').value = fmt1(Math.max(0, nowT() - (playing() ? 0.4 : 0))); };
$('edl1n').onclick = () => { if (!ready) return flash('影片還沒載入'); $('edl1').value = fmt1(nowT()); };
$('edlp').onclick = () => { const t = lfT(); if (!Array.isArray(t)) return flash(t || '請先按開始和結束的時間'); lkPlay(t); };
$('edls').onclick = () => {
  const b = $('edlb').value.replace(/\s*\r?\n\s*/g, '').trim(), t = lfT(), g = group(edI), i = g[0], j = g[g.length - 1];
  if (!b) return flash('請先寫另一種聽到的句子');
  if (b.length > 500) return flash('句子太長了，請寫在500字以內');
  if (lsN(b) === lsTx(i, j, edits)) return flash('這跟課文這一句一樣');
  if (typeof t === 'string') return flash(t);
  const o = lfOf(); hist.push(snap()); if (o) delete lis[o.i];
  lis[i] = { i, j, b, t }; earPut(); save(); dfEnd(); lfClose(); edRoom(); flash(t ? '聽解已儲存（匯出時會一起帶出）' : '聽解已儲存，沒有填時間，所以不會有「再聽這一句」');
};
$('edld').onclick = () => { const o = lfOf(); if (!o || !confirm('要刪除這一句的另一種聽解嗎？（之後可按「復原」）')) return; hist.push(snap()); delete lis[o.i]; earPut(); save(); dfEnd(); lfClose(); edRoom(); flash('聽解已刪除（可按復原）'); };
function txOpen() {
  dfTake(); lfClose(); fnClose(); $('edmv').hidden = true; $('edcf').hidden = true; const g = group(edI); $('edta').value = g.map(k => segs[k].textContent).join('');
  $('edtxa').hidden = false; dfOpen('tx'); edRoom(); keepVisible(); edTo();
}
const edTo = () => { if (ed.scrollHeight > ed.clientHeight + 1) ed.scrollTop += $('edtxa').getBoundingClientRect().top - ed.getBoundingClientRect().top - 6; };
$('edtx').onclick = () => {
  txOpen(); $('edta').focus({ preventScroll: true });
  if (ready && playing() && player.pauseVideo) player.pauseVideo();
};
$('edtc').onclick = () => { dfEnd(); $('edtxa').hidden = true; edRoom(); };
let fnMode = '', fnC = '', fnSel = null, fnAuto = '';
const curT = k => k in edits ? edits[k] : orig[k];
const fnAt = c => { for (let i = 0; i < N; i++) if (curT(i).includes(c)) return i; return -1; };
const fnNew = () => { const used = new Set([...Object.keys(NB), ...Object.keys(nts)]); for (let i = 0; i < N; i++) for (const c of curT(i)) if (MKS.includes(c)) used.add(c); return MKS.find(c => !used.has(c)) || ''; };
const fnLive = () => Object.fromEntries(Object.entries(nts).filter(([c]) => fnAt(c) >= 0));
function fnClose() { fnMode = ''; fnC = ''; fnSel = null; $('edfa').hidden = true; $('edts').parentElement.hidden = false; }
function fnList(i) {
  const box = $('edfl'), vb = $('edfv'), cs = [];
  for (const k of group(i)) for (const c of curT(k)) if (isMk(c) && !cs.includes(c)) cs.push(c);
  if (!cs.length) fnOpen = false;
  vb.disabled = !cs.length; vb.setAttribute('aria-pressed', String(fnOpen)); box.hidden = !fnOpen;
  box.innerHTML = cs.map(c => { const b = noteBody(c); return `<span class="fl-i"><b>附註${MKS[(NUM[c] || 1) - 1]}</b><span class="fl-t">${esc(b.length > 16 ? b.slice(0, 16) + '…' : b)}</span><button type="button" class="btn sm" data-ne="${c}">修改</button><button type="button" class="btn sm" data-nd="${c}">刪除</button></span>`; }).join('');
}
const fnBody = () => {
  const w = $('edfw').value.trim().replace(/^「+|」+$/g, ''), so = $('edfs').value.trim().replace(/^（?\s*出處\s*[：:]\s*/, '').replace(/）$/, '');
  let x = $('edfx').value.replace(/\r?\n/g, '').trim(); if (x && !/[。！？」』）]$/.test(x)) x += '。';
  return x ? (w ? `「${w}」：` : '') + x + (so ? `（出處：${so}）` : '') : '';
};
const fnPos = () => { if (!fnSel) return -1; const v = $('edta').value; let p = fnSel[1]; while (p < v.length && '」』）】'.includes(v[p])) p++; return p; };
function fnNumAt(g0, before) {
  const ks = new Set([...Object.keys(NB), ...Object.keys(nts)]), seen = new Set();
  for (let i = 0; i < g0; i++) for (const c of curT(i)) if (ks.has(c)) seen.add(c);
  for (const c of before) if (ks.has(c)) seen.add(c);
  return seen.size + 1;
}
function fnPv() {
  const b = fnBody(), pv = $('edfp');
  if (fnMode === 'edit') { pv.textContent = `${MKS[(NUM[fnC] || 1) - 1]}：${b || '（請填寫說明）'}`; return; }
  const p = fnPos();
  if (p < 0) { pv.textContent = '（還沒選位置）'; return; }
  const v = $('edta').value, k = fnNumAt(group(edI)[0], v.slice(0, p)), tot = Object.keys(NUM).length;
  pv.textContent = `位置：…${v.slice(Math.max(0, p - 8), p)}${MKS[k - 1]}${v.slice(p, p + 6)}…\n成為 ${MKS[k - 1]}：${b || '（請填寫說明）'}` + (k <= tot ? `\n原本的${MKS[k - 1]}起，編號會自動往後挪一號` : '');
}
const fnTrack = () => { if (fnMode !== 'add') return; const ta = $('edta'); fnSel = [ta.selectionStart, ta.selectionEnd]; const w = ta.value.slice(fnSel[0], fnSel[1]).replace(/^[\s「『（(]+|[\s」』）)，、；：。！？]+$/g, ''); if (w && (!$('edfw').value || $('edfw').value === fnAuto)) { $('edfw').value = w; fnAuto = w; } fnPv(); };
['select', 'keyup', 'mouseup', 'touchend', 'click', 'input'].forEach(ev => $('edta').addEventListener(ev, () => setTimeout(fnTrack, 0)));
document.addEventListener('selectionchange', () => { if (fnMode === 'add' && document.activeElement === $('edta')) fnTrack(); });
['edfw', 'edfx', 'edfs'].forEach(id => $(id).addEventListener('input', fnPv));
function fnAdd() {
  if (edI < 0) return; dfTake(); lfClose(); $('edmv').hidden = true; $('edcf').hidden = true;
  const g = group(edI); $('edta').value = g.map(k => segs[k].textContent).join('');
  $('edtxa').hidden = false; $('edts').parentElement.hidden = true;
  fnMode = 'add'; fnC = ''; fnSel = null; fnAuto = '';
  $('edfw').value = ''; $('edfx').value = ''; $('edfs').value = '';
  $('edfh').textContent = '先在上面的文字裡點一下要加附註的地方（或選取要註解的詞），再填下面的說明。';
  $('edfa').hidden = false; fnPv(); dfOpen('fn'); edRoom(); keepVisible(); edTo();
}
$('edfn').onclick = () => {
  if (edI < 0) return; fnAdd();
  if (ready && playing() && player.pauseVideo) player.pauseVideo();
};
$('edfv').onclick = () => { if (edI < 0) return; fnOpen = !fnOpen; fnList(edI); edRoom(); keepVisible(); };
$('edfc').onclick = () => { const was = fnMode; dfEnd(); fnClose(); if (was === 'add') $('edtxa').hidden = true; edRoom(); };
function fnEdit(c) {
  if (!EDIT) return;
  const k = fnAt(c); if (k < 0) return;
  if (!calOn()) $('calb').click();
  openEd(head[k] ?? k); fnForm(c);
}
function fnForm(c) {
  dfTake(); lfClose(); $('edtxa').hidden = true; $('edmv').hidden = true; $('edcf').hidden = true; fnMode = 'edit'; fnC = c;
  const b = noteBody(c), sm = /（出處[：:]([^）]*)）$/.exec(b), rest = sm ? b.slice(0, sm.index) : b, wm = /^「([^」]+)」[：:]/.exec(rest);
  $('edfw').value = wm ? wm[1] : ''; $('edfx').value = wm ? rest.slice(wm[0].length) : rest; $('edfs').value = sm ? sm[1] : '';
  $('edfh').textContent = `修改附註${MKS[(NUM[c] || 1) - 1]}`;
  $('edfa').hidden = false; fnPv(); dfOpen('ne' + c); edRoom(); keepVisible(); if (ed.scrollHeight > ed.clientHeight + 1) ed.scrollTop = ed.scrollHeight;
}
function fnDel(c) {
  if (!EDIT) return;
  const k = fnAt(c); if (k < 0) return;
  if (!confirm(`要刪除附註${MKS[(NUM[c] || 1) - 1]}嗎？後面的附註會自動往前補號（之後可按「復原」）。`)) return;
  hist.push(snap());
  const t = curT(k).replace(c, ''); if (t === orig[k]) delete edits[k]; else edits[k] = t;
  delete nts[c];
  applyTexts(); compute(); save(); cur = -1;
  flash('附註已刪除，後面的編號已自動調整（可按復原）');
  if (!ed.hidden && edI >= 0) openEd(edI);
}
document.addEventListener('click', e => {
  const b = e.target.closest && e.target.closest('[data-ne],[data-nd]'); if (!b) return;
  e.preventDefault(); e.stopPropagation();
  if (b.dataset.ne) fnEdit(b.dataset.ne); else fnDel(b.dataset.nd);
}, true);
$('edfok').onclick = () => {
  const body = fnBody(); if (!body) return flash('請填寫附註的說明');
  if (fnMode === 'edit') {
    const c = fnC; hist.push(snap());
    if (c in NB && NB[c] === body) delete nts[c]; else nts[c] = body;
    refreshNotes(); save(); const h = edI; dfEnd(); fnClose(); flash(`附註${MKS[(NUM[c] || 1) - 1]}已修改（匯出時會一起帶出）`); if (h >= 0) openEd(h); return;
  }
  const p = fnPos(); if (p < 0) return flash('請先在上面的文字裡點一下要加附註的位置');
  const c = fnNew(); if (!c) return flash('這一卷的附註已經太多，沒辦法再加了');
  const h = edI, g = group(h), isTbl = segs[h].classList.contains('tbl'), raw = $('edta').value;
  let v = raw.slice(0, p) + c + raw.slice(p); if (!isTbl && !g.some(k => /\n/.test(orig[k]))) v = v.replace(/\r?\n/g, '');
  hist.push(snap()); nts[c] = body;
  splitEdit(g, v).forEach((t, n) => { const k = g[n]; if (t === orig[k]) delete edits[k]; else edits[k] = t; });
  applyTexts(); compute(); save(); cur = -1; dfEnd(); fnClose();
  flash(`已加上附註${MKS[(NUM[c] || 1) - 1]}，其他附註的編號已自動調整（匯出時會一起帶出）`); openEd(h);
};
function splitEdit(g, newG) {
  const old = g.map(k => segs[k].textContent), oldG = old.join('');
  let p = 0; while (p < oldG.length && p < newG.length && oldG[p] === newG[p]) p++;
  let s = 0; while (s < oldG.length - p && s < newG.length - p && oldG[oldG.length - 1 - s] === newG[newG.length - 1 - s]) s++;
  const end = oldG.length - s, mid = newG.slice(p, newG.length - s);
  let startK = g.length - 1;
  for (let n = 0, acc = 0; n < g.length; acc += old[n].length, n++) if (p < acc + old[n].length) { startK = n; break; }
  const out = [];
  for (let n = 0, o = 0; n < g.length; o += old[n].length, n++) {
    const L = old[n].length, a = Math.min(Math.max(p - o, 0), L), b = Math.min(Math.max(end - o, 0), L);
    out.push(old[n].slice(0, a) + (n === startK ? mid : '') + old[n].slice(b));
  }
  return out;
}
$('edts').onclick = () => {
  const h = edI, g = group(h), isTbl = segs[h].classList.contains('tbl');
  let v = $('edta').value; if (!isTbl && !g.some(k => /\n/.test(orig[k]))) v = v.replace(/\r?\n/g, '');
  if (!v.trim()) return flash('不能把整句刪空；要刪除整句請告訴心經寶寶');
  const cur0 = g.map(k => segs[k].textContent).join('');
  if (v === cur0) { dfEnd(); $('edtxa').hidden = true; edRoom(); return; }
  dfEnd(); hist.push(snap());
  splitEdit(g, v).forEach((t, n) => { const k = g[n]; if (t === orig[k]) delete edits[k]; else edits[k] = t; });
  applyTexts(); compute(); save(); cur = -1;
  flash(`第 ${ord[h]} 句的文字已修改（匯出時會一起帶出）`); openEd(h);
};
$('edtr').onclick = () => {
  const h = edI; hist.push(snap());
  const set = new Set(group(h)), todo = [...set];
  while (todo.length) { const k = todo.pop(); for (const t of (mv[k] || [])) for (const [j, ts] of Object.entries(mv)) if (ts.includes(t) && !set.has(+j)) { set.add(+j); todo.push(+j); } }
  const more = set.size > group(h).length;
  set.forEach(k => { delete edits[k]; delete mv[k]; });
  if (more) { applyTexts(); compute(); save(); cur = -1; flash('已還原：移過的字也放回原處了'); return openEd(h); }
  applyTexts(); compute(); save(); cur = -1; flash(`第 ${ord[h]} 句已還原成原文`); openEd(h);
};
$('edxs').onclick = () => {
  const h = edI; if (h < 0) return; hist.push(snap());
  if (isX(h)) { excl.delete(h); compute(); save(); cur = -1; flash(`這句已加回逐字幕（第 ${ord[h]} 句，可按復原）`); }
  else { excl.add(h); group(h).forEach(k => delete anchors[k]); compute(); save(); cur = -1; flash('這句已移出逐字幕（可按復原）'); }
  openEd(h);
};
$('edps').onclick = () => {
  const h = edI; if (h < 0) return;
  if (ps.has(h)) { hist.push(snap()); ps.delete(h); applyMerges(); compute(); save(); cur = -1; flash('已合回上一段（可按復原）'); return openEd(h); }
  if (!PARA_OF[h] || PARA_OF[h].type !== 'p') return flash('只有講記的一般段落可以分段');
  if (!canSplit(h)) return flash('這一句已經是段落的開頭');
  hist.push(snap()); ps.add(h); applyMerges(); compute(); save(); cur = -1; flash('已從這一句分成新的一段（可按復原）'); openEd(h);
};
$('edd').onclick = () => { if (edI in anchors) { hist.push(snap()); delete anchors[edI]; compute(); save(); cur = -1; flash(`已刪除第 ${ord[edI]} 句的校對點`); } closeEd(); };
$('body').addEventListener('click', e => {
  const rb = e.target.closest('.bref'); if (!rb || !calOn() || rb.closest('.book') || e.target.closest('.rf-f')) return;
  e.stopPropagation(); const k = rb.dataset.b, o = REFS[k] && refNums(REFS[k]); if (!o) { flash('這段本文沒有頁碼行號可以改'); return; }
  document.querySelectorAll('.rf-f').forEach(x => x.remove());
  const v = rfs[k] || o, f = document.createElement('div'); f.className = 'rf-f';
  const lab = ['起頁', '起行', '迄頁', '迄行'];
  f.innerHTML = `<div class="rf-r">${lab.map((l, i) => `<label>${l}<input type="number" inputmode="numeric" min="1" value="${v[i]}"></label>`).join('')}</div><div class="rf-r"><button class="btn sm" data-rf="ok">儲存</button>${rfs[k] ? '<button class="btn sm" data-rf="undo">還原原本的</button>' : ''}<button class="btn sm" data-rf="no">取消</button></div><p class="rf-o">原本：${esc(range(REFS[k]))}</p>`;
  rb.closest('.ben-h').after(f);
  f.addEventListener('click', ev => {
    ev.stopPropagation(); const w = ev.target.closest('[data-rf]'); if (!w) return;
    if (w.dataset.rf === 'ok') {
      const n = [...f.querySelectorAll('input')].map(x => Math.round(+x.value));
      if (!n.every(x => Number.isInteger(x) && x > 0 && x < 10000)) { flash('頁碼和行號要填正整數'); return; }
      if (n[2] < n[0] || (n[2] === n[0] && n[3] < n[1])) { flash('結束的位置不能在開始之前'); return; }
      hist.push(snap()); if (n.join() === o.join()) delete rfs[k]; else rfs[k] = n;
      applyRefs(); save(); flash(rfs[k] ? '頁碼行號已修改（匯出時會一起帶出）' : '頁碼行號和原本一樣');
    } else if (w.dataset.rf === 'undo') { hist.push(snap()); delete rfs[k]; applyRefs(); save(); flash('頁碼行號已還原'); }
    f.remove();
  });
  const i0 = f.querySelector('input'); if (i0) i0.focus({ preventScroll: true });
}, true);
let fpE = null, fpA = null, fpT = 0;
function fpOff() { if (!fpE) return; fpE.remove(); fpE = fpA = null; clearInterval(fpT); }
function fpPos() {
  if (!fpE) return; const r = fpA.isConnected && fpA.getBoundingClientRect(); if (!r || !r.width || r.bottom < stick() - 4 || r.top > innerHeight) return fpOff();
  const w = fpE.offsetWidth, h = fpE.offsetHeight, dn = r.bottom + 12; fpE.style.left = Math.max(8, Math.min(innerWidth - w - 8, r.left + r.width / 2 - w / 2)) + 'px'; fpE.style.top = (dn + h <= innerHeight - 8 ? dn : r.top - h - 8 >= 8 ? r.top - h - 8 : Math.max(8, innerHeight - h - 8)) + 'px';
}
if (EDIT) {
  document.addEventListener('click', e => {
    const t = e.target; if (!t.closest) return; const a = calOn() && t.closest('#body a.fn');
    if (!a) { if (fpE && !fpE.contains(t)) { fpOff(); if (t.closest('.txt,.ed') && !t.closest('.txt a,.txt button')) { e.stopPropagation(); e.preventDefault(); } } return; }
    e.stopPropagation(); e.preventDefault(); const was = fpA; fpOff(); if (was === a) return;
    const q = a.querySelector('.fni'), c = (q || a).textContent.trim(); if (!isMk(c)) return;
    fpE = document.createElement('div'); fpA = a; fpE.className = 'npop fnpop'; fpE.setAttribute('role', 'dialog'); fpE.setAttribute('aria-label', '附註');
    fpE.innerHTML = `<div class="shn-h"><span>附註${MKS[(NUM[c] || 1) - 1]}</span><button type="button" class="shn-x" aria-label="關閉"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18"/></svg></button></div><div class="fnp-t">${nLk(c, esc(noteBody(c)))}</div>`;
    document.body.appendChild(fpE); fpE.querySelector('.shn-x').onclick = fpOff; fpPos(); fpT = setInterval(fpPos, 400);
  }, true);
  addEventListener('scroll', fpPos, { passive: true }); addEventListener('resize', fpPos); addEventListener('keydown', e => { if (e.key === 'Escape') fpOff(); });
}
$('body').addEventListener('click', e => { if (e.target.closest('a')) return; const el = e.target.closest('.seg'); if (el && (dtOn || calOn())) { tap(el); dtUse(); } });
$('body').addEventListener('keydown', e => { if ((e.key === 'Enter' || e.key === ' ') && e.target.classList.contains('seg') && (dtOn || calOn())) { e.preventDefault(); tap(e.target); dtUse(); } });
document.querySelectorAll('.toc').forEach(t => t.addEventListener('click', e => {
  const a = e.target.closest('a'); if (!a) return; e.preventDefault();
  const dd = a.closest('details'); if (dd) dd.open = false;
  lastUser = Date.now(); const el = $(a.dataset.go), top = stick();
  if (book && book.active()) return book.show(el, true);
  jmp(el, 4); window.scrollTo({ top: scrollY + el.getBoundingClientRect().top - top - 12, behavior: reduced ? 'auto' : 'smooth' });
}));

let msgT = 0, dfGo = false;
if (EDIT) { addEventListener('pagehide', () => dfKeep(dfGo)); addEventListener('pageshow', e => { if (e.persisted) dfGo = false; }); setTimeout(dfLoad, 0); }
const msB = document.createElement('div'); msB.className = 'cal-ms'; msB.hidden = true; document.body.appendChild(msB);
function flash(s) {
  const m = $('msg'), c = m.parentElement, ms = Math.max(3500, s.length * 130); m.textContent = s; m.style.visibility = ''; clearTimeout(msgT); msB.hidden = true;
  msgT = setTimeout(() => { m.textContent = ''; msB.hidden = true; }, ms); if (!s || !calOn()) return;
  const r = c.getBoundingClientRect(), e = ed.hidden ? null : ed.getBoundingClientRect(), y = r.top + r.height / 2;
  if (c.scrollWidth <= c.clientWidth + 1 && r.height && y > 0 && y < innerHeight && !(e && y > e.top - 4 && r.left < e.right && r.right > e.left)) return;
  m.style.visibility = 'hidden'; msB.textContent = s; msB.hidden = false; const h = msB.offsetHeight, t = e ? e.top - h - 10 : innerHeight - h - 24; msB.style.left = e ? Math.round((e.left + e.right) / 2) + 'px' : '50%'; msB.style.top = t > stick() + 4 ? Math.round(t) + 'px' : '';
}
if (!EDIT) { $('calb').hidden = true; $('cal').hidden = true; $('calx').hidden = true; }
if ($('calx')) { const fp = $('calx').querySelector('p'); if (fp) { const x = document.createElement('p'); x.innerHTML = '<b>加註：</b>點一句，按「加註」，在文字裡點要加附註的位置（或選取那個詞），填好說明再按「儲存附註」；編號會照出現的先後自動排。<b>修註：</b>這一句有附註時，按「修註」就會列出來，可以「修改」或「刪除」，再按一次收起來。最下面的附註區也可以「修改」或「刪除」。'; fp.after(x); const z = document.createElement('p'); z.innerHTML = '<b>加聽解：</b>同一句聽到兩種意思時，點那一句，按「加聽解」，寫下另一種句子。播放到那一句，開始時按一下「用現在時間」，講完再按一下，試聽沒問題就儲存。課文照舊，句尾會多一個小耳朵。要拿掉就按「改聽解」再按「刪除」。'; x.after(z);  const y = document.createElement('p'); y.innerHTML = '<b>改本文頁碼行號：</b>點本文框上方的頁碼（例如「125頁15行–126頁7行」），改好按「儲存」。'; x.after(y); } }
if (D.doc && $('calx')) {
  const dp = document.createElement('p'); dp.className = 'docp';
  dp.innerHTML = `改字會存回這份 Word：<b>${esc(D.doc.path)}</b>` + (D.doc.folder ? `　<a href="${esc(D.doc.folder)}" target="_blank" rel="noopener">在 Google 雲端硬碟開啟資料夾</a>` : '');
  $('calx').prepend(dp);
}
{
  const hb = document.createElement('a'); hb.className = 'btn homeb'; hb.href = '../'; hb.title = '回到目錄'; hb.setAttribute('aria-label', '回到目錄');
  hb.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2.5 11.2 12 3.6l9.5 7.6"/><path d="M5 9.6v11h5.2v-6.2h3.6v6.2H19v-11"/></svg>';
  $('now').before(hb);
  $('now').innerHTML = '<b>0:00</b><span class="tot"> / --:--</span>';
}
$('calb').textContent = '校'; $('calb').setAttribute('aria-label', '校對');
$('calb').onclick = () => { if (!EDIT) return; const on = !calOn(); if (!on) closeEd(); if (on) unmarkHits(); earOff(); lkEnd(); document.body.classList.toggle('calmode', on); $('cal').hidden = !on; $('calx').hidden = !on; $('calb').setAttribute('aria-pressed', on); followShow();
  if (on && ed.hidden) { const c = cur >= 0 ? (head[cur] ?? cur) : 0; openEd(c); } };
let nxT = 0;
$('nextb').onclick = () => {
  if (!ready) return flash('影片還沒載入');
  if (Date.now() - nxT < 350) return; nxT = Date.now();
  const t = nowT() - (playing() ? 0.4 : 0);
  const done = Object.keys(anchors).map(Number).filter(k => anchors[k] <= t);
  let i = done.length ? Math.max(...done) + 1 : 0;
  while (i < N && (head[i] !== i || isX(i))) i++;
  if (i >= N) return flash('已經是最後一段');
  applyTime(i, t, $('edall').checked);
  openEd(i);
};
{
  const jb = document.createElement('button'); jb.className = 'btn'; jb.id = 'jumpb'; jb.textContent = '至未校'; jb.title = '跳到第一句還沒校對的'; jb.setAttribute('aria-label', jb.title);
  $('back5').before(jb);
  jb.onclick = () => {
    let i = 0;
    while (i < N && (head[i] !== i || i in anchors || isX(i))) i++;
    if (i >= N) return flash('全部都校對過了');
    lastUser = 0; follow(segs[i], true);
    openEd(i);
    if (ready) player.seekTo(Math.max(0, S[i] - 3), true);
    flash(`第 ${ord[i]} 句，推估 ${fmt1(S[i])}，影片從前 3 秒開始`);
  };
}
if (EDIT) {
  const bar = $('calb').parentElement; bar.classList.add('has-cal'); let at = $('calb');
  $('back5').hidden = true;
  const nb = $('nextb'), ub = $('undo'), cb = $('edc'), ck = $('edall').closest('.ed-chk');
  const row1 = $('edt').closest('.ed-row'), row2 = $('edd').closest('.ed-row'), top = document.createElement('div');
  top.className = 'ed-top'; row1.classList.add('r1'); row2.classList.add('r2');
  const tr = $('edtr'); tr.className = 'btn';
  row1.before(top); top.before($('edcf'), $('edcut'), $('edfl'), $('edlf')); nb.className = 'btn'; cb.className = 'btn'; const xs = $('edxs'), psb = $('edps'); xs.className = 'btn'; psb.className = 'btn'; const mg = document.createElement('div'); mg.className = 'ed-m'; mg.append($('edfv'), $('edlk')); top.append(row1, cb, nb, mg, row2, ck, ub, xs, psb, tr);
  const jb = $('jumpb'); jb.className = 'btn sm'; $('eds').after(jb);
  const kb = document.createElement('button'); kb.className = 'btn sm'; kb.id = 'cutb'; kb.type = 'button'; kb.title = '拆開這一句（顯示可拆的位置）'; kb.setAttribute('aria-label', kb.title);
  kb.innerHTML = '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="6" cy="6" r="3"/><circle cx="6" cy="18" r="3"/><path d="M8.6 7.6 20 18M8.6 16.4 20 6"/></svg>';
  $('edplay').before(kb);
  kb.onclick = () => { cutOpen = !cutOpen; openEd(edI); };
  const SHORT = { edm: '−0.4', edp: '＋0.4', edmh: '頭移上句', edmt: '尾移下句', edun: '分回', edtx: '改字' };
  for (const id in SHORT) { const e = $(id); if (e) { e.dataset.l = e.textContent; e.dataset.s = SHORT[id]; if (!e.title) e.title = e.textContent; } }
  const wide = matchMedia('(min-width:760px)'), lab = r => [...r.children].filter(e => e.dataset.l);
  const lines = r => new Set([...r.children].filter(e => e.offsetWidth).map(e => e.offsetTop)).size;
  const layTop = () => {
    top.style.gridTemplateColumns = row2.style.minHeight = ''; row2.classList.remove('tt');
    if (!top.offsetWidth) return;
    let nar = !wide.matches || top.clientWidth < 640; top.classList.toggle('nar', nar);
    const kids = [...row2.children].filter(e => e.id !== 'edun'), was = kids.map(e => e.hidden || e.inert);
    const w = (r, k) => { lab(r).forEach(e => e.textContent = e.dataset[k]); return r.getBoundingClientRect().width; };
    try {
      kids.forEach(e => e.hidden = false);
      if (!nar) {
        top.style.gridTemplateColumns = 'max-content max-content max-content max-content max-content max-content';
        row1.style.width = row2.style.width = 'max-content';
        const r1 = w(row1, 'l'), r1s = w(row1, 's'), r2 = w(row2, 'l'), r2s = w(row2, 's');
        row2.classList.add('tt'); const r2t = w(row2, 's');
        const gap = parseFloat(getComputedStyle(top).columnGap) || 0;
        const rest = top.clientWidth - Math.max(cb.offsetWidth, ck.offsetWidth) - Math.max(nb.offsetWidth, ub.offsetWidth) - Math.max(mg.offsetWidth, xs.offsetWidth + psb.offsetWidth + tr.offsetWidth + (tr.offsetWidth ? 2 : 1) * gap) - 3 * gap;
        const col = [Math.max(r1, r2), Math.max(r1, r2s), Math.max(r1, r2t), Math.max(r1s, r2t)].find(x => x <= rest) ?? rest;
        top.style.gridTemplateColumns = `${Math.max(0, Math.ceil(col))}px max-content max-content max-content max-content max-content`;
        row1.style.width = row2.style.width = '';
      }
      w(row2, 's'); if (lines(row2) > 1) row2.classList.remove('tt');
      if (!nar && (lines(row1) > 1 || lines(row2) > 1)) { nar = true; top.classList.add('nar'); top.style.gridTemplateColumns = ''; }
    } finally {
      row1.style.width = row2.style.width = ''; row2.classList.remove('tt');
      kids.forEach((e, n) => { e.hidden = !nar && was[n]; e.inert = was[n]; });
    }
  };
  if (window.ResizeObserver) { let lw = 0; new ResizeObserver(() => { if (top.offsetWidth && top.offsetWidth !== lw) { lw = top.offsetWidth; fitR2(); } }).observe(top); }
  if (document.fonts) document.fonts.ready.then(() => { if (!ed.hidden) fitR2(); });
  fitR2 = () => {
    layTop();
    if (top.classList.contains('nar')) return [row1, row2].forEach(r => lab(r).forEach(e => e.textContent = e.dataset.s));
    for (const row of [row1, row2]) {
      const bs = [...row.children].filter(e => e.dataset.l);
      bs.forEach(e => e.textContent = e.dataset.l);
      if (lines(row) > 1) bs.forEach(e => e.textContent = e.dataset.s);
      if (row === row2 && lines(row) > 1) { row.classList.add('tt'); if (lines(row) > 1) row.classList.remove('tt'); }
    }
  };
  addEventListener('resize', () => { if (!ed.hidden) fitR2(); });
}
{
  const bar = $('calb').parentElement;
  const fit = () => {
    bar.classList.remove('fill');
    const it = [...bar.children].filter(e => e.offsetWidth);
    if (!it.length) return;
    const top = Math.max(...it.map(e => e.offsetTop)), last = it.filter(e => Math.abs(e.offsetTop - top) < 4);
    const used = last.reduce((w, e) => w + e.offsetWidth, 0) + 6 * (last.length - 1);
    bar.classList.toggle('fill', last.length > 1 && used > bar.clientWidth * 0.7);
  };
  if (window.ResizeObserver) new ResizeObserver(fit).observe(bar);
  new MutationObserver(fit).observe(document.body, { attributes: true, attributeFilter: ['class'] });
  fit();
}
$('back5').onclick = () => { if (ready) player.seekTo(Math.max(0, nowT() - 5), true); };
{
  const STEP = 5;
  addEventListener('blur', () => setTimeout(() => { const a = document.activeElement; if (a && a.tagName === 'IFRAME') a.blur(); }, 0));
  addEventListener('keydown', e => {
    if (!ready || e.altKey || e.ctrlKey || e.metaKey) return;
    const t = e.target, tag = t && t.tagName;
    if (tag === 'TEXTAREA' || tag === 'SELECT' || (t && t.isContentEditable) || (tag === 'INPUT' && t.type !== 'range' && !(e.key === ' ' && playing()))) return;
    if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') {
      e.preventDefault(); const t0 = jumpTo ? jumpTo.s != null ? S[jumpTo.s] : jumpTo.t : parked != null && nowT() < 3 ? S[parked] || 0 : nowT();
      seekBy(t0 + (e.key === 'ArrowRight' ? STEP : -STEP));
    } else if (e.key === ' ' && playing()) {
      e.preventDefault(); spaceEat = true; $('ppb').click();
    } else if (e.key === ' ' && (tag === 'BODY' || tag === 'HTML' || tag === 'IFRAME' || t === seek)) {
      e.preventDefault(); $('ppb').click();
    }
  });
  let spaceEat = false;
  addEventListener('keyup', e => { if (e.key === ' ' && spaceEat) { e.preventDefault(); spaceEat = false; } }, true);
}
$('undo').onclick = () => { const s0 = snap(); let s = hist.pop(); while (s === s0) s = hist.pop(); if (!s) return flash('沒有可以復原的步驟'); restore(s); compute(); save(); cur = -1; flash('已復原'); if (!ed.hidden && edI >= 0) openEd(edI); };
const exportText = () => { const o = { v: D.video, a: anchors, j: [...joins].sort((a,b) => a - b) }; if (Object.keys(edits).length) o.t = editsOut(); if (pm.size) o.pm = [...pm].sort((a,b) => a - b); if (excl.size) o.x = [...excl].sort((a,b) => a - b); if (ps.size) o.ps = [...ps].sort((a,b) => a - b); const nn = fnLive(); if (Object.keys(nn).length) o.n = nn; if (Object.keys(rfs).length) o.r = rfs; const lo = lsOut(); if (lo) o.l = lo.l; return JSON.stringify(o); };
$('exp').onclick = () => { $('io').hidden = false; $('iot').value = exportText(); flash('時間表在下面，可以按「複製」傳給心經寶寶'); };
$('imp').onclick = () => { $('io').hidden = false; $('iot').value = ''; $('iot').focus(); flash('把時間表貼進框裡，再按「套用」'); };
$('copy').onclick = async () => { try { await navigator.clipboard.writeText($('iot').value); flash('已複製'); } catch(e) { $('iot').select(); flash('請長按框內文字手動複製'); } };
$('apply').onclick = () => {
  try { const o = JSON.parse($('iot').value); if (!o || !o.a || typeof o.a !== 'object') throw 0; if (o.v && D.video && o.v !== D.video) return flash('這是別卷的時間表，沒有套用'); hist.push(snap()); if (Array.isArray(o.j)) joins = new Set(o.j.map(Number)); if (o.t) { edits = validEdits(o.t); applyTexts(); } if (Array.isArray(o.pm)) { pm = new Set(o.pm.map(Number).filter(canMerge)); applyMerges(); } if (Array.isArray(o.x)) excl = new Set(o.x.map(Number).filter(k => k >= 0 && k < N)); if (Array.isArray(o.ps)) { ps = new Set(o.ps.map(Number).filter(k => k > 0 && k < N)); applyMerges(); } if (o.n && typeof o.n === 'object') { nts = validNotes(o.n, true); refreshNotes(); } if (o.r && typeof o.r === 'object') { rfs = validRefs(o.r, true); applyRefs(); } if (o.l) { lis = lsMap(o.l, true, edits); earPut(); } anchors = Object.fromEntries(Object.entries(o.a).map(([k,v]) => [+k, +v]).filter(([k,v]) => k >= 0 && k < N && isFinite(v))); compute(); save(); cur = -1; flash(`已套用 ${Object.keys(anchors).length} 段`); if (!ed.hidden && edI >= 0) openEd(edI); }
  catch(e) { flash('格式不對，請貼上完整的時間表'); }
};
let clrArm = 0;
$('clr').onclick = () => {
  if (Date.now() - clrArm > 3000) { clrArm = Date.now(); $('clr').textContent = '再按一次確認'; setTimeout(() => $('clr').textContent = '全部清除', 3000); return; }
  hist.push(snap()); anchors = Object.assign({}, D.sync || {}); compute(); save(); cur = -1; $('clr').textContent = '全部清除'; flash('已清除（可按復原）'); if (!ed.hidden && edI >= 0) openEd(edI);
};

const FS = [16, 18, 20, 22, 24, 26, 28, 30, 32, 35, 38, 42, 46, 50];
let fs = +(store.get('xj-fs') || 20); if (!(fs >= 16 && fs <= 50)) fs = 20;
const fsl = document.createElement('span'); fsl.className = 'fsl'; fsl.id = 'fsl';
{ const g = document.createElement('span'); g.className = 'stp fs-old'; g.title = '字級'; $('fsm').before(g); g.append($('fsm'), fsl, $('fsp')); }
const applyFs = () => keepPlace(() => {
  document.documentElement.style.setProperty('--fs', fs + 'px'); store.set('xj-fs', fs);
  const i = FS.indexOf(fs); fsl.textContent = String((i < 0 ? FS.findIndex(x => x >= fs) : i) + 1); fsl.title = `字級 ${fsl.textContent}／${FS.length}`;
  $('fsm').disabled = fs <= FS[0]; $('fsp').disabled = fs >= FS[FS.length - 1];
  fsViews.forEach(f => f());
});
const fsViews = [];
const LH = [1.5, 1.65, 1.8, 1.95, 2.1, 2.25, 2.45], lhViews = [];
let lh = +(store.get('xj-lh2') || 0);
if (!(lh >= 1 && lh <= LH.length)) {
  const OLD = [1.6, 1.78, 1.95, 2.15, 2.4], o = +store.get('xj-lh');
  lh = o >= 1 && o <= 5 ? LH.reduce((b, v, k) => Math.abs(v - OLD[o - 1]) < Math.abs(LH[b] - OLD[o - 1]) ? k : b, 0) + 1 : 4;
}
function lhSet(n) { keepPlace(() => { lh = Math.max(1, Math.min(LH.length, n)); document.documentElement.style.setProperty('--lh', LH[lh - 1]); store.set('xj-lh2', lh); lhViews.forEach(f => f()); }); }
{
  const lb = document.createElement('button'); lb.className = 'btn dt-b ly-b'; lb.id = 'lhb'; lb.type = 'button'; lb.title = '版面：行距與欄寬'; lb.setAttribute('aria-label', '版面（行距、欄寬）'); lb.setAttribute('aria-haspopup', 'true'); lb.setAttribute('aria-expanded', 'false');
  lb.innerHTML = '<span class="dt-t" aria-hidden="true">版面</span>';
  ($('fzb') || $('fsp').closest('.stp')).after(lb);
  const menu = document.createElement('div'); menu.className = 'thm lym'; menu.hidden = true; menu.setAttribute('role', 'menu'); menu.setAttribute('aria-label', '版面');
  document.body.appendChild(menu);
  const mark = () => menu.querySelectorAll('[data-n]').forEach(b => b.setAttribute('aria-checked', +b.dataset.n === lh));
  lhViews.push(mark);
  const build = () => {
    const tw = !!(twApi && twApi.ok());
    menu.classList.toggle('one', !tw);
    const vt = document.documentElement.classList.contains('vt');
    menu.innerHTML = (VT ? `<div class="ly-dir" role="group" aria-label="文字方向"><p class="thm-tt">文字方向</p><div class="dir-g"><button role="menuitemradio" data-d="h" aria-checked="${!vt}">橫排</button><button role="menuitemradio" data-d="v" aria-checked="${vt}">直排</button></div></div>` : '') + '<div class="ly-cols"><div class="ly-l" role="group" aria-label="行距"><p class="thm-tt">行距<span class="dfl">預設 4</span></p><div class="lh-g">'
      + LH.map((v, k) => `<button role="menuitemradio" data-n="${k + 1}" aria-label="行距 ${k + 1}${k + 1 === 4 ? '（預設）' : ''}"><span class="lh-n${k + 1 === 4 ? ' is-d' : ''}">${k + 1}</span></button>`).join('')
      + '</div></div>' + (tw ? twApi.html() : '') + '</div>'
      + '<p class="thm-tip">' + (tw ? '只調講記文字，記在這台裝置上（欄寬：橫放直放、左右上下排版各記各的）。' : '只調講記文字的行距，記在這台裝置上。') + '</p>';
    { const hs = menu.querySelectorAll('.thm-tt'); qTip(menu, hs[hs.length - 1]); }
    mark();
  };
  const close = () => { menu.hidden = true; lb.setAttribute('aria-expanded', 'false'); };
  lb.onclick = e => {
    e.stopPropagation();
    if (!menu.hidden) return close();
    build(); menu.hidden = false; lb.setAttribute('aria-expanded', 'true');
    menu._bd = build; mP(lb, menu);
  };
  menu.onclick = e => {
    const d = e.target.closest('[data-d]'); if (d) { const v = d.dataset.d === 'v'; close(); if (v !== document.documentElement.classList.contains('vt')) keepPlace(() => { document.documentElement.classList.toggle('vt', v); store.set('xj-vt', v ? '1' : '0'); }); return; }
    const w = e.target.closest('[data-w]'); if (w) { if (twApi) twApi.pick(+w.dataset.w); close(); return; }
    const b = e.target.closest('[data-n]'); if (!b) return; lhSet(+b.dataset.n); close();
  };
  document.addEventListener('click', e => { if (!menu.hidden && !menu.contains(e.target) && !lb.contains(e.target)) close(); });
  addEventListener('scroll', () => { if (!menu.hidden && usrScr()) close(); }, { passive: true });
  addEventListener('keydown', e => { if (e.key === 'Escape' && !menu.hidden) { close(); lb.focus(); } });
}
{
  const FONTS = [
    ['kai', '標楷體', '預設，端正的楷書', '', null],
    ['wk', '霞鶩文楷', '楷書，筆畫圓潤柔和', '"LXGW WenKai TC","DFKai-SB","BiauKai",serif', 'LXGW+WenKai+TC:wght@400;700'],
    ['ians', '芫荽', '手寫楷書，清爽好認', '"Iansui","LXGW WenKai TC",serif', 'Iansui'],
    ['ming', '思源宋體', '書本明體，適合長篇閱讀', '"Noto Serif TC","PMingLiU","Songti TC",serif', 'Noto+Serif+TC:wght@400;700'],
    ['hei', '思源黑體', '筆畫均勻，字小也清楚', '"Noto Sans TC","PingFang TC","Microsoft JhengHei",sans-serif', 'Noto+Sans+TC:wght@400;700'],
    ['round', '昭源圓體', '圓角黑體，柔和不刺眼', '"Chiron GoRound TC","Noto Sans TC","PingFang TC","Microsoft JhengHei",sans-serif', 'Chiron+GoRound+TC:wght@400;700'],
    ['yuan', '粉圓體', '圓體，字形親切', '"Huninn","Noto Sans TC","PingFang TC","Microsoft JhengHei",sans-serif', 'Huninn'] ];
  const de = document.documentElement, loaded = new Set();
  const load = f => { if (!f[4] || loaded.has(f[0])) return; loaded.add(f[0]); const l = document.createElement('link'); l.rel = 'stylesheet'; l.href = `https://fonts.googleapis.com/css2?family=${f[4]}&display=swap`; document.head.appendChild(l); };
  let cur = store.get('xj-font'); if (!FONTS.some(f => f[0] === cur)) cur = 'kai';
  const apply = () => { const f = FONTS.find(x => x[0] === cur); load(f); if (f[3]) de.style.setProperty('--tf', f[3]); else de.style.removeProperty('--tf'); };
  apply();
  const fb = document.createElement('button'); fb.className = 'btn ff-b'; fb.id = 'ffb'; fb.type = 'button'; fb.title = '字型與字級'; fb.setAttribute('aria-label', '字型與字級'); fb.setAttribute('aria-haspopup', 'true');
  fb.innerHTML = '<span class="ff-ic" aria-hidden="true">字</span>';
  ($('lhb') || $('fsp').closest('.stp')).after(fb);
  const menu = document.createElement('div'); menu.className = 'thm ffm'; menu.hidden = true; menu.setAttribute('role', 'menu'); menu.setAttribute('aria-label', '字型與字級');
  menu.innerHTML = '<div class="ff-cols"><div class="ff-l"><p class="thm-tt">字型</p>' + FONTS.map(f => `<button role="menuitemradio" data-f="${f[0]}"><span class="ff-n"${f[3] ? ` style='font-family:${f[3]}'` : ''}>${f[1]}</span><small>${f[2]}</small></button>`).join('')
    + '</div><div class="ffz" role="group" aria-label="字級"><p class="thm-tt">字級</p><div class="fz-g">' + FS.map((v, k) => `<button role="menuitemradio" data-z="${v}" aria-label="字級 ${k + 1}">${k + 1}</button>`).join('') + '</div></div></div>'
    + '<p class="thm-tip">字級的數字越大，字越大。只換講記文字；字型和字級都記在這台裝置上。沒有內建標楷體的手機，用數位發展部「全字庫正楷體」。</p>';
  document.body.appendChild(menu);
  qTip(menu, menu.querySelector('.ff-l .thm-tt'));
  fsViews.push(() => menu.querySelectorAll('[data-z]').forEach(b => b.setAttribute('aria-checked', +b.dataset.z === fs)));
  const mark = () => menu.querySelectorAll('[data-f]').forEach(b => b.setAttribute('aria-checked', b.dataset.f === cur));
  const close = () => { menu.hidden = true; fb.setAttribute('aria-expanded', 'false'); };
  fb.onclick = e => {
    e.stopPropagation();
    if (!menu.hidden) return close();
    setTimeout(() => FONTS.forEach(load), 80);
    mark(); fsViews.forEach(f => f()); menu.hidden = false; fb.setAttribute('aria-expanded', 'true');
    mP(fb, menu);
  };
  menu.onclick = e => {
    const z = e.target.closest('[data-z]'); if (z) { fs = +z.dataset.z; applyFs(); close(); return; }
    const b = e.target.closest('[data-f]'); if (!b) return; cur = b.dataset.f; store.set('xj-font', cur); keepPlace(apply); mark(); close();
  };
  document.addEventListener('click', e => { if (!menu.hidden && !menu.contains(e.target) && !fb.contains(e.target)) close(); });
  addEventListener('scroll', () => { if (!menu.hidden && usrScr()) close(); }, { passive: true });
  addEventListener('keydown', e => { if (e.key === 'Escape' && !menu.hidden) { close(); fb.focus(); } });
}
if (D.video) {
  const b = document.createElement('button'); b.type = 'button'; b.className = 'btn dt-b'; b.id = 'dtb';
  b.innerHTML = '<span class="dt-t" aria-hidden="true">點讀</span>';
  b.title = '點讀：按一下，再點一句，影片就從那句開始播；連點兩下會一直開著'; b.setAttribute('aria-label', '點讀');
  const show = () => {
    if (!dtOn) dtStick = false;
    b.setAttribute('aria-pressed', dtOn ? 'true' : 'false'); b.classList.toggle('dt-stick', dtOn && dtStick);
    b.setAttribute('aria-label', dtOn && dtStick ? '點讀（一直開著）' : '點讀');
    document.body.classList.toggle('dt-on', dtOn);
  };
  dtShow = show;
  let lastOn = 0;
  b.onclick = () => {
    const now = Date.now();
    if (!dtStick && dtOn && now - lastOn < 450) {
      dtStick = true; lastOn = 0; show();
      toast('<span>點讀一直開著：點哪一句，影片就從那句開始播，方便核對時間。要關掉，再按一次點讀。</span>', 5000);
      return;
    }
    if (dtOn) { dtOn = false; lastOn = 0; show(); toast('<span>已關掉點讀。</span>', 2500); return; }
    dtOn = true; lastOn = now; show();
    toast('<span>請點一句，影片就從那句開始播；點完點讀會自動關掉。連點兩下點讀，就會一直開著。</span>', 4000);
  };
  b.addEventListener('dblclick', e => e.preventDefault());
  ($('ffb') || $('thb')).after(b); show();
}
$('fsm').onclick = () => { fs = [...FS].reverse().find(x => x < fs) ?? FS[0]; applyFs(); };
$('fsp').onclick = () => { fs = FS.find(x => x > fs) ?? FS[FS.length - 1]; applyFs(); };
{
  const THEMES = [['sepia', '米色護眼', '#f5ecd9'], ['green', '綠色護眼', '#e3ecd9'], ['black', '黑底白字', '#000'], ['gray', '灰底白字', '#202124'], ['light', '白底黑字', '#fff'], ['auto', '自動（白天米色，晚上灰底）', 'linear-gradient(135deg,#f5ecd9 50%,#202124 50%)']];
  const de = document.documentElement, dark = matchMedia('(prefers-color-scheme: dark)');
  const resolve = k => k === 'auto' ? (dark.matches ? 'gray' : 'sepia') : (k || 'sepia');
  const cur = () => store.get('xj-theme') === 'auto' ? 'auto' : de.dataset.theme || 'sepia';
  const onDark = () => { if (store.get('xj-theme') === 'auto') de.dataset.theme = resolve('auto'); };
  dark.addEventListener ? dark.addEventListener('change', onDark) : dark.addListener(onDark);
  const tb = document.createElement('button'); tb.className = 'btn thm-b'; tb.id = 'thb'; tb.title = '底色'; tb.setAttribute('aria-label', '底色'); tb.setAttribute('aria-haspopup', 'true');
  tb.innerHTML = '<svg width="22" height="22" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9" fill="none" stroke="currentColor" stroke-width="2"/><path d="M12 3a9 9 0 0 1 0 18z" fill="currentColor"/></svg>';
  ($('twb') || $('ffb') || $('lhb') || $('fsp').closest('.stp')).after(tb);
  const menu = document.createElement('div'); menu.className = 'thm'; menu.hidden = true; menu.setAttribute('role', 'menu');
  if (window.xjEye && xjEye.themeHtml) { menu.classList.add('thm2'); menu.innerHTML = xjEye.themeHtml(); } else
  menu.innerHTML = THEMES.map(([k, name, sw]) => `<button role="menuitemradio" data-k="${k}"><span class="sw" style="background:${sw}"></span>${name}</button>`).join('') + '<button type="button" class="thm-ct" role="switch" aria-checked="false"><span class="tsw" aria-hidden="true"><span class="tsw-k"></span></span>字更清楚（加強對比）</button><p class="thm-tip">晚上建議黑底或灰底；白天光線亮時可用米色。選「自動」會跟著手機的深色模式切換。看不清楚小字時，可以打開「字更清楚」。</p>' + (window.xjEye ? xjEye.html() : '');
  document.body.appendChild(menu);
  const ct = menu.querySelector('.thm-ct');
  lhSet(lh);
  const mark = () => { menu.querySelectorAll('button[data-k]').forEach(b => b.setAttribute('aria-checked', b.dataset.k === cur())); ct.setAttribute('aria-checked', de.dataset.contrast === 'hi'); if (window.xjEye) xjEye.mark(menu); };
  const close = () => { menu.hidden = true; tb.setAttribute('aria-expanded', 'false'); };
  tb.onclick = e => {
    e.stopPropagation();
    if (!menu.hidden) return close();
    mark(); menu.hidden = false; tb.setAttribute('aria-expanded', 'true');
    mP(tb, menu, 1);
  };
  menu.onclick = e => {
    if (window.xjEye && xjEye.click(menu, e.target)) { if (e.target.closest('.t2-q') && menu._mY) menu._mY(); return; }
    const b = e.target.closest('button'); if (!b) return;
    if (b === ct) { const on = de.dataset.contrast !== 'hi'; if (on) de.dataset.contrast = 'hi'; else delete de.dataset.contrast; store.set('xj-contrast', on ? 'hi' : ''); ct.setAttribute('aria-checked', on); return; }
    const k = b.dataset.k;
    de.dataset.theme = resolve(k);
    store.set('xj-theme', k); close();
  };
  document.addEventListener('click', e => { if (!menu.hidden && !menu.contains(e.target)) close(); });
  addEventListener('keydown', e => { if (e.key === 'Escape' && !menu.hidden) { close(); tb.focus(); } });
  addEventListener('scroll', () => { if (!menu.hidden && usrScr()) close(); }, { passive: true });
}
{
  const de = document.documentElement;
  const canFs = (document.fullscreenEnabled || document.webkitFullscreenEnabled) && !matchMedia('(display-mode: fullscreen), (display-mode: standalone)').matches;
  const fb = document.createElement('button'); fb.className = 'btn'; fb.id = 'fsb'; fb.innerHTML = '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3.5 9V3.5H9M20.5 9V3.5H15M3.5 15v5.5H9M20.5 15v5.5H15"/></svg>'; fb.setAttribute('aria-label', '全螢幕'); fb.title = '全螢幕'; fb.hidden = !canFs || !!D.book;
  ($('layb') || $('calb')).after(fb);
  const isFs = () => document.fullscreenElement || document.webkitFullscreenElement;
  fb.onclick = () => {
    try {
      if (isFs()) (document.exitFullscreen || document.webkitExitFullscreen).call(document);
      else { const r = (de.requestFullscreen || de.webkitRequestFullscreen).call(de); if (r && r.catch) r.catch(() => {}); }
    } catch (e) {}
  };
  const upd = () => { const on = !!isFs(); fb.innerHTML = on ? '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 3.5V9H3.5M15 3.5V9h5.5M9 20.5V15H3.5M15 20.5V15h5.5"/></svg>' : '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3.5 9V3.5H9M20.5 9V3.5H15M3.5 15v5.5H9M20.5 15v5.5H15"/></svg>'; fb.title = on ? '離開全螢幕' : '全螢幕'; fb.setAttribute('aria-label', fb.title); };
  document.addEventListener('fullscreenchange', upd); document.addEventListener('webkitfullscreenchange', upd);
}
applyFs(); compute();
let PAGE = location.pathname.split('/').slice(-2).join('/');
let lastSaved = 0, jumpTo = null, parked = null;
let hitI = -1, hitQs = null, hitT0 = 0, hitStop = false, hitAt = null;
['pointerdown', 'wheel', 'touchmove', 'keydown'].forEach(ev => addEventListener(ev, e => { if (hitI >= 0 && e.isTrusted && Date.now() - hitT0 > 300) hitStop = true; }, { capture: true, passive: true }));
function hitFind(h, qs) {
  const at = []; let tx = '';
  for (const k of group(h)) {
    const w = document.createTreeWalker(segs[k], NodeFilter.SHOW_TEXT); let n, off = 0;
    while ((n = w.nextNode())) { for (let j = 0; j < n.length; j++) { if (!/\s/.test(n.data[j])) { at.push([n, j, k, off + j]); tx += n.data[j]; } } off += n.length; }
  }
  const out = [];
  for (const q0 of qs || []) {
    const q = String(q0).replace(/\s+/g, ''); if (!q) continue;
    for (let p = tx.indexOf(q); p >= 0; p = tx.indexOf(q, p + q.length)) {
      const parts = [];
      for (let z = p; z < p + q.length; z++) { const [n, j] = at[z], L = parts[parts.length - 1]; if (L && L[0] === n && L[2] === j) L[2] = j + 1; else parts.push([n, j, j + 1]); }
      out.push({ k: at[p][2], o: at[p][3], parts, p, cs: at.slice(p, p + Math.min(q.length, 200)).map(a => [a[2], a[3]]) });
    }
  }
  return out.sort((x, y) => x.p - y.p);
}
const hitMarks = () => [...document.querySelectorAll('mark.xj-hit')];
function unmarkHits() { hitMarks().forEach(m => { const p = m.parentNode; while (m.firstChild) p.insertBefore(m.firstChild, m); m.remove(); p.normalize(); }); }
function markHits(hs) {
  const all = hs.flatMap(h => h.parts);
  all.sort((x, y) => x[0] === y[0] ? y[1] - x[1] : (x[0].compareDocumentPosition(y[0]) & Node.DOCUMENT_POSITION_FOLLOWING ? 1 : -1));
  for (const [n, a, b] of all) { try { const t = a ? n.splitText(a) : n; if (b - a < t.length) t.splitText(b - a); const m = document.createElement('mark'); m.className = 'xj-hit'; t.parentNode.insertBefore(m, t); m.append(t); } catch (e) {} }
}
function landHit() {
  if (hitI < 0 || !segs[hitI]) return;
  if (hitQs && !hitMarks().length) {
    const hs = hitFind(hitI, hitQs);
    if (hs.length) { hitAt = { i: hs[0].k, o: hs[0].o, cs: hs[0].cs }; markHits(hs); group(hitI).forEach(k => segs[k].classList.remove('sel')); }
  }
  if (hitStop || Date.now() - hitT0 > 9000) return;
  const zq = D.book && /&z=([1-5])/.exec(location.hash), ze = zq && segs[hitI].querySelector('.zy[href$="=' + zq[1] + '"]');
  if (ze && !hitAt) { const r = document.createRange(); r.setStart(segs[hitI], 0); r.setEndBefore(ze); hitAt = { i: hitI, o: r.toString().length }; }
  const f = hitMarks()[0] || ze;
  if (book && book.active()) {
    if (!(f && hitAt && book.pin(hitAt)) && !book.pin({ i: hitI, o: 0 })) book.show(segs[hitI], true);
    return;
  }
  const top = stick(), r = (f || segs[hitI]).getBoundingClientRect();
  if (!r.height && !r.width) return;
  const want = top + Math.max(12, (innerHeight - top) * 0.3);
  window.scrollTo(0, Math.max(0, scrollY + r.top - want));
}
const SHA = 'https://heartsutra-baby-sync.nantiantai.workers.dev', shOk = k => /^[A-HJKMNP-Z2-9]{8}$/.test(k || ''), shClean = s => String(s || '').replace(/[\u0000-\u0008\u000b-\u001f\u007f-\u009f\u202a-\u202e\u2066-\u2069]/g, '').trim().slice(0, 600);
let shMine = null, shUp = null;
function shNote(i, n, c) {
  const el = document.createElement('div'); el.className = 'shn'; el.setAttribute('role', 'note'); el.setAttribute('aria-label', '分享者的筆記');
  el.innerHTML = '<div class="shn-h"><span>分享者的筆記</span><button type="button" class="shn-a"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 3.5h10a1 1 0 0 1 1 1V20.5l-6-4.6-6 4.6V4.5a1 1 0 0 1 1-1z"/></svg><b>加入我的書籤</b></button><button type="button" class="shn-x" aria-label="關閉"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18"/></svg></button></div><div class="bm-nt shn-t"></div>';
  const t = el.querySelector('.shn-t'); t.textContent = n;
  if (/^(amber|pink|green|teal|blue|lav)$/.test(c || '')) t.dataset.nc = c;
  document.body.appendChild(el);
  const ab = el.querySelector('.shn-a'), bc = D.book || 0;
  const own = add => shMine ? bc && bc !== D.book ? window.xjBook.at(bc, () => shMine(i, n, c, add)) : shMine(i, n, c, add) : false;
  shUp = () => { const on = !!own(false); ab.classList.toggle('on', on); ab.disabled = on; ab.querySelector('b').textContent = on ? '已加入' : '加入我的書籤'; };
  ab.onclick = () => { own(true); shUp(); };
  setTimeout(() => { if (shUp) shUp(); }, 0);
  const mark = on => group(i).forEach(k => segs[k] && segs[k].classList.toggle('shn-s', on));
  const st = el.style, vid = document.querySelector('.vid');
  const pos = () => {
    if (!el.isConnected) return;
    const v = vid && vid.getBoundingClientRect();
    const vt = v ? Math.max(0, v.top) : 0, vis = v ? v.bottom - vt : 0;
    if (v && vis >= 56 && v.width >= 240 && v.bottom <= innerHeight + 1) {
      el.classList.add('shn-v'); el.classList.toggle('shn-sm', vis < 110); const vl = Math.max(0, v.left); st.left = vl + 'px'; st.width = (Math.min(innerWidth, v.right) - vl) + 'px'; st.height = ''; st.maxHeight = Math.round(Math.min(vis, Math.max(110, v.height * .6))) + 'px'; st.bottom = 'auto'; st.top = Math.round(v.bottom - el.offsetHeight) + 'px'; st.borderRadius = getComputedStyle(vid).borderRadius; return;
    }
    el.classList.remove('shn-v', 'shn-sm'); st.top = st.left = st.width = st.height = st.maxHeight = st.borderRadius = '';
    const f = document.body.classList.contains('bk-on') && document.querySelector('.bk-ft'), r = f && f.getBoundingClientRect(); st.bottom = r && r.height && r.top < innerHeight && r.bottom > 0 ? Math.max(12, innerHeight - r.top + 8) + 'px' : '';
  };
  let raf = 0, until = 0; const tick = () => { raf = 0; pos(); if (el.isConnected && performance.now() < until) raf = requestAnimationFrame(tick); };
  const req = () => { until = performance.now() + 900; if (!raf) raf = requestAnimationFrame(tick); };
  const mo = new MutationObserver(req); mo.observe(document.body, { attributes: true, attributeFilter: ['class'] }); mo.observe(document.documentElement, { attributes: true, attributeFilter: ['class', 'style'] });
  const ro = window.ResizeObserver && vid ? new ResizeObserver(req) : null; if (ro) { ro.observe(vid); const sd = document.querySelector('.side'); if (sd) ro.observe(sd); }
  addEventListener('transitionend', req, true);
  addEventListener('resize', req); addEventListener('scroll', req, { passive: true, capture: true }); [0, 600, 1600].forEach(ms => setTimeout(req, ms));
  el.querySelector('.shn-x').onclick = () => { el.remove(); shUp = null; mark(false); mo.disconnect(); if (ro) ro.disconnect(); removeEventListener('resize', req); removeEventListener('scroll', req, { capture: true }); removeEventListener('transitionend', req, true); cancelAnimationFrame(raf); };
  mark(true);
}
{
  const m = location.hash.match(/^#(s|t)=(\d+(?:\.\d+)?)((?:&[a-z]+=[^&]*)*)$/);
  if (m) {
    if (m[1] === 's') {
      let i0 = +m[2], sv = 0; try { sv = +new URLSearchParams(m[3].slice(1)).get('v') || 0; } catch (e) {}
      if (sv && D.m3 && D.segVer && sv === D.segVer - 1) { let k = i0; for (const [j, n] of D.m3) if (j < i0) k += n - 1; i0 = k; }
      else if (!sv) try {
        const gt = h => flat(group(h).map(k => segs[k].textContent).join(''));
        const B = (JSON.parse(store.get('xj-bm') || '{}')[PAGE] || []).find(b => +b.i === i0 && b.s), q = B && B.s.slice(0, 8);
        if (q && !(segs[i0] && gt(head[i0] ?? i0).startsWith(q))) { const k = segs.findIndex((e, j) => (head[j] ?? j) === j && gt(j).startsWith(q)); if (k >= 0) i0 = k; }
      } catch (e) {}
      const i = head[i0] ?? i0;
      if (segs[i]) {
        let qs = null, sn = '', sc = '', sk = ''; try { const P = new URLSearchParams(m[3].slice(1)), q = P.get('q'); if (q) qs = q.split(',').map(x => { try { return decodeURIComponent(x); } catch (e) { return x; } }).filter(Boolean); sn = shClean(P.get('n')); sc = P.get('c') || ''; sk = (P.get('k') || '').toUpperCase(); } catch (e) {}
        if (sn) try { shNote(i, sn, sc); } catch (e) {}
        else if (shOk(sk) && window.fetch) fetch(SHA + '/n?k=' + sk).then(r => r.ok ? r.json() : null).then(o => { const t = o && typeof o.n === 'string' ? shClean(o.n) : ''; if (t) shNote(i, t, typeof o.nc === 'string' ? o.nc : ''); }).catch(() => {});
        jumpTo = { s: i }; parked = i; hitI = i; hitQs = qs; hitT0 = Date.now(); lastUser = hitT0;
        const R = document.documentElement; R.classList.add('xj-land');
        let shown = false;
        const reveal = () => { if (shown) return; shown = true; landHit(); R.classList.remove('xj-land'); R.classList.add('xj-in'); setTimeout(() => R.classList.remove('xj-in'), 400); };
        const settle = () => setTimeout(() => requestAnimationFrame(() => requestAnimationFrame(reveal)), 30);
        if (document.fonts && document.fonts.ready && document.fonts.status !== 'loaded') document.fonts.ready.then(settle); else settle();
        setTimeout(reveal, 1500);
        setCur(i); landHit();
        if (!hitMarks().length) { const G = group(i).map(k => segs[k]); G.forEach(e => e.classList.add('sel')); setTimeout(() => { if (ed.hidden) G.forEach(e => e.classList.remove('sel')); }, 6000); }
        if (/&l=1(&|$)/.test(m[3])) { const o = Object.values(lis).find(x => x.i <= i0 && i0 <= x.j); if (o) setTimeout(() => earOpen(o.i), 900); }
        requestAnimationFrame(() => requestAnimationFrame(landHit));
        if (document.fonts && document.fonts.ready) document.fonts.ready.then(() => requestAnimationFrame(landHit));
        addEventListener('load', () => requestAnimationFrame(landHit));
        [400, 1000, 2000, 3500].forEach(t => setTimeout(landHit, t));
      }
    }
    else jumpTo = { t: +m[2] };
  }
  if (!D.bio) try { const seen = new Set(JSON.parse(store.get('xj-seen') || '[]')); seen.add(PAGE); store.set('xj-seen', JSON.stringify([...seen])); } catch (e) {}
  setTimeout(() => { try { const o = jobj('xj-log')[PAGE]; logRead(o ? o.i : 0); } catch (e) {} }, 0);
}

function topSeg() {
  if (flowOK && flow()) { const c = topPart(); if (c !== D.book) use(c); }
  if (!N) return null;
  if (book && book.active()) return book.first();
  const top = stick() + 4;
  let lo = 0, hi = N - 1, r = -1;
  while (lo <= hi) { const m = (lo + hi) >> 1, b = segs[m].getBoundingClientRect(); if (b.height && b.bottom > top) { r = m; hi = m - 1; } else lo = m + 1; }
  return r < 0 ? null : { i: r, el: segs[r] };
}
function fixVt() {
  if (!VT || !fixVt.on && !isVt()) return; fixVt.on = 1;
  document.querySelectorAll('.para.vsp .seg.full').forEach(x => x.classList.remove('full')); document.querySelectorAll('.vsp .lw').forEach(x => x.classList.remove('lw'));
  const pr = [...document.querySelectorAll('.vy-c')].filter(q => q.querySelector('.seg.vo'));
  if (!isVt()) { document.querySelectorAll('.poem').forEach(p => { p.style.width = ''; }); pr.forEach(q => q.classList.remove('pr')); return; }
  pr.map(q => { const c = getComputedStyle(q), g = q.querySelector('.seg'), em = parseFloat(c.fontSize), o = q.closest('.poem'), h = o.querySelector('h3'), u = o.parentElement, k = getComputedStyle(u); return (parseFloat(q.style.getPropertyValue('--va')) + parseFloat(q.style.getPropertyValue('--vb')) + 1.2) * em <= parseFloat(getComputedStyle(g).maxHeight) && (q.querySelectorAll('.seg').length / 2 * (parseFloat(c.lineHeight) + .3 * em) + 4.4 * em + (h ? h.getBoundingClientRect().width : 0)) <= (parseFloat(k.columnWidth) || u.clientWidth); }).forEach((ok, i) => pr[i].classList.toggle('pr', ok));
  const over = [...document.querySelectorAll('.para.vsp .seg')].filter(x => x.scrollHeight > x.clientHeight + 2);
  over.forEach(x => x.classList.add('full'));
  over.flatMap(x => { const h = x.clientHeight + 1; const V = x.querySelectorAll('.vc'); return V.length ? [...V].filter(v => v.getBoundingClientRect().height > h) : x.scrollHeight > h ? [x] : []; }).forEach(v => v.classList.add('lw'));
  const ps = [...document.querySelectorAll('.poem')];
  ps.forEach(p => { p.style.width = ''; p.classList.remove('wd'); });
  const ws = ps.map(p => {
    if (p.classList.contains('big')) return 0;
    const em = parseFloat(getComputedStyle(p).fontSize) || 16, h = p.querySelector('h3'), par = p.parentElement, pcs = getComputedStyle(par);
    const bw = x => x.getBoundingClientRect().width;
    let need = (h ? bw(h) : 0) + 0.9 * em + 6;
    p.querySelectorAll('.para.vsp').forEach(q => { need += 0.9 * em; if (q.classList.contains('pr')) { need += bw(q); return; } q.querySelectorAll('.seg').forEach(x => { need += bw(x) + 0.15 * em + 0.5; }); });
    const cw = parseFloat(pcs.columnWidth), avail = (par.classList.contains('bk-body') && cw > 0 ? cw : par.clientWidth - (parseFloat(pcs.paddingLeft) || 0) - (parseFloat(pcs.paddingRight) || 0)) - 2 * em;
    const m = (h ? bw(h) : 0) + 1.8 * em + 6 + Math.max(...[...p.querySelectorAll('.para.vsp.pr,.para.vsp:not(.pr) .seg')].map(bw)); p.classList.toggle('wd', m > avail);
    return Math.max(0, Math.ceil(m > avail ? Math.max(avail, Math.min(m - em, avail + 2 * em)) : Math.min(need, avail)));
  });
  ps.forEach((p, i) => { if (ws[i]) p.style.width = ws[i] + 'px'; });
}
if (VT) { let t = 0; addEventListener('resize', () => { clearTimeout(t); t = setTimeout(fixVt, 120); }); if (document.fonts) document.fonts.ready.then(() => { fixVt(); if (isVt()) [60, 300, 900].forEach(d => setTimeout(() => { if (!(book && book.active())) fixVt(); }, d)); }); requestAnimationFrame(fixVt); }
function keepPlace(fn) {
  if (book && book.active()) { fn(); fixVt(); book.relayout(); return; }
  const a = scrollY > 40 ? topSeg() : null, y0 = a ? a.el.getBoundingClientRect().top : 0;
  fn(); fixVt();
  if (!a) return;
  const fix = () => { const dy = a.el.getBoundingClientRect().top - y0; if (Math.abs(dy) > 1) window.scrollTo(0, scrollY + dy); };
  fix(); requestAnimationFrame(fix);
}
let anc = null, ancW = document.documentElement.clientWidth, ancR = 0, ancT = 0, ancU = 0;
let jt = null;
function jmp(el, g) { jt = { el, g, at: Date.now() }; }
['wheel', 'touchmove', 'keydown'].forEach(t => addEventListener(t, e => { if (!e.key || /^(Arrow|Page|Home|End| )/.test(e.key)) jt = null; }, { passive: true }));
const ancOff = () => !!(book && book.active());
const ancSet = () => { if (Date.now() < ancR || document.documentElement.clientWidth !== ancW) return; const a = !ancOff() && scrollY > 40 ? selSeg() || topSeg() : null; if (!a) { anc = null; return; } const r = a.el.getBoundingClientRect(), g = r.top - stick() - 8; anc = { el: a.el, f: g < 0 && r.height ? Math.min(.95, -g / r.height) : 0, g: Math.max(0, g) }; };
const ancFix = () => { if (!anc || !anc.el.isConnected || ancOff()) return; const r = anc.el.getBoundingClientRect(); if (!r.height) return; const y = r.top + anc.f * r.height - stick() - 8 - Math.min(anc.g, innerHeight * .2); if (Math.abs(y) > 2) { flwT = Date.now(); window.scrollTo(0, Math.max(0, scrollY + y)); } if (calOn()) keepVisible(); };
const ancGo = f => { const u = ancU = lastUser; ancR = Date.now() + 1500; f(); requestAnimationFrame(f); [120, 350, 800, 1300].forEach(t => setTimeout(() => { if (lastUser === u) f(); }, t)); clearTimeout(ancT); ancT = setTimeout(() => { ancW = document.documentElement.clientWidth; ancR = 0; ancSet(); }, 1560); };
const onCur = () => cur >= 0 && !!segs[cur] && playing() && SCROLLS(fm()) && Date.now() - lastUser >= 6000;
const layKeep = (fn, ms) => {
  if (book && book.active()) { keepPlace(fn); if (cur >= 0 && playing()) setTimeout(() => { lastUser = 0; if (cur >= 0) follow(segs[cur], true); }, ms); return; }
  if (onCur() || playing() && cur >= 0 && segs[cur] && inView(segs[cur])) { fn(); fixVt(); setTimeout(() => { lastUser = 0; if (cur >= 0) follow(segs[cur], true); }, ms); return; }
  ancR = 0; ancW = document.documentElement.clientWidth; ancSet(); fn(); fixVt(); ancGo(ancFix);
};
addEventListener('scroll', () => { if (Date.now() < ancR) { if (lastUser === ancU) return; ancR = 0; } clearTimeout(ancT); ancT = setTimeout(ancSet, 160); }, { passive: true });
addEventListener('resize', () => { const w = document.documentElement.clientWidth; if (w === ancW || ancOff()) return; ancW = w; if (jt && Date.now() - jt.at < 1500) { anc = jt.el ? { el: jt.el, f: 0, g: jt.g } : null; if (!jt.el) return ancGo(() => { flwT = Date.now(); window.scrollTo(0, 0); }); return ancGo(ancFix); } const c = onCur(); ancGo(() => { if (!c) return ancFix(); if (segs[cur] && playing()) { follow(segs[cur], true, true); } }); });
const toastEl = document.createElement('div'); toastEl.className = 'rtoast'; toastEl.hidden = true; toastEl.setAttribute('role', 'status');
document.body.appendChild(toastEl);
let toastT = 0;
function posToast() { if (toastEl.hidden) return; const f = document.body.classList.contains('bk-on') && document.querySelector('.bk-ft'), r = f && f.getBoundingClientRect(); toastEl.style.bottom = r && r.height && r.top < innerHeight && r.bottom > 0 ? Math.max(18, innerHeight - r.top + 10) + 'px' : '';
  const b = parseFloat(getComputedStyle(toastEl).bottom) || 18; toastEl.style.setProperty('--tmax', Math.max(80, innerHeight - b - 12) + 'px'); }
addEventListener('scroll', posToast, { passive: true }); addEventListener('resize', posToast);
let toastY = 0;
let toastAt = 0;
function toast(html, ms) { toastEl.innerHTML = html; toastEl.hidden = false; toastY = scrollY; toastAt = Date.now();
  posToast();
  clearTimeout(toastT); toastT = setTimeout(() => { toastEl.hidden = true; }, ms || 6000); }
function hideToast() { if (!toastEl.hidden) { toastEl.hidden = true; clearTimeout(toastT); } }
addEventListener('scroll', () => { if (!toastEl.hidden && !document.body.classList.contains('bk-on') && Math.abs(scrollY - toastY) > Math.max(160, innerHeight * 0.35)) hideToast(); }, { passive: true });
toastEl.addEventListener('click', e => { const a = e.target.closest('a,button'); if (!a || a.matches('[data-x]')) hideToast(); });
document.addEventListener('pointerdown', e => { if (toastEl.hidden || toastEl.contains(e.target) || Date.now() - toastAt < 400) return; hideToast(); }, true);
addEventListener('keydown', e => { if (e.key === 'Escape') hideToast(); });

const POSK = 'xj-pos';
const jobj = k => { try { const v = JSON.parse(store.get(k) || '{}'); return v && typeof v === 'object' && !Array.isArray(v) ? v : {}; } catch (e) { return {}; } };
let stopAt = null;
function markStop(u) { const t = nowT(); stopAt = u || t > 0 ? { i: book && book.active() ? book.startIdx() : -1, u } : stopAt && stopAt.u ? stopAt : null; window.xjStop = t > 1; }
function canGoOn() {
  if (jumpTo && jumpTo.t != null) return true;
  if (parked != null || !ready || !player || !player.getPlayerState || player.getPlayerState() === 0) return false;
  if (stopAt && stopAt.i >= 0 && segs[stopAt.i] && (book.inView(segs[stopAt.i]) || book.startIdx() === stopAt.i)) return true;
  if (AUD.fgVol() || !(nowT() > 0)) return false;
  const i = idxAt(nowT()), h = head[i] ?? i;
  return !!segs[h] && book.inView(segs[h]);
}
const HAND = (() => {
  const h = window.xjHand; window.xjHand = null;
  if (!h || !h.au) return null;
  if (h.p === PAGE && D.video) return h;
  try { h.au.pause(); } catch (e) {}
  return null;
})();
const CONT = HAND ? { p: PAGE, sl: HAND.sl > 0 ? Math.max(HAND.sl, Date.now() + 1500) : 0, hand: 1 } : (() => { try { const o = JSON.parse(sessionStorage.getItem('xj-cont') || 'null'); sessionStorage.removeItem('xj-cont'); return o && o.p === PAGE && Date.now() - o.at < 600000 ? o : null; } catch (e) { return null; } })();
function savePos(i, o) {
  try {
    const m = jobj(POSK);
    if (i > 0) { m[PAGE] = { i, at: Date.now() }; if (o > 0) m[PAGE].o = o; } else delete m[PAGE];
    const ks = Object.keys(m); if (ks.length > 400) ks.sort((a, b) => m[a].at - m[b].at).slice(0, ks.length - 400).forEach(k => delete m[k]);
    store.set(POSK, JSON.stringify(m));
  } catch (e) {}
  logRead(i);
}
function logRead(i) {
  if (D.bio) return;
  try {
    const L = jobj('xj-log'), o = (L[PAGE] && typeof L[PAGE] === 'object') ? L[PAGE] : {}, h = Math.max(0, i || 0);
    L[PAGE] = { at: Date.now(), i: h, n: N, mx: Math.max(o.mx || 0, h) };
    const ks = Object.keys(L); if (ks.length > 300) ks.sort((a, b) => L[a].at - L[b].at).slice(0, ks.length - 300).forEach(k => delete L[k]);
    store.set('xj-log', JSON.stringify(L));
  } catch (e) {}
}
function saveLast(i, reading) {
  if (D.bio) return;
  const h = head[i] ?? i, tx = flat(group(h).map(k => segs[k].textContent).join(''));
  const o = { p: PAGE, n: `${D.series || ''} ${D.volName || `第${D.vol || ''}卷`}`, t: Math.floor(S[h] || 0), s: tx.slice(0, 40), at: Date.now() };
  if (reading) o.r = 1;
  store.set('xj-last', JSON.stringify(o));
}
{
  let posT = 0;
  addEventListener('scroll', () => {
    clearTimeout(posT);
    posT = setTimeout(() => {
      if (playing()) return;
      if (book && book.active()) return;
      const a = scrollY < 60 ? null : topSeg();
      const i = a ? (head[a.i] ?? a.i) : 0;
      savePos(i); if (i > 0) saveLast(i, true);
    }, 700);
  }, { passive: true });
  setInterval(() => { if (playing() && cur >= 0) savePos(cur); }, 5000);
  const saveNow = () => {
    try {
      if (playing() && cur >= 0) return savePos(cur);
      const bp = book && book.active() ? book.pos() : null;
      if (bp) { const i = head[bp.i] ?? bp.i; savePos(bp.i, bp.o); if (i > 0) saveLast(i, true); return; }
      const a = book && book.active() ? book.top() : (scrollY < 60 ? null : topSeg());
      const i = a ? (head[a.i] ?? a.i) : 0;
      savePos(i); if (i > 0) saveLast(i, true);
    } catch (e) {}
  };
  addEventListener('pagehide', saveNow);
  document.addEventListener('click', e => { if (e.target.closest('a.vn,a.bk-vol')) saveNow(); }, true);
  const m = (() => { try { return JSON.parse(store.get(POSK) || '{}')[PAGE]; } catch (e) { return null; } })();
  if (D.bio && m && !(m.at > Date.parse('2026-12-12T05:18:00Z'))) { try { const M = JSON.parse(store.get(POSK) || '{}'); delete M[PAGE]; store.set(POSK, JSON.stringify(M)); } catch (e) {} }
  else if (!location.hash && !CONT && m && m.i > (D.book ? 0 : 2) && segs[m.i]) {
    const i = head[m.i] ?? m.i;
    parked = i;
    const go = () => { if (book && book.active()) { if (book.showPos({ i: m.i, o: m.o || 0 })) return; return book.show(segs[i], true); } const r = segs[i].getBoundingClientRect(), top = stick(); window.scrollTo(0, Math.max(0, scrollY + r.top - top - Math.min(120, (innerHeight - top) * 0.2))); };
    const t0 = Date.now(); lastUser = t0;
    setCur(i);
    requestAnimationFrame(go);
    if (document.fonts) document.fonts.ready.then(() => { if (lastUser <= t0) go(); });
    toast(`<span>已回到上次讀到的地方</span><button type="button" class="rt-x" id="rtop">從頭開始</button>`, 7000);
    $('rtop').onclick = () => { if (D.book) { parked = null; toastEl.hidden = true; return openAt(1, 0, 0, { mark: false }); } parked = null; savePos(0); toastEl.hidden = true; if (book && book.active()) book.go(0); else jmp(null, 0), window.scrollTo({ top: 0, behavior: reduced ? 'auto' : 'smooth' }); cur = -1; setCur(0); };
  }
}

let uH = [], qH = [], pH = [], wH = null, zH = null; const p2b = n => String(Math.max(0, n)).padStart(2, '0'), LASTP = 23, FIRSTP = -1, nxC = c => c === FIRSTP ? 1 : c + 1, pvC = c => c === 1 ? FIRSTP : c - 1;
const grab = () => ({ D, segs, W, toc, N, cum, PARAS, PARA_OF, pm, mv, ps, KEY, anchors, joins, excl, orig, edits, BASE, head, ord, S, REFS, rfs, nts, NUM, PAGE, cur, parked });
const put = r => { ({ D, segs, W, toc, N, cum, PARAS, PARA_OF, pm, mv, ps, KEY, anchors, joins, excl, orig, edits, BASE, head, ord, S, REFS, rfs, nts, NUM, PAGE, cur, parked } = r); };
const use = (c, q) => { if (c === D.book || !PT[c]) return; Object.assign(PT[D.book], grab()); put(PT[c]); qH.forEach(f => f(c)); if (!q) uH.forEach(f => f(c, 1)); };
let RP = D.book || 0; const rdp = c => { use(c); if (c === RP) return; RP = c; uH.forEach(f => f(c, 0)); };
const at = (c, f) => { const o = D.book; if (c === o || !PT[c]) return f(); use(c, 1); try { return f(); } finally { use(o, 1); } };
const cEl = e => { const q = e && e.closest && e.closest('[data-c]'); return q ? +q.dataset.c : 0; };
if (D.book) { PT[D.book] = grab(); PT[D.book].els = [...$('body').children]; }
const LD = {}, FA = new Set();
const ffAdd = t => { const m = /url\("([^"]+)"\) format\("woff"\);font-display:block;unicode-range:([^}]+)\}/.exec(t); if (!m || !window.FontFace || FA.has(m[1])) return Promise.resolve(); FA.add(m[1]); const f = new FontFace('TW-Kai Pg', `url("${m[1]}") format("woff")`, { unicodeRange: m[2], display: 'block' }); return Promise.race([f.load(), new Promise(r => setTimeout(r, 5000))]).then(() => { document.fonts.add(f); }, () => { FA.delete(m[1]); }); };
const mkPart = (c, t) => {
  const J = id => (new RegExp('<script id="' + id + '"[^>]*>([\\s\\S]*?)</script>').exec(t) || [])[1], o = D.book; Object.assign(PT[o], grab());
  D = unD(JSON.parse(J('data'))); D._tp = J('tpd') || '{}'; D._qa = J('qad') || '[]'; PAGE = 'yaoshi/' + p2b(c) + '.html'; REFS = {}; rfs = {}; nts = {}; NUM = {}; lis = {}; earW = []; cur = -1; parked = null;
  const box = document.createElement('div'); box.innerHTML = mkHtml(); segInit(box, [...box.children]);
  pm = new Set(); mv = {}; ps = new Set(D.ps || []); KEY = `xj-sync-nov-${D.series}-${D.volName}` + (D.segVer ? '-v' + D.segVer : ''); anchors = Object.assign({}, D.sync || {}); joins = new Set(D.joins || []); excl = new Set(D.excl || []); orig = segs.map(e => e.textContent); edits = {}; BASE = JSON.stringify(D.sync || {});
  pAdd = true; try { locInit(); applyTexts(); applyMerges(); } finally { pAdd = false; } head = []; ord = []; S = []; compute();
  PT[c] = grab(); PT[c].box = box; PT[c].els = tagC([...box.children], c); put(PT[o]); at(c, () => pH.forEach(f => f(PT[c]))); return PT[c];
};
const getPart = c => PT[c] ? Promise.resolve(PT[c]) : LD[c] || (LD[c] = fetch(p2b(c) + '.html').then(r => { if (!r.ok) throw 0; return r.text(); }).then(t => ffAdd(t).then(() => { try { return PT[c] || mkPart(c, t); } catch (e) { location.href = p2b(c) + '.html#s=0'; throw e; } })).then(r => { delete LD[c]; return r; }, () => { delete LD[c]; return null; }));
const KXO = !!(window.CSS && CSS.supports && CSS.supports('hanging-punctuation', 'first'));
const kxF = (L, H, W) => { if (!KXO || !H) return; const b = $('body'), fs = parseFloat(getComputedStyle(b).fontSize), lh = parseFloat(getComputedStyle(b).lineHeight) / fs || 2; const ln = (t, m) => Math.max(1, Math.ceil(t.length * 1.06 * m / W)); L.forEach(e => { if (e.matches('.hk.ttl')) { const h = e.querySelector('h3'), m = fs * 1.16, q = ln(h.textContent, m) * m * 1.5 + [...e.querySelectorAll('.sig>span')].reduce((a, x) => a + ln(x.textContent, fs) * fs * 1.7, 0) + fs * .2; e.classList.toggle('nk', q + (lh + .7) * fs > H - 2); e.style.setProperty('--ts', q > H - 2 ? ((H - 2) / q).toFixed(3) + 'em' : '1em'); return; } const h = e.matches('h3.sec') ? e : e.matches('.hk:not(.ttl)') ? e.querySelector('h3.sec') : null; if (!h) return; const m = fs * (h.matches('.lv1') ? 1.16 : h.matches('.lv4,.lv5,.lv6,.kph') ? 1 : 1.05), l = m * lh, n = h.textContent.split('\n').reduce((a, t) => a + ln(t, m), 0), x = h === e && h.nextElementSibling && h.nextElementSibling.matches('.jl,h3,.hk') ? Math.min(2 * l + 3.4 * m, H * .35) : l + m; h.classList.toggle('nk', n * l + x > H - 2); }); };
const ttReady = (c, H, w) => { ttFit($('body'), H, w, ttLs(c)); if (PT[c]) kxF(PT[c].els, H, w); return Promise.resolve(); };
const offl = () => toast('<span>現在連不上網路，這幾頁還沒有存在這台裝置上。</span>', 5000);
const freeP = () => { for (const k of Object.keys(PT)) if (+k !== D.book && !WIN.some(c => Math.abs(c - k) < 2)) { ttLs(k).forEach(e => { ttV[e.dataset.v] = null; }); delete PT[k]; } };
const winSet = c => { const b = $('body'); for (const q of WIN) if (q !== c) PT[q].els.forEach(e => e.remove()); if (!WIN.includes(c)) b.append(...PT[c].els); WIN = [c]; };
const midH = () => { document.documentElement.classList.toggle('bkm', WIN[0] > FIRSTP); };
const topPart = () => { const t = stick() + Math.round(innerHeight * .2); let r = WIN[0]; for (const c of WIN) { const e = PT[c].els.find(e => e.offsetHeight); if (e && e.getBoundingClientRect().top <= t) r = c; } return r; };
const slide = f => { const t = stick(), L = WIN.flatMap(c => PT[c].els), a = L.find(e => e.getBoundingClientRect().bottom > t + 1 && e.offsetHeight), y = a ? a.getBoundingClientRect().top : 0; f(); if (!a || !a.isConnected) return; const fix = () => { const d = a.getBoundingClientRect().top - y; if (Math.abs(d) > .5) { flwT = Date.now(); window.scrollTo(0, scrollY + d); } }; fix(); const y1 = scrollY; requestAnimationFrame(() => { if (Math.abs(scrollY - y1) < 2 || Math.abs(a.getBoundingClientRect().top - y) > 40) fix(); }); };
let scT = 0, scB = 0, scL = 0, tch = 0; const flow = () => D.book && !(book && book.active()) && !calOn(); var flowOK = 1;
const scTend = ms => { clearTimeout(scT); scT = setTimeout(scTick, ms || 260); };
const scTick = () => {
  if (!flow() || scB) return; const b = $('body').getBoundingClientRect(), v = innerHeight, a = WIN[0], z = WIN[WIN.length - 1], quiet = !tch && Date.now() - scL > 230;
  const ad = (c, front) => { scB = 1; getPart(c).then(r => r ? ttReady(c).then(() => r) : null).then(r => { const put = () => { if (!flow() || (front ? WIN[0] !== nxC(c) : WIN[WIN.length - 1] !== pvC(c))) { scB = 0; return scTend(); } if (front && (tch || Date.now() - scL < 230)) return setTimeout(put, 120); if (front) slide(() => { $('body').prepend(...r.els); WIN.unshift(c); midH(); }); else { $('body').append(...r.els); WIN.push(c); } scB = 0; if (wH) wH(); scTend(120); }; if (r) put(); else { scB = 0; } }); };
  if (z < LASTP && b.bottom < v * 5) return ad(nxC(z), 0);
  if (a > 1 && b.top > -v * 4) return ad(a - 1, 1);
  if (!quiet) return scTend(); const R = c => { const E = PT[c].els.filter(e => e.offsetHeight); return E.length ? [E[0].getBoundingClientRect().top, E[E.length - 1].getBoundingClientRect().bottom] : [0, 0]; };
  if (WIN.length > 2 && z !== D.book && R(z)[0] > v * 12) { PT[z].els.forEach(e => e.remove()); WIN.pop(); freeP(); return scTend(); }
  if (WIN.length > 2 && a !== D.book && R(a)[1] < -v * 12) { slide(() => { PT[a].els.forEach(e => e.remove()); WIN.shift(); midH(); }); freeP(); return scTend(); }
};
const openAt = (c, i, o, w) => getPart(c).then(r => {
  if (!r) { offl(); return false; } w = w || {};
  if (w.push) { const t = topSeg(), q = book && book.active() && book.pos() || t; try { history.replaceState({ bp: [D.book, q ? q.i : 0, q && q.o || 0, q && segs[q.i] ? Math.round(segs[q.i].getBoundingClientRect().top) : null] }, '', p2b(D.book) + '.html#s=' + (q ? q.i : 0)); history.pushState(w.st || null, '', p2b(c) + '.html#s=' + i); } catch (e) {} }
  lastUser = Date.now(); hitStop = true;
  if (book && book.active()) { book.open(c, i, o, w); return true; }
  if (!WIN.includes(c)) { winSet(c); midH(); ttFit($('body')); } use(c); if (w.y != null && segs[i]) window.scrollTo(0, scrollY + segs[i].getBoundingClientRect().top - w.y); else window.xjBook.go(i); rdp(c); freeP(); scTend(500); return true;
});
let jsL = null;
const yOf = (i, o) => {
  const g = segs[i]; if (o < 0) { const L = PT[D.book].els; let k = L.findIndex(e => e.contains(g)), n = o; while (++k < L.length) if (L[k].matches('.tk,.tw') && !++n) return L[k].getBoundingClientRect().top; return g.getBoundingClientRect().bottom; }
  if (o > 0) { const w = document.createTreeWalker(g, 4); let n, q = o; while ((n = w.nextNode())) { if (n.length > q) { const r = document.createRange(); r.setStart(n, q); r.setEnd(n, q + 1); return r.getBoundingClientRect().top; } q -= n.length; } }
  return g.getBoundingClientRect().top;
};
const landS = (c, i, w, aim) => openAt(c, i, 0, w).then(ok => {
  if (!ok) return false; aim(); const z = WIN[WIN.length - 1], n = nxC(z), y = scrollY; if (z >= LASTP || y < document.documentElement.scrollHeight - innerHeight - 2) return true;
  getPart(n).then(r => r && ttReady(n).then(() => { if (!flow() || Math.abs(scrollY - y) > 2) return; if (WIN[WIN.length - 1] === z) { $('body').append(...r.els); WIN.push(n); if (wH) wH(); } if (D.book === c) aim(); })); return true;
});
const jumpS = (c, i, o, msg, j, p) => {
  const a = topSeg(), c0 = D.book, f = a ? [a.i, a.el.getBoundingClientRect().top] : [0, stick() + 14], p0 = window.xjBook.pt.now(), t = stick() + 14, pg = j < 0 || o < 0, to = d => window.scrollTo(0, Math.max(0, scrollY + d));
  return landS(c, i, { push: c !== c0, ...(pg ? { y: t } : {}) }, () => { if (!pg) window.xjBook.go(i); const y = yOf(i, o); if (pg || o && y > t + (innerHeight - t) * .3) to(y - t); jsL = { c, i, y: segs[i].getBoundingClientRect().top, q: { c, i, o, p, j } }; }).then(ok => {
    if (!ok) return false; toast(`<span>${msg}</span><button type="button" class="rt-x" id="bkback">回到${p0 ? `第 ${p0} 頁` : '卷首'}</button>`, 8000); toastY = NaN;
    $('bkback').onclick = () => { toastEl.hidden = true; landS(c0, f[0], { y: f[1], mark: false }, () => to(segs[f[0]].getBoundingClientRect().top - f[1])); }; return true;
  });
};
if (D.book) {
  try { history.scrollRestoration = 'manual'; } catch (e) {} midH(); addEventListener('scroll', () => { scL = Date.now(); if (flow()) { rdp(topPart()); scTend(); } }, { passive: true });
  ['touchstart', 'touchend', 'touchcancel'].forEach(k => addEventListener(k, e => { tch = e.touches.length; if (!tch) scTend(); }, { passive: true }));
  const own = e => { const c = cEl(e.target); if (c && c !== D.book) use(c); }; ['pointerdown', 'click', 'focusin'].forEach(k => addEventListener(k, own, true));
  uH.push((c, tap) => { try { const s = new Set(JSON.parse(store.get('xj-seen') || '[]')); if (!s.has(PAGE)) { s.add(PAGE); store.set('xj-seen', JSON.stringify([...s])); } } catch (e) {} document.title = `心經要釋　${D.volName}`; if (tap) return; try { history.replaceState(history.state, '', p2b(c) + '.html'); } catch (e) {} store.set('xj-ys', p2b(c)); });
  addEventListener('popstate', e => { const m = /(\d\d)\.html$/.exec(location.pathname), h = /[#&]s=(\d+)/.exec(location.hash), b = e.state && e.state.bp; if (!m || /[#&]n=/.test(location.hash)) return; const c = (+m[1] || FIRSTP), q = b && b[0] === c ? { i: b[1], o: b[2], y: b[3] } : h ? { i: +h[1] } : jobj(POSK)['yaoshi/' + m[1] + '.html'] || { i: 0 }; openAt(c, q.i, q.o || 0, b && b[0] === c || !h ? { top: 1, mark: false, y: q.y } : {}); });
  const st = () => setTimeout(() => scTend(1), 900); if (document.readyState === 'complete') st(); else addEventListener('load', st);
  new MutationObserver(() => { if (zH) zH(); if (calOn() && WIN.length > 1) { const c = D.book; slide(() => winSet(c)); midH(); freeP(); } else if (!calOn()) scTend(400); }).observe(document.body, { attributes: true, attributeFilter: ['class'] });
}

let nextVol = null, prevVol = null, onVols = () => {};
let serList = null;
const volEnt = (s, v) => v ? { href: '../' + v.p, p: v.p, n: v.n, series: s.name, name: `${s.name} ${typeof v.n === 'number' ? `第${v.n}卷` : v.n}` } : null;
const nextOfP = p => { if (!serList) return null; const k = serList.vols.findIndex(v => v.p === p); return k < 0 ? null : volEnt(serList, serList.vols[k + 1]); };
{
  const vname = n => typeof n === 'number' ? `第${n}卷` : n;
  if (!D.bio) fetch('../', { credentials: 'same-origin' }).then(r => r.ok ? r.text() : '').then(html => {
    const m = html.match(/<script id="catalog" type="application\/json">([\s\S]*?)<\/script>/); if (!m) return;
    const C = JSON.parse(m[1]);
    for (const s of C.series) {
      const k = s.vols.findIndex(v => v.p === PAGE); if (k < 0) continue;
      const pv = s.vols[k - 1], nv = s.vols[k + 1];
      const card = (v, cls, lab) => v ? `<a class="vn ${cls}" href="../${esc(v.p)}"><small>${lab}</small><b>${esc(vname(v.n))}</b></a>` : `<span class="vn ${cls} vn-none"></span>`;
      const nav = document.createElement('nav'); nav.className = 'vnav'; nav.setAttribute('aria-label', '上一卷、下一卷');
      nav.innerHTML = `<p class="vn-h">${esc(s.name)}　${esc(vname(s.vols[k].n))}　讀完了</p><div class="vn-row">${card(pv, 'prev', '‹ 上一卷')}<a class="vn home" href="../"><small>回到</small><b>目錄</b></a>${card(nv, 'next', '下一卷 ›')}</div>`;
      $('txt').appendChild(nav);
      serList = s; if (nv) nextVol = volEnt(s, nv);
      if (pv) prevVol = { href: '../' + pv.p, name: `${s.name} ${vname(pv.n)}` };
      onVols();
      break;
    }
  }).catch(() => {});
}

let rate = +(store.get('xj-rate') || 1); if (!(rate > 0)) rate = 1;
rate = [0.75, 1, 1.25, 1.5].reduce((a, x) => Math.abs(x - rate) < Math.abs(a - rate) ? x : a, 1);
let sleepAt = 0, sleepEnd = !!(HAND && HAND.se), sleepMin = 0, slD = null, starting = 0;
if (CONT && CONT.sl > Date.now()) sleepAt = CONT.sl;
else if (CONT && CONT.sl > 0) { CONT.go = 0; CONT.end = 1; }
const applyRate = () => { if (ready && player.setPlaybackRate) try { player.setPlaybackRate(rate); } catch (e) {} };
let syncRateBtn = () => {};
const onRate = e => { const r = +e.data; if (r > 0 && Math.abs(r - rate) > 0.001) { rate = r; store.set('xj-rate', rate); syncRateBtn(); } };
{
  const RATES = [0.75, 1, 1.25, 1.5];
  const SLEEP = [0, -1];
  const rl = r => r < 0.95 ? '慢' : r <= 1.05 ? '正常' : r <= 1.3 ? '快' : '最快';
  const rn = r => (Math.round(r * 100) / 100) + '×';
  const rs = r => r <= 1.05 && r >= 0.95 ? '' : rl(r);
  const HEAD = '<svg class="rt-h" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 15v-3a8 8 0 0 1 16 0v3"/><rect x="3.2" y="14" width="4.6" height="6.6" rx="1.6" fill="currentColor" fill-opacity=".22"/><rect x="16.2" y="14" width="4.6" height="6.6" rx="1.6" fill="currentColor" fill-opacity=".22"/></svg>';
  const b = document.createElement('button'); b.className = 'btn rt-b'; b.id = 'rateb'; b.type = 'button'; b.title = '收聽：播放速度、定時停止'; b.setAttribute('aria-label', '收聽：播放速度、定時停止'); b.setAttribute('aria-haspopup', 'true');
  ($('thb') || $('calb')).after(b);
  const MOON = '<svg class="rt-m" width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M20 14.5A8.5 8.5 0 0 1 9.5 4a8.5 8.5 0 1 0 10.5 10.5z"/></svg>';
  const PLAY = '<svg class="rt-p" width="22" height="22" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M8 5.3v13.4a.9.9 0 0 0 1.4.75l10.3-6.7a.9.9 0 0 0 0-1.5L9.4 4.55A.9.9 0 0 0 8 5.3z"/></svg>';
  const going = () => { try { const st = ready && player.getPlayerState(); return st === 1 || st === 3; } catch (e) { return false; } };
  const BKSP = '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 5h11a1 1 0 0 1 1 1v12a1 1 0 0 1-1 1H9l-6-7z"/><path d="M17 9.5l-5 5M12 9.5l5 5"/></svg>';
  const PAUSE = '<svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><rect x="6" y="5" width="4.2" height="14" rx="1"/><rect x="13.8" y="5" width="4.2" height="14" rx="1"/></svg>';
  const pp = document.createElement('button'); pp.className = 'btn ppb'; pp.id = 'ppb'; pp.type = 'button';
  $('seek').after(pp);
  const showPP = () => {
    const on = going() || Date.now() - starting < 2500;
    const lab = on ? '暫停' : '播放';
    pp.innerHTML = on ? PAUSE : PLAY; pp.title = lab; pp.setAttribute('aria-label', lab); pp.classList.toggle('on', on);
  };
  const show = () => {
    showPP();
    const sm = rs(rate);
    b.innerHTML = HEAD + (sm ? `<span class="rt-v">${sm}</span>` : '') + (sleepAt || sleepEnd ? MOON : '');
    b.title = '收聽（' + rl(rate) + ' ' + rn(rate) + (sleepAt ? '，定時停止' : sleepEnd ? '，播完本卷就停' : '，播完接著播下一卷') + '）'; b.setAttribute('aria-label', b.title);
    fit();
  };
  function fit() { requestAnimationFrame(() => {
    b.style.fontSize = ''; const w = b.clientWidth; if (!w) return;
    const need = [...b.children].reduce((t, e) => t + e.getBoundingClientRect().width, 0) + 2 * (b.children.length - 1);
    const room = w - Math.max(8, w * .16);
    if (need > room) b.style.fontSize = Math.max(10, parseFloat(getComputedStyle(b).fontSize) * room / need).toFixed(1) + 'px';
  }); }
  addEventListener('resize', fit); if (document.fonts) document.fonts.ready.then(fit);
  if (window.ResizeObserver) setTimeout(() => { if (b.parentElement) new ResizeObserver(fit).observe(b.parentElement); }, 0);
  const menu = document.createElement('div'); menu.className = 'thm rtm'; menu.hidden = true; menu.setAttribute('role', 'menu'); menu.setAttribute('aria-label', '收聽');
  document.body.appendChild(menu);
  const left = () => Math.max(1, Math.ceil((sleepAt - Date.now()) / 60000));
  const paint = () => {
    let avail = RATES;
    try { const a = ready && player.getAvailablePlaybackRates && player.getAvailablePlaybackRates(); if (a && a.length) { const f = RATES.filter(r => a.includes(r)); if (f.length >= 2) avail = f; } } catch (e) {}
    menu.innerHTML = '<p class="rt-ttl">' + HEAD + '收聽</p><p class="thm-tt">播放速度</p><div class="rt-g rt-g2 rt-sp">' + avail.map(r => `<button role="menuitemradio" data-r="${r}" aria-checked="${Math.abs(r - rate) < 0.01}" aria-label="${rl(r)} ${rn(r)}"><b>${rl(r)}</b><small>${rn(r)}</small></button>`).join('') + '</div>'
      + '<p class="thm-tt">定時停止播放' + (sleepAt ? `<span class="dfl">還有約 ${left()} 分</span>` : sleepEnd ? '<span class="dfl">播完這卷就停</span>' : '<span class="dfl">播完接著播下一卷</span>') + '</p><div class="rt-g rt-sl">' + SLEEP.map(m => `<button role="menuitemradio" data-s="${m}" aria-checked="${m < 0 ? String(sleepEnd) : String(!sleepAt && !sleepEnd)}">${m < 0 ? '本卷' : '無'}</button>`).join(`<button type="button" class="sl-in${sleepAt ? ' on' : ''}" data-k="o" aria-expanded="false" aria-label="自訂幾分鐘後停止播放"><b class="sl-v"></b><span aria-hidden="true">分</span></button>`) + '</div><div class="rt-g sl-pad" hidden>' + [1, 2, 3, 4, 5, 6, 7, 8, 9].map(n => `<button type="button" data-k="${n}">${n}</button>`).join('') + `<button type="button" data-k="b" aria-label="刪除">${BKSP}</button><button type="button" data-k="0">0</button><button type="button" class="sl-ok" data-k="ok">確定</button></div>`
      + (AUD.avail ? `<p class="thm-tt">播放方式</p><div class="rt-g rt-g2 rt-md"><button role="menuitemradio" data-a="0" aria-checked="${!AUD.on()}">看影片</button><button role="menuitemradio" data-a="1" aria-checked="${AUD.on()}">只聽聲音</button></div>` : '')
      + (AUD.avail ? `<p class="thm-tt">離線收聽</p><div class="rt-g rt-g2 dl-g">${AUD.dlHTML()}</div>` : '')
      + '<p class="thm-tip">「無」：一卷播完會自動接著播下一卷。「本卷」：播完這一卷就停。點中間的格子，用下面的數字鍵輸入分鐘數（1 到 240），再按「確定」，時間到會自動暫停，睡前聽經時可以設定。放慢一點，台語比較聽得清楚。' + (AUD.avail ? '看影片時關掉螢幕或切到別的 App，聲音會繼續播。<br>「只聽聲音」：不載入影片，比較省網路流量，換到別卷也一樣，直到改回「看影片」。<br>「下載這卷離線聽」：先在有網路時下載，之後沒有網路也能聽這一卷的聲音、看逐字幕（影片要有網路）。每台裝置要各自下載。iPhone、iPad 太久沒打開這個網站，可能會自動清掉下載；把網站「加入主畫面」再用，比較不會被清掉。' : '') + '</p>';
    qTip(menu, menu.querySelector('.thm-tt'));
    slD = null; slShow();
  };
  const close = () => { menu.hidden = true; b.setAttribute('aria-expanded', 'false'); };
  b.onclick = e => {
    e.stopPropagation();
    if (!menu.hidden) return close();
    paint(); menu.hidden = false; b.setAttribute('aria-expanded', 'true');
    mP(b, menu, 1);
  };
  pp.onclick = e => {
    e.stopPropagation(); close();
    if (going() || Date.now() - starting < 2500) { try { player.pauseVideo(); } catch (x) {} starting = 0; show(); return; }
    if (book && book.active() && !canGoOn()) { startPage(); return; }
    if (!ready || !player.playVideo) { toast('<span>影片還在載入，請稍等一下再按 ▶。</span>', 4000); return; }
    lastUser = 0; player.playVideo();
  };
  function startPage() {
      if (!ready || !player.playVideo) { toast('<span>影片還在載入，請稍等一下再按 ▶。</span>', 4000); return; }
      const si = parked != null && segs[parked] && book.inView(segs[parked]) ? parked : book.startIdx(), t0 = starting = Date.now(); playFrom(si); parked = si; show();
      setTimeout(() => {
        if (starting !== t0) return;
        starting = 0; show();
        let st = -1; try { st = player.getPlayerState(); } catch (x) {}
        if (st !== 1 && st !== 3) {
          hold = null; setCur(si);
          if (AUD.avail) { AUD.redo(); toast('<span>沒有開始播放，請再按一次 ▶。</span>', 6000); return; }
          if (document.body.classList.contains('v-hide') && $('vhb')) $('vhb').click();
          toast('<span>影片沒有開始播放（有些手機要先在影片上按一次）。請按一下上方影片裡的播放鍵，會從這一頁第一句開始；之後就可以直接用 ▶ 鍵了。</span>', 9000);
        }
      }, 2600);
  }
  const slShow = () => {
    const c = menu.querySelector('.sl-in'), v = menu.querySelector('.sl-v'), pad = menu.querySelector('.sl-pad'); if (!c) return;
    const ed = slD != null, t = ed ? slD : sleepAt ? String(sleepMin || left()) : '';
    v.textContent = t || (ed ? '' : '自訂'); v.classList.toggle('ph', !t && !ed);
    c.classList.toggle('sl-ed', ed); c.setAttribute('aria-expanded', String(ed)); pad.hidden = !ed;
    menu.querySelector('.sl-ok').disabled = ed && !(+slD >= 1);
  };
  const slOpen = () => {
    slD = ''; slShow();
    const pad = menu.querySelector('.sl-pad'); menu._mY && menu._mY();
    requestAnimationFrame(() => { const mr = menu.getBoundingClientRect(), pr = pad.getBoundingClientRect(); if (pr.bottom > mr.bottom - 6) menu.scrollTop += pr.bottom - mr.bottom + 10; });
  };
  const slKey = k => {
    if (k === 'o') { if (slD != null) { slD = null; slShow(); } else slOpen(); return; }
    if (slD == null) return;
    if (k === 'b') slD = slD.slice(0, -1);
    else if (k === 'ok') {
      const m = +slD; if (!(m >= 1)) return;
      const v = Math.min(240, m); sleepMin = v; sleepEnd = false; sleepAt = Date.now() + v * 60000; slD = null;
      toast(`<span>${v} 分鐘後自動暫停播放</span>`, 3500); show(); close(); return;
    }
    else if (/^\d$/.test(k) && slD.length < 3) slD = (slD + k).replace(/^0+/, '');
    slShow();
  };
  menu.onclick = e => {
    const x = e.target.closest('button'); if (!x) return;
    if (x.dataset.k) { slKey(x.dataset.k); return; }
    if (x.dataset.r) { rate = +x.dataset.r; store.set('xj-rate', rate); applyRate(); }
    else if (x.dataset.a != null) { close(); AUD.set(x.dataset.a === '1'); return; }
    else if (x.dataset.d) { close(); AUD.dl(x.dataset.d); return; }
    else if (x.dataset.s != null) { const m = +x.dataset.s; sleepEnd = m < 0; sleepAt = m > 0 ? Date.now() + m * 60000 : 0; sleepMin = 0; if (m > 0) toast(`<span>${m} 分鐘後自動暫停播放</span>`, 3500); else if (m < 0) toast('<span>會播到這一卷最後，然後停止</span>', 3500); else toast('<span>這一卷播完，會接著播下一卷</span>', 3500); }
    show(); close();
  };
  menu.addEventListener('keydown', e => { if (slD == null) return; const k = e.key === 'Backspace' ? 'b' : e.key === 'Enter' ? 'ok' : /^\d$/.test(e.key) ? e.key : ''; if (k) { e.preventDefault(); slKey(k); } });
  document.addEventListener('click', e => { if (!menu.hidden && !menu.contains(e.target) && !b.contains(e.target)) close(); });
  addEventListener('scroll', () => { if (!menu.hidden && usrScr()) close(); }, { passive: true });
  addEventListener('keydown', e => { if (e.key === 'Escape' && !menu.hidden) { close(); b.focus(); } });
  setInterval(() => {
    if (ready && Date.now() - starting > 2600) { const g = going(); if (g !== pp.classList.contains('on')) { if (g) show(); else if (player.getPlayerState() === 2) onState({ data: 2 }); } }
    if (!sleepAt || Date.now() < sleepAt) return;
    sleepAt = 0; sleepMin = 0; show();
    if (going()) { player.pauseVideo(); toast('<span>定時到了，已暫停播放</span>', 60000); }
  }, 1000);
  show(); syncRateBtn = show;
}
let wakeL = null;
const wake = on => {
  try {
    if (on && !wakeL && navigator.wakeLock) navigator.wakeLock.request('screen').then(l => { wakeL = l; l.addEventListener('release', () => { if (wakeL === l) wakeL = null; }); }).catch(() => {});
    else if (!on && wakeL) { wakeL.release().catch(() => {}); wakeL = null; }
  } catch (e) {}
};
document.addEventListener('visibilitychange', () => { if (!document.hidden && playing() && !AUD.on()) wake(true); });
const PLTAB = HAND && HAND.tb || Math.random().toString(36).slice(2) + Date.now().toString(36);
let said = HAND && HAND.sd || 0, otherAt = 0;
function sayPlay(on) {
  if (!on) { said = 0; return; }
  if (said) return;
  said = Date.now();
  try { localStorage.setItem('xj-now', PLTAB + ' ' + said); } catch (e) {}
}
addEventListener('storage', e => {
  if (e.key !== 'xj-now' || !e.newValue) return;
  const a = e.newValue.split(' ');
  if (a[0] === PLTAB || (said && +a[1] < said)) return;
  otherAt = Date.now();
  if (!ready || !player) return;
  let st = -1; try { st = player.getPlayerState(); } catch (x) {}
  if (st !== 1 && st !== 3 && otherAt - starting > 2500) return;
  try { player.pauseVideo(); } catch (x) {}
  starting = 0; said = 0;
});
function onState(e) {
  if (e.data === 1) sayPlay(1); else if (e.data === 0 || e.data === 2) sayPlay(0);
  document.body.classList.toggle('xj-pl', e.data === 1);
  const pl = e.data === 1; document.body.classList.toggle('pl', pl); window.__xjPlaying = pl; wake(pl && !AUD.on()); syncRateBtn();
  if (e.data === 1) {
    applyRate(); stopAt = null; window.xjStop = false;
    if (parked != null) {
      const i = parked; parked = null;
      if (nowT() < 3 && S[i] > 3) { hold = { i, t: S[i] }; lastUser = 0; player.seekTo(Math.max(0, S[i] - PRE), true); }
    }
  } else if (e.data === 2) markStop();
  else if (e.data === 0) {
    stopAt = null; window.xjStop = false;
    const fgv = AUD.fgVol(), nv = fgv ? nextOfP(fgv.p) : nextVol;
    if (sleepEnd || calOn()) {
      if (sleepEnd) { sleepEnd = false; syncRateBtn(); }
      if (nv) toast(`<span>這一卷播完了</span><a class="rt-x rt-go" href="${esc(nv.href)}">下一卷 ›</a>`, 600000);
    } else goNext(nv);
  }
}

function goNext(nv) {
  if (!serList && !nv) { toast('<span>這一卷播完了</span>', 8000); return; }
  if (!nv) { toast('<span>這個系列的最後一卷播完了</span>', 600000); return; }
  if (AUD.fgNext(nv)) return;
  let dl = false; try { dl = !!JSON.parse(store.get('xj-dl') || '{}')[new URL(nv.href, location.href).pathname]; } catch (e) {}
  if (navigator.onLine === false && !dl) { toast(`<span>這一卷播完了。下一卷沒有下載到這台裝置，連上網路才能接著播。</span><a class="rt-x rt-go" href="${esc(nv.href)}">下一卷 ›</a>`, 600000); return; }
  try { sessionStorage.setItem('xj-cont', JSON.stringify({ p: nv.p, at: Date.now(), sl: sleepAt, go: 1 })); } catch (e) {}
  toast(`<span>接著播下一卷：${esc(nv.name)}</span>`, 5000);
  const t0 = Date.now();
  if (document.hidden) location.href = nv.href; else setTimeout(() => {
    let s = 0; try { s = player.getPlayerState(); } catch (e) {}
    if (s !== 0 || otherAt > t0) { try { sessionStorage.removeItem('xj-cont'); } catch (e) {} hideToast(); return; }
    location.href = nv.href;
  }, 1200);
}
if (!D.book) { const hp = location.pathname; addEventListener('popstate', () => { if (location.pathname !== hp) location.reload(); }); }
if (HAND) { jumpTo = { at: 1, t: 1 }; setTimeout(() => { if (AUD.hand) AUD.hand(); }, 0); }
if (CONT && !CONT.hand) {
  let tries = 0;
  const vn = `${D.series || ''} ${D.volName || `第${D.vol || ''}卷`}`;
  let waits = 0;
  const ask = () => {
    if (playing()) return;
    try { if (player.getPlayerState() === 3 && ++waits < 6) { setTimeout(ask, 1500); return; } } catch (e) {}
    toast(`<span>接著播：${esc(vn)}</span><button type="button" class="rt-x rt-go" id="ctgo">▶ 繼續播放</button>`, 600000);
    const g = $('ctgo'); if (g) g.onclick = () => { if (ready) { if (CONT.t > 0 && AUD.avail && player === AUD.ad) AUD.seekA(CONT.t); player.playVideo(); } };
  };
  const start = () => {
    if (!ready || !player || !player.playVideo) { if (++tries < 60) setTimeout(start, 250); else ask(); return; }
    if (CONT.t > 0 && AUD.avail && player === AUD.ad) AUD.seekA(CONT.t);
    if (CONT.go) { try { player.playVideo(); } catch (e) {} setTimeout(ask, 2500); }
    else if (CONT.end) toast('<span>定時到了，已暫停播放</span>', 60000);
  };
  setTimeout(start, 300);
}

{ const a = store.get('xj-acc'); if (/^(pink|amber|gold|green|teal|blue|lav)$/.test(a || '')) document.documentElement.dataset.acc = a; }

document.addEventListener('click', e => {
  const open = [...document.querySelectorAll('.thm:not([hidden])')];
  if (!open.length || open.some(m => m.contains(e.target))) return;
  if (open.some(m => m.classList.contains('k4')) && e.target.closest('#body .seg') && !e.target.closest('.ear,.qam')) return;
  const op = e.target.closest('[aria-haspopup][aria-expanded]');
  if (op && op.getAttribute('aria-expanded') === 'true') return;
  open.forEach(m => { m.hidden = true; });
  document.querySelectorAll('[aria-haspopup][aria-expanded="true"]').forEach(b => b.setAttribute('aria-expanded', 'false'));
  if (e.target.closest('main') && !e.target.closest('a,button,input,textarea,select,summary,label')) { e.preventDefault(); e.stopPropagation(); }
}, true);

let ytP = null, ytReady = false;
const AUD = (() => {
  const N70 = ['70-01觀自在菩薩','70-02行深般若波羅密多時','70-03照見五蘊皆空','70-04照見五蘊皆空','70-05照見五蘊皆空','70-06照見五蘊皆空','70-07照見五蘊皆空','70-08照見五蘊皆空','70-09照見五蘊皆空-度一切苦厄','70-10度一切苦厄',
    '70-11度一切苦厄','70-12色空','70-13色空','70-14色空','70-15色空','70-16色空','70-17色空','70-18色空','70-19色空','70-20色空',
    '70-21色空-諸法空相','70-22諸法空相','70-23諸法空相-諸法空相,五蘊,十二入','70-24十二入','70-25十二入','70-26十八界','70-27十八界','70-28十八界','70-29十二因緣','70-30十二因緣',
    '70-31十二因緣','70-32十二因緣','70-33十二因緣','70-34十二因緣','70-35十二因緣','70-36十二因緣','70-37十二因緣','70-38四聖諦','70-39四聖諦','70-40四聖諦',
    '70-41四聖諦','70-42四聖諦','70-43四聖諦','70-44四聖諦','70-45無智亦無得','70-46無智亦無得','70-47無智亦無得','70-48無智亦無得','70-49無智亦無得','70-50無所得故','70-51無所得故-罣礙,恐怖','70-52恐怖-遠離顛倒夢想','70-53遠離顛倒夢想','70-54涅槃','70-55涅槃','70-56涅槃','70-57涅槃','70-58涅槃-三世諸佛','70-59三世諸佛','70-60三世諸佛','70-61三世諸佛','70-62三世諸佛.三菩提','70-63三世諸佛.三菩提','70-64三世諸佛.三菩提','70-65三世諸佛.三菩提','70-66密說般若.出名嘆益','70-67密說般若.出名嘆益','70-68密說般若. 正說咒語','70-69結論','70-70結論'];
  const MP3_46 = true;
  const QF = {'qf85/02-23':'07_開心法師－台北請法85-02-23','qf85/02-25':'08_開心法師－台北請法85-02-25','qf85/03-08':'09_開心法師－台北請法85-03-08','qf85/03-10':'10_開心法師－台北請法85-03-10','qf85/03-22':'11_開心法師－台北請法85-03-22','qf85/03-24':'13_開心法師－台北請法85-03-24','qf85/04-07':'14_開心法師－台北請法85-04-07','qf85/04-19':'15_開心法師－台北請法85-04-19','qf85/08-31':'16_開心法師－台北請法85-08-31','qf85/11-02':'17_開心法師－台北請法85-11-02','qf85/11-29':'18_開心法師－台北請法85-11-29','qf85/12-13':'19_開心法師－台北請法85-12-13','qf85/12-29':'20_開心法師－台北請法85-12-29','qf86/01-24':'22_開心法師－台北請法86-01-24','qf86/02-28':'23_開心法師－台北請法86-02-28','qf86/05-02':'24_開心法師－台北請法86-05-02','qf86/05-23':'25_開心法師－台北請法86-05-23','qf86/06-06':'26_開心法師－台北請法86-06-06','qf86/06-20':'27_開心法師－台北請法86-06-20','qf86/07-11':'28_開心法師－台北請法86-07-11','qf86/07-25':'29_開心法師－台北請法86-07-25','qf86/08-13':'30_開心法師－台北請法86-08-13','qf86/09-05':'31_開心法師－台北請法86-09-05','qf86/09-19':'32_開心法師－台北請法86-09-19','qf86/10-11':'33_開心法師－台北請法86-10-11','qf86/10-24':'34_開心法師－台北請法86-10-24','qf86/11-07':'35_開心法師－台北請法86-11-07','qf86/11-21':'36_開心法師－台北請法86-11-21','qf86/12-05':'37_開心法師－台北請法86-12-05','qf86/12-19':'38_開心法師－台北請法86-12-19','qf87/01-02':'39_開心法師－台北請法87-01-02','qf87/01-16':'40_開心法師－台北請法87-01-16','qf87/02-06':'41_開心法師－台北請法87-02-06','qf87/02-20':'42_開心法師－台北請法87-02-20','qf87/03-06':'43_開心法師－台北請法87-03-06','qf87/04-03':'44_開心法師－台北請法87-04-03','qf87/04-24':'45_開心法師－台北請法87-04-24','qf87/05-15':'46_開心法師－台北請法87-05-15','qf87/05-29':'47_開心法師－台北請法87-05-29','qf87/06-12':'48_開心法師－台北請法87-06-12','qf87/06-26':'49_開心法師－台北請法87-06-26','qf87/07-10':'50_開心法師－台北請法87-07-10','qf87/07-31':'51_開心法師－台北請法87-07-31','qf87/08-28':'52_開心法師－台北請法87-08-28','qf87/09-11':'53_開心法師－台北請法87-09-11','qf87/10-09':'54_開心法師－台北請法87-10-09','qf87/10-23':'55_開心法師－台北請法87-10-23','qf87/11-27':'56_開心法師－台北請法87-11-27','qf87/12-25':'57_開心法師－台北請法87-12-25','qf88/01-22':'58_開心法師－台北請法88-01-22','qf88/02-26':'59_開心法師－台北請法88-02-26','qf88/03-12':'60_開心法師－台北請法88-03-12','qf88/04-09':'61_開心法師－台北請法88-04-09','qf88/05-01':'62_開心法師－台北請法88-05-01','qf88/05-17':'63_開心法師－台北請法88-05-17','qf88/06-04':'64_開心法師－台北請法88-06-04','qf88/06-25':'65_開心法師－台北請法88-06-25','qf88/07-16':'66_開心法師－台北請法88-07-16','qf88/08-06':'67_開心法師－台北請法88-08-06','qftn/01':'68_開心法師－台南請法－第1集','qftn/02':'69_開心法師－台南請法－第2集','qftn/03':'70_開心法師－台南請法－第3集','qftn/04':'71_開心法師－台南請法－第4集','qftn/05':'72_開心法師－台南請法－第5集','qftn/06':'73_開心法師－台南請法－第6集','qftn/07':'74_開心法師－台南請法－第7集','qftn/08':'75_開心法師－台南請法－第8集','qftn/09':'76_開心法師－台南請法－第9集','qftn/10':'77_開心法師－台南請法－第10集','qftn/11':'78_開心法師－台南請法－第11集','qftn/12':'79_開心法師－台南請法－第12集','qftn/13':'80_開心法師－台南請法－第13集','qftn/14':'81_開心法師－台南請法－第14集','qftn/15':'82_開心法師－台南請法－第15集','qftn/16':'83_開心法師－台南請法－第16集'};
  const nameFor = (ser, vol, p) => p && QF[String(p).replace(/\.html$/, '')] ? QF[String(p).replace(/\.html$/, '')] + '.mp3'
    : ser === '心經70問答' && vol >= 1 && vol <= N70.length ? N70[vol - 1] + ' 1.mp3'
    : MP3_46 && ser === '心經46卷' && vol >= 1 && vol <= 46 ? String(vol).padStart(2, '0') + '_開心法師－心經46卷－第' + vol + '集.mp3'
    : ser === '心經38卷' && vol >= 1 && vol <= 38 && vol !== 21 ? '心經38_' + String(vol).padStart(2, '0') + '.mp3'
    : ser === '心經71卷' && vol >= 1 && vol <= 71 ? '心經71_' + String(vol).padStart(2, '0') + '.mp3'
    : ser === '心經77卷' && vol >= 1 && vol <= 77 ? '心經77_' + String(vol).padStart(2, '0') + '.mp3'
    : ser === '金剛經8卷' && vol >= 1 && vol <= 8 ? '金剛經8_' + String(vol).padStart(2, '0') + '.mp3' : '';
  const name = !D.video ? '' : nameFor(D.series, D.vol, PAGE);
  const A = { avail: !!name, on: () => false, set: () => {}, ad: null, yt: () => {}, ytReady: () => {}, dlHTML: () => '', dl: () => {}, offt: false, fgVol: () => null, fgNext: () => false, seekA: () => {}, dlOn: () => false, redo: () => {}, aimOK: () => false, aim: () => {} };
  if (!name) return A;
  const urlFor = nm => 'https://heartsutra-baby-audio.nantiantai.workers.dev/' + encodeURIComponent(nm);
  const URLA = urlFor(name);
  const dlKey = nm => new URL('../__dl/' + encodeURIComponent(nm), location.href).href;
  const DLC = 'xj-dl-v1', DLK = dlKey(name);
  const hasC = typeof caches !== 'undefined' && !!window.fetch;
  const OFFT = /[?&]offtest/.test(location.search), isOff = () => OFFT || navigator.onLine === false;
  A.offt = OFFT;
  const VDK = 'xj-vd-' + D.video;
  let dlURL = '', dlSize = 0, dlBusy = null;
  const au = LIFE.own(HAND ? HAND.au : document.createElement('audio')); if (!HAND) { au.preload = 'none'; au.setAttribute('playsinline', ''); au.setAttribute('webkit-playsinline', ''); }
  if (store.get('xj-aud') === '1') store.set('xj-aud', '0');
  let on = store.get('xj-aud2') === '1', linked = true, loaded = !!HAND, waiting = !!HAND && !au.paused && au.readyState < 3, pend = null, wantPlay = !!HAND && !au.paused, unlocked = !!HAND;
  let ytCmd = 0, visAt = 0, sysTry = 0, samp = null;
  let fg = null, fgT = 0, fgAt = 0, fgPre = '', nxt = null, pendA = null;
  let endT = /[?&]endtest/.test(location.search); const BGT = /[?&]bgtest/.test(location.search);
  const DBG = /[?&]log/.test(location.search);
  let logEl = null;
  const lg = m => { if (!DBG) return; try {
    if (!logEl) { logEl = document.createElement('pre'); logEl.style.cssText = 'position:fixed;left:4px;right:4px;bottom:4px;max-height:34vh;overflow:auto;z-index:99999;margin:0;padding:6px;font:11px/1.35 monospace;background:rgba(0,0,0,.85);color:#9f9;border-radius:6px;white-space:pre-wrap;pointer-events:auto'; document.body.appendChild(logEl); }
    const d = new Date(), ts = d.toTimeString().slice(0, 8) + '.' + String(d.getMilliseconds()).padStart(3, '0');
    const line = ts + ' ' + m + ' [hid=' + (document.hidden ? 1 : 0) + ' au=' + (au.paused ? 'P' : 'play') + ' t=' + (au.currentTime || 0).toFixed(1) + ']';
    const k = 'xj-audlog', old = (store.get(k) || '').split('\n').slice(-80); old.push(line); store.set(k, old.join('\n'));
    logEl.textContent = old.slice().reverse().join('\n');
  } catch (e) {} };
  if (DBG) { setTimeout(() => lg('page load'), 0); ['pagehide', 'pageshow', 'freeze', 'resume'].forEach(n => (n === 'freeze' || n === 'resume' ? document : window).addEventListener(n, () => lg(n))); window.addEventListener('blur', () => lg('blur')); window.addEventListener('focus', () => lg('focus')); }
  const nearVis = () => document.hidden || Date.now() - visAt < 3000;
  const t0 = Date.now();
  const load = () => { if (!loaded) { loaded = true; au.preload = 'metadata'; au.src = dlURL || URLA; try { au.load(); } catch (e) {} } };
  const vDur = () => {
    try { const d = ytReady && ytP.getDuration(); if (d > 0) { if (Math.abs(d - (+store.get(VDK) || 0)) > 0.5) store.set(VDK, String(d)); return d; } } catch (e) {}
    const s = +store.get(VDK); return s > 0 ? s : NaN;
  };
  const off = () => { if (D.series !== '心經70問答') return 0; const d = vDur(); return (D.audioDur && d > 0 && d - D.audioDur > 3 && d - D.audioDur < 900) ? d - D.audioDur : 0; };
  const metaOK = () => au.readyState >= 1 && isFinite(au.duration);
  function ytLoad() { if (OFFT || window.YT || document.querySelector('script[data-yt]')) return; const s2 = document.createElement('script'); s2.onerror = () => s2.remove(); s2.src = 'https://www.youtube.com/iframe_api'; s2.dataset.yt = '1'; document.head.appendChild(s2); }
  A.ytLoad = ytLoad;
  if (on && D.series === '心經70問答' && !(+store.get(VDK) > 0) && window.fetch) fetch(new URL('../assets/vdur.json', location.href).href).then(r => r.json()).then(j => { if (j && j[D.video] > 0 && !(+store.get(VDK) > 0)) store.set(VDK, String(j[D.video])); }).catch(() => {});
  let aimA = null, aimN = 0;
  const aimTo = () => Math.max(0, Math.min(aimA, au.duration - 0.2));
  const setA = a => { aimA = a; aimN = 0; au.currentTime = aimTo(); };
  const aimFix = () => { if (aimA == null || au.seeking || !metaOK()) return; const g = aimTo(), no = Math.abs(au.currentTime - g) > 3; if (no && aimN < 5) { aimN++; try { au.currentTime = g; } catch (e) {} } else if (no || (!au.paused && (aimA - g < 3 || au.duration > D.audioDur - 30))) aimA = null; };
  const doSeek = t => { const a = Math.max(0, t - off()); if (metaOK()) { try { setA(a); pend = null; return; } catch (e) {} } aimA = null; pend = t; };
  const aT = () => pend != null ? pend : pendA != null ? pendA + off() : au.currentTime + off();
  A.aimOK = () => player === ad && !metaOK() && Date.now() - t0 > (!on ? 8000 : D.series === '心經70問答' ? 5000 : 900);
  A.aim = t => doSeek(t);
  let plN = HAND ? 1 : 0, bad = false, waitAt = 0, ytOwe = false, ytStop = 0;
  A.redo = () => { bad = true; };
  const reErr = () => { bad = false; const t = fg ? au.currentTime : aT(); try { au.load(); } catch (e) {} pend = null; pendA = null; if (fg) pendA = t; else doSeek(t); };
  const V = f => { if (linked && !on && !fg && ytP && ytReady) try { ytCmd = Date.now(); f(ytP); } catch (e) {} };
  const vidPlay = () => { if (document.hidden || au.paused) return; V(p => { p.mute(); const t = aT(); if (Math.abs((p.getCurrentTime() || 0) - t) > 0.6) p.seekTo(t, true); try { p.setPlaybackRate(au.playbackRate || 1); } catch (e) {} p.playVideo(); ytOwe = true; samp = null; }); };
  const vidPause = () => { ytStop = Date.now(); V(p => { const st = p.getPlayerState(); if (st === 1 || st === 3 || ytOwe) p.pauseVideo(); }); };
  const vidSeek = t => V(p => { const st = p.getPlayerState(); if (au.paused && st !== 1 && st !== 2) return; p.seekTo(t, true); samp = null; });
  const ytRates = () => { try { const a = ytReady && ytP.getAvailablePlaybackRates(); if (a && a.length) return a; } catch (e) {} return null; };
  const ad = {
    getPlayerState: () => au.ended ? 0 : !au.paused ? (waiting ? 3 : 1) : 2,
    getCurrentTime: () => { if (fg) return fgT; aimFix(); return aT(); },
    seekTo: t => { const go = fg && !au.paused; if (fg) leaveFg(); load(); t = +t || 0; pendA = null; doSeek(t); vidSeek(t); if (go) ad.playVideo(); },
    playVideo: () => {
      load(); au.preload = 'auto'; wantPlay = true; if (!on) ytLoad();
      if (au.error || bad) reErr();
      const p = au.play();
      if (p && p.then) p.then(() => { unlocked = true; }, () => { wantPlay = false; ev(2); });
      else { unlocked = true; }
    },
    pauseVideo: () => { starting = 0; if (waiting && Date.now() - waitAt > 8000) bad = true; wantPlay = false; au.pause(); vidPause(); },
    setPlaybackRate: r => { au.playbackRate = r; au.defaultPlaybackRate = r; V(p => p.setPlaybackRate(r)); },
    getAvailablePlaybackRates: () => (!on && linked && ytRates()) || [0.75, 1, 1.25, 1.5],
    getDuration: () => { if (fg) return NaN; const d = vDur(); if (d > 0) return d; if ((Date.now() - t0 < 6000 && !(on && !ytP && D.series !== '心經70問答')) || !metaOK()) return NaN; return au.duration; }
  };
  A.ad = ad;
  const ev = s => { if (player === ad) onState({ data: s }); };
  au.addEventListener('loadedmetadata', () => { if (endT && !fg) { endT = false; try { au.currentTime = au.duration - 6; } catch (e) {} return; } if (pendA != null) { try { setA(pendA); } catch (e) {} pendA = null; } else if (pend != null) doSeek(pend); });
  au.addEventListener('playing', () => { if (!linked) { wantPlay = false; au.pause(); return; } if (!fg) aimFix(); lg('au playing'); waiting = false; bad = false; if (!document.hidden) sysTry = 0; ev(1); ms(); vidPlay(); prep(); if (window.XJPL) window.XJPL(fg ? nameFor(fg.series, fg.n, fg.p) : name, au.src.startsWith('blob:')); });
  au.addEventListener('waiting', () => { if (!waiting) waitAt = Date.now(); waiting = true; ev(3); vidPause(); });
  const pausedNow = () => { if (!au.ended) ev(2); ms(); vidPause(); };
  au.addEventListener('pause', () => {
    lg('au pause want=' + (wantPlay ? 1 : 0));
    if (au.ended || !wantPlay) { pausedNow(); return; }
    setTimeout(() => {
      if (!au.paused || !wantPlay) return;
      if (nearVis() && sysTry < 4) {
        sysTry++; lg('retry play #' + sysTry);
        const p = au.play();
        if (p && p.then) p.then(() => lg('retry ok'), e => { lg('retry fail ' + (e && e.name)); wantPlay = false; pausedNow(); });
        return;
      }
      wantPlay = false; pausedNow();
    }, 250);
  });
  au.addEventListener('ended', () => { ev(0); vidPause(); });
  au.addEventListener('timeupdate', () => { const lft = au.duration - au.currentTime; if (!nxt && lft < 300) prep(); if (lft < 25 && nxt && nxt.src && fgPre !== nxt.nv.p && !sleepEnd && !calOn()) { fgPre = nxt.nv.p; fgGet(nxt.nv); } if (plN && !fg && !au.paused && window.XJPL) { plN = 0; window.XJPL(name, au.src.startsWith('blob:')); } if (window.XJPL && window.XJPL.at) window.XJPL.at(fg ? nameFor(fg.series, fg.n, fg.p) : name, au.currentTime, au.duration); });
  function prep() {
    const nv = nextOfP(fg ? fg.p : PAGE); if (!nv) return;
    if (nxt && nxt.nv.p === nv.p) return;
    const nm = nameFor(nv.series, nv.n, nv.p);
    nxt = { nv, src: nm ? urlFor(nm) : '', nm, dl: false };
    if (nm && hasC) { const me = nxt; caches.open(DLC).then(c => c.match(dlKey(nm))).then(r => r ? r.blob() : null).then(b => { if (b && b.size && nxt === me) { me.src = URL.createObjectURL(b); me.dl = true; } }).catch(() => {}); }
  }
  A.fgNext = nv => {
    if (player !== ad || !nxt || nxt.nv.p !== nv.p || !nxt.src) return false;
    if (!nxt.dl && navigator.onLine === false) return false;
    const n = nxt; nxt = null;
    if (!fg) fgT = aT();
    const v = fg = n.nv; pend = null; pendA = null; aimA = null;
    fgAt = document.hidden || BGT ? 0 : Date.now(); fgTry = 0;
    lg('fg next ' + fg.p);
    au.src = n.src; try { au.load(); } catch (e) {}
    wantPlay = true; sayPlay(1);
    const p = au.play();
    if (p && p.then) p.then(() => {}, e => { if (fg !== v || (e && e.name === 'AbortError')) return; lg('fg play fail'); wantPlay = false; try { sessionStorage.setItem('xj-cont', JSON.stringify({ p: fg.p, at: Date.now(), sl: sleepAt, go: 1 })); } catch (e) {} location.href = fg.href; });
    msSet = false; ms(); fgBar(); fgGet(v);
    if (fgAt) { toast(`<span>接著播下一卷：${esc(v.name)}</span>`, 5000); setTimeout(fgShow, 1250); }
    return true;
  };
  let fgH = null, fgBusy = false, fgTry = 0;
  const fgGet = v => {
    if (fgH && fgH.p === v.p) return fgH.q;
    const me = fgH = { p: v.p, q: null };
    return me.q = fetch(v.href, { credentials: 'same-origin' }).then(r => r.ok ? r.text() : '').then(t => /<script id="data"/.test(t) && /assets\/reader\.js/.test(t) && /<\/html>\s*$/.test(t) ? t : '').catch(() => '').then(t => { if (!t && fgH === me) fgH = null; return t; });
  };
  const fgSoon = () => { const n = Date.now() - fgAt; return n < 1200 || (n < 5000 && !au.paused && !au.error && au.readyState < 3); };
  const fgHeld = () => document.hidden || !fg || fgSoon() || player !== ad || calOn() || !!(window.xjHold && window.xjHold());
  async function fgShow() {
    if (fgBusy || fgHeld() || Date.now() - fgTry < 4000) return;
    fgBusy = true; fgTry = Date.now();
    try {
      const v = fg, t = await fgGet(v);
      if (t && fg === v && !fgHeld()) fgSwap(v, t);
    } catch (e) { lg('fg show ' + e); }
    fgBusy = false;
  }
  function fgSwap(v, t) {
    lg('fg show ' + v.p);
    const V = (document.querySelector('script[src*="assets/reader.js"]') || { src: '' }).src.match(/v=(\d+)/);
    if (V && navigator.onLine === false) t = t.replace(/((?:src|href)="[^"]*?\?v=)\d+"/g, (m, a) => /assets\//.test(a) ? a + V[1] + '"' : m);
    const sd = said;
    try { dispatchEvent(new Event('pagehide')); } catch (e) {}
    wake(false); LIFE.end(); delete au.addEventListener;
    window.xjHand = { p: v.p, au, sl: sleepAt, se: sleepEnd, tb: PLTAB, sd };
    Object.getOwnPropertyNames(window).forEach(k => { if (/^(XJ[A-Z]+|xj[A-Z]\w*|__xj\w*|__imm|__arrangeTl|YT|YTConfig|onYTReady|onYouTube\w+)$/.test(k) && k !== 'xjHand') try { window[k] = undefined; } catch (e) {} });
    history[fgAt ? 'pushState' : 'replaceState'](null, '', v.href);
    document.open(); document.write(t); document.close();
    setTimeout(() => {
      if (!window.xjHand) return;
      try { sessionStorage.setItem('xj-cont', JSON.stringify({ p: v.p, at: Date.now(), sl: sleepAt, t: au.currentTime || 0, go: au.paused ? 0 : 1 })); } catch (e) {}
      location.reload();
    }, 8000);
  }
  A.hand = () => {
    msSet = false;
    const w = (store.get('xj-now') || '').split(' '); if (said && !au.paused && w[0] !== PLTAB && +w[1] > said) { otherAt = Date.now(); said = 0; ad.pauseVideo(); }
    if (au.ended) ev(0); else if (au.error) { wantPlay = false; ev(2); } else if (au.paused) { ev(2); ms(); } else { ev(waiting ? 3 : 1); ms(); prep(); }
  };
  setInterval(() => { if (fg && !document.hidden) { fgShow(); if (fg && fgEl.hidden) fgBar(); } }, 1000);
  let bf = 0;
  addEventListener('pagehide', () => { bf = linked && !fg ? aT() : 0; wantPlay = false; sayPlay(0); });
  addEventListener('pageshow', e => {
    if (!e.persisted) return;
    starting = 0; hold = null;
    const back = () => { if (bf > 3 && linked && !fg && au.paused && aT() < 1) doSeek(bf); };
    back(); setTimeout(back, 400); setTimeout(() => { bf = 0; }, 1500);
    if (player === ad && au.paused) { ev(2); vidPause(); }
  });
  A.fgVol = () => fg;
  A.seekA = t => { load(); t = Math.max(0, +t || 0); pend = null; if (metaOK()) { try { setA(t); } catch (e) {} pendA = null; } else pendA = t; };
  const fgEl = document.createElement('div'); fgEl.className = 'rtoast fg-bar'; fgEl.hidden = true; fgEl.setAttribute('role', 'status');
  document.body.appendChild(fgEl);
  function fgBar() {
    fgEl.hidden = !fg || Date.now() - fgAt < 6000;
    if (!fg) return;
    fgEl.innerHTML = `<span>現在播的是：${esc(fg.name)}</span><a class="rt-x rt-go" href="${esc(fg.href)}">看這卷逐字幕 ›</a>`;
    fgEl.querySelector('a').onclick = () => { try { sessionStorage.setItem('xj-cont', JSON.stringify({ p: fg.p, at: Date.now(), sl: sleepAt, t: au.currentTime || 0, go: au.paused ? 0 : 1 })); } catch (e) {} };
  }
  function leaveFg() { fg = null; nxt = null; aimA = null; au.src = dlURL || URLA; try { au.load(); } catch (e) {} msSet = false; fgBar(); }
  au.addEventListener('seeked', () => { ms(); if (!au.paused) V(p => { if (Math.abs((p.getCurrentTime() || 0) - aT()) > 0.6) { p.seekTo(aT(), true); samp = null; } }); });
  au.addEventListener('ratechange', () => { if (player === ad) onRate({ data: au.playbackRate }); });
  au.addEventListener('error', () => {
    if (!loaded) return;
    if (fg) { wantPlay = false; try { au.pause(); } catch (e) {} ev(2); toast('<span>下一卷的聲音載入不成功，請檢查網路。</span>', 8000); return; }
    if (dlURL && au.src !== dlURL) { const t = aT(), go = wantPlay; au.src = dlURL; try { au.load(); } catch (e) {} pend = null; doSeek(t); if (go) ad.playVideo(); return; }
    if (!dlURL && hasC && (dlIdx()[location.pathname] || {}).a) {
      const t = aT(), go = wantPlay;
      toast('<span>這一卷已下載，改用這台裝置裡的音檔播放。</span>', 4000);
      rdDl().then(() => {
        if (!dlURL) { wantPlay = false; ev(2); toast('<span>這台裝置裡找不到這一卷的音檔，請連上網路後再按 ▶，或重新下載這一卷。</span>', 8000); return; }
        if (au.src !== dlURL) { au.src = dlURL; try { au.load(); } catch (e) {} }
        pend = null; doSeek(t); if (go) ad.playVideo();
      });
      return;
    }
    if (!dlURL && isOff()) { wantPlay = false; ev(2); toast('<span>現在沒有網路。這一卷還沒有下載到這台裝置，要連上網路才能播。</span>', 8000); return; }
    if (!on && linked && ytReady) unlink();
    else if (player === ad) { wantPlay = false; try { au.pause(); } catch (e) {} ev(2); toast('<span>音檔載入不成功，請檢查網路後再按 ▶。網路正常還是不行，可以按「收聽」改選「看影片」，用影片的聲音聽。</span>', 12000); }
  });
  function unlink() {
    const t = aT(), go = wantPlay;
    linked = false; wantPlay = false; try { au.pause(); } catch (e) {}
    player = ytP; ready = ytReady;
    if (ytReady) try { if (go) { ytP.unMute(); ytP.seekTo(t, true); ytP.playVideo(); } else { const z = ytP.getPlayerState(); ytP.seekTo(t, true); if (z !== 2) ytP.pauseVideo(); setTimeout(() => { try { if (!linked && player === ytP) ytP.unMute(); } catch (e) {} }, 600); } applyRate(); } catch (e) {}
    if (MS) try { MS.playbackState = 'none'; } catch (e) {}
    toast('<span>音檔載入不成功，先改用影片的聲音播放（這時關掉螢幕，聲音會停）。</span>', 7000);
    syncRateBtn();
  }
  A.yt = s => {
    lg('yt state ' + s);
    if (linked && on && ytReady && s === 1) { ytOwe = false; try { ytP.pauseVideo(); } catch (e) {} }
    if (!linked || on || !ytReady) return;
    const self = Date.now() - ytCmd < 1500, vis = !document.hidden && Date.now() - visAt > 2500;
    if (s === 1) {
      try { ytP.mute(); } catch (e) {}
      if (A.covOn && A.covOn()) { clearTimeout(A.cvF); A.cvF = setTimeout(() => A.cover(false), 3000); }
      const owe = ytOwe; ytOwe = false;
      if (au.paused && (owe || Date.now() - ytStop < 5000)) { V(p => p.pauseVideo()); return; }
      if (au.paused && !self && vis) ad.playVideo();
    } else if (s === 2 && !self && vis && !au.paused) {
      setTimeout(() => {
        if (nearVis()) { lg('yt pause ignored (bg)'); return; }
        let st = -1; try { st = ytP.getPlayerState(); } catch (e) {}
        if (st === 2 && !au.paused) { lg('yt pause → au pause'); wantPlay = false; au.pause(); }
      }, 700);
    }
  };
  A.ytReady = () => {
    if (A.offUI) A.offUI();
    if (!linked) { player = ytP; ready = true; try { ytP.unMute(); } catch (e) {} applyRate(); return; }
    try { if (!on) ytP.mute(); } catch (e) {}
    if (!on) { if (!au.paused) vidPlay(); else if (loaded || pend != null) vidSeek(aT()); }
    syncRateBtn();
  };
  document.addEventListener('visibilitychange', () => { visAt = Date.now(); lg('visibility ' + document.visibilityState); if (!document.hidden && fg) { fgTry = 0; fgShow(); } if (!document.hidden && linked && !on && !fg && !au.paused && A.cover) A.cover(true); if (!document.hidden) fgBar(); if (!document.hidden) setTimeout(() => { if (!au.paused && !waiting) vidPlay(); }, 400); });
  setInterval(() => {
    if (!linked || on || fg || document.hidden || !ytReady || player !== ad) { samp = null; return; }
    try {
      const st = ytP.getPlayerState(), yt = ytP.getCurrentTime() || 0, now = Date.now();
      if (!ytP.isMuted()) ytP.mute();
      const prev = samp; samp = { y: yt, at: now, ok: Math.abs(yt - aT()) < 2 };
      if (prev && now - ytCmd > 2500) {
        const el = (now - prev.at) / 1000, mv = yt - prev.y;
        if (mv < -1.5 || mv > el * Math.max(au.playbackRate || 1, 1) + 2) {
          lg('yt jump ' + prev.y.toFixed(1) + '→' + yt.toFixed(1));
          if (st === 1 && !au.paused && prev.ok && yt > 3) { doSeek(yt); return; }
        }
      }
      if (au.paused || waiting) {
        if (st === 1 && now - ytCmd > 1500 && au.paused) { if (now - ytStop < 5000) V(p => p.pauseVideo()); else ad.playVideo(); }
        return;
      }
      if (st !== 1 && st !== 3) { if (now - ytCmd > 2500) vidPlay(); return; }
      if (st !== 1) return;
      if (Math.abs(yt - aT()) > 0.6 && now - ytCmd > 4000) { vidSeek(aT() + 0.15); }
    } catch (e) {}
  }, 1000);
  const MS = navigator.mediaSession;
  let msSet = false;
  function ms() {
    if (!MS || player !== ad) return;
    try {
      if (!msSet) {
        msSet = true;
        MS.metadata = new MediaMetadata({ title: fg ? fg.name : `${D.series} ${D.volName || `第${D.vol}卷`}`, artist: '上開下心法師主講', album: '心經寶寶',
          artwork: [{ src: new URL('../icons/icon-192.png', location.href).href, sizes: '192x192', type: 'image/png' }, { src: new URL('../icons/apple-touch-icon.png', location.href).href, sizes: '180x180', type: 'image/png' }] });
        const h = (a, f) => { try { MS.setActionHandler(a, f); } catch (e) {} };
        const to = t => { if (!isFinite(t)) return; t = Math.max(0, t); jumpTo = hold = parked = null; if (player === ad) { aimA = null; au.currentTime = Math.min(au.duration || 1e9, t); } else if (ytReady) ytP.seekTo(t + off(), true); }, at = () => player === ad ? au.currentTime : ytReady ? ytP.getCurrentTime() - off() : 0;
        h('play', () => { if (ready) player.playVideo(); }); h('pause', () => { if (ready) player.pauseVideo(); });
        h('seekbackward', d => to(at() - ((d && d.seekOffset) || 10)));
        h('seekforward', d => to(at() + ((d && d.seekOffset) || 10)));
        h('seekto', d => { if (d) to(d.seekTime); });
      }
      MS.playbackState = au.paused ? 'paused' : 'playing';
      if (MS.setPositionState && metaOK()) MS.setPositionState({ duration: au.duration, playbackRate: au.playbackRate || 1, position: Math.min(au.currentTime, au.duration) });
    } catch (e) {}
  }
  const vid = document.querySelector('.vid');
  const tapL = document.createElement('button'); tapL.type = 'button'; tapL.className = 'aud-tap'; tapL.setAttribute('aria-label', '播放／暫停');
  if (vid) vid.appendChild(tapL);
  const cvEl = document.createElement('span'); cvEl.className = 'aud-cv';
  try { if (D.video) cvEl.style.backgroundImage = 'url("https://i.ytimg.com/vi/' + encodeURIComponent(D.video) + '/hqdefault.jpg")'; } catch (e) {}
  tapL.appendChild(cvEl);
  let cvT = 0;
  const cover = v => { clearTimeout(cvT); tapL.classList.toggle('cov', v); if (v) cvT = setTimeout(() => cover(false), 9000); };
  A.cover = cover; A.covOn = () => tapL.classList.contains('cov');
  tapL.onclick = e => { e.stopPropagation(); const pp = $('ppb'); if (pp) pp.click(); else ad.playVideo(); };
  const ov = document.createElement('div'); ov.className = 'aud-ov'; ov.hidden = true;
  ov.innerHTML = '<svg viewBox="0 0 24 24" width="34" height="34" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 15v-3a8 8 0 0 1 16 0v3"/><rect x="3" y="14" width="4.5" height="6.5" rx="1.5"/><rect x="16.5" y="14" width="4.5" height="6.5" rx="1.5"/></svg><p><b>只聽聲音</b><br><span class="nw">不載入影片，</span><span class="nw">比較省網路流量</span></p><button type="button" class="btn aud-bk">改回看影片</button>';
  if (vid) vid.appendChild(ov);
  ov.querySelector('.aud-bk').onclick = e => { e.stopPropagation(); set(false); };
  function set(v, quiet) {
    v = !!v;
    const was = on; on = v; store.set('xj-aud2', v ? '1' : '0');
    const tg = () => { document.body.classList.toggle('aud', v); ov.hidden = !v; };
    if (was !== v && quiet !== 'init') keepPlace(tg); else tg();
    if (was === v && quiet == null) return;
    let t = 0, go = false;
    try { if (player && quiet !== 'init') { t = player.getCurrentTime() || 0; const st = player.getPlayerState(); go = st === 1 || st === 3; } } catch (e) {}
    if (!linked) {
      linked = true;
      try { ytP.pauseVideo(); ytP.mute(); } catch (e) {}
      player = ad; ready = true; doSeek(t); if (go) ad.playVideo();
    }
    player = ad; ready = true;
    if (v) {
      if (ytP && ytReady) try { const st = ytP.getPlayerState(); if (st === 1 || st === 3 || ytOwe) { ytCmd = Date.now(); ytP.pauseVideo(); } } catch (e) {}
      wake(false); tapL.hidden = true;
    } else {
      tapL.hidden = false;
      ytLoad();
      const yr = ytRates(); if (yr && !yr.includes(rate)) { rate = yr.reduce((a, x) => Math.abs(x - rate) < Math.abs(a - rate) ? x : a, 1); store.set('xj-rate', rate); applyRate(); }
      if (!au.paused) { vidPlay(); wake(true); } else vidSeek(aT());
    }
    if (quiet !== 'init') toast(v ? '<span>已改成只聽聲音：不載入影片，比較省網路流量。換到別卷也一樣，要看影片再選「看影片」。</span>' : '<span>已改回看影片。</span>', v ? 6000 : 2500);
    syncRateBtn();
  }
  const mb = b => (b / 1048576).toFixed(b < 10485760 ? 1 : 0) + ' MB';
  const dlIdx = () => { try { return JSON.parse(store.get('xj-dl') || '{}') || {}; } catch (e) { return {}; } };
  const dlMark = v => { const o = dlIdx(); if (v) o[location.pathname] = v; else delete o[location.pathname]; store.set('xj-dl', JSON.stringify(o)); };
  const useDl = () => { if (fg || !dlURL || !loaded || !au.paused || au.src === dlURL) return; const t = aT(); au.src = dlURL; try { au.load(); } catch (e) {} pend = null; doSeek(t); };
  const setBlob = b => { if (dlURL && au.src !== dlURL) try { URL.revokeObjectURL(dlURL); } catch (e) {} dlSize = b.size; dlURL = URL.createObjectURL(b); useDl(); offUI(); };
  const ofl = document.createElement('div'); ofl.className = 'aud-ov aud-ofl'; ofl.hidden = true;
  if (vid) vid.appendChild(ofl);
  function offUI() {
    const off = isOff() && !ytReady && !on;
    ofl.hidden = !off;
    if (off) ofl.innerHTML = dlURL ? '<p><b>沒有網路</b><br>這一卷已下載，可以聽聲音、看逐字幕<br>（影片要有網路才能看）</p>' : (dlIdx()[location.pathname] ? '<p><b>沒有網路</b><br>這一卷只下載了文字，<br>聲音和影片要連上網路才能播放</p>' : '<p><b>沒有網路</b><br>這一卷沒有下載到這台裝置，<br>連上網路才能播放</p>');
  }
  addEventListener('offline', offUI);
  addEventListener('online', () => {
    offUI();
    if (!on) ytLoad();
  });
  let pill = null;
  const dlShow = () => {
    if (!dlBusy) { if (pill) pill.hidden = true; return; }
    if (!pill) {
      pill = document.createElement('div'); pill.className = 'dl-pill'; pill.setAttribute('role', 'status');
      pill.innerHTML = '<span class="dl-t"></span><i class="dl-bar"><b></b></i><button type="button" class="dl-x" aria-label="取消下載">取消</button>';
      pill.querySelector('.dl-x').onclick = e => { e.stopPropagation(); dlCancel(); };
      document.body.appendChild(pill);
    }
    pill.hidden = false;
    pill.querySelector('.dl-t').textContent = '下載這一卷 ' + (dlBusy.total ? dlBusy.pct + '%' : mb(dlBusy.got));
    pill.querySelector('.dl-bar b').style.width = (dlBusy.total ? dlBusy.pct : 0) + '%';
  };
  const dlCancel = () => { if (!dlBusy) return; dlBusy.stop = true; try { dlBusy.ac && dlBusy.ac.abort(); } catch (e) {} };
  async function savePage(c) {
    const root = new URL('../', location.href).href, seen = new Set();
    const add = u => { try { const x = new URL(u, location.href); x.hash = ''; if (x.origin !== location.origin || !x.href.startsWith(root) || /\/sw\.js$|\/__dl\//.test(x.pathname)) return; seen.add(x.href); } catch (e) {} };
    add(location.pathname);
    document.querySelectorAll('script[src],link[href]').forEach(el => add(el.src || el.href));
    try { performance.getEntriesByType('resource').forEach(r => add(r.name)); } catch (e) {}
    ['../icons/icon-192.png', '../icons/apple-touch-icon.png', '../index.html', '../'].forEach(add);
    await Promise.all([...seen].map(u => fetch(u, { credentials: 'same-origin' }).then(r => r && r.ok ? c.put(u, r) : 0).catch(() => {})));
    try {
      const ks = await c.keys(), best = {};
      ks.forEach(q => { const u = new URL(q.url), v = u.searchParams.get('v'); if (v && (!best[u.pathname] || +v > +best[u.pathname])) best[u.pathname] = v; });
      await Promise.all(ks.filter(q => { const u = new URL(q.url), v = u.searchParams.get('v'); return v && v !== best[u.pathname]; }).map(q => c.delete(q)));
    } catch (e) {}
  }
  async function dlStart() {
    if (dlBusy || dlURL) return;
    if (!hasC) { toast('<span>這個瀏覽器不能下載離線收聽，請改用 Safari 或 Chrome。</span>', 7000); return; }
    if (isOff()) { toast('<span>現在沒有網路，連上網路後再下載。</span>', 5000); return; }
    const ac = window.AbortController ? new AbortController() : null;
    dlBusy = { pct: 0, got: 0, total: 0, ac, stop: false }; dlShow();
    try { if (navigator.storage && navigator.storage.persist) navigator.storage.persist().catch(() => {}); } catch (e) {}
    try {
      try { const d = vDur(); if (d > 0) store.set(VDK, String(d)); } catch (e) {}
      const res = await fetch(URLA, { mode: 'cors', credentials: 'omit', cache: 'no-store', signal: ac ? ac.signal : undefined });
      if (!res.ok) throw new Error('http ' + res.status);
      const total = +res.headers.get('Content-Length') || 0; dlBusy.total = total;
      if (total && navigator.storage && navigator.storage.estimate) {
        let est = null; try { est = await navigator.storage.estimate(); } catch (e) {}
        if (est && est.quota && est.quota - (est.usage || 0) < total * 1.15 + 5e6) { try { ac && ac.abort(); } catch (e) {} throw Object.assign(new Error('space'), { name: 'QuotaExceededError' }); }
      }
      let blob;
      const rd = res.body && res.body.getReader ? res.body.getReader() : null;
      if (rd) {
        const parts = []; let last = 0;
        for (;;) {
          const { done, value } = await rd.read();
          if (done) break;
          if (dlBusy.stop) { try { rd.cancel(); } catch (e) {} throw Object.assign(new Error('stop'), { name: 'AbortError' }); }
          parts.push(value); dlBusy.got += value.length;
          if (total) dlBusy.pct = Math.min(99, Math.floor(dlBusy.got * 100 / total));
          if (Date.now() - last > 250) { last = Date.now(); dlShow(); }
        }
        blob = new Blob(parts, { type: 'audio/mpeg' }); parts.length = 0;
      } else blob = await res.blob();
      if (dlBusy.stop) throw Object.assign(new Error('stop'), { name: 'AbortError' });
      if (!blob.size || (total && blob.size !== total)) throw new Error('short');
      dlBusy.pct = 99; dlShow();
      const c = await caches.open(DLC);
      await c.put(DLK, new Response(blob, { headers: { 'Content-Type': 'audio/mpeg', 'Content-Length': String(blob.size) } }));
      await savePage(c);
      dlMark({ s: blob.size, t: Date.now(), n: D.series + ' 第' + D.vol + '卷', a: name });
      dlBusy = null; dlShow();
      setBlob(blob);
      toast('<span>這一卷已下載到這台裝置（' + mb(blob.size) + '），沒有網路也能聽。</span>', 7000);
    } catch (e) {
      const stop = dlBusy && dlBusy.stop;
      dlBusy = null; dlShow();
      if (stop || (e && e.name === 'AbortError')) toast('<span>已取消下載。</span>', 3000);
      else if (e && e.name === 'QuotaExceededError') toast('<span>這台裝置的空間不夠，沒辦法下載這一卷。可以先刪掉其他下載過的卷，或清出一些手機空間。</span>', 9000);
      else toast('<span>下載沒有完成，請確認網路後再試一次。</span>', 7000);
    }
  }
  async function dlDel() {
    try { const c = await caches.open(DLC); await c.delete(DLK); } catch (e) {}
    dlMark(null);
    if (au.src !== dlURL && dlURL) try { URL.revokeObjectURL(dlURL); } catch (e) {}
    dlURL = ''; dlSize = 0; offUI();
    toast('<span>已刪除這一卷的下載。</span>', 3500);
  }
  A.dlOn = () => !!dlBusy;
  A.dlHTML = () => dlBusy ? `<button role="menuitem" data-d="x" class="dl-wide">下載中 ${dlBusy.total ? dlBusy.pct + '%' : ''}・按這裡取消</button>`
    : dlURL ? `<button role="menuitem" data-d="i" class="dl-ok">已下載 ✓ ${mb(dlSize)}</button><button role="menuitem" data-d="del">刪除下載</button>`
    : `<button role="menuitem" data-d="go" class="dl-wide">下載這卷離線聽</button>`;
  A.offUI = offUI;
  A.dl = k => { if (k === 'go') dlStart(); else if (k === 'x') dlCancel(); else if (k === 'del') dlDel(); else if (k === 'i') toast('<span>這一卷已下載到這台裝置，沒有網路也能聽聲音、看逐字幕。</span>', 5000); };
  const rdDl = () => caches.open(DLC).then(c => c.match(DLK)).then(r => r ? r.blob() : null).then(b => { if (b && b.size) { setBlob(b); const e = dlIdx()[location.pathname]; if (e && e.a !== name) dlMark(Object.assign({}, e, { a: name, s: b.size })); } else { const e = dlIdx()[location.pathname]; if (e && !e.x) { const o = Object.assign({}, e, { x: 1 }); delete o.a; dlMark(o); } offUI(); } }).catch(() => offUI());
  if (hasC) requestAnimationFrame(() => setTimeout(rdDl, 500));
  else offUI();
  A.on = () => on; A.set = set;
  player = ad; ready = true; tapL.hidden = on;
  if (on) set(true, 'init');
  return A;
})();
if (!D.video) {
  document.body.classList.add('novid');
  if (D.bio) document.body.classList.add('bio');
  document.body.classList.remove('v-hide', 'v-small');
  $('vmsg').innerHTML = '這一場目前沒有影片，可以直接閱讀文字稿。';
  ['calb', 'now'].forEach(id => { if ($(id)) $(id).hidden = true; });
  const ft = document.querySelector('.ft p'); if (ft) ft.textContent = '這一場目前沒有影片。';
}
const vMsg = h => { let m = $('vmsg'); if (!m) { m = document.createElement('div'); m.id = 'vmsg'; const v = document.querySelector('.vid'); if (!v) return; v.appendChild(m); } m.className = 'vmsg vmsg-e'; m.innerHTML = h; };
const vErr = () => { if (navigator.onLine !== false) vMsg(AUD.avail ? `<span>影片現在載入不了，按 ▶ 一樣可以聽聲音。<br>也可以<a href="${esc($('ytl').href)}">到 YouTube 觀看</a></span>` : `<span>影片無法在此播放，<a href="${esc($('ytl').href)}">改到 YouTube 觀看</a></span>`); };
if (D.video) {
window.onYouTubeIframeAPIReady = () => {
  ytP = new YT.Player('yt', {
    videoId: D.video,
    playerVars: AUD.avail ? { playsinline: 1, rel: 0, modestbranding: 1, controls: 0, fs: 0, disablekb: 1, iv_load_policy: 3 } : { playsinline: 1, rel: 0, modestbranding: 1 },
    events: {
      onReady: () => { ytReady = true; if ($('vmsg')) $('vmsg').remove(); if (!AUD.avail) { ready = true; applyRate(); } else AUD.ytReady(); },
      onStateChange: e => { if (e.data === 1 && $('vmsg')) $('vmsg').remove(); if (player === ytP) onState(e); else AUD.yt(e.data); },
      onPlaybackRateChange: e => { if (player === ytP) onRate(e); },
      onError: vErr
    }
  });
  if (!AUD.avail) player = ytP;
};
}
{
{
  const BOOK = '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 6.6C10 5 7 4.5 3 5v13.2c4-.5 7 0 9 1.6 2-1.6 5-2.1 9-1.6V5c-4-.5-7 0-9 1.6z"/><path d="M12 6.6v13.2"/><path d="M6 9.3c1.3 0 2.4.2 3.4.6M6 12.8c1.3 0 2.4.2 3.4.6M18 9.3c-1.3 0-2.4.2-3.4.6M18 12.8c-1.3 0-2.4.2-3.4.6"/></svg>';
  const IC1 = '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12.6 21.5H7.2a2 2 0 0 1-2-2v-15a2 2 0 0 1 2-2h9.6a2 2 0 0 1 2 2v8.9"/><path d="M18.8 13.4c-3.7-.4-6 .9-6.2 3.6-.1 1.5 0 3 0 4.5 2.5-1.7 4.8-4.4 6.2-8.1z"/><path d="M8.6 7.5h6.8M8.6 11h4.2"/></svg>';
  const ICS = '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="5.2" y="2.5" width="13.6" height="19" rx="2"/><path d="M12 6.8v10.4M9.4 9.4 12 6.8l2.6 2.6M9.4 14.6 12 17.2l2.6-2.6"/></svg>';
  const b = document.createElement('button'); b.type = 'button'; b.className = 'btn pg-b'; b.id = 'pgb'; b.innerHTML = BOOK;
  b.setAttribute('aria-label', '翻頁模式'); b.title = '翻頁模式：像書一樣一頁一頁讀';
  ($('rateb') || $('calb')).after(b);
  const txt = $('txt'), body = $('body');
  const bk = document.createElement('div'); bk.className = 'book';
  const vp = document.createElement('div'); vp.className = 'bk-vp';
  const ft = document.createElement('div'); ft.className = 'bk-ft';
  const SV = d => `<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;
  const I_PVOL = SV('<path d="M19 4.5v7a3.5 3.5 0 0 1-3.5 3.5H6"/><path d="M10 11l-4 4 4 4"/>');
  const I_NVOL = SV('<path d="M5 4.5v7A3.5 3.5 0 0 0 8.5 15H18"/><path d="M14 11l4 4-4 4"/>');
  const I_FIRST = SV('<path d="M5.5 5v14"/><path d="M19 12H9.5"/><path d="M13.5 7.5L9 12l4.5 4.5"/>');
  const I_LAST = SV('<path d="M18.5 5v14"/><path d="M5 12h9.5"/><path d="M10.5 7.5L15 12l-4.5 4.5"/>');
  const I_PV = SV('<path d="M19 12H5.5"/><path d="M10.5 7L5.5 12l5 5"/>');
  const I_NX = SV('<path d="M5 12h13.5"/><path d="M13.5 7l5 5-5 5"/>');
  const I_DN = '<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 9l6 6 6-6"/></svg>';
  ft.innerHTML = `<a class="btn bk-vol bk-pvol" style="visibility:hidden" aria-label="上一卷" title="上一卷">${I_PVOL}</a>`
    + `<span class="bk-mid"><button type="button" class="btn bk-first" aria-label="${D.book ? '至封面' : '至首頁（第 1 頁）'}" title="${D.book ? '至封面' : '至首頁（第 1 頁）'}">${I_FIRST}</button><button type="button" class="btn bk-pv" aria-label="上一頁" title="上一頁">${I_PV}</button><button type="button" class="bk-n bk-pj" aria-haspopup="true" aria-expanded="false"><span class="bk-nt" aria-live="polite"></span>${I_DN}</button><button type="button" class="btn bk-nx" aria-label="下一頁" title="下一頁">${I_NX}</button><button type="button" class="btn bk-last" aria-label="至末頁" title="至末頁">${I_LAST}</button></span>`
    + `<a class="btn bk-vol bk-nvol" style="visibility:hidden" aria-label="下一卷" title="下一卷">${I_NVOL}</a>`;
  const pv = ft.querySelector('.bk-pv'), nx = ft.querySelector('.bk-nx'), num = ft.querySelector('.bk-nt'), pjb = ft.querySelector('.bk-pj'), fb = ft.querySelector('.bk-first'), lb2 = ft.querySelector('.bk-last');
  const pvol = ft.querySelector('.bk-pvol'), nvol = ft.querySelector('.bk-nvol');
  onVols = () => {
    for (const [el, v, lab] of [[pvol, prevVol, '上一卷'], [nvol, nextVol, '下一卷']]) {
      if (!v) continue; el.href = v.href; el.style.visibility = ''; el.title = `${lab}：${v.name}`; el.setAttribute('aria-label', `${lab}：${v.name}`);
    }
  };
  onVols();
  let pp = store.get('xj-pp') === '2' ? 2 : 1;
  let on = false, per = 1, P = 22, G = 44, pw = 300, IW = 300, H = 400, step = 344, cols = 1, spreads = 1, s = 0;
  let pool = null, poolT = 0, anim = null, animEnd = null, sig = '', rq = 0, curA = null;
  const show = () => {
    b.setAttribute('aria-pressed', pageOn ? 'true' : 'false'); document.body.classList.toggle('pg-on', pageOn);
    const k = !pageOn ? 0 : pp === 2 && (!on || per === 2) ? 2 : 1, nm = ['不翻頁', '翻頁・一頁', '翻頁・兩頁'][k];
    if (b.dataset.k === String(k)) return; b.dataset.k = k;
    b.innerHTML = [ICS, IC1, BOOK][k]; b.setAttribute('aria-label', '閱讀方式：' + nm); b.title = '閱讀方式：' + nm;
  };
  const want = () => pageOn && !calOn();
  const xL = (r, b0) => isVt() ? b0.right - r.right : r.left - b0.left, xR = (r, b0) => isVt() ? b0.right - r.left : r.right - b0.left, sg = () => isVt() ? 1 : -1;
  const colOf = el => { if (D.book) { const L = el.getClientRects(), b0 = body.getBoundingClientRect(); for (const r of L) if (r.bottom > b0.top + 3) return cN(r.left - b0.left); return -9; } const r = el.getClientRects()[0] || el.getBoundingClientRect(), b0 = body.getBoundingClientRect(); return Math.max(0, Math.floor((xL(r, b0) + 2) / (pw + G))); };
  const first = () => {
    if (!segs.length) return null;
    const c0 = s * per; if (D.book) { const b0 = body.getBoundingClientRect(); for (let k = A; k <= Z; k++) { if (EL[k]._c !== D.book) continue; for (const g of EL[k].querySelectorAll('.seg')) { const r = g.getClientRects()[0]; if (!r || r.top < b0.top - 3) continue; if (cN(r.left - b0.left) >= per) { k = Z + 1; break; } return { i: +g.dataset.i, el: g }; } } return refT && refT.c === D.book && segs[refT.i] ? { i: refT.i, el: segs[refT.i] } : null; } let lo = 0, hi = segs.length - 1, r = -1;
    while (lo <= hi) { const m = (lo + hi) >> 1; if (!segs[m].getClientRects().length) { lo = m + 1; continue; } if (colOf(segs[m]) >= c0) { r = m; hi = m - 1; } else lo = m + 1; }
    return r < 0 ? null : { i: r, el: segs[r] };
  };
  const textPos = (el, k) => {
    const w = document.createTreeWalker(el, NodeFilter.SHOW_TEXT); let n;
    while ((n = w.nextNode())) { if (k < n.length) return [n, k]; k -= n.length; }
    return null;
  };
  const colOfK = (el, k) => {
    const p = textPos(el, k); if (!p) return -1;
    try { const r = document.createRange(); r.setStart(p[0], p[1]); r.setEnd(p[0], Math.min(p[0].length, p[1] + 1)); const q = r.getClientRects()[0]; if (!q) return -1; return Math.max(0, Math.floor((xL(q, body.getBoundingClientRect()) + 2) / (pw + G))); } catch (e) { return -1; }
  };
  const posTop = () => {
    if (!segs.length) return null;
    const c0 = s * per; let lo = 0, hi = segs.length - 1, r = -1;
    while (lo <= hi) { const m = (lo + hi) >> 1; if (!segs[m].getClientRects().length) { hi = m - 1; continue; } if (colOf(segs[m]) < c0) { r = m; lo = m + 1; } else hi = m - 1; }
    if (r >= 0) {
      const el = segs[r]; let a = 0, b = el.textContent.length - 1, k = -1;
      while (a <= b) { const m = (a + b) >> 1, c = colOfK(el, m); if (c >= c0) { k = m; b = m - 1; } else a = m + 1; }
      if (k >= 0) return { i: r, o: k };
    }
    for (let j = r + 1; j < segs.length; j++) if (segs[j].getClientRects().length) return { i: j, o: 0 };
    return r >= 0 ? { i: r, o: 0 } : null;
  };
  const colBest = cs => { const n = {}; let bp = -1, bc = -1; for (const [i, o] of cs) { const c = segs[i] && segs[i].isConnected ? colOfK(segs[i], o) : -1; if (c < 0) continue; const g = Math.floor(c / per); n[g] = (n[g] || 0) + 1; if (n[g] > (n[bp] || 0)) { bp = g; bc = g * per; } } return bc; };
  const colOfPos = p => p && p.cs ? colBest(p.cs) : p && p.start ? 0 : p && segs[p.i] && segs[p.i].isConnected ? (p.o > 0 ? colOfK(segs[p.i], p.o) : colOf(segs[p.i])) : -1;
  let curP = null;
  const START = { i: 0, o: 0, start: true };
  let pin = null, pinC = 0;
  let lk = 1;
  const metrics = () => { const cs = getComputedStyle(body), fs = parseFloat(cs.fontSize) || 20, l = parseFloat(cs.lineHeight); return { fs, lh: l ? Math.round(l / (on ? lk : 1) * 4) / 4 : fs * 1.95, ff: cs.fontFamily }; };
  const place = () => {
    if (D.book) return placeB();
    body.style.transform = `translate3d(${sg() * s * step}px,0,0)`;
    const a = s * per + 1, z = Math.min(cols, a + per - 1);
    num.innerHTML = (z > a ? `${a}–${z}` : `${a}`) + ` / ${cols}<span class="bk-pu"> 頁</span>`;
    pjb.setAttribute('aria-label', `第 ${z > a ? `${a}–${z}` : a} 頁，共 ${cols} 頁。點一下可以跳頁或看目錄`); pjb.title = '跳頁・目錄';
    if (!pj.hidden) pjFill();
    pv.disabled = s <= 0 && !(D.book && D.pv); fb.disabled = s <= 0; lb2.disabled = s >= spreads - 1; nx.disabled = false; nx.classList.toggle('end', s >= spreads - 1 && !(D.book && D.nx));
    nx.setAttribute('aria-label', s >= spreads - 1 ? (D.book && D.nx ? '下一頁' : D.bio ? '已經是最後一頁' : '這一卷讀完了') : '下一頁');
    curA = first(); curP = s === 0 ? START : posTop();
    posToast(); nudgeImg();
  };
  const nudgeImg = () => {
    const ims = body.querySelectorAll('.dx img'); if (!ims.length) return;
    requestAnimationFrame(() => { ims.forEach(im => { if (Math.floor(colOf(im) / per) === s) im.style.opacity = '.995'; }); requestAnimationFrame(() => ims.forEach(im => { im.style.opacity = ''; })); });
  };
  const align = () => { const dy = bk.getBoundingClientRect().top - stick() - 8; if (Math.abs(dy) > 2) window.scrollTo(0, Math.max(0, scrollY + dy)); };
  const dropPool = () => { clearTimeout(poolT); if (pool) { if (pool.A) pool.A.remove(); pool.leaf.remove(); } pool = null; };
  let vhW = 0, vhM = 0, vhA = 0;
  const VH = () => { const h = innerHeight; if (innerWidth !== vhW || !vhM) { if (vhM) { vhA = Date.now(); [300, 900, 1800].forEach(t => setTimeout(sched, t)); } vhW = innerWidth; vhM = h; } else if (Date.now() - vhA < 2500 || h > vhM * 1.25 || (h < vhM && vhM - h < vhM * .2)) vhM = h; return vhM; };
  let EL = [], A = 0, Z = -1, refT = null, nxT = null, ldA = 0, ldZ = 0, tkT = 0, pgB = 0, metricsF = 20, lhF = 40, bst = [], pvT = null, hst = null; const sp = document.createElement('div'); sp.className = 'bk-sp'; sp.setAttribute('aria-hidden', 'true'); const cv = document.createElement('div'); cv.className = 'bk-cv';
  const has = e => e.getClientRects().length > 0, cN = x => Math.max(0, Math.floor((x + 2) / (pw + G)));
  const KW = 'h3,.hk,.jl,.sg0', kw = e => e.matches(KW) || e.matches('.enote') && !!e.nextElementSibling && e.nextElementSibling.matches('.tw');
  const rcs = e => { const L = e.getClientRects(), r = L[0]; if (L.length !== 1) return L; const b = body.getBoundingClientRect(); if (r.width <= pw + G && r.bottom <= b.top + H + 8) return L; const q = document.createRange(); q.selectNodeContents(e); const M = [...q.getClientRects()].filter(x => x.width > .3 && x.width <= pw + 4 && x.height > 1); return M.length ? M : L; };
  const posE = e => { const r = rcs(e)[0]; if (!r) return null; const b0 = body.getBoundingClientRect(); return [cN(r.left - b0.left), r.top - b0.top]; };
  const endE = e => { const L = rcs(e), r = L[L.length - 1]; if (!r) return null; const b0 = body.getBoundingClientRect(); return [cN(r.left - b0.left), r.bottom - b0.top]; };
  const rst = e => { e.classList.remove('bk-m0'); if (e._mt) { e.style.marginTop = ''; e._mt = 0; } };
  const dsp = (a, b, v) => { for (let k = Math.max(0, a); k <= b && k < EL.length; k++) { const e = EL[k]; if (v === e.classList.contains('fz')) e.classList.toggle('fz', !v); if (!v) rst(e); } };
  const setSp = h => { sp.style.height = h + 'px'; sp.style.display = h ? '' : 'none'; };
  const cpc = () => Math.max(40, pw / metricsF * H / Math.max(20, lhF) * .82);
  const wtE = e => e._w || (e._w = e.matches('.tw,.tbw,.dx') || e.querySelector('.tw,.dx') ? 260 : e.textContent.length + 26);
  const cnt = () => { let k = Z, q = null; while (k >= A && !(q = endE(EL[k]))) k--; cols = q ? q[0] + 1 : 1; };
  const more = w => { for (let t = 0; t < 9 && cols < w && Z < EL.length - 1; t++) { let q = (w - cols + .3) * cpc(), z = Z; while (z < EL.length - 1 && q > 0) q -= wtE(EL[++z]); while (z < EL.length - 1 && kw(EL[z])) z++; dsp(Z + 1, z, true); Z = z; cnt(); } return cols >= w; };
  const kid = e => { while (e && e.parentNode !== body) e = e.parentNode; return e; };
  const rK = (g, o) => { const p = textPos(g, o); if (!p) return null; const x = document.createRange(); x.setStart(p[0], p[1]); x.setEnd(p[0], Math.min(p[0].length, p[1] + 1)); const L = x.getClientRects(); for (const r of L) if (r.width > .3) return r; return L[0] || null; };
  const segO = e => [...e.querySelectorAll('.seg')];
  const fixR = p => { if (p.g || !p.el) return p; const c = p.el._c, a = EL.indexOf(p.el); let g = null; for (let k = a; k < EL.length && EL[k]._c === c && !g; k++) g = EL[k].querySelector('.seg'); for (let k = a - 1; k >= 0 && EL[k]._c === c && !g; k--) { const L = segO(EL[k]); g = L[L.length - 1]; } p.c = c; p.i = g ? +g.dataset.i : 0; p.o = 0; p.g = g; return p; };
  const atCol = c0 => {
    let lo = A, hi = Z, r = -1; while (lo <= hi) { const m0 = (lo + hi) >> 1; let m = m0, q = null; while (m <= hi && !(q = endE(EL[m]))) m++; if (!q) { hi = m0 - 1; continue; } if (q[0] >= c0) { r = m; hi = m0 - 1; } else lo = m + 1; }
    if (r < 0) return null; const el = EL[r], S = segO(el), b0 = body.getBoundingClientRect(), n0 = () => fixR({ el });
    if (posE(el)[0] >= c0) return n0();
    for (const g of S) { const q = endE(g); if (!q || q[0] < c0) continue; let a = 0, b = g.textContent.length - 1, z = -1; while (a <= b) { const m = (a + b) >> 1, x = rK(g, m); if (x && cN(x.left - b0.left) >= c0) { z = m; b = m - 1; } else a = m + 1; } if (z >= 0) return { c: el._c, i: +g.dataset.i, o: z, g, el, mid: 1 }; }
    return r === A ? r < EL.length - 1 ? fixR({ el: EL[r + 1] }) : null : n0();
  };
  const same = (a, b) => !!a && !!b && a.el === b.el && !!a.mid === !!b.mid && (!a.mid || a.i === b.i && Math.abs(a.o - b.o) < 2);
  const aft = (a, b) => { const x = EL.indexOf(a.el), y = EL.indexOf(b.el); return x !== y ? x > y : !a.mid ? false : !b.mid ? true : a.i !== b.i ? a.i > b.i : a.o > b.o + 1; };
  const flowB = (p, h) => {
    const k = EL.indexOf(p.el); if (k < 0) return false; dsp(A, k - 1, false); if (k > A) dsp(k, k, true); if (A >= 0 && EL[A]) rst(EL[A]); const z0 = Z; if (k > Z || k < A) { dsp(A, Z, false); Z = k - 1; } A = k; setSp(h || 0); const e = EL[A]; rst(e); e.classList.add('bk-m0'); dsp(A, A, true); if (Z < A) Z = A;
    if (p.mid) { const lh = parseFloat(getComputedStyle(p.g.closest('h3,p') || e).lineHeight) || lhF; let m = -hY(e, p.g, p.o, lh); e.classList.remove('bk-m0'); e._mt = 1; for (let t = 0; t < 3; t++) { e.style.marginTop = m + 'px'; const r = rK(p.g, p.o), d = r ? r.top - body.getBoundingClientRect().top - (h || 0) - (lh - r.height) / 2 : 0; if (Math.abs(d) < .3) break; m -= d; } }
    cnt(); more(2 * per + 1); if (z0 > Z) cnt(); let z = Z; while (z > A) { const q = posE(EL[z]); if (q && q[0] <= 3 * per) break; z--; } if (z < Z - 2) { dsp(z + 1, Z, false); Z = z; cnt(); }
    return true;
  };
  const hoB = () => { if (!hst || !hst.isConnected) { hst = document.createElement('div'); hst.className = 'bk-body bk-ho ' + (body.className || ''); hst.setAttribute('aria-hidden', 'true'); vp.append(hst); } hst.className = body.className + ' bk-ho'; return hst; };
  const cln = e => { const c = e.cloneNode(true); c.classList.remove('fz', 'bk-m0'); c.style.marginTop = ''; return c; };
  const hY = (e, g, o, lh) => { const h = hoB(), c = cln(e); h.textContent = ''; c.style.margin = '0'; h.append(c); const r = rK(c.querySelector(`.seg[data-i="${g.dataset.i}"]`), o), y = r.top - c.getBoundingClientRect().top - (lh - r.height) / 2; h.textContent = ''; return y; };
  const lines = p => { const R = document.createRange(); R.selectNodeContents(p); const L = []; for (const r of [...R.getClientRects()].filter(r => r.width > .5 && r.height > 4).sort((a, b) => a.top + a.bottom - b.top - b.bottom)) { const l = L[L.length - 1], m = (r.top + r.bottom) / 2; if (l && m - l[2] < lhF * .4) continue; L.push([r.top, r.height, m]); } return L; };
  const upB = E => {
    const h = hoB(); h.textContent = ''; const k1 = EL.indexOf(E.el), last = E.mid ? k1 : k1 - 1; if (last < 0) return null; let k = last + 1, q = (per + .6) * cpc() * 1.25 + (E.mid ? E.el.textContent.length : 0); const C = []; const add = () => { k--; q -= wtE(EL[k]); const c = cln(EL[k]); C.unshift([c, k]); h.prepend(c); }; while (k > 0 && q > 0) add(); if (!C.length) return null; const far = () => C[C.length - 1][0].getBoundingClientRect().bottom - C[0][0].getBoundingClientRect().top - (E.mid ? E.el.offsetHeight : 0); for (let t = 0; t < 30 && k > 0 && (kw(EL[k]) || kw(EL[k - 1]) || far() < per * H * 1.3); t++) add();
    const lhc = lhF, B = []; let end = 0;
    for (const [c, k] of C) { const b = c.getBoundingClientRect(); if (!b.height && !c.matches('.sg0')) continue; const S = c.matches('p') ? [c] : c.matches('.hk') && (b.height > H || E.mid && EL[k] === E.el) ? [...c.children] : [], n0 = B.length; for (const s of S) { const lh = parseFloat(getComputedStyle(s).lineHeight) || lhc, st = s.getBoundingClientRect().top; lines(s).forEach((l, i) => B.push({ k, c, j: B.length - n0, y: B.length === n0 ? b.top : i ? l[2] - lh / 2 : st, m: l[2], b: b.bottom })); } if (B.length === n0) B.push({ k, c, j: 0, y: b.top, m: 0, b: b.bottom }); }
    const find = (b, ex) => { if (!b.j) return { el: EL[b.k], mid: 0 }; for (const g of b.c.querySelectorAll('.seg')) { const n = g.textContent.length; let a = 0, z = n - 1, o = -1; const w = ex || b.m; while (a <= z) { const m = (a + z) >> 1, r = rK(g, m); if (r && (r.top + r.bottom) / 2 > w - 6) { o = m; z = m - 1; } else a = m + 1; } if (o >= 0) { const G = EL[b.k].querySelector(`.seg[data-i="${g.dataset.i}"]`); return { el: EL[b.k], c: EL[b.k]._c, i: +g.dataset.i, o, g: G, mid: 1 }; } } return { el: EL[b.k], mid: 0 }; };
    let n = B.length; if (E.mid) { const c = C[C.length - 1][0], g = c.querySelector(`.seg[data-i="${E.i}"]`), r = rK(g, E.o), m = (r.top + r.bottom) / 2; n = B.findIndex(b => b.c === c && b.j && b.m > m - 6); if (n < 0) n = B.length; }
    const ok = j => { const b = B[j]; if (b.j) return true; const p = B[j - 1]; return !p || !kw(p.c); };
    let e = n; const P = []; for (let t = 0; t < per; t++) { const bot = e < B.length && B[e].j ? B[e].y : e > 0 ? B[e - 1].b : 0; let j = e - 1; while (j > 0 && bot - B[j - 1].y <= H - .8) j--; while (j < e - 1 && !ok(j)) j++; if (j < 0) break; P.push(j); e = j; if (!j) break; }
    if (!P.length) { h.textContent = ''; return null; } const R = [], j = P[P.length - 1]; for (let d = 0; d < 7 && j + d < n; d++) if (ok(j + d)) R.push(find(B[j + d])); if (!R.length) R.push(find(B[j])); h.textContent = ''; return { R, first: j === 0 && B[0].k === 0 && EL[0]._c === 1 };
  };
  const prevOf = E => {
    const u = upB(E); if (!u) return null; for (const p of u.R) { flowB(p, 0); const n = atCol(per); if (!n || same(n, E)) return { p: fixR(p), cut: n ? null : E }; if (aft(n, E)) return { p: fixR(p), cut: E }; if (u.first) return { p: fixR(p), cut: null }; }
    return { p: fixR(u.R[0]), cut: null };
  };
  const cutB = () => { cv.remove(); const E = refT && refT.cut; if (!E || !E.el.isConnected) return; const lh = E.mid ? parseFloat(getComputedStyle(E.g.closest('h3,p') || E.el).lineHeight) || lhF : 0, b0 = body.getBoundingClientRect(), r = E.mid ? rK(E.g, E.o) : E.el.getClientRects()[0]; if (!r) return; const c = cN(r.left - b0.left); if (c >= per) return; const y = r.top - b0.top - (E.mid ? (lh - r.height) / 2 : 0); cv.innerHTML = ''; for (let k = c; k < per; k++) { const d = document.createElement('i'), t = k === c ? Math.max(0, y) : 0; d.dataset.k = k; d.style.cssText = `left:${k * (pw + G) - 2}px;top:${t}px;width:${pw + 4}px;height:${H - t}px`; cv.append(d); } body.append(cv); nxT = E; };
  const last = () => WIN[WIN.length - 1] === LASTP;
  const okF = () => cols > per || Z >= EL.length - 1 && last();
  const addE = (r, front) => { const c = r.D.book; PT[c] = r; r.els.forEach(e => e.classList.add('fz')); if (front) { sp.after(...r.els); WIN.unshift(c); A += r.els.length; Z += r.els.length; } else { EL[EL.length - 1].after(...r.els); WIN.push(c); } EL = WIN.flatMap(c => PT[c].els); };
  const ldP = front => { const c = front ? pvC(WIN[0]) : nxC(WIN[WIN.length - 1]); if (c < FIRSTP || c > LASTP) return Promise.resolve(false); return getPart(c).then(r => r && on ? ttReady(c, H, pw).then(() => { if (!on) return false; if (WIN.includes(c)) return true; if (front ? WIN[0] !== nxC(c) : WIN[WIN.length - 1] !== pvC(c)) return false; addE(r, front); return true; }) : false); };
  const show1 = (p, cut) => { cv.remove(); flowB(p, 0); refT = p; p.cut = cut || null; nxT = atCol(per); if (cut) cutB(); };
  const wtS = (a, b) => { let q = 0; for (let k = Math.max(0, a); k <= b && k < EL.length; k++) q += wtE(EL[k]); return q; };
  const tick = () => {
    if (!on || !D.book || calOn()) return; if (anim) return tend(200); if (!pgB) return; const L = 5 * per * cpc();
    if (!ldZ && !last() && wtS(Z + 1, Math.min(EL.length - 1, Z + 60)) < L) { ldZ = 1; ldP(0).then(ok => { ldZ = 0; if (ok) { if (on && !nxT) { const q = refT; show1(q, q.cut); btn(); dropPool(); } tend(60); } }); return tend(700); }
    if (!ldA && WIN[0] > FIRSTP && wtS(A - 60, A - 1) < L) { ldA = 1; ldP(1).then(ok => { ldA = 0; if (ok) { pvT = null; tend(60); } }); return tend(700); }
    if (WIN.length > 3) { const h = refT ? refT.c : D.book, c = WIN[WIN.length - 1] > h + 1 && EL[Z]._c < WIN[WIN.length - 1] ? WIN.pop() : WIN[0] < h - 1 && EL[A]._c > WIN[0] ? WIN.shift() : 0; if (c) { const n = c < h ? PT[c].els.length : 0; PT[c].els.forEach(e => e.remove()); A -= n; Z -= n; EL = WIN.flatMap(c => PT[c].els); } freeP(); }
    build(); prep(); if (!pvT && !bst.length && refT && (A > 0 || refT.mid) && (WIN[0] === FIRSTP || wtS(A - 60, A - 1) >= 1.4 * per * cpc())) { const q = refT, r = prevOf(q); show1(q, q.cut); pvT = r; if (joF) joF(1); }
  };
  const tend = ms => { clearTimeout(tkT); tkT = setTimeout(tick, ms || 260); };
  const pgOf = q => { if (!q) return 0; if (!q.mid && q.el && q.el.dataset.p) return +q.el.dataset.p; if (!q.mid && q.el && q.el.matches('h3,.hk:not(.ttl)')) { let k = EL.indexOf(q.el); while (k >= 0 && k < EL.length - 1 && EL[k]._c === q.c && EL[k].matches('h3,.jl,.sg0')) k++; const g = k >= 0 && EL[k]._c === q.c && !EL[k].dataset.p && (EL[k].matches('.hk') ? EL[k].querySelector('p .seg') : EL[k].querySelector('.seg')); if (g) q = { c: q.c, i: +g.dataset.i, o: 0 }; } const L = PT[q.c] && PT[q.c].D.pg || []; let p = L.length ? L[0][2] : 0; for (const [i, o, n] of L) { if (i < q.i || i === q.i && o <= q.o) p = n; else break; } return p; };
  const btn = () => { const e = !!nxT || !last(), h = A > 0 || WIN[0] > FIRSTP || !!(refT && refT.mid); pv.disabled = fb.disabled = !h; lb2.disabled = !e; nx.classList.toggle('end', !e); nx.setAttribute('aria-label', e ? '下一頁' : '已經是最後一頁'); };
  const placeB = () => {
    body.style.transform = 'translate3d(0,0,0)'; if (refT) rdp(refT.c); if (refT && refT.c === FIRSTP) body.querySelectorAll('.dxt img[loading]').forEach(i => { i.loading = 'eager'; i.removeAttribute('loading'); }); const p = pgOf(refT); num.innerHTML = `${p ? `第${p}頁` : '卷首'}<span class="bk-pt">/198</span>`; pjb.setAttribute('aria-label', `${p ? `書上第 ${p} 頁` : '卷首'}，全書 198 頁。點一下可以跳頁或看目錄`); pjb.title = '跳頁・目錄'; btn();
    curA = null; curP = refT ? { i: refT.i, o: refT.o } : START; posToast(); nudgeImg(); tend();
  };
  const refOf = (c, i, o) => { const P = PT[c], g = P.segs[Math.min(i, P.segs.length - 1)] || P.segs[0]; let el = kid(g); if (!el) return null; if (o < 0) { let n = o; for (let k = EL.indexOf(el) + 1; k < EL.length && EL[k]._c === c; k++) if (EL[k].matches('.tk,.tw') && !++n) return fixR({ el: EL[k] }); o = 0; } const mid = o > 0 || el.querySelector('.seg') !== g; if (mid) return { c, i: +g.dataset.i, o: o || 0, g, el, mid: 1 }; let a = EL.indexOf(el); while (a > 0 && EL[a - 1]._c === c && EL[a - 1].matches(KW)) a--; return { c, i: +g.dataset.i, o: 0, g, el: EL[a], mid: 0 }; };
  const reB = (q, ex) => {
    if (joF) joF(0); pvT = null; bst = []; let p = q && (q.el && q.el.isConnected && !q.mid ? { ...q } : refOf(q.c, q.i, q.o)); if (!p) p = refOf(WIN[0], 0, 0);
    if (p.mid && !ex) { const t = { el: p.el, c: p.c, i: p.i, o: 0, mid: 0 }; fixR(t); let a = EL.indexOf(t.el); while (a > 0 && EL[a - 1]._c === p.c && EL[a - 1].matches(KW)) t.el = EL[--a]; show1(t); for (let k = 0; k < 40 && nxT && !aft(nxT, p); k++) { if (same(nxT, p)) { bst.push(refT); show1(fixR(nxT)); break; } bst.push(refT); show1(fixR(nxT)); } p = refT; } else show1(p);
    placeB(); if (joF) joF(1); dropPool();
  };
  const savB = () => { const q = refT; if (!q || playing()) return; use(q.c); const i = head[q.i] ?? q.i; if (!q.i && !q.o) savePos(0); else savePos(q.i, q.o); if (i > 0) saveLast(i, true); };
  const flipB = (d, f) => {
    build(); const { A: a, B: b, C: c, leaf } = pool, ok = !reduced && !!leaf.animate, w = pw + 2 * P; if (!ok) { f(); if (joF) joF(1); placeB(); dropPool(); align(); savB(); return; }
    let kf, k2 = 0; if (per === 2) { if (d > 0) { fill(a, 0); a.style.transform = 'translate3d(0,0,0)'; fill(b, 1); leaf.style.transformOrigin = 'left center'; const x = `translate3d(${w}px,0,0)`; kf = [{ transform: x + ' rotateY(0deg)' }, { transform: x + ' rotateY(-180deg)' }]; } else { fill(a, 1); a.style.transform = `translate3d(${w}px,0,0)`; fill(b, 0); leaf.style.transformOrigin = 'right center'; kf = [{ transform: 'translate3d(0,0,0) rotateY(0deg)' }, { transform: 'translate3d(0,0,0) rotateY(180deg)' }]; k2 = 1; } a.classList.add('show'); }
    else { leaf.style.transformOrigin = 'left center'; if (d > 0) { fill(b, 0); kf = [{ transform: 'rotateY(0deg)', opacity: 1 }, { transform: 'rotateY(-118deg)', opacity: 0 }]; } else { fill(a, 0); a.style.transform = 'translate3d(0,0,0)'; a.classList.add('show'); kf = [{ transform: 'rotateY(-118deg)', opacity: 0 }, { transform: 'rotateY(0deg)', opacity: 1 }]; } }
    f(); if (joF) joF(1); body.style.transform = 'translate3d(0,0,0)'; if (per === 2) fill(c, k2, 1); else if (d < 0) fill(b, 0, 1);
    leaf.classList.add('show', d > 0 ? 'fwd' : 'bwd'); leaf.classList.remove(d > 0 ? 'bwd' : 'fwd'); const an = leaf.animate(kf, { duration: per === 2 ? 620 : 440, easing: 'cubic-bezier(.4,.1,.3,1)' });
    anim = an; animEnd = () => { leaf.classList.remove('show'); a.classList.remove('show'); a._k = b._k = -1; if (c) c._k = -1; }; an.onfinish = () => { if (anim !== an) return; const g = animEnd; anim = null; animEnd = null; g(); }; placeB(); align(); savB();
  };
  const turnB = async d => {
    if (anim) cancelAnim(); pin = null;
    if (d > 0) {
      for (let t = 0; t < 4 && !nxT; t++) { if (last() && Z >= EL.length - 1) return toast('<span>已經是最後一頁了。</span>', 4000); if (Z >= EL.length - 1) { const k = EL.length; if (!await ldP(0)) return offl(); if (!on) return; const q = refT; show1(q, q.cut); const e = EL.slice(k, k + 4).map(posE).find(x => x); if (e && e[0] < per) { placeB(); dropPool(); return; } continue; } const q = refT; show1(q, q.cut); }
      if (!nxT) return; hideToast(); const q = refT, n = fixR(nxT); flipB(1, () => { const b = bst; show1(n); bst = b.concat(q).slice(-60); pvT = null; }); return;
    }
    let r = bst.length ? { p: bst[bst.length - 1], cut: bst[bst.length - 1].cut, st: 1 } : null;
    if (!r && !(A > 0 || refT.mid) || !r && !pvT && WIN[0] > FIRSTP && wtS(A - 60, A - 1) < 1.4 * per * cpc()) { if (WIN[0] > FIRSTP) { if (!await ldP(1)) return offl(); if (!on) return; } else if (!(A > 0 || refT.mid)) { align(); return; } }
    hideToast(); flipB(-1, () => { const q = refT; if (!r) r = pvT || prevOf(q); if (!r) return; const b = bst; show1(r.p, r.cut); bst = r.st ? b.slice(0, -1) : []; pvT = null; });
  };
  const openB = (c, i, o, w) => {
    if (!WIN.includes(c)) { if (c === nxC(WIN[WIN.length - 1])) addE(PT[c], 0); else if (c === pvC(WIN[0])) addE(PT[c], 1); else { dsp(A, Z, false); winSet(c); PT[c].els.forEach(e => e.classList.add('fz')); EL = PT[c].els.slice(); body.prepend(sp); A = 0; Z = -1; } }
    use(c); cancelAnim(); pin = null; ttFit(body, H, pw); kxF(EL, H, pw); reB(w.ref || { c, i, o: o || 0 }, w.top); align(); if (!reduced && vp.animate) vp.animate([{ opacity: .25 }, { opacity: 1 }], { duration: 260, easing: 'ease-out' });
    if (w.mark !== false) window.xjBook.go(i); savB(); freeP();
  };
  const fill = (f, col, nw) => {
    if (!f || !f._c || f._k === col && !nw) return; f._k = col; f._c.textContent = ''; let r = -1; for (let k = A; k <= Z; k++) { const q = endE(EL[k]); if (q && q[0] >= col) { r = k; break; } } if (r < 0) return; const [k0, y0] = posE(EL[r]);
    if (y0 > .4) { const d = document.createElement('div'); d.className = 'bk-sp'; d.style.height = y0 + 'px'; f._c.append(d); }
    for (let j = r; j <= Z; j++) { const q = posE(EL[j]); if (!q) continue; if (q[0] > col) break; const c = EL[j].cloneNode(true); if (j === r) { c.classList.add('bk-m0'); if (y0 < -.4) { c.classList.remove('bk-m0'); c.style.marginTop = y0 + 'px'; } } if (c.matches('p') && EL[j].querySelector('.seg.cur')) c.classList.add('fcx'); [c, ...c.querySelectorAll('[id],.cur,[tabindex]')].forEach(e => { e.removeAttribute('id'); e.removeAttribute('tabindex'); e.classList.remove('cur', 'cur-s', 'cur-e'); }); f._c.append(c); }
    if (cv.parentNode === body && col < per) { const i = cv.querySelector(`[data-k="${col}"]`); if (i) { const c = document.createElement('div'); c.className = 'bk-cv'; const x = i.cloneNode(); x.style.left = ((col - k0) * (pw + G) - 2) + 'px'; c.append(x); f._c.append(c); } }
    f._c.style.transform = `translate3d(${-(col - k0) * (pw + G)}px,0,0)`;
  };
  const prep = () => { if (!pool || anim) return; const { A: a, B: b } = pool; if (per === 1) fill(b, 0); else { fill(a, 0); fill(b, 1); } };
  const layout = () => {
    const { fs, lh, ff } = metrics(); metricsF = fs; lhF = lh;
    P = Math.round(Math.max(14, Math.min(34, fs * 1.15)));
    if (innerWidth < 600 || innerHeight < 541) P = Math.round(Math.max(12, Math.min(20, fs * 0.8)));
    { const r0 = innerHeight - stick() - 8 - (ft.offsetHeight || 48) - 10; if (r0 - 2 * P < lh * 6) P = Math.max(8, Math.min(P, Math.floor((r0 - lh * 4) / 2))); }
    if (joF) joF(0); G = 2 * P;
    bk.style.setProperty('--bkp', P + 'px');
    const inner = Math.max(120, bk.clientWidth - 2 * P);
    per = pp === 2 && !isVt() && inner >= 2 * 16 * fs + G ? 2 : 1; show();
    pw = per === 2 ? Math.floor((inner - G) / 2) : Math.floor(inner);
    IW = per * pw + (per - 1) * G; step = IW + G;
    const vh = VH(), stk = stick(), ftH = ft.offsetHeight || 48, room = vh - stk - 8 - ftH - 10;
    const avail = room - 2 * P;
    let n = Math.max(3, Math.floor(avail / lh)), k = (avail - 1) / (n * lh);
    if (avail >= 4 * lh) { const k2 = (avail - 1) / ((n + 1) * lh); if (k2 >= 0.95) { n++; k = k2; } }
    k = Math.max(0.9, Math.min(1.12, k)); lk = k;
    bk.style.setProperty('--lk', k.toFixed(4));
    H = Math.ceil(n * lh * k) + 1; if (D.book) { const l = parseFloat(getComputedStyle(body).lineHeight) || 0; if (l > 10 && Math.abs(l / (lh * k) - 1) < .03) H = Math.ceil(n * l) + 1; }
    bk.style.setProperty('--bkpy', (P + Math.max(0, Math.floor((avail - H) / 2))) + 'px');
    bk.style.setProperty('--pw', pw + 'px'); bk.style.setProperty('--iw', IW + 'px'); bk.style.setProperty('--bh', H + 'px'); bk.style.setProperty('--g', G + 'px');
    if (VT) { const ps = body.querySelectorAll('.poem'); ps.forEach(p => p.classList.remove('big')); fixVt(); if (isVt()) { const big = [...ps].filter(p => p.offsetHeight > H), hw = big.map(p => { const h = p.querySelector('h3'); return h ? h.offsetWidth + (parseFloat(getComputedStyle(h).marginLeft) || 0) : 0; }); big.forEach((p, i) => { p.style.setProperty('--hw', hw[i] + 'px'); p.classList.add('big'); }); fixVt(); } }
    { const h = !isVt(); body.querySelectorAll('.poem').forEach(p => p.classList.toggle('tall', h && [...p.getClientRects()].reduce((a, r) => a + r.height, 0) > H)); }
    if (D.book) { ttFit(body, H, pw); kxF(EL, H, pw); }
    bk.classList.toggle('noind', pw < 20 * fs);
    bk.classList.toggle('two', per === 2);
    if (D.book) { num.style.minWidth = ''; num.innerHTML = '第888頁<span class="bk-pt">/198</span>'; num.style.minWidth = num.offsetWidth + 'px'; sig = [bk.clientWidth, stk, vh, fs, lh, ff, pp].join('|'); dropPool(); return; }
    const b0 = body.getBoundingClientRect(), last = segs.length ? segs[segs.length - 1] : body.lastElementChild;
    let ext = body.scrollWidth;
    if (last) { const rs = last.getClientRects(); if (rs.length) ext = Math.max(ext, xR(rs[rs.length - 1], b0)); }
    cols = Math.max(1, Math.round((ext + G) / (pw + G)));
    spreads = Math.ceil(cols / per);
    { const m = String(cols).replace(/\d/g, '8'); num.style.minWidth = ''; num.innerHTML = (per === 2 ? `${m}–${m}` : m) + ` / ${cols}<span class="bk-pu"> 頁</span>`; num.style.minWidth = num.offsetWidth + 'px'; }
    sig = [bk.clientWidth, stk, vh, fs, lh, ff, pp].join('|');
    if (joF) joF(1); dropPool(); poolT = setTimeout(build, 500);
  };
  const mkFace = withText => {
    const f = document.createElement('div'); f.className = 'bk-face'; f.setAttribute('aria-hidden', 'true'); f.inert = true;
    if (withText) {
      const k = document.createElement('div'); k.className = 'bk-clip';
      const c = D.book ? document.createElement('div') : body.cloneNode(true); if (D.book) c.className = body.className; c.removeAttribute('id'); c.style.transform = '';
      c.querySelectorAll('[id]').forEach(e => e.removeAttribute('id'));
      c.querySelectorAll('.cur,[tabindex]').forEach(e => { e.classList.remove('cur', 'cur-s', 'cur-e'); e.removeAttribute('tabindex'); });
      k.append(c); f.append(k); f._c = c;
    }
    return f;
  };
  const build = () => {
    if (pool || !on) return; clearTimeout(poolT);
    const A = per === 2 ? mkFace(true) : null, B = mkFace(true), C = mkFace(per === 2), leaf = document.createElement('div');
    leaf.className = 'bk-leaf'; B.classList.add('bk-front'); C.classList.add('bk-back'); leaf.append(B, C);
    if (A) bk.append(A); bk.append(leaf);
    if (D.book) { let A2 = A; if (!A2) { A2 = mkFace(true); bk.append(A2); } pool = { A: A2, B, C, leaf }; [A2, B, C].forEach(f => { f._k = -1; }); return; } const b0 = body.getBoundingClientRect(), cw = pw + G, cl = r => Math.max(0, Math.floor((xL(r, b0) + 2) / cw));
    const rng = [...body.children].map(e => { const rs = e.getClientRects(); if (!rs.length) return null; let lo = 1e9, hi = -1; for (const r of rs) { lo = Math.min(lo, cl(r)); hi = Math.max(hi, Math.floor((xR(r, b0) - 2) / cw)); } return [lo, Math.max(lo, hi)]; });
    pool = { A, B, C, leaf, rng };
  };
  const setCol = (f, col) => {
    if (D.book) return fill(f, col);
    if (!f._c) return; f._c.style.transform = `translate3d(${sg() * col * (pw + G)}px,0,0)`;
    const rng = pool && pool.rng, ch = f._c.children; if (!rng) return;
    (f._v || []).forEach(k => { if (ch[k]) ch[k].classList.remove('fv'); });
    const v = []; rng.forEach((r, k) => { if (r && r[0] <= col && r[1] >= col && ch[k]) { ch[k].classList.add('fv'); v.push(k); } });
    f._v = v; f._c.classList.add('fvon');
  };
  const cancelAnim = () => { if (!anim) return; const a = anim, f = animEnd; anim = null; animEnd = null; try { a.cancel(); } catch (e) {} f(); };
  const syncFx = () => {
    if (D.book || !pool || !document.body.classList.contains('fcs')) return;
    const src = body.querySelectorAll('p,.gl');
    [pool.A, pool.B, pool.C].forEach(f => { if (f && f._c) f._c.querySelectorAll('p,.gl').forEach((e, k) => e.classList.toggle('fcx', !!(src[k] && src[k].querySelector('.seg.cur')))); });
  };
  const flip = (from, d) => {
    build(); const { A, B, C, leaf } = pool; if (!leaf.animate) return false; syncFx();
    const sp = pw + 2 * P; let kf, defer = false;
    if (per === 2) {
      const L = from * 2, R = L + 1;
      if (d > 0) { setCol(A, L); A.style.transform = 'translate3d(0,0,0)'; setCol(B, R); setCol(C, R + 1); leaf.style.transformOrigin = 'left center';
        const x = `translate3d(${sp}px,0,0)`; kf = [{ transform: x + ' rotateY(0deg)' }, { transform: x + ' rotateY(-180deg)' }]; }
      else { setCol(A, R); A.style.transform = `translate3d(${sp}px,0,0)`; setCol(B, L); setCol(C, L - 1); leaf.style.transformOrigin = 'right center';
        kf = [{ transform: 'translate3d(0,0,0) rotateY(0deg)' }, { transform: 'translate3d(0,0,0) rotateY(180deg)' }]; }
      A.classList.add('show');
    } else {
      leaf.style.transformOrigin = 'left center';
      if (d > 0) { setCol(B, from); kf = [{ transform: 'rotateY(0deg)', opacity: 1 }, { transform: 'rotateY(-118deg)', opacity: 0 }]; }
      else { setCol(B, from - 1); defer = true; kf = [{ transform: 'rotateY(-118deg)', opacity: 0 }, { transform: 'rotateY(0deg)', opacity: 1 }]; }
    }
    leaf.classList.add('show', d > 0 ? 'fwd' : 'bwd'); leaf.classList.remove(d > 0 ? 'bwd' : 'fwd');
    const a = leaf.animate(kf, { duration: per === 2 ? 620 : 440, easing: 'cubic-bezier(.4,.1,.3,1)' });
    anim = a; animEnd = () => { leaf.classList.remove('show'); if (A) A.classList.remove('show'); if (defer) { place(); if (D.book) savB(); } };
    a.onfinish = () => { if (anim !== a) return; const f = animEnd; anim = null; animEnd = null; f(); };
    return defer;
  };
  const startIdx = () => {
    const a = first();
    if (a) for (let j = a.i; j < segs.length; j++) {
      if ((head[j] ?? j) !== j || !segs[j].getClientRects().length) continue;
      if (Math.floor(colOf(segs[j]) / per) !== s) break;
      return j;
    }
    const p = posTop(); return p ? (head[p.i] ?? p.i) : 0;
  };
  const moved = () => {};
  const afterTurn = () => {
    if (playing()) return;
    if (s === 0) { savePos(0); return; }
    const p = curP || posTop(); if (!p) return; const i = head[p.i] ?? p.i; savePos(p.i, p.o); if (i > 0) saveLast(i, true);
  };
  const go = (n, how, keep) => {
    if (!on) return; if (!keep) pin = null; n = Math.max(0, Math.min(spreads - 1, n));
    cancelAnim();
    if (n === s) { place(); align(); return; }
    const from = s, d = n > from ? 1 : -1; s = n;
    const defer = how === 'flip' && !reduced && Math.abs(n - from) === 1 ? flip(from, d) : false;
    if (!defer) place();
    if (how === 'fade' && !reduced && vp.animate) vp.animate([{ opacity: .25 }, { opacity: 1 }], { duration: 260, easing: 'ease-out' });
    align(); if (!D.book) afterTurn(); else if (!defer && !keep) savB();
  };
  let tbz = 0; const turn = d => {
    if (!on) return; QAW.off(); lastUser = Date.now(); if (D.book) { if (tbz) return; tbz = 1; const f = () => { tbz = 0; }; return void turnB(d).then(f, f); }
    if (d > 0 && s >= spreads - 1) {
      if (nextVol) { nvol.classList.remove('pulse'); void nvol.offsetWidth; nvol.classList.add('pulse'); }
      toast(`<span>${D.bio ? '已經是最後一頁了。' : nextVol ? '這一卷讀完了。要繼續讀，請按右下角的「下一卷」鍵。' : '這一卷讀完了，這是這個系列的最後一卷。'}</span>`, 6000);
      return;
    }
    if (d < 0 && s <= 0) { align(); return; }
    hideToast(); go(s + d, 'flip'); moved();
  };
  const relayout = a => {
    if (!on) return; cancelAnim(); if (D.book) { const q = pin ? { c: pinC, i: pin.i, o: pin.o || 0 } : refT; layout(); reB(q, !pin); align(); return; }
    const p = a ? null : (pin || curP);
    a = a || (curA && curA.el.isConnected ? curA : null) || first(); layout();
    const n = p ? colOfPos(p) : -1;
    s = n >= 0 ? Math.min(spreads - 1, Math.floor(n / per)) : a ? Math.min(spreads - 1, Math.floor(colOf(a.el) / per)) : Math.min(s, spreads - 1);
    place(); if (n >= 0 && p !== pin) curP = p;
    align();
  };
  const enable = () => {
    const a = topSeg(), aC = D.book; body.style.display = '';
    if (D.book) { EL = WIN.flatMap(c => PT[c].els); EL.forEach(e => e.classList.add('fz')); body.prepend(sp); A = 0; Z = -1; }
    body.before(bk); vp.append(body); bk.append(vp); bk.after(ft);
    body.classList.add('bk-body'); on = true; document.body.classList.add('bk-on');
    if (D.book) { layout(); reB({ c: aC, i: a ? a.i : 0, o: 0 }, 1); align(); if (!pgB) { const go = () => (document.fonts && document.fonts.ready || Promise.resolve()).then(() => setTimeout(() => { pgB = 1; tend(1); }, 700)); if (document.readyState === 'complete') go(); else addEventListener('load', go); } return; }
    layout(); s = a && a.i > 0 ? Math.min(spreads - 1, Math.floor(colOf(a.el) / per)) : 0; place(); align();
  };
  const disable = () => {
    const a = D.book ? refT && { i: refT.i, el: refT.o || !refT.el ? refT.g : refT.el } : (curA && curA.el.isConnected) ? curA : first(), rf = D.book && refT && refT.mid ? { c: refT.c, i: refT.i, o: refT.o } : null; cancelAnim(); if (D.book) { clearTimeout(tkT); if (joF) joF(0); dsp(0, EL.length - 1, 0); EL.forEach(e => e.classList.remove('fz')); sp.remove(); midH(); } dropPool(); on = false; curA = null; curP = null; pin = null;
    pjClose(); bk.before(body); bk.remove(); ft.remove(); body.classList.remove('bk-body'); body.style.transform = '';
    document.body.classList.remove('bk-on');
    if (a && a.el) window.scrollTo(0, Math.max(0, scrollY + (rf && WIN.includes(rf.c) ? at(rf.c, () => yOf(rf.i, rf.o)) : a.el.getBoundingClientRect().top) - stick() - 12)); ancR = 0; ancW = document.documentElement.clientWidth; ancSet(); if (D.book) { if (joF) joF(1); scTend(300); }
  };
  const sync = () => { const w = want(); if (w && !on) enable(); else if (!w && on) disable(); syncRateBtn(); };
  const sched = () => { if (!on || rq) return; rq = requestAnimationFrame(() => { rq = 0; if (!on) return; const { fs, lh, ff } = metrics(); if ([bk.clientWidth, stick(), VH(), fs, lh, ff, pp].join('|') !== sig) relayout(); else if (Date.now() - vhA < 2500) align(); }); };
  book = {
    active: () => on,
    first,
    inView: el => on && Math.floor(colOf(el) / per) === s,
    show: (el, force) => { if (!on || !el) return; if (D.book && !(has(el) && colOf(el) >= 0 && colOf(el) < per)) { const c = cEl(el); if (WIN.includes(c)) { reB({ c, i: +el.dataset.i, o: 0 }); align(); savB(); } return; } const n = Math.floor(colOf(el) / per); if (n === s) { if (force) align(); return; } go(n, Math.abs(n - s) === 1 ? 'flip' : 'fade'); },
    open: openB, jump: (...a) => jumpB(...a), here: () => refT && { c: refT.c, i: refT.i, o: refT.o, p: pgOf(refT), j: pjj && pjj[1] === refT ? pjj[0] : -1 }, page: () => pgOf(refT), ref: () => refT, relayout, fresh: () => { if (!on) return; dropPool(); if (D.book) return tend(150); poolT = setTimeout(build, 150); },
    go: n => go(n, 'fade'),
    top: () => on ? ((curA && curA.el.isConnected) ? curA : first()) : null,
    pos: () => on ? D.book ? refT && use(refT.c, 1) || (refT ? { i: refT.i, o: refT.o } : { i: 0, o: 0 }) : (s === 0 ? { i: 0, o: 0 } : (curP || posTop())) : null,
    startIdx,
    showPos: p => { if (!on) return false; if (D.book) { reB({ c: D.book, i: p.i, o: p.o }, 1); align(); return true; } const n = colOfPos(p); if (n < 0) return false; go(Math.floor(n / per), 'none'); return true; },
    pin: p => { if (!on) return false; if (D.book && segs[p.i]) { const c = has(segs[p.i]) ? colOfPos(p) : -1; if (c < 0 || c >= per) reB({ c: D.book, i: p.i, o: p.o || 0 }); pin = p; pinC = D.book; return true; } const n = colOfPos(p); if (n < 0) return false; pin = p; pinC = D.book || 0; go(Math.floor(n / per), 'none', true); return true; },
  };
  b.setAttribute('aria-haspopup', 'true'); b.setAttribute('aria-expanded', 'false');
  const PGS = [['off', '不翻頁', '往下滑著讀', ICS], ['1', '翻頁・一頁', '一次看一頁，點兩側或左右滑翻頁', IC1], ['2', '翻頁・兩頁', '像書本左右兩頁，點兩側或左右滑翻頁', BOOK]];
  const pm = document.createElement('div'); pm.className = 'thm laym pgm'; pm.hidden = true; pm.setAttribute('role', 'menu'); pm.setAttribute('aria-label', '閱讀方式');
  document.body.appendChild(pm);
  const fits2 = () => { if (isVt()) return false; const { fs } = metrics(), w = (on ? bk.clientWidth : txt.clientWidth) - 2 * P; return w >= 2 * 16 * fs + 2 * P; };
  const pclose = () => { pm.hidden = true; b.setAttribute('aria-expanded', 'false'); };
  const cur0 = () => !pageOn ? 'off' : String(pp);
  b.onclick = e => {
    e.stopPropagation();
    if (!pm.hidden) return pclose();
    if (!fits2()) { const was = pageOn; pmSet(was ? 'off' : String(pp), true); return; }
    pm._bd = () => {
    const f2 = fits2(), c0 = cur0() === '2' && !f2 ? '1' : cur0();
    pm.innerHTML = '<p class="thm-tt">閱讀方式</p>' + PGS.filter(([k]) => k !== '2' || f2).map(([k, n, d, ic]) => `<button role="menuitemradio" data-p="${k}" aria-checked="${k === c0}">${ic}<span>${n}<small>${d}</small></span></button>`).join('');
    };
    pm._bd(); pm.hidden = false; b.setAttribute('aria-expanded', 'true');
    mP(b, pm);
  };
  const pmSet = (k, quick) => {
    const was = pageOn;
    if (k === 'off') pageOn = false; else { pageOn = true; pp = +k; store.set('xj-pp', k); }
    store.set('xj-page', pageOn ? '1' : '0'); show(); sync(); if (on) relayout();
    if (quick) return toast(pageOn ? '<span>已切換：翻頁・一頁。點右邊或往左滑翻下一頁；再按一下這個鍵回到不翻頁。</span>' : '<span>已切換：不翻頁，往下滑著讀。再按一下這個鍵回到翻頁。</span>', 3500);
    if (pageOn && !was) toast('<span>翻頁模式：像書一樣一頁一頁讀。點右邊或往左滑翻下一頁，點左邊或往右滑翻上一頁。點書頁正中間可以收起或叫出工具列。' + (D.video ? '想聽講經，按進度條旁的 ▶ 鍵，會從這一頁第一句開始播，講到下一頁會自動翻過去。' : '') + '</span>', 7000);
  };
  pm.onclick = e => {
    const c = e.target.closest('[data-p]'); if (!c) return;
    pclose(); pmSet(c.dataset.p);
  };
  addEventListener('scroll', () => { if (!pm.hidden && usrScr()) pclose(); }, { passive: true });
  addEventListener('keydown', e => { if (e.key === 'Escape' && !pm.hidden) { pclose(); b.focus(); } });
  const jump = (n, msg) => {
    if (!on) return; n = Math.max(0, Math.min(spreads - 1, n)); if (n === s) return; lastUser = Date.now();
    const a = first(), from = s * per + 1; go(n, 'fade'); moved();
    toast(`<span>${msg}</span><button type="button" class="rt-x" id="bkback">回到第 ${from} 頁</button>`, 8000);
    $('bkback').onclick = () => { toastEl.hidden = true; lastUser = Date.now(); if (a && on) { go(Math.floor(colOf(a.el) / per), 'fade'); moved(); } };
  };
  document.addEventListener('click', e => {
    const a = on && e.target.closest && e.target.closest('a.fn,a.fnb'); if (!a) return;
    const back = a.classList.contains('fnb'), m = back ? document.querySelector(`a.fn[href="#n${a.dataset.k}"]`) : null, t = back ? m : document.getElementById((a.getAttribute('href') || '').slice(1)); if (!t) return;
    e.preventDefault(); e.stopPropagation();
    if (back) { hideToast(); lastUser = Date.now(); go(Math.floor(colOf(t) / per), 'fade'); moved(); fnHit(t.closest('.seg') || t); }
    else jump(Math.floor(colOf(t) / per), '已到附註');
  }, true);
  const pj = document.createElement('div'); pj.className = 'thm pjm'; pj.hidden = true; pj.setAttribute('role', 'dialog'); pj.setAttribute('aria-label', '跳頁和目錄');
  document.body.appendChild(pj);
  let pjv = 1, pjj = null, pjT = [];
  const pjSec = n => { let k = -1; pjT.forEach(([, , p], j) => { if (p <= n) k = j; }); return k; };
  const pjShow = () => {
    const r = pj.querySelector('.pj-s'); if (!r) return;
    r.value = pjv; r.style.setProperty('--p', (cols > 1 ? (pjv - 1) / (cols - 1) * 100 : 0) + '%');
    const k = pjSec(pjv), here = Math.floor((pjv - 1) / per) === s;
    pj.querySelector('.pj-n').textContent = `第 ${pjv} 頁`;
    pj.querySelector('.pj-c').textContent = `共 ${cols} 頁` + (k >= 0 ? `・${pjT[k][1]}` : '');
    pj.querySelector('.pj-go').disabled = here;
    pj.querySelector('.pj-m').disabled = pjv <= 1; pj.querySelector('.pj-p').disabled = pjv >= cols;
  };
  const pjFill = () => {
    pjT = []; try { pjT = toc.map(([id, l]) => [$(id), l]).filter(([e]) => e && e.getClientRects().length).map(([e, l]) => [e, l, colOf(e) + 1]); } catch (e) {}
    const now = s * per + 1, k = pjSec(now + per - 1);
    pjv = now;
    pj.innerHTML = `<p class="thm-tt">跳到第幾頁</p><div class="pj-v"><span class="pj-t"><b class="pj-n"></b><small class="pj-c"></small></span><button type="button" class="pj-go">跳過去</button></div>`
      + `<div class="pj-r"><button type="button" class="pj-m" aria-label="前一頁">−</button><input type="range" class="pj-s" min="1" max="${cols}" step="1" value="${now}" aria-label="頁數"><button type="button" class="pj-p" aria-label="後一頁">＋</button></div>`
      + (pjT.length ? `<p class="thm-tt pj-h">目錄</p><div class="pj-l">${pjT.map(([, l, p, v], j) => `<button type="button" data-j="${j}"${v === 2 ? ' class="pj-2"' : ''}${j === k ? ' aria-current="true"' : ''}><span>${esc(l)}</span><small>第 ${p} 頁</small></button>`).join('')}</div>` : '');
    pjShow();
  };
  const jumpB = (c, i, o, msg, mark, j) => {
    const q = refT, p = pgOf(q); lastUser = Date.now(); toast(`<span>${msg}</span><button type="button" class="rt-x" id="bkback">回到${p ? `第 ${p} 頁` : '卷首'}</button>`, 8000); const bb = $('bkback');
    bb.onclick = () => { toastEl.hidden = true; if (q && on) openAt(q.c, q.i, q.o, { top: 1, mark: false }); };
    return openAt(c, i, o, { mark, top: 1, push: c !== D.book }).then(r => { if (r && j >= 0) pjj = [j, refT]; return r; });
  };
  const pjClose = () => { pj.hidden = true; pjb.setAttribute('aria-expanded', 'false'); };
  const pjPlace = () => {
    const w = pj.offsetWidth, r = b.getBoundingClientRect();
    if (!r.height) {
      const f = ft.getBoundingClientRect(), top = Math.max(8, stick() + 6);
      pj.style.left = Math.max(8, Math.min(innerWidth - w - 8, f.left + f.width / 2 - w / 2)) + 'px';
      pj.style.maxHeight = ''; pj.style.overflowY = '';
      const h = Math.min(pj.offsetHeight, f.top - 6 - top); if (h < pj.offsetHeight) { pj.style.maxHeight = h + 'px'; pj.style.overflowY = 'auto'; }
      pj.style.top = (f.top - 6 - h) + 'px';
    } else {
      const t = (b.closest('.bar') || b).getBoundingClientRect();
      pj.style.left = mX(t.left + t.width / 2 - w / 2, w) + 'px';
      mY(b, pj);
    }
    const f = ft.getBoundingClientRect(), m = pj.getBoundingClientRect();
    if (f.top > m.top + 120 && m.bottom > f.top - 6 && m.right > f.left && m.left < f.right) { pj.style.maxHeight = (f.top - 6 - m.top) + 'px'; pj.style.overflowY = 'auto'; }
    const c = pj.querySelector('.pj-l [aria-current]');
    if (c && pj.scrollHeight > pj.clientHeight) pj.scrollTop = Math.max(0, c.offsetTop - pj.clientHeight / 2);
  };
  pj._mY = pjPlace; pj._bt = () => b.getBoundingClientRect().top + ft.getBoundingClientRect().top; pj._re = (rot, end) => { pjFill(); pjPlace(); const m = pj.getBoundingClientRect(); if (end) if (!on || m.height < 60 || m.top < -1 || m.bottom > innerHeight + 1) pjClose(); };
  pjb.onclick = e => {
    e.stopPropagation();
    if (D.book) return window.xjBook.pt.show(pjb);
    if (!pj.hidden) return pjClose();
    document.querySelectorAll('.thm:not([hidden])').forEach(m => { if (m !== pj) m.hidden = true; });
    document.querySelectorAll('[aria-haspopup][aria-expanded="true"]').forEach(x => x.setAttribute('aria-expanded', 'false'));
    pjFill(); pj.hidden = false; pjb.setAttribute('aria-expanded', 'true'); pjPlace();
  };
  pj.addEventListener('input', e => { if (!e.target.classList.contains('pj-s')) return; pjv = Math.max(1, Math.min(cols, +e.target.value || 1)); pjShow(); });
  pj.addEventListener('click', e => {
    const t = e.target.closest('button'); if (!t) return;
    if (t.classList.contains('pj-m') || t.classList.contains('pj-p')) { pjv = Math.max(1, Math.min(cols, pjv + (t.classList.contains('pj-p') ? 1 : -1))); pjShow(); return; }
    if (t.classList.contains('pj-go')) { pjClose(); jump(Math.floor((pjv - 1) / per), `已到第 ${pjv} 頁`); return; }
    if (t.dataset.j != null) { const it = pjT[+t.dataset.j]; if (!it) return; pjClose(); jump(Math.floor(colOf(it[0]) / per), `已到${it[1]}`); }
  });
  pj.addEventListener('keydown', e => { if (e.key === 'Enter' && e.target.classList.contains('pj-s')) { e.preventDefault(); pj.querySelector('.pj-go').click(); } });
  addEventListener('keydown', e => { if (e.key === 'Escape' && !pj.hidden) { pjClose(); pjb.focus(); } });
  addEventListener('resize', () => { if (!pj.hidden) pjClose(); });
  fb.onclick = () => D.book ? jumpB(FIRSTP, 0, 0, '已到封面', false) : jump(0, '已到第 1 頁');
  lb2.onclick = () => D.book ? jumpB(LASTP, 1e6, 0, '已到最後一頁', false) : jump(spreads - 1, '已到最後一頁');
  pv.onclick = () => turn(-1); nx.onclick = () => turn(1);
  let swT = 0;
  txt.addEventListener('click', e => {
    if (!on || e.button || !bk.contains(e.target)) return;
    if (e.target.closest('a,button,input,textarea,select,summary,label')) return;
    const sel = getSelection && getSelection(); if (sel && !sel.isCollapsed && String(sel).trim()) return;
    if (Date.now() - swT < 450) { e.preventDefault(); e.stopPropagation(); return; }
    if (dtOn && e.target.closest('.seg')) return;
    e.preventDefault(); e.stopPropagation();
    const ae = document.activeElement; if (ae && ae !== document.body && bk.contains(ae)) ae.blur();
    const r = bk.getBoundingClientRect(), x = (e.clientX - r.left) / r.width;
    if (x > 0.35 && x < 0.65 && window.__imm) { window.__imm(!isImm()); return; }
    turn(x < 0.35 ? -1 : 1);
  }, true);
  let tx = 0, ty = 0, tt = 0;
  bk.addEventListener('touchstart', e => { if (e.touches.length !== 1) { tt = 0; return; } tx = e.touches[0].clientX; ty = e.touches[0].clientY; tt = Date.now(); }, { passive: true });
  bk.addEventListener('touchend', e => {
    if (!on || !tt || !e.changedTouches.length) return; const dx = e.changedTouches[0].clientX - tx, dy = e.changedTouches[0].clientY - ty; tt = 0;
    if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy) * 1.4) { swT = Date.now(); turn(dx < 0 ? 1 : -1); }
  }, { passive: true });
  let wAcc = 0, wLock = 0, wLast = 0;
  bk.addEventListener('wheel', e => {
    if (!on || e.ctrlKey) return; e.preventDefault();
    const now = Date.now(), v = Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : e.deltaY;
    if (now - wLast > 250) wAcc = 0; wLast = now;
    if (now < wLock) return;
    wAcc += v; if (Math.abs(wAcc) > 45) { turn(wAcc > 0 ? 1 : -1); wAcc = 0; wLock = now + 550; }
  }, { passive: false });
  vp.addEventListener('scroll', () => { vp.scrollLeft = 0; vp.scrollTop = 0; });
  addEventListener('keydown', e => {
    if (!on || e.altKey || e.ctrlKey || e.metaKey || (e.key !== 'PageDown' && e.key !== 'PageUp')) return;
    const t = e.target; if (t && (t.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName))) return;
    e.preventDefault(); turn(e.key === 'PageDown' ? 1 : -1);
  });
  addEventListener('resize', sched);
  new ResizeObserver(sched).observe(side); new ResizeObserver(sched).observe(txt);
  new MutationObserver(() => { sync(); sched(); }).observe(document.body, { attributes: true, attributeFilter: ['class'] });
  new MutationObserver(sched).observe(document.documentElement, { attributes: true, attributeFilter: ['style', 'class', 'data-font'] });
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(() => { if (on) relayout(); });
  if (D.book && pageOn) (() => {
    const key = () => [innerWidth, document.body.classList.contains('lay-top'), document.body.classList.contains('v-hide')].join('|'), k0 = key(); let r = []; try { r = JSON.parse(store.get('xj-stk')) || []; } catch (e) {}
    const h = r[0] === k0 ? r[1] : innerWidth < 560 && phoneW() ? 121 : 0;
    if (h && stick()) { side.style.minHeight = h + 'px'; const g = side.getBoundingClientRect().height - h; if (g > 0) side.style.minHeight = (h - g) + 'px'; }
    document.addEventListener('DOMContentLoaded', () => { side.style.minHeight = ''; requestAnimationFrame(() => setTimeout(() => { if (stick() && key() === k0) store.set('xj-stk', JSON.stringify([k0, Math.round(side.getBoundingClientRect().height * 100) / 100])); }, 300)); });
  })();
  show(); sync(); body.style.display = '';
  if (pageOn && store.get('xj-page') === null && !store.get('xj-pg-tip') && !calOn()) { store.set('xj-pg-tip', '1'); setTimeout(() => toast('<span>現在是翻頁模式：點右邊或往左滑翻下一頁，點左邊或往右滑翻上一頁。' + (D.video ? '想聽講經，按進度條旁的 ▶ 鍵，會從這一頁第一句開始播。' : '') + '想上下捲動，可按閱讀方式鍵改成「不翻頁」。</span>', 8000), 900); }
}
{
  const BMK = 'xj-bm';
  const NC = [['gold', '金色'], ['amber', '琥珀'], ['pink', '粉紅'], ['green', '竹綠'], ['teal', '湖水綠'], ['blue', '天藍'], ['lav', '柔和紫']];
  const ncOk = c => NC.some(x => x[0] === c) ? c : 'gold';
  let nc = 'gold';
  const ICON = '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 14.6V2.6M7.8 6.8 12 2.6l4.2 4.2"/><path d="M8.6 9.6H6.6a1.6 1.6 0 0 0-1.6 1.6v8.6a1.6 1.6 0 0 0 1.6 1.6h10.8a1.6 1.6 0 0 0 1.6-1.6v-8.6a1.6 1.6 0 0 0-1.6-1.6h-2"/></svg>';
  const XK = { u: 'xj-ul', n: 'xj-nt' };
  const rd = k => { try { const o = JSON.parse(store.get(k) || '{}'); return o && typeof o === 'object' && !Array.isArray(o) ? o : {}; } catch (e) { return {}; } };
  const all = () => rd(BMK);
  const txt = h => { const t = group(h).map(k => segs[k].textContent).join('') || (D.alt || {})[h] || ''; return D.book ? t.split('\n')[0] : flat(t); };
  const snip = (s, n) => s.length > n ? s.slice(0, n) + '…' : s;
  const fix = b => {
    const n = +b.i, h = Number.isInteger(n) ? head[n] ?? n : -1;
    if (segs[h] && (!b.s || txt(h).startsWith(b.s.slice(0, 8)))) return h;
    if (b.s) {
      const q = b.s.slice(0, 8), c = Math.min(Math.max(h, 0), segs.length - 1), ok = j => j >= 0 && j < segs.length && (head[j] === undefined || head[j] === j) && txt(j).startsWith(q);
      for (let d = 0; d < segs.length; d++) { if (ok(c - d)) return c - d; if (ok(c + d)) return c + d; }
    }
    return segs[h] ? h : -1;
  };
  const mineOf = k => { const a = rd(k)[PAGE]; return Array.isArray(a) ? a.filter(b => b && typeof b === 'object').map(b => ({ ...b, s: typeof b.s === 'string' ? b.s : '', n: typeof b.n === 'string' ? b.n : '' })) : []; };
  const listOf = k => mineOf(k).map(b => ({ ...b, i: fix(b) })).filter(b => Number.isInteger(b.i) && b.i >= 0).sort((a, b) => a.i - b.i);
  const mine = () => mineOf(BMK), list = () => listOf(BMK), xList = k => listOf(XK[k]);
  const bkP = (c, i) => { let p = 19; try { window.xjBook.pt.T.forEach((t, k) => { if (t[0] < c || t[0] === c && (t[1] < i || t[1] === i && !t[2])) p = Math.max(p, k + 1); }); } catch (e) {} return p; };
  const rowsOf = (L, X, U) => { const M = new Map(), put = (x, o) => M.set(x.i, { ...(M.get(x.i) || { i: x.i, t: x.t }), ...o, c: ncOk(x.c) }); U.forEach(x => put(x, { u: 1 })); X.forEach(x => put(x, { n: x.n })); L.forEach(x => put(x, x.n ? { b: 1, n: x.n } : { b: 1 })); return [...M.values()].sort((a, b) => a.i - b.i); };
  const rowsAll = () => {
    if (!D.book) return rowsOf(list(), xList('n'), xList('u')).map(x => ({ ...x, t: txt(x.i) }));
    const O = [BMK, XK.n, XK.u].map(rd), ks = [...new Set(O.flatMap(o => Object.keys(o)))].map(k => /^yaoshi\/(\d\d)\.html$/.exec(k)).filter(Boolean).sort((a, b) => a[1] - b[1]), raw = a => (Array.isArray(a) ? a : []).filter(b => b && typeof b === 'object' && Number.isInteger(+b.i)).map(b => ({ ...b, i: +b.i, t: String(b.s || ''), n: String(b.n || '') }));
    return ks.flatMap(m => { const c = +m[1] || FIRSTP; return (c === D.book ? rowsOf(list(), xList('n'), xList('u')).map(x => ({ ...x, t: txt(x.i) })) : rowsOf(...O.map(o => raw(o[m[0]])))).map(x => ({ ...x, k: c })); });
  };
  const save = L => {
    const o = all();
    if (L.length) o[PAGE] = L.map(b => ({ i: b.i, s: txt(b.i).slice(0, 200), v: D.segVer || 0, n: b.n || '', ...(b.c && b.c !== 'gold' ? { c: b.c } : {}), at: b.at || Date.now(), name: D.book ? `《心經要釋》第${bkP(D.book, b.i)}頁` : `${D.series || ''} ${D.volName || `第${D.vol || ''}卷`}` }));
    else delete o[PAGE];
    const ok = store.set(BMK, JSON.stringify(o)); marks(ok ? L : null);
    try { dispatchEvent(new Event('xj-cs-soon')); } catch (e) {}
    if (L.length) keep();
    return ok;
  };
  const keep = () => { try { if (navigator.storage && navigator.storage.persist) navigator.storage.persisted().then(p => p || navigator.storage.persist()).catch(() => {}); } catch (e) {} };
  const xSave = (k, L) => {
    const o = rd(XK[k]);
    if (L.length) o[PAGE] = L.map(b => ({ i: b.i, s: txt(b.i).slice(0, 60), v: D.segVer || 0, ...(b.n ? { n: b.n } : {}), ...(b.c && b.c !== 'gold' ? { c: b.c } : {}), at: b.at || Date.now() })); else delete o[PAGE];
    const ok = store.set(XK[k], JSON.stringify(o)); marks();
    try { dispatchEvent(new Event('xj-cs-soon')); } catch (e) {}
    if (L.length) keep();
    return ok;
  };
  const ulHas = i => xList('u').some(b => b.i === i);
  const ulSet = (i, on, c) => { const L = xList('u').filter(b => b.i !== i); if (on) L.push({ i, c, at: Date.now() }); return xSave('u', L); };
  const colOf = i => { for (const L of [list(), xList('n'), xList('u')]) { const b = L.find(x => x.i === i); if (b) return ncOk(b.c); } return ''; };
  const colSet = (i, c) => { let ok = true; const L = list(), m = L.find(x => x.i === i); if (m) { m.c = c; ok = save(L); } ['n', 'u'].forEach(k => { const X = xList(k), x = X.find(y => y.i === i); if (x) { x.c = c; ok = xSave(k, X) && ok; } }); return ok; };
  const noteOf = i => { const m = list().find(b => b.i === i); if (m && m.n) return { n: m.n, c: ncOk(m.c) }; const x = xList('n').find(b => b.i === i); return x ? { n: x.n, c: ncOk(x.c) } : null; };
  const noteSet = (i, n, c) => { const L = list(), m = L.find(b => b.i === i); if (m) { m.n = n; m.c = c; return save(L); } const X = xList('n').filter(b => b.i !== i); if (n) X.push({ i, n, c, at: Date.now() }); return xSave('n', X); };
  const bmSet = (i, on, c) => {
    const L = list(), m = L.find(b => b.i === i), X = xList('n'), x = X.find(b => b.i === i), Y = X.filter(b => b.i !== i);
    if (on && !m) { L.push({ i, n: x ? x.n : '', c, at: Date.now() }); return save(L) && (!x || xSave('n', Y)); }
    if (!on && m) return (!m.n || xSave('n', [...Y, { i, n: m.n, c: ncOk(m.c), at: Date.now() }])) && save(L.filter(b => b.i !== i));
    return true;
  };
  const knit = () => {
    const X = xList('n'); if (!X.length) return; const L = list(), join = (a, b) => !a || b.includes(a) ? b : a.includes(b) ? a : a + '\n' + b, one = new Map(); let ch = false, dup = false;
    X.forEach(x => { const m = L.find(b => b.i === x.i); if (m) { m.n = join(m.n, x.n); ch = true; } else if (one.has(x.i)) { const y = one.get(x.i); y.n = join(y.n, x.n); dup = true; } else one.set(x.i, x); });
    if (!ch && !dup) return; if (ch && !save(L)) return; xSave('n', [...one.values()]);
  };
  const FULL = '<span>這台裝置存不下了（空間滿了，或瀏覽器設定不讓網站存資料），劃線、筆記和書籤沒有存起來。</span>';
  const PEN = `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 20h4L19 9l-4-4L4 16z"/><path d="M13.5 6.5l4 4"/></svg>`;
  const marks = L => {
    segs.forEach(e => { e.classList.remove('bm', 'ul', 'np'); e.removeAttribute('data-bc'); e.removeAttribute('data-uc'); if (e._np) { e._np.remove(); e._np = null; } });
    rowsOf(L || list(), xList('n'), xList('u')).forEach(b => {
      const G = group(b.i).filter(k => segs[k]); if (!G.length) return;
      G.forEach(k => { const e = segs[k]; if (b.b) { e.classList.add('bm'); if (b.c !== 'gold') e.dataset.bc = b.c; } if (b.u) { e.classList.add('ul'); e.dataset.uc = b.c; } });
      if (b.n) { const e = segs[G[G.length - 1]], a = document.createElement('span'); a.className = 'npn'; a.dataset.nc = b.c; a.innerHTML = `<button type="button" data-np="${b.i}"${D.book ? ` data-nk="${D.book}"` : ''} aria-label="看這一句的筆記">${PEN}</button>`; e.classList.add('np'); e._np = a; const vq = VT && e.querySelectorAll('.vc'); if (vq && vq.length) vq[vq.length - 1].append(a); else if (e.closest('.vsp')) e.append(a); else e.after(a); }
    });
    if (book && book.active() && !D.book) book.fresh();
    if (shUp) setTimeout(() => { if (shUp) shUp(); }, 0);
  };
  const redo = () => {
    try { const L0 = mine(); if (L0.length) { const L = list(); if (L.length === L0.length && L0.some(b => b.v !== (D.segVer || 0) || (b.s || '') !== txt(fix(b)).slice(0, 200) || fix(b) !== +b.i)) save(L); } } catch (e) {}
    ['u', 'n'].forEach(k => { try { const L0 = mineOf(XK[k]); if (L0.length) { const L = xList(k); if (L.length === L0.length && L0.some(b => b.v !== (D.segVer || 0) || b.s !== txt(fix(b)).slice(0, 60) || fix(b) !== +b.i)) xSave(k, L); } } catch (e) {} });
    try { knit(); } catch (e) {}
  };
  redo();
  shMine = (i, n, c, add) => {
    const m = list().find(b => b.i === i), o = noteOf(i), had = o ? o.n : '', has = had.includes(n);
    if (!add) return !!m && has;
    const cc = colOf(i) || ncOk(c), ok = bmSet(i, true, cc) && (has || noteSet(i, had ? had + '\n' + n : n, cc));
    if (!menu.hidden) show();
    toast(!ok ? FULL : had && !has ? '已加入書籤，這則筆記接在你原來的筆記後面' : '已加入書籤和筆記，首頁也會列出來', ok ? 3500 : 9000);
    return ok;
  };
  const vis = el => { if (!el) return false; if (book && book.active()) return book.inView(el); const r = el.getBoundingClientRect(); return r.height > 0 && r.bottom > stick() && r.top < innerHeight; };
  const pick = () => { if (cur >= 0 && segs[cur] && (playing() || vis(segs[cur]))) return head[cur] ?? cur; const a = topSeg(); return a ? (head[a.i] ?? a.i) : 0; };
  const go = i => {
    const h = head[i] ?? i; if (!segs[h]) return; if (D.book && !WIN.includes(D.book)) return void openAt(D.book, h, 0, {});
    if (!calOn() && ready && playing()) tap(segs[h]);
    else {
      jumpTo = null; parked = h; lastUser = Date.now(); setCur(h);
      if (book && book.active()) book.show(segs[h], true);
      else { const r = segs[h].getBoundingClientRect(); jmp(segs[h], 112); window.scrollTo({ top: Math.max(0, scrollY + r.top - stick() - Math.min(120, innerHeight * .2)), behavior: reduced ? 'auto' : 'smooth' }); }
    }
    const G = group(h).map(k => segs[k]); G.forEach(e => e.classList.add('sel')); setTimeout(() => G.forEach(e => e.classList.remove('sel')), 3000);
  };
  const enc = v => encodeURIComponent(v).replace(/[!'()*~.\-_]/g, ch => '%' + ch.charCodeAt(0).toString(16).toUpperCase());
  const shMap = () => { try { const o = JSON.parse(store.get('xj-shk') || '{}'); return o && typeof o === 'object' && !Array.isArray(o) ? o : {}; } catch (e) { return {}; } };
  const shPut = (key, k) => { const o = shMap(); delete o[key]; o[key] = k; const ks = Object.keys(o); ks.slice(0, Math.max(0, ks.length - 60)).forEach(x => delete o[x]); store.set('xj-shk', JSON.stringify(o)); };
  let shBad = 0;
  const shKey = (n, c) => {
    if (!window.fetch) return Promise.resolve(null);
    const ac = window.AbortController ? new AbortController() : null, tm = setTimeout(() => ac && ac.abort(), 2500);
    return fetch(SHA + '/note', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ n, nc: c }), signal: ac ? ac.signal : undefined })
      .then(r => r.ok ? r.json() : null).then(o => { const k = o ? String(o.k || '') : ''; if (!shOk(k)) throw 0; shPut(c + '\n' + n, k); return k; })
      .catch(() => { shBad = Date.now(); return null; }).then(k => { clearTimeout(tm); return k; });
  };
  const noOf = i => rowsAll().filter(x => x.b).findIndex(x => x.i === i && (!x.k || x.k === D.book)) + 1;
  const share = i => {
    const n = sn && !sn.hidden && snc.checked ? ta.value.trim().slice(0, 500) : '', c = n && nc !== 'gold' ? nc : '';
    const base = location.origin + (D.book ? location.pathname.replace(/[^/]*$/, p2b(D.book) + '.html') : location.pathname) + '#s=' + i + (D.segVer ? '&v=' + D.segVer : ''), long = base + (n ? '&n=' + enc(n) + (c ? '&c=' + c : '') : '');
    const name = D.book ? `《心經要釋》第${bkP(D.book, i)}頁` : `${D.series || ''} ${D.volName || `第${D.vol || ''}卷`}`.trim();
    const no = noOf(i), q = snip(txt(i), 80), text = `${no ? `(${no})` : ''}${q.startsWith('「') ? q : `「${q}」`}\n——${name}` + (n ? `\n\n我的筆記：${n}` : '');
    const hit = n ? shMap()[c + '\n' + n] : '';
    const now = !n ? long : shOk(hit) ? base + '&k=' + hit : Date.now() - shBad < 6e5 ? long : '';
    const urlP = now ? Promise.resolve(now) : shKey(n, c).then(k => k ? base + '&k=' + k : long);
    const done = () => toast(n ? '已複製這一句、筆記和連結，可以貼到 LINE 給同修' : '已複製這一句和連結，可以貼到 LINE 給同修', 3500);
    const copy = async () => {
      if (!now) try { if (!window.ClipboardItem || !navigator.clipboard.write) throw 0; await navigator.clipboard.write([new ClipboardItem({ 'text/plain': urlP.then(u => new Blob([text + '\n' + u], { type: 'text/plain' })) })]); return done(); } catch (e) {}
      const u = await urlP;
      try { await navigator.clipboard.writeText(text + '\n' + u); done(); } catch (e) { prompt('請複製這個連結', u); }
    };
    if (!navigator.share) return copy();
    const send = url => navigator.share({ title: document.title, text, url }).catch(err => { if (err && err.name === 'AbortError') return; if (!now && err && err.name === 'NotAllowedError') return toast('連結準備好了，請再按一次「分享這一句」', 4000); copy(); });
    if (now) send(now); else urlP.then(send);
  };
  const b = document.createElement('button'); b.type = 'button'; b.className = 'btn bm-b'; b.id = 'bmb'; b.innerHTML = ICON;
  b.title = '分享、劃線、筆記、書籤'; b.setAttribute('aria-label', '分享、劃線、筆記、書籤'); b.setAttribute('aria-haspopup', 'true'); b.setAttribute('aria-expanded', 'false');
  ($('pgb') || $('rateb') || $('flb')).after(b);
  const menu = document.createElement('div'); menu.className = 'thm bmm k4'; menu.hidden = true; menu.setAttribute('role', 'dialog'); menu.setAttribute('aria-label', '分享、劃線、筆記、書籤');
  menu.innerHTML = `<div class="k-hd"><p class="thm-tt">點課文，可以換一句</p><button type="button" class="k-x" aria-label="關閉"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18"/></svg></button></div>
    <div class="bm-cur"><div class="bm-nav"><button type="button" class="bm-pv" aria-label="上一句">‹</button><q class="bm-q"></q><button type="button" class="bm-nx" aria-label="下一句">›</button></div>
    <div class="k3"><button type="button" class="k3-u" aria-pressed="false"><span class="ic-l" aria-hidden="true">文</span><b>劃線</b></button><button type="button" class="k3-n" aria-pressed="false">${PEN}<b>筆記</b></button><button type="button" class="k3-b" aria-pressed="false"><svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 3.5h10a1 1 0 0 1 1 1V20.5l-6-4.6-6 4.6V4.5a1 1 0 0 1 1-1z"/></svg><b>書籤</b></button></div>
    <div class="bm-nc" role="radiogroup" aria-label="顏色"><span>顏色</span>${NC.map(([k, nm]) => `<button type="button" class="acc-sw" role="radio" data-a="${k}" data-n="${k}" aria-label="顏色：${nm}" title="${nm}"><i></i></button>`).join('')}</div>
    <div class="nbx" hidden><textarea class="bm-t" rows="2" maxlength="500" placeholder="寫這一句的筆記" aria-label="這一句的筆記"></textarea>
    <div class="bm-act"><button type="button" class="bm-add">儲存筆記</button><button type="button" class="bm-del">刪除筆記</button></div>
    <label class="bm-sn" hidden><input type="checkbox"><span>分享時附上筆記</span></label></div></div>
    <div class="bm-act k-ft"><button type="button" class="bm-sh"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 14.6V2.6M7.8 6.8 12 2.6l4.2 4.2"/><path d="M8.6 9.6H6.6a1.6 1.6 0 0 0-1.6 1.6v8.6a1.6 1.6 0 0 0 1.6 1.6h10.8a1.6 1.6 0 0 0 1.6-1.6v-8.6a1.6 1.6 0 0 0-1.6-1.6h-2"/></svg>分享這一句</button><button type="button" class="k-all" aria-expanded="false"></button></div>
    <div class="k-ls" hidden><p class="thm-tt bm-lt"></p><ol class="bm-l"></ol><p class="k-tip"></p></div>`;
  document.body.appendChild(menu);
  menu.querySelector('.k-tip').textContent = '加了書籤的句子也會列在首頁。' + (/^[A-Z2-9]{12}$/.test(store.get('xj-cs') || '') ? '已開啟跨裝置同步，劃線、筆記和書籤會自動同步到你其他的裝置。' : '這些只記在這台裝置上；想在手機、電腦、平板互通，可以到首頁「跨裝置同步」打開。');
  addEventListener('xj-cs-applied', e => { const ks = (e.detail && e.detail.keys) || [], hit = () => ks.some(k => /^(bm|ul|nt):/.test(k) && k.slice(3).startsWith(PAGE + ':')); if (D.book) { Object.keys(PT).forEach(c => window.xjBook.at(+c, () => { if (hit()) { knit(); marks(); } })); if (!menu.hidden) { mu(); show(); } return; } if (hit()) { knit(); marks(); if (!menu.hidden) show(); } });
  const q = menu.querySelector('.bm-q'), ta = menu.querySelector('.bm-t'), add = menu.querySelector('.bm-add'), del = menu.querySelector('.bm-del');
  const sn = menu.querySelector('.bm-sn'), snc = sn.querySelector('input'), snUp = () => { sn.hidden = !ta.value.trim(); };
  snc.checked = store.get('xj-shn') !== '0'; snc.onchange = () => store.set('xj-shn', snc.checked ? '1' : '0'); ta.addEventListener('input', snUp);
  let at = 0, sv = '', dr = null, mb = 0; const mu = () => { if (D.book && mb) use(mb); };
  const DK = 'xj-draft', putDr = () => { mu(); const v = ta.value, on = !!v.trim() && v.trim() !== sv.trim(); dr = on ? { p: PAGE, i: at, v, c: nc } : null; try { if (dr) sessionStorage.setItem(DK, JSON.stringify(dr)); else sessionStorage.removeItem(DK); } catch (e) {} };
  try { const o = JSON.parse(sessionStorage.getItem(DK) || 'null'); if (o && o.p === PAGE && Number.isInteger(o.i) && segs[o.i] && typeof o.v === 'string') dr = o; } catch (e) {}
  ta.addEventListener('input', putDr);
  window.xjHold = () => AUD.dlOn() || (!menu.hidden && (!!dr || document.activeElement === ta)) || !!npE;
  let nOpen = -1, allOn = false; const nbx = menu.querySelector('.nbx'), kAll = menu.querySelector('.k-all'), kLs = menu.querySelector('.k-ls');
  const pk = () => { document.querySelectorAll('.seg.pk').forEach(e => e.classList.remove('pk')); document.body.classList.toggle('pk-on', !menu.hidden); if (!menu.hidden) group(at).forEach(k => segs[k] && segs[k].classList.add('pk')); };
  const show = () => {
    const L = list(), m = L.find(x => x.i === at), nt = noteOf(at), P = (c, on) => menu.querySelector(c).setAttribute('aria-pressed', on ? 'true' : 'false');
    q.textContent = snip(txt(at), 60); q.classList.toggle('nq', /^[「『]/.test(q.textContent));
    sv = nt ? nt.n : ''; if (document.activeElement !== ta) ta.value = dr && dr.i === at ? dr.v : sv;
    if (nOpen !== at) nOpen = -1;
    nbx.hidden = !(sv || nOpen === at || dr && dr.i === at); del.hidden = !sv;
    nc = colOf(at) || nc; menu.dataset.nc = nc; ta.dataset.nc = nc; menu.querySelectorAll('[data-n]').forEach(e => e.setAttribute('aria-checked', String(e.dataset.n === nc)));
    P('.k3-u', ulHas(at)); P('.k3-n', !!sv); P('.k3-b', !!m); snUp();
    const rows = [], A = rowsAll();
    A.forEach(x => { const p = rows[rows.length - 1], g = p && !p.k && group(p.z); if (g && p.u && x.u && !p.b && !x.b && !p.n && p.c === x.c && g[g.length - 1] + 1 === x.i && segs[p.z].closest('.para') && segs[p.z].closest('.para') === segs[x.i].closest('.para')) { p.t += x.t; p.z = x.i; p.n = x.n; } else rows.push({ ...x, z: x.i }); });
    const w = D.book ? '這本書' : '這一卷', nn = [['書籤', A.filter(x => x.b).length], ['筆記', A.filter(x => x.n).length], ['劃線', rows.filter(x => x.u).length]].filter(x => x[1]);
    menu.querySelector('.bm-lt').textContent = rows.length ? `${w}：${nn.map(x => x.join(' ')).join('　')}` : `${w}還沒有劃線、筆記和書籤`;
    let bn = 0;
    menu.querySelector('.bm-l').innerHTML = rows.map(x => `<li><button type="button" data-i="${x.i}"${x.k ? ` data-k="${x.k}"` : ''}${x.i <= at && at <= x.z && (!x.k || x.k === D.book) ? ' aria-current="true"' : ''}>${x.k ? `<small class="bm-pg">第${bkP(x.k, x.i)}頁</small>` : ''}<span class="bm-s${x.u ? ' ul' : ''}"${x.u ? ` data-uc="${x.c}"` : ''}${x.b ? ` data-bc="${x.c}"` : ''}>${x.b ? `(${++bn})` : ''}${esc(snip(x.t, 30))}</span>${x.n ? `<span class="bm-nt" data-nc="${x.c}">${esc(snip(x.n, 40))}</span>` : ''}</button></li>`).join('');
    kLs.hidden = !allOn; kAll.setAttribute('aria-expanded', String(allOn)); kAll.innerHTML = `${w}全部 ${rows.length}<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${allOn ? 'M6 15l6-6 6 6' : 'M6 9l6 6 6-6'}"/></svg>`;
    pk();
  };
  const inPg = el => !(book && book.active()) || book.inView(el);
  const place = typing => {
    if (phoneW()) {
      menu.style.maxHeight = ''; menu.style.overflowY = ''; menu.style.left = Math.round((innerWidth - menu.offsetWidth) / 2) + 'px';
      const h = menu.offsetHeight, lim = innerHeight - h - 12, low = () => { const q = b.closest('.bar'), t = Math.max(8, innerHeight - h - 8); if (q && q.offsetHeight && !isImm() && t < q.getBoundingClientRect().bottom) mY(b, menu); else menu.style.top = t + 'px'; menu._mY = () => place(); };
      const rs = group(at).flatMap(k => segs[k] && inPg(segs[k]) ? [...segs[k].getClientRects()] : []).filter(r => r.width && r.right > 0 && r.left < innerWidth && r.bottom > stick() && r.top < innerHeight);
      const T = Math.min(...rs.map(r => r.top)), B = Math.max(...rs.map(r => r.bottom)), up = typing || allOn || document.activeElement === ta;
      if (up || rs.length && B > lim) { mY(b, menu); menu._mY = () => place(); if (!up) { const m = menu.getBoundingClientRect(), over = Math.max(0, Math.min(B, m.bottom) - Math.max(T, m.top)); if (over > B - Math.max(T, lim)) low(); } } else low();
      return;
    }
    const r = b.getBoundingClientRect(), w = menu.offsetWidth;
    menu.style.left = mX(r.right - w, w) + 'px';
    mY(b, menu);
  };
  const close = () => { menu.hidden = true; b.setAttribute('aria-expanded', 'false'); pk(); };
  new MutationObserver(() => { if (menu.hidden && document.body.classList.contains('pk-on')) pk(); }).observe(menu, { attributes: true, attributeFilter: ['hidden'] });
  const openAtS = i => { if (D.book) mb = D.book; at = i; nc = dr && dr.i === i ? ncOk(dr.c) : ncOk(store.get('xj-nc')); allOn = false; nOpen = -1; menu.hidden = false; b.setAttribute('aria-expanded', 'true'); show(); place(); };
  b.onclick = e => {
    e.stopPropagation();
    if (!menu.hidden) return close(); npClose();
    if (D.book) { if (dr && dr.p !== PAGE) { use(+dr.p.slice(-7, -5)); if (dr.p !== PAGE) dr = null; } if (!dr) pick(); }
    openAtS(dr ? dr.i : pick());
  };
  const ndr = () => { dr = null; try { sessionStorage.removeItem(DK); } catch (e) {} };
  const leaveS = () => { if (!dr || dr.p !== PAGE || dr.i !== at) return true; const ok = noteSet(at, dr.v.trim(), ncOk(dr.c)); if (ok) ndr(); toast(ok ? '筆記已儲存' : FULL, ok ? 2500 : 9000); return ok; };
  const move = (i, c) => { if (!leaveS()) return; ta.blur(); if (c && c !== D.book) { use(c); mb = D.book; } at = i; ta.value = ''; nOpen = -1; nc = ncOk(store.get('xj-nc')); show(); };
  const step = d => {
    let j = at; do { j += d; } while (j > 0 && j < N && head[j] !== undefined && head[j] !== j);
    if (D.book && (j < 0 || j >= N)) { if (!PT[D.book + d]) return; move(0, D.book + d); if (d < 0) { at = head[N - 1] ?? N - 1; show(); } }
    else if (j < 0 || j >= N) return; else move(head[j] ?? j);
    const e = segs[at]; if (!e) return;
    if (book && book.active()) { if (!book.inView(e)) book.show(e, true); }
    else { const G = group(at).map(k => segs[k].getBoundingClientRect()).filter(r => r.height), T = Math.min(...G.map(r => r.top)), B = Math.max(...G.map(r => r.bottom)), lo = innerHeight - (phoneW() ? menu.offsetHeight + 12 : 0), top = stick(); if (G.length && (T < top + 4 || B > lo - 4)) window.scrollTo(0, Math.max(0, scrollY + T - top - 24)); }
    place();
  };
  document.addEventListener('click', e => {
    if (menu.hidden || menu.contains(e.target) || !e.target.closest) return; const s = e.target.closest('#body .seg'); if (!s || e.target.closest('.ear,.qam')) return;
    e.stopPropagation(); e.preventDefault(); const c = D.book ? cEl(s) : 0; mu(); const f = () => head[+s.dataset.i] ?? +s.dataset.i, i = c && c !== D.book && PT[c] ? window.xjBook.at(c, f) : f(); move(i, c); place();
  }, true);
  let npE = null, npP = null, npT = 0; const npClose = () => { if (!npE) return; npE.remove(); npE = npP = null; clearInterval(npT); };
  const npPos = () => { if (!npE) return; const r = npP.isConnected && npP.getBoundingClientRect(); if (!r || !r.width || r.bottom < stick() - 4 || r.top > innerHeight || r.right < 0 || r.left > innerWidth) return npClose(); const w = npE.offsetWidth, h = npE.offsetHeight, ln = parseFloat(getComputedStyle(npP.parentElement).fontSize) * 1.5, dn = r.top + ln + 12; npE.style.left = Math.max(8, Math.min(innerWidth - w - 8, r.left + r.width / 2 - w * .75)) + 'px'; npE.style.top = (dn + h > innerHeight - 8 ? Math.max(8, r.top - h - 8) : dn) + 'px'; };
  document.addEventListener('click', e => {
    if (!e.target.closest) return; const p = e.target.closest('[data-np]');
    if (!p) { if (npE && !npE.contains(e.target)) { npClose(); if (e.target.closest('.txt') && !e.target.closest('a,button,input,textarea,select,summary,label')) { e.stopPropagation(); e.preventDefault(); } } return; }
    e.stopPropagation(); e.preventDefault(); const was = npP; npClose(); if (was === p) return;
    const i = +p.dataset.np, c = +p.dataset.nk || 0, o = c && c !== D.book ? window.xjBook.at(c, () => noteOf(i)) : noteOf(i); if (!o) return;
    npE = document.createElement('div'); npP = p; npE.className = 'npop'; npE.setAttribute('role', 'dialog'); npE.setAttribute('aria-label', '我的筆記');
    npE.innerHTML = `<div class="shn-h"><span>我的筆記</span><button type="button" class="shn-x" aria-label="關閉"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18"/></svg></button></div><div class="bm-nt np-t" data-nc="${o.c}"><span>${esc(o.n)}</span></div><div class="np-a"><button type="button">修改</button></div>`; document.body.appendChild(npE);
    npE.querySelector('.shn-x').onclick = npClose; npE.querySelector('.np-a button').onclick = ev => { ev.stopPropagation(); npClose(); if (c) use(c); if (dr && (dr.p !== PAGE || dr.i !== i)) ndr(); openAtS(i); };
    npPos(); npT = setInterval(npPos, 400);
  }, true);
  addEventListener('scroll', npPos, { passive: true });
  ta.addEventListener('focus', () => { if (phoneW()) place(true); });
  menu.onclick = e => {
    const t = e.target; mu();
    const sw = t.closest('[data-n]');
    if (sw) {
      nc = ncOk(sw.dataset.n); store.set('xj-nc', nc); const ok = colSet(at, nc); if (dr) putDr(); const v = ta.value; show(); ta.value = v; if (!ok) toast(FULL, 9000); return;
    }
    if (t.closest('.bm-pv')) return step(-1);
    if (t.closest('.bm-nx')) return step(1);
    if (t.closest('.k-x')) return close();
    if (t.closest('.k-all')) { allOn = !allOn; show(); place(); if (allOn) menu.scrollTop = Math.max(0, kLs.offsetTop - 64); return; }
    if (t.closest('.k3-u')) { const on = !ulHas(at), ok = ulSet(at, on, nc); show(); if (!ok) toast(FULL, 9000); return; }
    if (t.closest('.k3-b')) { const on = !list().some(x => x.i === at), ok = bmSet(at, on, nc); show(); toast(!ok ? FULL : on ? '已加書籤，首頁也會列出來' : sv ? '已拿掉書籤，筆記還在' : '已拿掉書籤', ok ? 2500 : 9000); return; }
    if (t.closest('.k3-n')) { if (!nbx.hidden && !sv && !ta.value.trim()) { nOpen = -1; ta.blur(); show(); place(); return; } nOpen = at; show(); place(true); ta.focus({ preventScroll: true }); return; }
    if (t.closest('.bm-add')) { const n = ta.value.trim(), had = !!sv; if (!n && !had) { nOpen = -1; ta.blur(); show(); place(); return; } const ok = noteSet(at, n, nc); if (ok) ndr(); nOpen = -1; ta.blur(); show(); if (ok) ta.value = sv; place(); toast(!ok ? FULL : n ? '筆記已儲存' : '已刪除筆記', ok ? 2500 : 9000); return; }
    if (t.closest('.bm-del')) { const ok = noteSet(at, '', nc); if (ok) { ndr(); ta.value = ''; } nOpen = -1; ta.blur(); show(); place(); toast(ok ? '已刪除筆記' : FULL, ok ? 2500 : 9000); return; }
    if (t.closest('.bm-sh')) return share(at);
    const it = t.closest('[data-i]'); if (it) { close(); const k = +it.dataset.k; if (k && k !== D.book) return void openAt(k, +it.dataset.i, 0, {}); go(+it.dataset.i); }
  };
  document.addEventListener('click', e => { if (!menu.hidden && !menu.contains(e.target) && !b.contains(e.target)) close(); });
  addEventListener('keydown', e => { if (e.key !== 'Escape') return; if (npE) return npClose(); if (!menu.hidden) { close(); b.focus(); } });
  menu._re = rot => { if (rot || document.activeElement !== ta) place(); }; menu._bt = () => b.getBoundingClientRect().top; addEventListener('resize', npPos);
  marks(); npRe = () => marks(); if (D.book) pH.push(() => { redo(); marks(); });
}
{
const tlEl = document.querySelector('.tl');
if (tlEl && $('seek') && D.video) {
const PUNCT = /[\s，。、；：？！「」『』（）《》〈〉…—．·,.;:?!()\[\]"'\u2460-\u2473]/;
const T2S = new Map(); { const m = '這这們们來来個个說说樣样無无沒没夠够對对實实為为緣缘會会師师圓圆經经種种執执麼么識识問问蘊蕴體体嗎吗徹彻講讲開开觀观論论時时現现裡里轉转業业塵尘學学別别還还滅灭當当萬万過过義义變变見见讓让薩萨眾众與与從从諦谛覺觉證证審审請请惡恶達达辦办離离聽听內内聲声惱恼隨随難难頭头脫脱礙碍應应顯显愛爱題题間间羅罗進进壞坏聖圣剛刚話话門门報报認认斷断動动漸渐觸触樂乐發发機机謂谓彌弥軀躯質质雖虽淨净語语氣气釋释異异處处態态煩烦創创殺杀諸诸遠远願愿貪贪亂乱導导輪轮將将較较滿满聞闻兩两項项東东給给則则須须絕绝癡痴稱称際际關关顛颠邊边歸归確确點点嚴严禪禅虛虚牽牵細细獄狱盡尽親亲謝谢帶带啟启攝摄華华連连錢钱總总風风習习結结靜静頓顿飛飞納纳迴回卻却極极捨舍長长漢汉屬属幾几該该並并權权憐怜係系鏡镜盜盗馬马狀状夢梦寬宽闊阔統统譯译車车類类單单環环腳脚國国緊紧錯错條条談谈簡简標标樹树溫温設设勝胜綺绮陰阴續续諒谅產产儀仪養养層层廣广徧遍罵骂爭争燒烧歲岁齊齐趕赶順顺餘余價价剎刹電电調调減减財财繫系終终兒儿掃扫決决幫帮牠它誰谁約约獨独蓋盖領领陽阳隻只議议復复靈灵強强墮堕藥药駁驳課课運运魚鱼參参壽寿顆颗計计記记淺浅討讨縱纵數数寶宝鐵铁熱热賊贼錄录搖摇慮虑貫贯違违驗验興兴傳传誘诱囉啰騙骗搶抢驅驱燈灯曉晓適适餓饿詳详團团誦诵辯辩佔占寫写舉举鈍钝輩辈眞真儘尽縛缚遊游積积戲戏雜杂讀读堅坚莊庄雙双書书詞词蟲虫讚赞爛烂塗涂號号銀银災灾歡欢輕轻裝装紅红視视訶诃懺忏頁页護护資资場场鑑鉴組组換换專专敗败雞鸡揮挥掛挂賺赚聰聪瞭了貴贵鳥鸟獲获臟脏膠胶壓压備备誤误勸劝臨临豈岂鬥斗綱纲詮诠塊块補补顧顾規规遺遗醫医艱艰誠诚飯饭買买絲丝隱隐暫暂純纯廢废軟软況况蓮莲僅仅贏赢賴赖賢贤黃黄禮礼孫孙疊叠窮穷穩稳賣卖龍龙階阶貼贴賠赔歷历製制億亿輸输織织缽钵奧奥據据畢毕貢贡殼壳鎖锁葉叶嘆叹訴诉賭赌陳陈圍围慘惨負负臥卧線线貧贫盤盘範范響响禍祸張张腦脑選选厭厌綁绑繼继奪夺衛卫準准懷怀許许鐘钟費费憂忧營营濁浊註注輛辆尋寻針针霧雾濕湿嬰婴擇择傷伤腎肾區区頂顶偉伟棄弃庫库戀恋紙纸擔担嚇吓恆恒熾炽穢秽責责駕驾舊旧餅饼啓启腸肠滾滚節节擾扰島岛債债載载爾尔唸念膽胆臺台縮缩畫画徑径獸兽礎础損损狹狭倉仓暢畅衝冲級级壯壮瘋疯祕秘橫横闡阐雲云樓楼妳你宮宫賞赏複复渦涡試试農农閃闪厲厉紀纪預预髒脏灣湾遷迁鹽盐託托陸陆膚肤毀毁繞绕彈弹湼涅練练維维險险圖图縫缝鬧闹偽伪鹹咸彎弯罰罚濃浓燭烛丟丢飲饮閻阎飽饱矯矫葷荤懼惧擺摆網网綜综虧亏躍跃媽妈廟庙驚惊斬斩纏缠攬揽慣惯豬猪勞劳殘残猶犹醜丑茲兹湧涌煙烟踴踊揚扬燙烫員员悽凄剋克烏乌沖冲髮发龜龟謗谤喩喻燄焰園园術术務务齋斋鬆松懶懒兇凶鬱郁盞盏湯汤鴨鸭嘗尝鄰邻優优幹干憶忆憑凭啞哑飄飘編编獻献檢检監监臉脸脹胀婦妇獅狮瘡疮廠厂職职寧宁滌涤淚泪溼湿墜坠敵敌騎骑鋪铺紹绍鑒鉴榮荣淪沦測测閉闭繩绳軌轨戶户嗇啬爺爷殞殒澤泽蟬蝉罷罢曆历戰战緒绪磚砖揀拣捲卷撿捡淵渊辭辞構构飢饥撈捞佈布鑽钻壇坛勢势攪搅軸轴煖暖彿佛欽钦骯肮訓训蔭荫澀涩撐撑囑嘱脅胁餃饺撥拨擁拥闆板麗丽誕诞併并灑洒慚惭煉炼薑姜償偿嚐尝燼烬貨货荊荆菴庵擠挤皰疱毘毗駛驶渾浑緯纬鍊炼牆墙悶闷麵面齣出誌志吳吴釐厘邏逻溝沟聯联蟻蚁竊窃曇昙樑梁竅窍鳩鸠綠绿蔣蒋瓔璎濟济慳悭貝贝駝驼誇夸摻掺糧粮湊凑蘭兰豐丰鍋锅獵猎脈脉麥麦頌颂輾辗礦矿穀谷銅铜倫伦潤润搥捶鷺鹭覓觅潔洁蔘参賤贱勁劲硃朱擊击窩窝聾聋銬铐滯滞亞亚賅赅喲哟訂订訪访絆绊顫颤釵钗頗颇蝦虾鯽鲫犧牺窪洼隊队銳锐槍枪屍尸藝艺貯贮詰诘鐐镣歎叹銷销薦荐謬谬貞贞腫肿閒闲齒齿謊谎姦奸訊讯貓猫淒凄叢丛釣钓糾纠頑顽贊赞枴拐軍军絡络轆辘謀谋倆俩藍蓝劇剧鑰钥錫锡誑诳冊册賜赐藹蔼曬晒褲裤閱阅鶖鹙蕩荡颱台劃划筆笔訣诀儉俭敘叙轟轰襲袭喚唤饑饥遙遥鰍鳅爐炉輭软縣县週周豎竖噴喷勵励嚀咛籠笼朶朵諍诤慶庆譽誉跡迹釘钉掙挣剝剥蘇苏譏讥鷹鹰詩诗覽览帳帐鱔鳝競竞凖准紛纷橋桥韮韭蕎荞顏颜恥耻鐡铁螞蚂濫滥踐践窯窑鉢钵隸隶詣诣澆浇攏拢趨趋諄谆療疗閑闲刼劫趙赵輯辑顚颠傾倾贍赡柺拐蠻蛮獎奖闔阖匯汇蹤踪額额擴扩蝕蚀鳴鸣寃冤餵喂漿浆盧卢砲炮憤愤紮扎鋸锯檻槛穌稣盪荡膿脓夾夹飾饰闖闯燻熏懸悬闍阇欉丛廳厅廚厨蕪芜墾垦評评鰻鳗錦锦館馆協协鈔钞嚨咙撫抚癲癫糞粪惻恻濾滤覩睹齡龄壺壶蠟蜡飼饲窺窥嶺岭韌韧櫃柜遲迟賓宾稟禀搗捣鶴鹤欄栏紗纱穏稳巒峦鴉鸦棲栖纜缆瞞瞒嘍喽攤摊劉刘髏髅鱉鳖敎教糢模採采謹谨滲渗瑪玛洩泄舖铺臍脐謾谩陣阵漁渔噓嘘蔥葱稜棱蒼苍詛诅樸朴黨党蘆芦鏈链墊垫馳驰諱讳闢辟幣币纓缨頸颈矇蒙懇恳晉晋鑄铸蘋苹韋韦蔴麻撣掸喪丧檜桧龐庞蠶蚕擱搁揹背謙谦祿禄飪饪誡诫碼码磯矶繳缴餿馊瀉泻斃毙説说鉛铅鳳凤癢痒誨诲擋挡賒赊檳槟翹翘彥彦鋼钢僱雇診诊癒愈邁迈寢寝鍵键潑泼圇囵棗枣攜携蠱蛊販贩蠅蝇睜睁峽峡譚谭嶽岳擬拟髣仿躶裸驟骤陝陕側侧悅悦蹟迹傑杰殯殡麤粗潰溃漚沤曠旷懞蒙鎮镇隣邻漥洼顙颡鵝鹅鑾銮竄窜籌筹羨羡挾挟殤殇濶阔倣仿駭骇暱昵晝昼絨绒嘩哗揑捏瀏浏昇升騷骚醬酱訖讫驕骄燜焖擯摈闇暗屆届劑剂鍼针簮簪綿绵擲掷籤签皺皱萊莱歳岁殻壳繭茧轤轳閂闩餡馅睏困賀贺狽狈憫悯櫥橱氫氢劵券紳绅寛宽籃篮儲储墳坟鴻鸿鵠鹄隕陨刋刊醃腌潛潜鯰鲇嬌娇髪发閩闽鷄鸡蘚藓飆飙撲扑汚污篩筛佇伫灘滩鈣钙稅税鮮鲜颳刮賦赋僂偻瘖喑鑼锣憚惮賬账廁厕槳桨唄呗濤涛脇胁鉗钳侷局蠍蝎帥帅諺谚証证髴佛緩缓樁桩喫吃穎颖屢屡邇迩謁谒騰腾礬矾膩腻閣阁簍篓窰窑亙亘絃弦詠咏奬奖繃绷燿耀嘷嗥詐诈鈀钯誚诮釀酿疇畴韜韬劍剑訛讹鄉乡縷缕嚙啮樞枢鷲鹫績绩銹锈綻绽澱淀搧扇韻韵瀟潇棟栋靂雳鄧邓顎颚螢萤鋤锄尷尴緻致厠厕彙汇賑赈奮奋櫓橹衞卫轎轿餾馏濘泞購购鶩鹜撢掸鏽锈遼辽憊惫釦扣瑩莹蓆席諾诺贈赠縐绉拋抛鬍胡鬚须偵侦攔拦緝缉婁娄頻频諧谐犠牺戯戏癮瘾寵宠爍烁謄誊紂纣勻匀凍冻糰团裏里着著於于後后乾干慾欲衆众鍾钟夥伙甦苏祇只麪面綫线鏟铲瞋嗔'; for (let i = 0; i + 1 < m.length; i += 2) T2S.set(m[i], m[i + 1]); }
const norm = s => { const map = []; let out = ''; for (let i = 0; i < s.length; i++) if (!PUNCT.test(s[i])) { let c = T2S.get(s[i]) || s[i]; if (c === '蜜' && out.endsWith('罗')) c = '密'; out += c; map.push(i); } return { out, map }; };
const sess = { get(k) { try { return sessionStorage.getItem(k); } catch (e) { return null; } }, set(k, v) { try { sessionStorage.setItem(k, v); } catch (e) {} } };
const LIM = 300, MLIM = 200;
const ICQ = '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><circle cx="10.5" cy="10.5" r="6.5"/><path d="M15.5 15.5 20.5 20.5"/></svg>';
const ICP = '<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path d="M8 5.5v13l10.5-6.5z" fill="currentColor"/></svg>';
const ICX = '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18"/></svg>';
const ICL = '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 5l-7 7 7 7"/></svg>';
const ICR = '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 5l7 7-7 7"/></svg>';
const sb = document.createElement('button'); sb.type = 'button'; sb.className = 'btn srb'; sb.id = 'srb'; sb.innerHTML = ICQ;
sb.title = '在本卷裡找字'; sb.setAttribute('aria-label', '在本卷裡找字'); sb.setAttribute('aria-haspopup', 'true'); sb.setAttribute('aria-expanded', 'false');
if ($('vhb') && $('vhb').parentElement === tlEl) $('vhb').before(sb); else tlEl.appendChild(sb);
const menu = document.createElement('div'); menu.className = 'thm srm'; menu.hidden = true; menu.setAttribute('role', 'dialog'); menu.setAttribute('aria-label', '在本卷裡找字');
menu.innerHTML = `<p class="thm-tt">在本卷裡找</p><div class="sr-in">${ICQ}<input type="search" enterkeyhint="search" autocomplete="off" spellcheck="false" placeholder="輸入要找的字" aria-label="要找的字"><button type="button" class="sr-cl" aria-label="清除" hidden>${ICX}</button></div>
  <div class="sr-h"><span class="sr-c" aria-live="polite"></span><span class="sr-nv" hidden><button type="button" class="sr-pv" aria-label="上一句">${ICL}</button><span class="sr-k"></span><button type="button" class="sr-nx" aria-label="下一句">${ICR}</button></span></div>
  <ol class="sr-l"></ol>`;
document.body.appendChild(menu);
const bar = document.createElement('div'); bar.className = 'srbar'; bar.hidden = true; bar.setAttribute('role', 'group'); bar.setAttribute('aria-label', '本卷搜尋');
bar.innerHTML = `<button type="button" class="sr-pv" aria-label="上一句">${ICL}</button><button type="button" class="sr-k" aria-label="打開搜尋結果"></button><button type="button" class="sr-nx" aria-label="下一句">${ICR}</button><button type="button" class="sr-x" aria-label="結束搜尋">${ICX}</button>`;
document.body.appendChild(bar);
const inp = menu.querySelector('input'), cl = menu.querySelector('.sr-cl'), ol = menu.querySelector('.sr-l'), cnt = menu.querySelector('.sr-c'), nv = menu.querySelector('.sr-nv');
let IX = null, R = [], at = -1, lastQ = '', qT = 0, curG = [], bT = 0;
let q0 = ''; try { q0 = hitQs && hitQs.length ? hitQs.join(' ') : sess.get('xj-vsq') || ''; } catch (e) {}
inp.value = q0.slice(0, 60); cl.hidden = !inp.value;
const tx = h => group(h).map(k => segs[k].textContent).join('');
const index = () => {
  if (IX) return IX;
  let sec = []; try { sec = toc.map(([id, l]) => [$(id), l]).filter(([e]) => e); } catch (e) {}
  const lab = h => { let L = ''; for (const [e, l] of sec) { if (e === segs[h] || e.contains(segs[h]) || (e.compareDocumentPosition(segs[h]) & Node.DOCUMENT_POSITION_FOLLOWING)) L = l; else break; } return L; };
  IX = []; for (let h = 0; h < N; h++) { if ((head[h] ?? h) !== h) continue; const raw = tx(h), n = norm(raw); IX.push({ h, raw, out: n.out, map: n.map, lab: () => lab(h) }); }
  Object.values(lis).forEach(o => { const n = norm(o.b), h = head[o.i] ?? o.i, x = { h, raw: o.b, out: n.out, map: n.map, lab: () => '另一種聽解', l: o }; let q = IX.findIndex(y => y.h > h); IX.splice(q < 0 ? IX.length : q, 0, x); });
  return IX;
};
const clearCur = () => { curG.forEach(k => segs[k] && segs[k].classList.remove('sr-cur')); curG = []; };
const unmark = () => { clearCur(); if (document.querySelector('mark.xj-hit')) unmarkHits(); };
const parts = (h, rs) => {
  const ns = []; let off = 0;
  for (const k of group(h)) { const w = document.createTreeWalker(segs[k], NodeFilter.SHOW_TEXT); let n; while ((n = w.nextNode())) { ns.push([n, off, k]); off += n.length; } }
  const out = [];
  for (const [a, b] of rs) for (const [n, s] of ns) { const e = s + n.length; if (e <= a || s >= b) continue; out.push([n, Math.max(a, s) - s, Math.min(b, e) - s]); }
  return out;
};
const posOf = (h, a) => { let off = 0; for (const k of group(h)) { const L = segs[k].textContent.length; if (a < off + L) return { i: k, o: a - off }; off += L; } return { i: h, o: 0 }; };
const run = () => {
  const raw = inp.value.trim(); cl.hidden = !inp.value; lastQ = raw; sess.set('xj-vsq', raw);
  unmark(); R = []; at = -1; hideBar();
  const keys = raw.split(/\s+/).map(k => norm(k).out).filter(Boolean);
  if (keys.length) for (const x of index()) {
    const rs = [];
    if (keys.every(key => { let p = x.out.indexOf(key); if (p < 0) return false; while (p >= 0) { rs.push([x.map[p], x.map[p + key.length - 1] + 1]); p = x.out.indexOf(key, p + key.length); } return true; })) R.push({ x, rs: rs.sort((a, b) => a[0] - b[0]) });
  }
  if (R.length && R.length <= MLIM) { try { markHits(R.filter(r => !r.x.l).map(r => ({ parts: parts(r.x.h, r.rs) }))); } catch (e) {} }
  draw();
};
const snip = r => {
  const t = r.x.raw, a0 = Math.max(0, r.rs[0][0] - 14), b0 = Math.min(t.length, a0 + 80);
  let s = a0 > 0 ? '…' : '', p = a0;
  for (const [a, b] of r.rs) { if (a < p || b > b0) continue; s += esc(t.slice(p, a)) + '<mark class="xj-hit">' + esc(t.slice(a, b)) + '</mark>'; p = b; }
  return s + esc(t.slice(p, b0)) + (b0 < t.length ? '…' : '');
};
const draw = () => {
  const raw = lastQ;
  nv.hidden = !R.length; menu.querySelector('.sr-h').hidden = !raw;
  cnt.textContent = !raw ? '' : R.length ? `找到 ${R.length} 句` : '這一卷沒有找到，可以換個說法，或只輸入兩三個字。';
  ol.innerHTML = R.slice(0, LIM).map((r, n) => { const l = r.x.lab(); return `<li><button type="button" class="sr-go" data-n="${n}"${n === at ? ' aria-current="true"' : ''}>${l ? `<span class="sr-sec">${esc(l)}</span>` : ''}<span class="sr-t">${snip(r)}</span></button>${D.video ? `<button type="button" class="sr-pl" data-p="${n}" aria-label="從這一句開始播放" title="從這一句開始播放">${ICP}</button>` : ''}</li>`; }).join('')
    + (R.length > LIM ? `<li class="sr-more">這裡只列出前 ${LIM} 句，可以多打幾個字縮小範圍；用 ‹ › 可以跳到每一句。</li>` : '');
  syncK(); if (!menu.hidden) place();
};
const syncK = () => { const s = R.length ? `${at >= 0 ? at + 1 : 0} / ${R.length}` : ''; menu.querySelector('.sr-k').textContent = s; bar.querySelector('.sr-k').textContent = s; ol.querySelectorAll('[aria-current]').forEach(e => e.removeAttribute('aria-current')); const c = ol.querySelector(`[data-n="${at}"]`); if (c) c.setAttribute('aria-current', 'true'); };
const refEl = () => { const b = document.querySelector('.side .bar'); return b && b.offsetHeight && !document.body.classList.contains('imm') ? b : tlEl.offsetHeight ? tlEl : sb; };
const place = () => {
  const r = refEl().getBoundingClientRect(), sd = document.querySelector('.side'), sr = sd && sd.getBoundingClientRect();
  let w = Math.min(r.width >= 260 ? r.width : 300, 520, innerWidth - 16), x = r.left + (r.width - w) / 2, top = Math.max(8, r.bottom + 6);
  if (sr && !phoneW() && !document.body.classList.contains('lay-top') && innerHeight - top < 380) {
    const rt = sr.left > innerWidth / 2, room = rt ? sr.left - 24 : innerWidth - sr.right - 24;
    if (room >= 320) { w = Math.min(520, room); x = rt ? sr.left - w - 12 : sr.right + 12; top = 12; }
  }
  let mh = Math.max(150, innerHeight - top - 8); const st = Math.min(r.top, tlEl.offsetHeight ? tlEl.getBoundingClientRect().top : r.top), up = innerHeight - r.bottom < 156 && st > innerHeight - r.bottom && top > 12;
  menu.style.width = w + 'px'; menu.style.left = Math.max(8, Math.min(innerWidth - w - 8, x)) + 'px';
  if (up) { mh = st - 14; menu.classList.toggle('sr-sm', mh < 360); menu.style.maxHeight = mh + 'px'; top = Math.max(8, st - 6 - menu.offsetHeight); }
  menu.style.top = top + 'px'; menu.style.maxHeight = mh + 'px'; menu.classList.toggle('sr-sm', mh < 360);
};
const open = () => {
  menu.hidden = false; sb.setAttribute('aria-expanded', 'true');
  if (inp.value.trim() !== lastQ || !R.length && inp.value.trim()) run(); else draw();
  place();
  const c = ol.querySelector('[aria-current]'); if (c) ol.scrollTop = Math.max(0, c.offsetTop - ol.clientHeight / 3);
  if (!R.length || !('ontouchstart' in window)) try { inp.focus({ preventScroll: true }); inp.select(); } catch (e) {}
};
const close = () => { menu.hidden = true; sb.setAttribute('aria-expanded', 'false'); };
const placeBar = () => {
  if (bar.hidden) return;
  let b = 16;
  const f = document.body.classList.contains('bk-on') && document.querySelector('.bk-ft'), fr = f && f.getBoundingClientRect();
  if (fr && fr.height && fr.top < innerHeight && fr.bottom > 0) b = Math.max(b, innerHeight - fr.top + 8);
  const bk = $('backb'); if (bk && !bk.hidden) { const r = bk.getBoundingClientRect(); if (r.height) b = Math.max(b, innerHeight - r.top + 8); }
  bar.style.top = ''; bar.style.bottom = `calc(${b}px + env(safe-area-inset-bottom, 0px))`;
  const br = bar.getBoundingClientRect(), hs = curG.flatMap(k => segs[k] ? [...segs[k].getClientRects()] : []);
  if (hs.some(r => r.height && r.bottom > br.top - 6 && r.top < br.bottom + 6 && r.right > br.left && r.left < br.right)) {
    const sd = document.querySelector('.side'), sr = sd && sd.getBoundingClientRect(), t = sr && phoneW() && sr.bottom > 0 ? sr.bottom + 8 : 12;
    bar.style.bottom = 'auto'; bar.style.top = t + 'px';
  }
};
const showBar = () => { bar.hidden = false; placeBar(); clearInterval(bT); bT = setInterval(placeBar, 500); };
function hideBar() { bar.hidden = true; clearInterval(bT); }
const go = n => {
  if (!R.length) return;
  at = (n + R.length) % R.length; const r = R[at], h = r.x.h;
  clearCur(); curG = group(h); curG.forEach(k => segs[k].classList.add('sr-cur'));
  if (!r.x.l && !segs[h].querySelector('mark.xj-hit')) try { markHits([{ parts: parts(h, r.rs) }]); } catch (e) {}
  lastUser = Date.now(); hitStop = true;
  if (!playing()) { jumpTo = null; parked = h; setCur(h); }
  if (book && book.active()) { if (!book.pin(posOf(h, r.rs[0][0]))) book.show(segs[h], true); }
  else {
    const m = curG.map(k => segs[k].querySelector('mark.xj-hit')).find(Boolean) || segs[h], top = stick(), rc = m.getBoundingClientRect();
    window.scrollTo(0, Math.max(0, scrollY + rc.top - (top + Math.max(12, (innerHeight - top) * 0.3))));
  }
  syncK(); showBar(); earOff(); if (r.x.l) setTimeout(() => earOpen(r.x.l.i), 350);
};
const end = () => { unmark(); hideBar(); R = []; at = -1; lastQ = ''; };
sb.onclick = e => { e.stopPropagation(); if (!menu.hidden) return close(); open(); };
inp.addEventListener('input', () => { cl.hidden = !inp.value; clearTimeout(qT); qT = setTimeout(run, 220); });
inp.addEventListener('keydown', e => {
  if (e.key === 'Enter') { e.preventDefault(); clearTimeout(qT); if (inp.value.trim() !== lastQ) run(); if (R.length) { close(); go(at + 1); inp.blur(); } }
  else if (e.key === 'Escape') { e.preventDefault(); close(); sb.focus(); }
});
menu.addEventListener('click', e => {
  const t = e.target;
  if (t.closest('.sr-cl')) { inp.value = ''; run(); inp.focus(); return; }
  if (t.closest('.sr-pv')) { close(); return go(at < 0 ? R.length - 1 : at - 1); }
  if (t.closest('.sr-nx')) { close(); return go(at + 1); }
  const p = t.closest('[data-p]');
  if (p) { const n = +p.dataset.p; close(); go(n); if (R[n].x.l && R[n].x.l.t) return void lkPlay(R[n].x.l.t); if (!playFrom(R[n].x.h)) toast('影片還在準備中，請稍等一下再按', 3000); return; }
  const g = t.closest('[data-n]'); if (g) { close(); go(+g.dataset.n); }
});
bar.addEventListener('click', e => {
  const t = e.target;
  if (t.closest('.sr-pv')) return go(at - 1);
  if (t.closest('.sr-nx')) return go(at + 1);
  if (t.closest('.sr-k')) { e.stopPropagation(); return open(); }
  if (t.closest('.sr-x')) end();
});
addEventListener('keydown', e => { if (e.key === 'Escape' && !menu.hidden) { close(); sb.focus(); } });
menu._re = place; menu._bt = () => sb.getBoundingClientRect().top; addEventListener('resize', placeBar);
if ($('calb')) $('calb').addEventListener('click', () => { close(); end(); IX = null; });
const fit = () => { tlEl.classList.remove('tl-n1', 'tl-n2'); const s = $('seek'); if (!tlEl.offsetHeight) return; if (s.offsetWidth < 72) { tlEl.classList.add('tl-n1'); if (s.offsetWidth < 56) tlEl.classList.add('tl-n2'); } };
if (window.ResizeObserver) { const ro = new ResizeObserver(() => fit()); [tlEl, $('now'), $('vhb'), tlEl.querySelector('.imm-x')].forEach(e => e && ro.observe(e)); }
else { addEventListener('resize', fit); setTimeout(fit, 0); }
}
}
if (D.video) {
if (AUD.ytLoad) { if (!AUD.on()) AUD.ytLoad(); }
else if (!AUD.offt) { const s = document.createElement('script'); s.src = 'https://www.youtube.com/iframe_api'; s.dataset.yt = '1'; document.head.appendChild(s); }
setTimeout(() => { if (!ytReady && !AUD.on() && $('vmsg')) vErr(); }, 12000);
}
}
if (!D.book) {
  let q = null; try { const w = JSON.parse(sessionStorage.getItem('xj-qb') || 'null'); q = history.state && history.state.qb || null; if (w) sessionStorage.removeItem('xj-qb'); if (w && w.p === PAGE && Date.now() - w.t < 12e4) { q = { u: String(w.u), n: String(w.n) }; history.replaceState({ ...(history.state || {}), qb: q }, ''); } } catch (e) {}
  if (q && /^\d\d\.html$/.test(q.u)) { q.u = 'yaoshi/' + q.u; q.n = '《心經要釋》' + q.n; }
  if (q && /^(yaoshi|jg8|qf\w\w|\d\d)\/[\w-]+\.html$/.test(q.u)) {
    const p = document.createElement('div'); p.className = 'qbk';
    p.innerHTML = '<button type="button" class="qbk-g"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 6l-6 6 6 6"/></svg><span></span></button><button type="button" class="qbk-x" aria-label="關閉"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><path d="M7 7l10 10M17 7 7 17"/></svg></button>';
    p.querySelector('span').textContent = '回到' + q.n; document.body.appendChild(p);
    const put = () => { const f = document.body.classList.contains('bk-on') && document.querySelector('.bk-ft'), r = f && f.getBoundingClientRect(), t = (f && document.querySelector('.bk-vp') || $('body')).getBoundingClientRect(), w = p.offsetWidth, x = Math.max(8 + w / 2, Math.min(innerWidth - 8 - w / 2, (t.left + t.right) / 2)), k = $('backb'), c = k && !k.hidden && k.getBoundingClientRect(); let b = r && r.height && r.top < innerHeight && r.bottom > 0 ? innerHeight - r.top + 8 : 18; if (c && c.height && c.left < x + w / 2 + 8) b = Math.max(b, innerHeight - c.top + 8); const hs = /^#s=(\d+)/.exec(location.hash), sg = r && hs && segs[+hs[1]], y = innerHeight - b; if (sg && segs.slice(+hs[1], +hs[1] + 8).some(e => [...e.getClientRects()].some(z => z.right > x - w / 2 && z.left < x + w / 2 && z.bottom > y - 46 && z.top < y))) b = Math.max(b, innerHeight - t.top - 50); b = Math.round(b) + 'px'; const l = Math.round(x) + 'px'; if (p.style.bottom !== b) p.style.bottom = b; if (p.style.left !== l) p.style.left = l; };
    put(); const id = setInterval(put, 300); addEventListener('resize', put);
    p.querySelector('.qbk-x').onclick = () => { clearInterval(id); removeEventListener('resize', put); p.remove(); try { const { qb, ...o } = history.state || {}; history.replaceState(Object.keys(o).length ? o : null, ''); } catch (e) {} };
    p.querySelector('.qbk-g').onclick = () => { try { sessionStorage.setItem('xj-qy', '1'); } catch (e) {} const h = '../' + q.u; let left = false; addEventListener('pagehide', () => { left = true; }, { once: true }); addEventListener('popstate', () => { if (!left) history.back(); }); if (history.length > 1) history.back(); setTimeout(() => { if (!left) location.href = h; }, 1500); };
  }
}

if (D.book) window.xjBook = { qa: { ...QAW, wrap: qaWrap, btn: qaBtn }, get D() { return D; }, get segs() { return segs; }, on: f => { uH.push(f); }, sync: f => { qH.push(f); }, part: f => { pH.push(f); f(PT[D.book]); }, at, use, rec: c => PT[c], cOf: cEl, win: () => WIN, get: getPart, zf: f => { zH = f; }, open: (c, s, o, w) => openAt(c, s, o || 0, { push: true, ...w }), toast, fresh: () => { if (book && book.active()) book.fresh(); }, after: f => { joF = f; },
  go: i => { const h = head[i] ?? i; if (!segs[h]) return; parked = h; lastUser = Date.now(); setCur(h); if (book && book.active()) book.show(segs[h], true); else { let q = segs[h].parentElement; if (q.firstElementChild === segs[h] || q.tagName === 'H3') for (;;) { const j = q.previousElementSibling || (q.parentElement.matches('.hk,.tk') ? q.parentElement.previousElementSibling : null); if (!j || !j.matches('h3,.jl,.ol,.nt,.sg0')) break; q = j; } else q = segs[h]; const r = q.getBoundingClientRect(); window.scrollTo(0, Math.max(0, scrollY + r.top - stick() - 14)); } },
  now: () => { if (book && book.active()) { for (let i = 0; i < N; i++) if (!segs[i].closest('h3') && book.inView(segs[i])) return i; return 0; } const a = topSeg(); return a ? a.i : 0; },
  seen: () => { const o = [], pg = book && book.active(), t = stick(); for (let i = 0; i < N; i++) { if (pg) { if (book.inView(segs[i])) o.push(i); } else { const r = segs[i].getBoundingClientRect(); if (r.bottom > t + 8 && r.top < innerHeight - 8) o.push(i); } } return o; },
  closeMenus: () => { document.querySelectorAll('.thm:not([hidden])').forEach(m => { m.hidden = true; }); document.querySelectorAll('[aria-haspopup][aria-expanded="true"]').forEach(x => x.setAttribute('aria-expanded', 'false')); hideToast(); },
  jump: (c, i, o, msg, j, p) => book && book.active() ? book.jump(c, i, o, msg, j < 0 || o < 0 ? false : undefined, j) : jumpS(c, i, o, msg, j, p), here: () => book && book.active() ? book.here() : jsL && jsL.c === D.book && segs[jsL.i] && Math.abs(segs[jsL.i].getBoundingClientRect().top - jsL.y) < 3 ? jsL.q : null, top: () => stick(), yAt: (i, o) => yOf(i, o),
  place: (a, k, q) => { $('lhb').after(a); a.after(k); $('thb').after(q); if (window.__arrangeTl) window.__arrangeTl(); } };
})();

