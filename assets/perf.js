(function () {
  if (window.__xjPerf) return; window.__xjPerf = 1;
  const t0 = performance.now(), errs = [], lt = [];
  addEventListener('error', e => errs.push(String(e.message || e)));
  addEventListener('unhandledrejection', e => errs.push('rej ' + (e.reason && e.reason.message || e.reason)));
  try { new PerformanceObserver(l => l.getEntries().forEach(e => lt.push(e))).observe({ type: 'longtask', buffered: true }); } catch (e) {}
  let lcp = 0; try { new PerformanceObserver(l => { const es = l.getEntries(); if (es.length) lcp = es[es.length - 1].startTime; }).observe({ type: 'largest-contentful-paint', buffered: true }); } catch (e) {}
  let fontsAt = -1; if (document.fonts) document.fonts.ready.then(() => { fontsAt = performance.now(); });
  const sleep = ms => new Promise(r => setTimeout(r, ms));
  const K = n => (n / 1024).toFixed(0) + 'K';
  const ms = n => Math.round(n) + 'ms';
  const box = document.createElement('div');
  box.id = 'xjperf';
  box.style.cssText = 'position:fixed;left:4px;bottom:4px;z-index:2147483647;max-width:min(96vw,520px);max-height:60vh;overflow:auto;background:#fff;color:#000;font:12px/1.4 monospace;border:2px solid #c00;padding:6px;white-space:pre-wrap;word-break:break-all';
  const out = document.createElement('div'), bar = document.createElement('div');
  const btn = (t, f) => { const b = document.createElement('button'); b.type = 'button'; b.textContent = t; b.style.cssText = 'margin:2px;font:12px monospace'; b.onclick = async () => { b.disabled = true; try { await f(); } catch (e) { say('ERR ' + e.message); } b.disabled = false; }; bar.append(b); };
  const say = s => { out.textContent += s + '\n'; };
  box.append(bar, out);
  const cfSay = async (u, b) => { if (!/cloudflareinsights\.com/.test(u && u.url || u)) return; try { b = b && b.text ? await b.text() : b; } catch (e) {} say('計數送出 ' + String(b).slice(0, 4000)); };
  { const X = XMLHttpRequest.prototype, op = X.open, sd = X.send, sb = navigator.sendBeacon, ft = window.fetch;
    X.open = function (m, u) { this._pu = u; return op.apply(this, arguments); }; X.send = function (b) { cfSay(this._pu, b); return sd.apply(this, arguments); };
    if (sb) navigator.sendBeacon = function (u, b) { cfSay(u, b); return sb.apply(navigator, arguments); };
    if (ft) window.fetch = function (u, o) { cfSay(u, o && o.body); return ft.apply(window, arguments); }; }
  const ltSum = (a, b) => { const x = lt.filter(e => e.startTime >= a && e.startTime < b); return `長工作 ${x.length} 次 共${ms(x.reduce((s, e) => s + e.duration, 0))} 最長${ms(Math.max(0, ...x.map(e => e.duration)))}`; };
  const frames = () => { const g = []; let last = performance.now(), run = true; const f = t => { g.push(t - last); last = t; if (run) requestAnimationFrame(f); }; requestAnimationFrame(f); return () => { run = false; const j = g.filter(x => x > 50); return `畫面 ${g.length} 格，卡頓(>50ms) ${j.length} 次，最長 ${ms(Math.max(0, ...g))}`; }; };
  const report = () => {
    const nav = performance.getEntriesByType('navigation')[0] || {}, rs = performance.getEntriesByType('resource');
    const fcp = (performance.getEntriesByType('paint').find(p => p.name === 'first-contentful-paint') || {}).startTime || 0;
    const by = {}; let tot = 0, totDec = 0;
    let enc = nav.encodedBodySize || 0; rs.forEach(r => { enc += r.encodedBodySize || 0; });
    rs.forEach(r => { const k = /\.woff2?|gstatic/.test(r.name) ? 'font' : r.initiatorType === 'link' || /\.css/.test(r.name) ? 'css' : /\.js/.test(r.name) ? 'js' : /\.json/.test(r.name) ? 'json' : /\.(png|jpe?g|webp|svg|gif)/.test(r.name) ? 'img' : 'other'; by[k] = (by[k] || 0) + (r.transferSize || 0); tot += r.transferSize || 0; totDec += r.decodedBodySize || 0; });
    tot += nav.transferSize || 0;
    say(`[${location.pathname.split('/').slice(-2).join('/')}] ${innerWidth}x${innerHeight}`);
    say(`HTML 開始收到 ${ms(nav.responseStart || 0)}，DOM 完成 ${ms(nav.domContentLoadedEventEnd || 0)}，全部載完 ${ms(nav.loadEventEnd || 0)}`);
    say(`第一次畫出東西 ${ms(fcp)}，最大內容 ${ms(lcp)}，字型全部好 ${fontsAt < 0 ? '還沒' : ms(fontsAt)}`);
    say(`下載(網路) 共 ${K(tot)}（HTML ${K(nav.transferSize || 0)}）` + Object.keys(by).map(k => ` ${k} ${K(by[k])}`).join(''));
    say(`第一次來（沒有存過）要下載 ${K(enc)}；檔案數 ${rs.length + 1}，解壓後 ${K(totDec + (nav.decodedBodySize || 0))}`);
    rs.filter(r => /\.woff|gstatic|googleapis/.test(r.name)).forEach(r => say(`  字型 ${r.name.split('/').pop().slice(0, 40)} ${K(r.transferSize || 0)}/${K(r.encodedBodySize || 0)} ${ms(r.responseEnd - r.startTime)}`));
    say(`載入期間 ${ltSum(0, (nav.loadEventEnd || performance.now()) + 2000)}`);
    say(`DOM 元素 ${document.getElementsByTagName('*').length} 個，錯誤 ${errs.length}${errs.length ? '：' + errs.slice(0, 3).join(' | ') : ''}`);
  };
  const check = () => {
    const bk = document.querySelector('.book'); if (!bk) return '（不是翻頁模式）';
    const body = bk.querySelector('.bk-vp > .bk-body'), num = document.querySelector('.bk-n');
    const cs = getComputedStyle(bk), iw = parseFloat(cs.getPropertyValue('--iw')), g = parseFloat(cs.getPropertyValue('--g')), step = iw + g;
    const m = /translate3d\((-?[\d.]+)px/.exec(body.style.transform || ''), tx = m ? -parseFloat(m[1]) : 0;
    const per = bk.classList.contains('two') ? 2 : 1, s = Math.round(tx / step);
    const a = +(/^(\d+)/.exec(num.textContent) || [])[1], tot = +(/\/ (\d+)/.exec(num.textContent) || [])[1];
    const bad = [];
    if (Math.abs(tx - s * step) > 1) bad.push('位置沒對齊頁');
    if (a !== s * per + 1) bad.push(`頁碼${a}≠位置${s * per + 1}`);
    if (document.querySelector('.bk-leaf.show')) bad.push('翻頁紙沒收起');
    if (bk.querySelector(':scope > .bk-face.show')) bad.push('左頁紙沒收起');
    if (!(a >= 1 && a <= tot)) bad.push('頁碼超出');
    const r = bk.getBoundingClientRect(); if (r.top < -2 || r.top > 200) bk.dataset.top = r.top;
    return (bad.length ? '✗ ' + bad.join('、') : '✓ 正常') + `（第 ${a} / ${tot} 頁，${per} 頁攤開）`;
  };
  const click = el => el && el.dispatchEvent(new MouseEvent('click', { bubbles: true, cancelable: true }));
  const pgn = () => +(/^(\d+)/.exec((document.querySelector('.bk-n') || {}).textContent || '') || [])[1] || 0;
  const stp = () => /–/.test((document.querySelector('.bk-n') || {}).textContent || '') ? 2 : 1;
  const tot = () => +(/\/ (\d+)/.exec((document.querySelector('.bk-n') || {}).textContent || '') || [])[1] || 0;
  const want = (p0, n) => { const s = stp(), t = tot(); let w = p0 + n * s; return Math.min(Math.max(1, w), Math.max(1, t - s + 1)); };
  const miss = w => { const a = pgn(); return Math.abs(a - w) <= 1 ? '，頁數正確' : `，應該約在第 ${w} 頁、實際第 ${a} 頁`; };
  btn('讀取', async () => { report(); });
  btn('翻頁壓力', async () => {
    const nx = document.querySelector('.bk-nx'), pv = document.querySelector('.bk-pv');
    if (!nx) return say('先切到翻頁模式');
    const T = performance.now(), fr = frames();
    let p0 = pgn(); for (let i = 0; i < 40; i++) { click(nx); await sleep(45); }
    await sleep(700); say('連按下一頁 40 次（每 45ms，停手 0.7 秒後看）：' + check() + miss(want(p0, 40)));
    p0 = pgn(); for (let i = 0; i < 40; i++) { click(pv); await sleep(45); }
    await sleep(700); say('連按上一頁 40 次：' + check() + miss(want(p0, -40)));
    p0 = pgn(); for (let i = 0; i < 30; i++) { click(i % 2 ? pv : nx); await sleep(25); }
    await sleep(700); say('前後交替 30 次（每 25ms）：' + check() + miss(p0));
    for (let i = 0; i < 12; i++) { click(nx); await sleep(700); }
    say('正常速度翻 12 頁：' + check());
    const last = document.querySelector('.bk-last'), first = document.querySelector('.bk-first');
    for (let i = 0; i < 6; i++) { click(last); await sleep(60); click(first); await sleep(60); }
    click(last); await sleep(400); for (let i = 0; i < 8; i++) { click(nx); await sleep(40); }
    say('首頁/末頁來回、末頁再往後：' + check());
    click(first); await sleep(900);
    say(`${fr()}；${ltSum(T, performance.now())}；最後：${check()}；錯誤 ${errs.length}`);
  });
  const loaf = []; try { new PerformanceObserver(l => l.getEntries().forEach(e => loaf.push(e))).observe({ type: 'long-animation-frame', buffered: false }); } catch (e) {}
  const loafSum = (a, b) => {
    const x = loaf.filter(e => e.startTime + e.duration >= a && e.startTime < b); if (!x.length) return '沒有長畫格';
    let sc = 0, fo = 0, rd = 0, sl = 0; const who = {};
    x.forEach(e => { (e.scripts || []).forEach(s => { sc += s.duration; fo += s.forcedStyleAndLayoutDuration || 0; const k = (s.invoker || '') + ' ' + (s.sourceFunctionName || ''); who[k] = (who[k] || 0) + s.duration; }); if (e.renderStart) rd += e.startTime + e.duration - e.renderStart; if (e.styleAndLayoutStart) sl += e.startTime + e.duration - e.styleAndLayoutStart; });
    const top = Object.entries(who).sort((p, q) => q[1] - p[1]).slice(0, 3).map(([k, v]) => k.trim().slice(0, 40) + ' ' + ms(v)).join('；');
    return `長畫格 ${x.length} 個 共${ms(x.reduce((s, e) => s + e.duration, 0))}：程式 ${ms(sc)}（其中強迫排版 ${ms(fo)}）、畫面更新 ${ms(rd)}（排版+畫 ${ms(sl)}）｜${top}`;
  };
  btn('單頁細看', async () => {
    const nx = document.querySelector('.bk-nx'), pv = document.querySelector('.bk-pv'), num = document.querySelector('.bk-n');
    if (!nx) return say('先切到翻頁模式');
    const pg = () => +(/^(\d+)/.exec(num.textContent) || [])[1];
    for (const [nm, el] of [['下一頁', nx], ['上一頁', pv]]) {
      const T = performance.now(); let lost = 0, stuck = 0; const sync = [], paint = [];
      for (let i = 0; i < 8; i++) {
        const a = pg(), t = performance.now(); click(el); sync.push(performance.now() - t);
        await new Promise(r => requestAnimationFrame(() => requestAnimationFrame(r))); paint.push(performance.now() - t);
        await sleep(600); if (document.querySelector('.bk-leaf.show')) stuck++;
        await sleep(300); if (pg() === a) lost++;
      }
      const av = v => ms(v.reduce((s, x) => s + x, 0) / v.length), mx = v => ms(Math.max(...v));
      say(`${nm} 8 次：按下去的程式 平均${av(sync)} 最長${mx(sync)}；到畫面出來 平均${av(paint)} 最長${mx(paint)}；600ms 後紙還在 ${stuck} 次；沒翻到 ${lost} 次`);
      say('  ' + loafSum(T, performance.now()));
    }
  });
  const EXP = [['原本', ''],
    ['A 紙頁一直畫著、用透明藏', '.bk-face,.bk-leaf{visibility:visible!important}.bk-leaf:not(.show),.book>.bk-face:not(.show){opacity:0!important}'],
    ['B 不畫翻頁紙', '.bk-leaf,.book>.bk-face{display:none!important}'],
    ['C 紙頁隔離排版', '.bk-face,.bk-leaf,.bk-clip{contain:strict}']];
  let ex = 0;
  btn('換實驗', async () => {
    ex = (ex + 1) % EXP.length; let st = document.getElementById('xjexp');
    if (!st) { st = document.createElement('style'); st.id = 'xjexp'; document.head.appendChild(st); }
    st.textContent = EXP[ex][1]; say('現在實驗：' + EXP[ex][0]);
  });
  btn('捲動壓力', async () => {
    const T = performance.now(), fr = frames(), H = document.documentElement.scrollHeight;
    for (let y = 0; y < H; y += 900) { scrollTo(0, y); await new Promise(r => requestAnimationFrame(r)); }
    for (let y = H; y > 0; y -= 2400) { scrollTo(0, y); await new Promise(r => requestAnimationFrame(r)); }
    scrollTo(0, 0); await sleep(300);
    say(`捲動到底再回來（高 ${H}px）：${fr()}；${ltSum(T, performance.now())}；錯誤 ${errs.length}`);
  });
  btn('選單壓力', async () => {
    const bs = [...document.querySelectorAll('button[aria-haspopup="true"]')].filter(b => b.offsetParent);
    const T = performance.now(), fr = frames(); let worst = 0;
    for (let k = 0; k < 6; k++) for (const b of bs) { click(b); await sleep(20); worst = Math.max(worst, [...document.querySelectorAll('.thm,[role=menu]')].filter(m => !m.hidden && m.getClientRects().length).length); }
    await sleep(200); click(document.body); await sleep(200);
    const open = [...document.querySelectorAll('.thm,[role=menu]')].filter(m => !m.hidden && m.getClientRects().length).length;
    say(`快速開關 ${bs.length} 個選單 ×6：同時打開最多 ${worst} 個（應該 ≤1），最後還開著 ${open} 個；${fr()}；${ltSum(T, performance.now())}；錯誤 ${errs.length}`);
  });
  btn('檢查', async () => say('現在：' + check() + `；錯誤 ${errs.length}${errs.length ? '：' + errs.slice(-3).join(' | ') : ''}`));
  btn('清除', async () => { out.textContent = ''; });
  const setMode = (pg, pp) => { try { localStorage.setItem('xj-page', pg); if (pp) localStorage.setItem('xj-pp', pp); } catch (e) {} location.reload(); };
  btn('捲動模式', async () => setMode('0'));
  btn('翻頁一頁', async () => setMode('1', '1'));
  btn('翻頁兩頁', async () => setMode('1', '2'));
  if (/[?&]perf=q\b/.test(location.search)) { const hide = () => { if (document.body) [...document.body.children].forEach(e => { if (e !== box && e.tagName !== 'SCRIPT') e.setAttribute('aria-hidden', 'true'); }); }; hide(); addEventListener('DOMContentLoaded', hide); addEventListener('load', hide); setInterval(hide, 500); }
  const mount = () => document.body.append(box);
  if (document.body) mount(); else addEventListener('DOMContentLoaded', mount);
  addEventListener('load', () => setTimeout(report, 2500));
})();
