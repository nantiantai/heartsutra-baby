(() => {
  if (window.XJSDL) return;
  const DLC = 'xj-dl-v1', PC = 'xj-dl-part', IDX = 'xj-dl', JOB = 'xj-sdl', RUN = 'xj-dl-run', PLAN = 'xj-sdl-plan', PROG = 'xj-sdl-prog', HB = 'xj-sdl-hb';
  const AUD = 'https://heartsutra-baby-audio.nantiantai.workers.dev/';
  const me0 = document.currentScript && document.currentScript.src;
  const ROOT = new URL('../', me0 || location.href).href, RP = new URL(ROOT).pathname;
  const ls = {
    get: k => { try { return localStorage.getItem(k); } catch (e) { return null; } },
    set: (k, v) => { try { localStorage.setItem(k, v); } catch (e) {} },
    del: k => { try { localStorage.removeItem(k); } catch (e) {} }
  };
  const getJ = (k, d) => { try { const o = JSON.parse(ls.get(k) || 'null'); return o && typeof o === 'object' ? o : d; } catch (e) { return d; } };
  const idx = () => getJ(IDX, {});
  const setIdx = o => ls.set(IDX, JSON.stringify(o));
  const jobs = () => getJ(JOB, {});
  const setJob = (id, m) => { const o = jobs(); if (m) o[id] = m; else delete o[id]; if (Object.keys(o).length) ls.set(JOB, JSON.stringify(o)); else ls.del(JOB); };
  const plan = () => { const p = getJ(PLAN, null); return p && p.id && Array.isArray(p.vols) ? p : null; };
  const setPlan = p => { if (p) ls.set(PLAN, JSON.stringify(p)); else { ls.del(PLAN); ls.del(PROG); } };
  const upd = (seq, f) => { const p = plan(); if (!p || p.seq !== seq) return null; f(p); setPlan(p); return p; };
  const TAB = (() => { try { let t = sessionStorage.getItem('xj-tab'); if (!t) { t = Math.random().toString(36).slice(2); sessionStorage.setItem('xj-tab', t); } return t; } catch (e) { return Math.random().toString(36).slice(2); } })();
  const C = (() => { try { return JSON.parse(document.getElementById('catalog').textContent); } catch (e) { return { series: [] }; } })();
  const sOf = id => C.series.find(s => s.id === id);
  const isOff = () => navigator.onLine === false || /[?&]offtest/.test(location.search);
  const hasC = typeof caches !== 'undefined' && !!window.fetch;
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
  const mb = b => b >= 1e9 ? (b / 1073741824).toFixed(1) + ' GB' : Math.max(1, Math.round(b / 1048576)) + ' MB';
  const vname = v => typeof v.n === 'number' ? '第' + v.n + '卷' : v.n;
  const vlabel = (s, v) => s.name + ' ' + vname(v);
  const vid = v => String(v.k || '').replace(/^xj-sync-/, '').replace(/-v\d+$/, '');
  const pageURL = v => ROOT + v.p, key = v => RP + v.p;
  const audKey = nm => ROOT + '__dl/' + encodeURIComponent(nm);
  const bgKey = id => ROOT + '__bg/' + encodeURIComponent(id);
  const iOS = /iP(hone|ad|od)/.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
  const standalone = (window.matchMedia && matchMedia('(display-mode: standalone)').matches) || navigator.standalone === true;
  const abortErr = () => Object.assign(new Error('stop'), { name: 'AbortError' });
  const bgOK = () => !iOS && !/[?&]nobgf/.test(location.search) && !ls.get('xj-nobgf') && 'serviceWorker' in navigator && typeof BackgroundFetchManager !== 'undefined';

  const pool = async (arr, n, f) => { let i = 0; await Promise.all(Array.from({ length: Math.min(n, arr.length) }, async () => { while (i < arr.length) { const k = i++; await f(arr[k], k); } })); };

  let nameFor = null;
  const ver = (() => { const s = document.querySelector('script[src*="assets/eye.js"]'); const m = s && /[?&]v=(\d+)/.exec(s.getAttribute('src')); return m ? m[1] : ''; })();
  async function names() {
    if (nameFor) return nameFor;
    const r = await fetch(ROOT + 'assets/reader.js' + (ver ? '?v=' + ver : ''), { credentials: 'same-origin' });
    const t = await r.text();
    const a = t.indexOf('const N70 = ['), b = a < 0 ? -1 : t.indexOf('const name = !D.video', a);
    if (b < 0) throw new Error('names');
    const f = new Function(t.slice(a, b) + '\nreturn nameFor;')();
    nameFor = (s, v) => { if (v.nv) return ''; try { return f(s.name, v.n, v.p) || ''; } catch (e) { return ''; } };
    return nameFor;
  }

  const assetsOf = (html, base) => {
    const out = new Set();
    const add = s => { try { const x = new URL(s.replace(/&amp;/g, '&'), base); x.hash = ''; if (x.origin === location.origin && x.href.startsWith(ROOT) && !/\/sw\.js$|\/__dl\//.test(x.pathname) && !/\.html$/.test(x.pathname)) out.add(x.href); } catch (e) {} };
    html.replace(/<(?:script|link|img)\b[^>]*?\b(?:src|href)="([^"]+)"/g, (m, s) => { add(s); return m; });
    html.replace(/url\(\s*["']?([^"')]+\.woff2?)["']?\s*\)/g, (m, s) => { add(s); return m; });
    return out;
  };

  const st = {};
  const S = id => st[id] || (st[id] = { view: '', est: null });
  let run = null, cur = null, wl = null;

  function count(s) {
    const ix = idx(); let t = 0, a = 0;
    s.vols.forEach(v => { const e = ix[key(v)]; if (e) { t++; if (e.a) a++; } });
    return { t, a, n: s.vols.length };
  }

  function audLeft(s, e) {
    const ix = idx(); let n = 0, b = 0;
    s.vols.forEach(v => { const k = key(v), x = e.aBy[k]; if (x && !(ix[k] && ix[k].a)) { n++; b += x; } });
    return { n, b };
  }
  const noVid = s => s.vols.filter(v => v.nv);

  async function headLen(nm, sig) {
    try { const r = await fetch(AUD + encodeURIComponent(nm), { method: 'HEAD', mode: 'cors', credentials: 'omit', cache: 'no-store', signal: sig }); if (r.ok) return +r.headers.get('Content-Length') || 0; }
    catch (x) { if (x && x.name === 'AbortError') throw x; }
    return 0;
  }
  async function estimate(s) {
    const o = S(s.id), e = o.est = { calc: true, t: 0, a: 0, aN: 0, aBy: {}, miss: [], free: null, noA: false };
    paint(s.id);
    let fn = null; try { fn = await names(); } catch (x) {}
    let tb = 3.2e6;
    await pool(s.vols, 8, async v => {
      let n = 0;
      try { const r = await fetch(pageURL(v), { method: 'HEAD', credentials: 'same-origin', cache: 'no-cache' }); n = +r.headers.get('Content-Length') || 0; if (n && r.headers.get('Content-Encoding')) n *= 4; } catch (x) {}
      tb += (n || 80000) + 50000;
    });
    e.t = tb;
    if (fn) {
      await pool(s.vols, 6, async v => {
        const nm = fn(s, v);
        if (!nm) { e.miss.push(v); return; }
        const n = await headLen(nm);
        if (n) { e.a += n; e.aN++; e.aBy[key(v)] = n; } else e.miss.push(v);
      });
    } else e.miss = s.vols.slice();
    e.noA = !e.aN;
    if (hasC) try {
      const c = await caches.open(DLC), ix = idx(); let ch = false;
      for (const v of s.vols) { const k = key(v), x = ix[k]; if (x && x.a && !(await c.match(audKey(x.a)))) { const o = Object.assign({}, x, { x: 1 }); delete o.a; ix[k] = o; ch = true; e.lost = (e.lost || 0) + 1; } }
      if (ch) setIdx(ix);
    } catch (x) {}
    e.miss.sort((x, y) => s.vols.indexOf(x) - s.vols.indexOf(y));
    try { if (navigator.storage && navigator.storage.persisted) e.per = await navigator.storage.persisted(); } catch (x) {}
    try { if (navigator.storage && navigator.storage.estimate) { const q = await navigator.storage.estimate(); if (q && q.quota) { e.use = q.usage || 0; e.quo = q.quota; } if (q && q.quota) e.free = Math.max(0, q.quota - (q.usage || 0)); } } catch (x) {}
    e.calc = false;
    paint(s.id);
  }

  async function saveShared(c, sig, me) {
    const ix = await fetch(ROOT + 'index.html', { cache: 'no-cache', credentials: 'same-origin', signal: sig });
    const it = ix.ok ? await ix.text() : '';
    if (/<\/html>\s*$/i.test(it)) {
      for (const u of [ROOT + 'index.html', ROOT]) await c.put(u, new Response(it, { headers: { 'Content-Type': 'text/html; charset=utf-8' } }));
    }
    const want = new Set(it ? assetsOf(it, ROOT + 'index.html') : []);
    ['icons/icon-192.png', 'icons/apple-touch-icon.png'].forEach(p => want.add(ROOT + p));
    const css = [...want].find(u => /\/assets\/reader\.css/.test(u)) || ROOT + 'assets/reader.css' + (ver ? '?v=' + ver : '');
    try {
      const t = await (await fetch(css, { credentials: 'same-origin', signal: sig })).text();
      t.replace(/url\(\s*["']?([^"')]+\.woff2?)["']?\s*\)/g, (m, s) => { try { want.add(new URL(s, css).href); } catch (e) {} return m; });
      want.add(css);
    } catch (e) { if (e && e.name === 'AbortError') throw e; }
    await getAll(c, want, sig, me);
  }
  async function getAll(c, set, sig, me) {
    const need = [];
    for (const u of set) if (!(await c.match(u))) need.push(u);
    let bad = 0;
    await pool(need, 6, async u => {
      if (me.dead()) return;
      try { const r = await fetch(u, { credentials: 'same-origin', signal: sig }); if (r.ok) { me.got += +r.headers.get('Content-Length') || 0; await c.put(u, r); } else bad++; } catch (e) { if (e && e.name === 'AbortError') throw e; bad++; }
    });
    me.chk();
    if (bad) throw new Error('assets');
  }

  async function savePage(c, v, sig, me) {
    const u = ROOT + v.p;
    const r = await fetch(u, { cache: 'no-cache', credentials: 'same-origin', signal: sig });
    if (!r.ok) throw new Error('http ' + r.status);
    const t = await r.text();
    if (!/<\/html>\s*$/i.test(t)) throw new Error('short');
    await getAll(c, assetsOf(t, u), sig, me);
    await c.put(u, new Response(t, { headers: { 'Content-Type': 'text/html; charset=utf-8' } }));
    me.got += t.length;
    return t.length;
  }

  const spaceFor = async n => {
    if (!(navigator.storage && navigator.storage.estimate)) return;
    let q = null; try { q = await navigator.storage.estimate(); } catch (e) {}
    if (q && q.quota && q.quota - (q.usage || 0) < n * 1.15 + 5e6) throw Object.assign(new Error('space'), { name: 'QuotaExceededError' });
  };
  async function body(res, me) {
    const rd = res.body && res.body.getReader ? res.body.getReader() : null;
    if (!rd) { const b = await res.blob(); me.got += b.size; me.cur += b.size; return b; }
    const parts = [];
    for (;;) {
      const { done, value } = await rd.read();
      if (done) break;
      if (me.dead()) { try { rd.cancel(); } catch (e) {} throw abortErr(); }
      parts.push(value); me.got += value.length; me.cur += value.length; me.tick();
    }
    return new Blob(parts);
  }
  const putAud = (c, nm, blob) => c.put(audKey(nm), new Response(new Blob([blob], { type: 'audio/mpeg' }), { headers: { 'Content-Type': 'audio/mpeg', 'Content-Length': String(blob.size) } }));

  async function saveWhole(c, nm, sig, me) {
    const res = await fetch(AUD + encodeURIComponent(nm), { mode: 'cors', credentials: 'omit', cache: 'no-store', signal: sig });
    if (!res.ok) throw new Error('http ' + res.status);
    const total = +res.headers.get('Content-Length') || 0;
    if (total) await spaceFor(total);
    me.cur = 0; me.curT = total;
    const g0 = me.got, blob = await body(res, me);
    if (!blob.size || (total && blob.size !== total)) { me.got = g0; throw new Error('short'); }
    await putAud(c, nm, blob);
    return blob.size;
  }
  const CH = 2 * 1048576;
  async function saveParts(c, nm, sig, me) {
    const u = AUD + encodeURIComponent(nm), total = await headLen(nm, sig);
    if (!total) return saveWhole(c, nm, sig, me);
    const pc = await caches.open(PC), n = Math.ceil(total / CH);
    const pk = i => ROOT + '__part/' + encodeURIComponent(nm) + '/' + total + '/' + i;
    const blobs = [];
    me.cur = 0; me.curT = total;
    let have = 0;
    for (let i = 0; i < n; i++) { if (await pc.match(pk(i))) have += Math.min(CH, total - i * CH); }
    await spaceFor(total * 2 - have);
    for (let i = 0; i < n; i++) {
      me.chk();
      const a = i * CH, b = Math.min(total, a + CH) - 1, want = b - a + 1;
      const m = await pc.match(pk(i));
      let bl = m ? await m.blob() : null;
      if (bl && bl.size === want) { me.got += want; me.cur += want; me.tick(); }
      else {
        let r;
        try { r = await fetch(u, { headers: { Range: `bytes=${a}-${b}` }, mode: 'cors', credentials: 'omit', cache: 'no-store', signal: sig }); }
        catch (x) { if (x && x.name === 'AbortError') throw x; if (i === 0 && !isOff()) return saveWhole(c, nm, sig, me); throw x; }
        if (r.status === 200 && i === 0) { try { r.body && r.body.cancel(); } catch (x) {} return saveWhole(c, nm, sig, me); }
        if (r.status !== 206) throw new Error('http ' + r.status);
        const g0 = me.got, c0 = me.cur;
        bl = await body(r, me);
        if (bl.size !== want) { me.got = g0; me.cur = c0; throw new Error('short'); }
        await pc.put(pk(i), new Response(bl));
      }
      blobs.push(bl);
    }
    const blob = new Blob(blobs, { type: 'audio/mpeg' });
    if (blob.size !== total) throw new Error('short');
    await putAud(c, nm, blob);
    for (let i = 0; i < n; i++) await pc.delete(pk(i));
    me.cur = 0; me.curT = 0;
    return total;
  }

  async function reconcile(p, c) {
    const ix = idx(), left = [];
    let ch = false;
    for (const v of p.vols) {
      if (!v.nm) continue;
      const m = await c.match(audKey(v.nm)), e = ix[v.k];
      if (m) {
        if (!e || e.a !== v.nm) { const n = +m.headers.get('Content-Length') || (await m.blob()).size; const o = Object.assign({}, e || { t: Date.now(), n: v.l }, { a: v.nm, s: n }); delete o.x; ix[v.k] = o; ch = true; }
      } else {
        if (e && e.a) { const o = Object.assign({}, e, { x: 1 }); delete o.a; ix[v.k] = o; ch = true; }
        left.push(v);
      }
    }
    if (ch) setIdx(ix);
    return left;
  }
  function base(p) {
    const ix = idx(), N = p.vols.length || 1, need = p.need || [];
    let t = 0, a = 0;
    p.vols.forEach(v => { const e = ix[v.k]; if (e) { t++; if (e.a && need.includes(v.k)) a += +e.s || 0; } });
    return Math.round((p.tt || 0) * t / N) + a;
  }

  let progT = 0, retryT = 0, fails = 0, bgPoll = 0;
  const setProg = (o, force) => {
    cur = o;
    if (force || Date.now() - progT > 700) { progT = Date.now(); ls.set(PROG, JSON.stringify(o)); }
    paint(o.id);
  };
  const beat = () => ls.set(HB, JSON.stringify({ tab: TAB, t: Date.now() }));
  const busyElsewhere = () => { const h = getJ(HB, null); return h && h.tab !== TAB && Date.now() - h.t < 12000; };

  async function drive() {
    const p = plan();
    if (!p) { clearInterval(bgPoll); bgPoll = 0; return; }
    if (p.ps || run || !hasC || isOff()) return;
    if (busyElsewhere()) { clearTimeout(retryT); retryT = setTimeout(drive, 13000); return; }
    const ac = window.AbortController ? new AbortController() : null;
    const tot = () => { const q = plan() || p; return (q.tt || 0) + (q.m === 'a' ? q.aTot || 0 : 0); };
    const me = run = {
      seq: p.seq, ac, got: base(p), cur: 0, curT: 0, ph: 't', k: 0, N: 0,
      dead: () => { const q = plan(); return run !== me || !q || q.seq !== p.seq || !!q.ps; },
      chk: () => { if (me.dead()) throw abortErr(); if (isOff()) throw new Error('offline'); },
      tick: () => setProg({ id: p.id, ph: me.ph, k: me.k, N: me.N, got: me.got, tot: tot(), cur: me.cur, curT: me.curT })
    };
    beat(); const hb = setInterval(beat, 3000);
    if (document.querySelector('.sx-dl')) wake(true);
    let err = null, bg = false;
    try { bg = await work(p, me, ac ? ac.signal : undefined); fails = 0; }
    catch (x) { err = x; }
    clearInterval(hb);
    if (run !== me) return;
    { const h = getJ(HB, null); if (h && h.tab === TAB) ls.del(HB); }
    run = null; ls.set(RUN, '0'); wake(false);
    const q = plan();
    if (err && q && q.seq === p.seq) {
      if (err.name === 'QuotaExceededError') upd(p.seq, x => { x.ps = 1; x.err = 'space'; });
      else if (err.name === 'AbortError' || isOff() || q.ps) {  }
      else if (++fails <= 3) { clearTimeout(retryT); retryT = setTimeout(drive, [5e3, 2e4, 6e4][fails - 1]); }
      else { fails = 0; upd(p.seq, x => { x.err = 'net'; }); }
    }
    clearInterval(bgPoll); bgPoll = 0;
    if (bg && plan()) bgPoll = setInterval(() => { if (!run) drive(); }, 20000);
    else if (cur && cur.id === p.id) cur = null;
    paint(p.id);
  }

  async function work(p, me, sig) {
    const c = await caches.open(DLC);
    const N = p.vols.length;
    ls.set(RUN, String(Date.now()));
    me.ph = 't'; me.N = N; me.k = 0;
    if (!p.td) {
      me.tick();
      if (!p.sh) { await saveShared(c, sig, me); p = upd(p.seq, q => { q.sh = 1; }) || p; }
      for (let i = 0; i < N; i++) {
        me.chk();
        const v = p.vols[i]; me.k = i + 1; me.tick();
        ls.set(RUN, String(Date.now()));
        let ps = 0;
        if (!(await c.match(ROOT + v.p))) ps = await savePage(c, v, sig, me);
        const ix = idx();
        if (!ix[v.k]) { ix[v.k] = { x: 1, s: ps, t: Date.now(), n: v.l }; setIdx(ix); }
      }
      p = upd(p.seq, q => { q.td = 1; }) || p;
    }
    if (p.m !== 'a') return finish(p);
    if (p.bg) {
      const r = await bgCheck(p);
      if (r === 'run') return true;
      p = plan() || p;
    }
    const left = await reconcile(p, c);
    if (!left.length) return finish(p);
    me.chk();
    me.ph = 'a'; me.N = p.vols.filter(v => v.nm).length;
    if (left.some(v => !(p.need || []).includes(v.k))) p = upd(p.seq, q => { q.need = [...new Set([...(q.need || []), ...left.map(v => v.k)])]; q.aTot = 0; }) || p;
    if (!p.aTot) {
      let t = 0; await pool(left, 6, async v => { const n = await headLen(v.nm, sig); t += n; });
      const ix = idx(), need = p.need || [];
      const done = p.vols.reduce((s, v) => s + (ix[v.k] && ix[v.k].a && need.includes(v.k) ? +ix[v.k].s || 0 : 0), 0);
      p = upd(p.seq, q => { q.aTot = t + done; }) || p;
    }
    if (bgOK() && !p.nobg && await viaBg(p, left, me, sig)) return true;
    const aV = p.vols.filter(v => v.nm).map(v => v.k);
    for (const v of left) {
      me.chk();
      me.k = aV.indexOf(v.k) + 1; me.cur = 0; me.curT = 0; me.tick();
      ls.set(RUN, String(Date.now()));
      const n = await saveParts(c, v.nm, sig, me);
      const ix = idx(), o = Object.assign({}, ix[v.k] || { t: Date.now(), n: v.l }, { a: v.nm, s: n });
      delete o.x; ix[v.k] = o; setIdx(ix);
    }
    return finish(p);
  }

  function finish(p) {
    const q = plan();
    if (q && q.seq === p.seq) setPlan(null);
    setJob(p.id, null);
    caches.delete(PC).catch(() => {});
    cur = null;
    const o = st[p.id]; if (o && o.view) o.view = 'done';
    return false;
  }

  const watched = new Set();
  async function swReg() { try { return await Promise.race([navigator.serviceWorker.ready, new Promise(r => setTimeout(() => r(null), 4000))]); } catch (e) { return null; } }
  async function bgState(id) { try { const m = await (await caches.open(PC)).match(bgKey(id)); return m ? await m.text() : ''; } catch (e) { return ''; } }
  function watchBg(p, f) {
    const b = base(p);
    const show = () => setProg({ id: p.id, ph: 'bg', k: 0, N: 0, got: b + (f.downloaded || 0), tot: (p.tt || 0) + (p.aTot || 0) }, true);
    show();
    if (watched.has(f.id)) return;
    watched.add(f.id);
    f.addEventListener('progress', () => { const q = plan(); if (q && q.bg === f.id) show(); if (f.result) setTimeout(() => { if (!run) drive(); }, 1500); });
  }
  async function bgCheck(p) {
    const reg = await swReg();
    const f = reg && reg.backgroundFetch ? await reg.backgroundFetch.get(p.bg).catch(() => null) : null;
    if (f) { if (!f.result) watchBg(p, f); return 'run'; }
    const s = await bgState(p.bg);
    upd(p.seq, q => { delete q.bg; q.bgN = (q.bgN || 0) + 1; if (s === 'abort') q.ps = 1; if (q.bgN >= 3) q.nobg = 1; });
    if (s === 'abort') throw abortErr();
    return 'done';
  }
  async function viaBg(p, left, me, sig) {
    const reg = await swReg();
    if (!reg || !reg.backgroundFetch) return false;
    const urls = [...new Set(left.map(v => AUD + encodeURIComponent(v.nm)))];
    let total = 0;
    await pool(urls, 6, async u => { const n = await headLen(decodeURIComponent(u.slice(AUD.length)), sig); total = total < 0 || !n ? -1 : total + n; });
    me.chk();
    const id = 'xj-sdl:' + p.seq + ':' + (p.bgN || 0);
    let f;
    try {
      f = await reg.backgroundFetch.fetch(id, urls.map(u => new Request(u, { mode: 'cors', credentials: 'omit' })), {
        title: `心經寶寶・下載「${p.name}」音檔（${urls.length} 卷）`,
        icons: [{ src: ROOT + 'icons/icon-192.png', sizes: '192x192', type: 'image/png' }],
        downloadTotal: total > 0 ? total : 0
      });
    } catch (e) { upd(p.seq, q => { q.nobg = 1; }); return false; }
    p = upd(p.seq, q => { q.bg = id; }) || p;
    watchBg(p, f);
    return true;
  }
  if (hasC && 'serviceWorker' in navigator) navigator.serviceWorker.addEventListener('message', e => { if (e.data && e.data.xjsdl) setTimeout(() => { if (!run) drive(); }, 500); });

  async function pause(id) {
    const p = plan(); if (!p || p.id !== id) return;
    upd(p.seq, q => { q.ps = 1; q.err = ''; });
    if (run && run.seq === p.seq) { try { run.ac && run.ac.abort(); } catch (e) {} }
    if (p.bg) { const reg = await swReg(); const f = reg && reg.backgroundFetch ? await reg.backgroundFetch.get(p.bg).catch(() => null) : null; if (f) { try { await f.abort(); } catch (e) {} } }
    cur = null; paint(id);
  }
  function resume(s) {
    const p = plan();
    if (p && p.id === s.id) { upd(p.seq, q => { q.ps = 0; q.err = ''; delete q.bg; }); fails = 0; S(s.id).msg = ''; paint(s.id); drive(); return; }
    start(s, jobs()[s.id] === 't' ? 't' : 'a');
  }

  const wake = async on => {
    try { if (on && 'wakeLock' in navigator && !wl && document.visibilityState === 'visible') { wl = await navigator.wakeLock.request('screen'); wl.addEventListener('release', () => { wl = null; }); } else if (!on && wl) { await wl.release(); wl = null; } } catch (e) { wl = null; }
  };

  async function start(s, mode) {
    const o = S(s.id), p0 = plan();
    if (p0 && p0.id !== s.id && !p0.ps && !p0.err) { o.msg = '另一個系列正在下載，等它下載完（或暫停）再開始這一個。'; paint(s.id); return; }
    if (!hasC) { o.msg = '這個瀏覽器不能下載，請改用 Safari 或 Chrome。'; paint(s.id); return; }
    if (isOff()) { o.msg = '現在沒有網路，連上網路後再下載。'; paint(s.id); return; }
    try { if (navigator.storage && navigator.storage.persist) navigator.storage.persist().catch(() => {}); } catch (e) {}
    let fn = null;
    if (mode === 'a') { try { fn = await names(); } catch (e) { o.msg = '現在連不上網站，請稍後再試。'; paint(s.id); return; } }
    if (p0 && p0.id !== s.id) setJob(p0.id, p0.m);
    if (s.name === '心經70問答') {
      try { const vd = await (await fetch(ROOT + 'assets/vdur.json', { cache: 'no-cache' })).json() || {}; s.vols.forEach(v => { const id = vid(v); if (id && vd[id] > 0 && !(+ls.get('xj-vd-' + id) > 0)) ls.set('xj-vd-' + id, String(vd[id])); }); } catch (x) {}
    }
    const e = o.est || {}, ix = idx();
    const vols = s.vols.map(v => ({ p: v.p, k: key(v), l: vlabel(s, v), nm: fn ? fn(s, v) : '' }));
    const need = vols.filter(v => v.nm && !(ix[v.k] && ix[v.k].a));
    const aTot = e.aBy ? need.reduce((t, v) => t + (e.aBy[v.k] || 0), 0) : 0;
    setPlan({ id: s.id, name: s.name, m: mode, vols, seq: Date.now().toString(36) + Math.random().toString(36).slice(2, 6), tt: e.t || 0, aTot, need: need.map(v => v.k), ps: 0, t: Date.now() });
    setJob(s.id, null);
    fails = 0; o.view = 'run'; o.msg = ''; cur = null; paint(s.id);
    drive();
  }

  async function del(s) {
    const o = S(s.id), p = plan();
    if (p && p.id === s.id) {
      setPlan(null);
      if (run && run.seq === p.seq) { try { run.ac && run.ac.abort(); } catch (e) {} }
      if (p.bg) {
        try { await (await caches.open(PC)).put(bgKey(p.bg), new Response('del')); } catch (e) {}
        const reg = await swReg(); const f = reg && reg.backgroundFetch ? await reg.backgroundFetch.get(p.bg).catch(() => null) : null;
        if (f) { try { await f.abort(); } catch (e) {} }
      }
      cur = null;
    }
    try {
      const c = await caches.open(DLC), ix = idx(), fn = await names().catch(() => null), pre = [];
      for (const v of s.vols) {
        const e = ix[key(v)];
        await c.delete(pageURL(v));
        const nm = (e && e.a) || (fn ? fn(s, v) : '');
        if (nm) { await c.delete(audKey(nm)); pre.push(ROOT + '__part/' + encodeURIComponent(nm) + '/'); }
        delete ix[key(v)];
      }
      setIdx(ix);
      const dropParts = async () => { try { const pc = await caches.open(PC); for (const k of await pc.keys()) if (pre.some(x => k.url.startsWith(x))) await pc.delete(k); } catch (e) {} };
      await dropParts(); setTimeout(dropParts, 1500);
      if (!Object.keys(ix).length) await caches.delete(DLC);
    } catch (e) {}
    setJob(s.id, null);
    o.view = 'gone'; o.msg = '';
    paint(s.id);
  }

  const NOTE_BG = '音檔已交給手機系統下載：可以離開這個網站、關掉瀏覽器，下載都會繼續，通知列看得到進度。';
  const NOTE_IOS = '下載會在背後繼續，可以照常讀別卷、聽音檔、看影片。切到別的 App 或鎖上螢幕時，iPhone 會讓下載先停下來；回到這個網站任何一頁，就會自動接著下載，不用再按。';
  const NOTE_ALL = '下載會在背後繼續，可以照常讀別卷、聽音檔、看影片。關掉這個網站時會先停下來；下次打開這個網站任何一頁，就會自動接著下載，不用再按。';
  const prNow = p => (cur && cur.id === p.id ? cur : null) || (() => { const x = getJ(PROG, null); return x && x.id === p.id ? x : null; })();
  const runText = p => {
    const x = prNow(p);
    if (!x) return '正在準備下載…';
    const amt = `已下載 ${mb(x.got || 0)}${x.tot ? `（共約 ${mb(Math.max(x.tot, x.got || 0))}）` : ''}`;
    if (x.ph === 'bg') return `系統下載音檔中・${amt}`;
    if (x.ph === 'a') return `正在下載音檔：第 <b>${x.k}</b> / ${x.N} 卷・${amt}`;
    return x.k ? `正在下載文字和逐字幕：第 <b>${x.k}</b> / ${x.N} 卷・${amt}` : '正在準備下載…';
  };
  const runPct = p => {
    const x = prNow(p); if (!x) return 2;
    let f = x.tot ? (x.got || 0) / x.tot : 0;
    if (!x.tot && x.N) f = (x.k - 1 + (x.curT ? x.cur / x.curT : 0)) / x.N;
    return Math.max(2, Math.min(100, Math.round(f * 100)));
  };
  const runNote = p => (p.bg || (prNow(p) || {}).ph === 'bg') ? NOTE_BG : iOS ? NOTE_IOS : NOTE_ALL;
  const isRun = p => p && !p.ps && !p.err;
  function boxHTML(s) {
    const o = S(s.id), cnt = count(s), e = o.est, msg = o.msg ? `<p class="sdl-msg">${esc(o.msg)}</p>` : '';
    const p = plan(), mine = p && p.id === s.id;
    if (mine && isRun(p)) {
      return msg + `<p class="sdl-run" role="status">${runText(p)}</p>`
        + `<i class="sdl-bar" aria-hidden="true"><b style="width:${runPct(p)}%"></b></i>`
        + `<p class="sdl-note">${runNote(p)}</p>`
        + `<div class="rs-act"><button type="button" class="rb" data-sdl-stop>暫停</button><button type="button" class="rb" data-sdl-close>收起來</button></div>`;
    }
    if (o.view === 'gone') {
      return `<p class="sdl-ok">已刪除「${esc(s.name)}」在這台裝置上的下載。</p><div class="rs-act"><button type="button" class="rb" data-sdl-close>關閉</button></div>`;
    }
    if (o.view === 'del') {
      return `<p>要刪除「${esc(s.name)}」下載在這台裝置上的 ${cnt.t} 卷嗎？刪掉後，沒有網路時就不能讀、不能聽這些卷（有網路照樣能看）。</p>`
        + `<div class="rs-act"><button type="button" class="rb rs-go" data-sdl-delgo>確定刪除</button><button type="button" class="rb" data-sdl-close>取消</button></div>`;
    }
    const delB = cnt.t ? `<button type="button" class="rb" data-sdl-del>刪除這個系列的下載</button>` : '';
    if (mine || (jobs()[s.id] && cnt.t < cnt.n)) {
      const why = mine && p.err === 'space' ? '這台裝置的空間不夠，下載停下來了。可以清出一些空間，或改成只下載文字。'
        : mine && p.err === 'net' ? '下載中斷了（可能是網路不穩）。網路好了之後，打開這個網站任何一頁會自動接著下載，也可以按「繼續下載」。'
        : '已暫停。按「繼續下載」會接著下載，已下載好的卷不會重抓。';
      return msg + `<p class="sdl-msg">${why}</p><p>已下載 ${cnt.t} / ${cnt.n} 卷${cnt.a ? `（其中 ${cnt.a} 卷有音檔）` : ''}。</p>`
        + `<div class="rs-act"><button type="button" class="rb sdl-go" data-sdl-resume>繼續下載</button>${delB}<button type="button" class="rb" data-sdl-close>關閉</button></div>`;
    }
    const all = cnt.n && cnt.t === cnt.n, nv = noVid(s), aFull = cnt.a && cnt.a >= cnt.n - nv.length;
    const head = all ? `<p class="sdl-ok">這個系列 ${cnt.n} 卷都已下載到這台裝置${cnt.a === cnt.n ? '（文字加音檔）' : aFull ? `（文字加音檔；${nv.map(vname).join('、')}本來就沒有音檔）` : cnt.a ? `（其中 ${cnt.a} 卷有音檔）` : '（文字和逐字幕）'}，沒有網路也能${cnt.a ? '讀、能聽' : '讀'}。網站改了會自動更新。</p>`
      : `<p>把「${esc(s.name)}」${cnt.n} 卷一次存到這台裝置，沒有網路也能讀${cnt.t ? `（已下載 ${cnt.t} 卷，不會重抓）` : ''}。</p>`;
    if (!e || e.calc) {
      const full = all && aFull;
      if (!e && !full) setTimeout(() => { const q = S(s.id); if (!q.est) { q.estAt = Date.now(); estimate(s); } }, 0);
      return msg + head + (full ? '' : `<p class="sdl-note">正在計算容量…</p>`) + `<div class="rs-act">${delB}<button type="button" class="rb" data-sdl-close>關閉</button></div>`;
    }
    const left = audLeft(s, e), needA = !e.noA && left.n > 0, needT = !all;
    const tooT = needT && e.free != null && e.free < e.t * 1.1 + 2e7, tooA = needA && e.free != null && e.free < ((all ? 0 : e.t) + left.b) * 1.1 + 2e7;
    let opts = '';
    if (needT) opts += `<button type="button" class="sdl-opt" data-sdl-go="t"${tooT ? ' disabled' : ''}><b>只下載文字和逐字幕</b><span>約 ${mb(e.t)}・很快就好</span></button>`;
    if (needA) opts += `<button type="button" class="sdl-opt" data-sdl-go="a"${tooA ? ' disabled' : ''}><b>${all ? '再加上音檔' : '文字加音檔'}</b><span>${all || cnt.a ? `還有 ${left.n} 卷，` : ''}約 ${mb(all ? left.b : e.t + left.b)}・建議連上 Wi‑Fi 再下載</span></button>`;
    const missA = !e.noA && e.miss.length && (needA || needT) ? `<p class="sdl-note">${e.miss.map(vname).join('、')}沒有音檔，只下載文字。</p>` : '';
    const lost = e.lost && needA ? `<p class="sdl-note">有 ${e.lost} 卷的音檔已經不在這台裝置上（手機空間不夠或太久沒打開時，系統可能會清掉），這幾卷會重新下載；其他已存好的不會重抓。${e.quo ? `（這台裝置的網站資料：已用 ${mb(e.use)}，上限約 ${mb(e.quo)}${e.per === true ? '，已設為長期保存' : e.per === false ? '，系統沒有同意長期保存' : ''}）` : ''}</p>` : '';
    const noA = e.noA ? `<p class="sdl-note">這個系列的音檔還在準備中，目前只能下載文字和逐字幕。</p>` : '';
    const space = (tooT || tooA) ? `<p class="sdl-warn">這台裝置的空間${tooT ? '不夠' : '不夠下載音檔'}（還剩約 ${mb(e.free)}）。${tooT ? '請先清出一些空間。' : needT ? '可以先只下載文字，或清出一些空間。' : '清出一些空間後就能下載音檔。'}</p>` : '';
    const ios = iOS && !standalone && (needT || needA) ? `<p class="sdl-note">iPhone／iPad 提醒：在 Safari 裡下載的內容，太久沒打開這個網站可能會被清掉。建議先用分享鍵「加入主畫面」，再從主畫面打開來下載（主畫面和 Safari 是分開存的）。</p>` : '';
    return msg + head + (opts ? `<div class="sdl-opts">${opts}</div>` : '') + lost + missA + noA + space + ios
      + `<div class="rs-act">${delB}<button type="button" class="rb" data-sdl-close>關閉</button></div>`;
  }

  function paint(id) {
    const s = sOf(id); if (!s) return;
    const sec = document.querySelector(`.sx-dl[data-sdl="${CSS.escape(id)}"]`); if (!sec) return;
    const o = S(id), box = sec.querySelector('.sdl-box'), stl = sec.querySelector('.sdl-st');
    if (stl) { const t = statusText(s); if (stl.textContent !== t) stl.textContent = t; }
    if (!box) return;
    box.hidden = !o.view;
    if (!o.view) { if (box.innerHTML) { box.innerHTML = ''; box.dataset.h = ''; } return; }
    const p = plan(), r = p && p.id === id && isRun(p);
    const rp = r && box.querySelector('.sdl-run'), bar = rp && box.querySelector('.sdl-bar b'), nt = rp && box.querySelector('.sdl-note');
    if (rp && bar && box.querySelector('[data-sdl-stop]')) {
      const t = runText(p), w = runPct(p) + '%', n = runNote(p);
      if (rp.innerHTML !== t) rp.innerHTML = t;
      if (bar.style.width !== w) bar.style.width = w;
      if (nt && nt.textContent !== n) nt.textContent = n;
      return;
    }
    const h = boxHTML(s);
    if (box.dataset.h !== h) { box.innerHTML = h; box.dataset.h = h; }
  }
  function statusText(s) {
    const p = plan();
    if (p && p.id === s.id) {
      if (isRun(p)) { const x = prNow(p); return x && x.ph === 'bg' ? '系統下載中' : x && x.k ? `下載中 ${x.k} / ${x.N}` : '下載中'; }
      return '已暫停';
    }
    const c = count(s);
    return !c.t ? '' : c.t === c.n ? '已全部下載 ✓' : `已下載 ${c.t} / ${c.n} 卷`;
  }
  const paintAll = () => { const p = plan(); C.series.forEach(s => { if (st[s.id] || (p && p.id === s.id)) paint(s.id); }); };

  function open(id) {
    const s = sOf(id); if (!s) return;
    const o = S(id);
    if (o.view) { o.view = ''; o.msg = ''; paint(id); return; }
    o.view = 'open'; o.msg = '';
    paint(id);
    const p = plan(); if (p && p.id === id && isRun(p)) return;
    if (!o.est || (!o.est.calc && Date.now() - (o.estAt || 0) > 5 * 60e3)) { o.estAt = Date.now(); estimate(s); }
  }

  document.addEventListener('click', ev => {
    const t = ev.target; if (!t || !t.closest) return;
    const sec = t.closest('.sx-dl'); if (!sec) return;
    const id = sec.dataset.sdl, s = sOf(id); if (!s) return;
    if (t.closest('[data-sdl-open]')) { open(id); return; }
    if (t.closest('[data-sdl-close]')) { S(id).view = ''; S(id).msg = ''; paint(id); return; }
    if (t.closest('[data-sdl-stop]')) { pause(id); return; }
    if (t.closest('[data-sdl-resume]')) { resume(s); return; }
    if (t.closest('[data-sdl-del]')) { S(id).view = 'del'; paint(id); return; }
    if (t.closest('[data-sdl-delgo]')) { del(s); return; }
    const g = t.closest('[data-sdl-go]');
    if (g && !g.disabled) start(s, g.dataset.sdlGo === 'a' ? 'a' : 't');
  });

  addEventListener('storage', e => { if (e.key === PLAN || e.key === PROG || e.key === IDX || e.key === null) paintAll(); });
  addEventListener('online', () => setTimeout(() => { if (!run) drive(); }, 2000));
  document.addEventListener('visibilitychange', () => { if (!document.hidden) { if (run && document.querySelector('.sx-dl')) wake(true); else if (!run) drive(); } });
  addEventListener('pageshow', e => { if (e.persisted) { if (run) { try { run.ac && run.ac.abort(); } catch (x) {} run = null; } setTimeout(() => { if (!run) drive(); }, 500); } });
  setTimeout(() => { if (!run) drive(); }, 800);
  paintAll();

  window.XJSDL = { open, paint, paintAll, count, drive, _st: st };
})();
