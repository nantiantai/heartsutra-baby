(function () {
  if (window.XJCS) return;
  const LIVE = true, TEST = /[?&]cs\b/.test(location.search);
  if (!LIVE && !TEST) return;
  const API = 'https://heartsutra-baby-sync.nantiantai.workers.dev';
  const ls = {
    get: k => { try { return localStorage.getItem(k); } catch (e) { return null; } },
    set: (k, v) => { try { localStorage.setItem(k, v); return true; } catch (e) { return false; } },
    del: k => { try { localStorage.removeItem(k); } catch (e) {} }
  };
  const jget = (k, d) => { try { const v = JSON.parse(ls.get(k) || 'null'); return v == null ? d : v; } catch (e) { return d; } };
  const isObj = v => v && typeof v === 'object' && !Array.isArray(v);
  const K = { code: 'xj-cs', base: 'xj-cs-base', rev: 'xj-cs-r', off: 'xj-cs-off', pend: 'xj-cs-pend', at: 'xj-cs-at', own: 'xj-own', base2: 'xj-cs-base2', pend2: 'xj-cs-pend2' };
  const N2 = { ul: 'xj-ul', nt: 'xj-nt' }, isN = k => /^(ul|nt):/.test(k);
  const part = (o, n) => { const x = {}; Object.keys(o).forEach(k => { if (isN(k) === n) x[k] = o[k]; }); return x; };
  const setOwn = o => { const p = ls.get(K.own); if (o === 1 || o === 0) ls.set(K.own, String(o)); else if (o === null || p === '0') ls.del(K.own); return ls.get(K.own) !== p; };
  const CODE = /^[ABCDEFGHJKMNPQRSTUVWXYZ23456789]{12}$/;
  const clean = s => String(s || '').toUpperCase().replace(/[^A-Z0-9]/g, '');
  const pretty = c => c ? c.replace(/(.{4})(?=.)/g, '$1-') : '';
  const code = () => { const c = ls.get(K.code); return c && CODE.test(c) ? c : null; };

  function flat() {
    const F = {};
    const bm = jget('xj-bm', {});
    if (isObj(bm)) Object.keys(bm).forEach(p => { if (Array.isArray(bm[p])) bm[p].forEach(b => { if (isObj(b) && b.i != null) F['bm:' + p + ':' + b.i] = b; }); });
    Object.keys(N2).forEach(n => { const o = jget(N2[n], {}); if (isObj(o)) Object.keys(o).forEach(p => { if (Array.isArray(o[p])) o[p].forEach(b => { if (isObj(b) && b.i != null) F[n + ':' + p + ':' + b.i] = b; }); }); });
    const pos = jget('xj-pos', {}); if (isObj(pos)) Object.keys(pos).forEach(p => { if (isObj(pos[p])) F['pos:' + p] = pos[p]; });
    const log = jget('xj-log', {}); if (isObj(log)) Object.keys(log).forEach(p => { if (isObj(log[p])) F['log:' + p] = log[p]; });
    const seen = jget('xj-seen', []); if (Array.isArray(seen)) seen.forEach(p => { if (typeof p === 'string') F['seen:' + p] = 1; });
    const last = jget('xj-last', null); if (isObj(last) && last.p) F.last = last;
    if (!noCal()) calKeys().forEach(k => { const v = jget(k, null); if (isObj(v) && S(v).length <= CALMAX) F['cal:' + k.slice(CALP.length)] = v; });
    return F;
  }
  const CALP = 'xj-sync-', CALB = 'xj-calbak-', CALMAX = 200000, CALSEND = 120000;
  let calOff = 0;
  const noCal = () => calOff > 0;
  function calKeys() { const out = []; try { for (let i = 0; i < localStorage.length; i++) { const k = localStorage.key(i); if (k && k.startsWith(CALP)) out.push(k); } } catch (e) {} return out; }
  function calPut(k, v) {
    const cur = ls.get(k), nv = v == null ? null : JSON.stringify(v);
    if (cur === nv) return;
    if (cur && cur !== 'null') ls.set(CALB + k.slice(CALP.length), JSON.stringify({ at: Date.now(), d: cur }));
    if (nv == null) ls.del(k); else ls.set(k, nv);
  }
  function write(F) {
    const bm = {}, pos = {}, log = {}, seen = [], n2 = { ul: {}, nt: {} };
    let last = null;
    Object.keys(F).forEach(k => {
      const v = F[k], m = /^(bm|ul|nt|pos|log|seen):(.+)$/.exec(k);
      if (k === 'last') { last = v; return; }
      if (k.startsWith('cal:')) { calPut(CALP + k.slice(4), v); return; }
      if (!m) return;
      if (m[1] === 'bm') { const p = m[2].slice(0, m[2].lastIndexOf(':')); (bm[p] = bm[p] || []).push(v); }
      else if (n2[m[1]]) { const p = m[2].slice(0, m[2].lastIndexOf(':')), o = n2[m[1]]; (o[p] = o[p] || []).push(v); }
      else if (m[1] === 'pos') pos[m[2]] = v;
      else if (m[1] === 'log') log[m[2]] = v;
      else seen.push(m[2]);
    });
    [bm, n2.ul, n2.nt].forEach(o => Object.keys(o).forEach(p => o[p].sort((a, b) => (+a.i || 0) - (+b.i || 0))));
    const put = (k, v) => { const s = JSON.stringify(v); if (ls.get(k) !== s) ls.set(k, s); };
    put('xj-bm', bm); put('xj-pos', pos); put('xj-log', log);
    Object.keys(N2).forEach(n => { if (Object.keys(n2[n]).length || ls.get(N2[n])) put(N2[n], n2[n]); });
    const so = jget('xj-seen', []), ss = Array.isArray(so) ? so.filter(p => seen.includes(p)).concat(seen.filter(p => !so.includes(p))) : seen;
    put('xj-seen', ss);
    if (last) put('xj-last', last); else if (isObj(jget('xj-last', null))) ls.set('xj-last', 'null');
    if (!noCal()) calKeys().forEach(k => { if (!(('cal:' + k.slice(CALP.length)) in F) && S(jget(k, null)).length <= CALMAX) calPut(k, null); });
  }

  const S = v => JSON.stringify(v === undefined ? null : v);
  const offset = () => +ls.get(K.off) || 0;
  function bases(c) {
    const b1 = jget(K.base, null), x = jget(K.base2, null), first = !isObj(b1), new2 = !(isObj(x) && x.c === c && isObj(x.b));
    const p1 = jget(K.pend, {}), p2 = new2 ? {} : jget(K.pend2, {});
    return { first, new2, B: { ...(first ? {} : part(b1, false)), ...(new2 ? {} : part(x.b, true)) }, r: first || new2 ? 0 : Math.min(+ls.get(K.rev) || 0, +x.r || 0), r2: new2 ? 0 : +x.r || 0, pend: { ...(isObj(p1) ? p1 : {}), ...(isObj(p2) ? p2 : {}) } };
  }
  const putPend = o => { ls.set(K.pend, JSON.stringify(part(o, false))); const q = part(o, true); if (Object.keys(q).length) ls.set(K.pend2, JSON.stringify(q)); else ls.del(K.pend2); };
  function changes(F, Q) {
    const base = Q.B, first = Q.first, pend = Q.pend, now = Date.now() + offset(), ch = {}, np = {};
    const lastAt = +ls.get(K.at) || 0;
    const calT = (k, v) => +v.at > 0 ? Math.min(+v.at + offset(), now) : (k in base && lastAt ? Math.min(lastAt + offset(), now) : 1);
    const own = (k, v) => !v ? 0 : k.startsWith('cal:') ? calT(k, v) : (/^(pos|log):/.test(k) || k === 'last' || (first && /^bm:/.test(k)) || (Q.new2 && isN(k))) && +v.at > 0 ? Math.min(+v.at + offset(), now) : 0;
    const keys = new Set([...Object.keys(F), ...Object.keys(base)]);
    keys.forEach(k => {
      if (noCal() && k.startsWith('cal:')) return;
      const a = k in F ? F[k] : null, b = k in base ? base[k] : null;
      if (S(a) === S(b)) return;
      const sv = S(a), p = pend[k];
      const t = p && p[1] === sv ? p[0] : (own(k, a) || now);
      ch[k] = [t, a]; np[k] = [t, sv];
    });
    putPend(np);
    return ch;
  }

  const st = { busy: false, err: '', lastOk: +ls.get(K.at) || 0, timer: 0 };
  const listeners = new Set();
  const emit = () => listeners.forEach(f => { try { f(); } catch (e) {} });

  async function post(path, body) {
    const ctl = new AbortController(), to = setTimeout(() => ctl.abort(), 15000);
    try {
      const r = await fetch(API + path, { method: 'POST', body: JSON.stringify(body), signal: ctl.signal, cache: 'no-store', credentials: 'omit' });
      const j = await r.json().catch(() => ({}));
      if (!r.ok) { const e = new Error(j.e || ('http' + r.status)); e.code = j.e || r.status; throw e; }
      return j;
    } finally { clearTimeout(to); }
  }

  let running = null;
  function sync(why) {
    if (running) return running.then(() => sync(why));
    const c = code(); if (!c) return Promise.resolve(false);
    running = (async () => {
      st.busy = true; emit();
      try {
        const Q = bases(c), B = Q.B;
        const F0 = flat(), ch = changes(F0, Q), r0 = Q.r;
        let calSz = 0, calMore = false, hasCal = false;
        Object.keys(ch).filter(k => k.startsWith('cal:')).forEach(k => { const z = S(ch[k][1]).length; if (calSz && calSz + z > CALSEND) { delete ch[k]; calMore = true; return; } calSz += z; hasCal = true; });
        const t0 = Date.now();
        let res;
        try { res = await post('/sync', { c, r: r0, ch }); }
        catch (e) {
          if (!(hasCal && e.code && e.code !== 'nocode')) throw e;
          calOff = Date.now(); Object.keys(ch).forEach(k => { if (k.startsWith('cal:')) delete ch[k]; }); calMore = false;
          res = await post('/sync', { c, r: r0, ch });
        }
        const t1 = Date.now();
        if (typeof res.now === 'number') ls.set(K.off, String(Math.round(res.now - (t0 + t1) / 2)));
        const ownCh = code() === c && setOwn(res.own);
        const R = isObj(res.ch) ? res.ch : {};
        const F1 = flat(), moved = new Set(Object.keys({ ...F0, ...F1 }).filter(k => S(F0[k]) !== S(F1[k])));
        const nb = res.full ? {} : { ...B };
        if (!res.full) Object.keys(ch).forEach(k => { if (ch[k][1] == null) delete nb[k]; else nb[k] = ch[k][1]; });
        let touched = []; const merged = {};
        const F = { ...F1 };
        Object.keys(R).forEach(k => {
          const v = R[k][1];
          if (v == null) delete nb[k]; else nb[k] = v;
          if (moved.has(k)) return;
          if (S(F[k]) === S(v)) return;
          if (v != null && /^log:/.test(k) && isObj(F[k]) && (+F[k].mx || 0) > (+v.mx || 0)) { F[k] = { ...v, mx: F[k].mx }; touched.push(k); merged[k] = S(F[k]); return; }
          if (v == null) delete F[k]; else F[k] = v;
          touched.push(k);
        });
        if (res.full) {
          Object.keys(B).forEach(k => { if (!(k in R) && !(k in ch) && !moved.has(k) && k in F) { delete F[k]; touched.push(k); } });
        }
        let lost = 0;
        if (touched.length) { write(F); const F2 = flat(); touched.forEach(k => { if (!k.startsWith('cal:') && S(F2[k]) !== S(F[k])) { lost++; if (k in B) nb[k] = B[k]; else delete nb[k]; } }); }
        const okB = ls.set(K.base2, JSON.stringify({ c, r: lost ? Q.r2 : +res.r || 0, b: part(nb, true) })) && ls.set(K.base, JSON.stringify(part(nb, false)));
        if (okB && !lost) ls.set(K.rev, String(res.r || 0));
        const pend = bases(c).pend; Object.keys(ch).forEach(k => { if (!moved.has(k)) delete pend[k]; });
        const mk = Object.keys(merged); mk.forEach(k => { pend[k] = [Date.now() + offset(), merged[k]]; });
        putPend(pend);
        if (mk.length) soon(800);
        if (calMore) soon(1500);
        st.lastOk = Date.now(); ls.set(K.at, String(st.lastOk)); st.err = okB && !lost ? '' : 'full';
        if (touched.length) try { dispatchEvent(new CustomEvent('xj-cs-applied', { detail: { keys: touched } })); } catch (e) {}
        if (ownCh) try { dispatchEvent(new Event('xj-cs-own')); } catch (e) {}
        return true;
      } catch (e) {
        st.err = e.code === 'nocode' ? 'nocode' : (!e.code && navigator.onLine === false ? 'offline' : 'net');
        return false;
      } finally { st.busy = false; running = null; emit(); }
    })();
    return running;
  }

  function beacon() {
    const c = code(); if (!c || !navigator.sendBeacon) return;
    try {
      const Q = bases(c); if (Q.first || Q.new2) return;
      const ch = changes(flat(), Q); if (!Object.keys(ch).length) return;
      const body = JSON.stringify({ c, r: Q.r, ch });
      if (body.length < 60000) navigator.sendBeacon(API + '/sync', body);
    } catch (e) {}
  }

  let soonT = 0;
  const soon = (ms) => { clearTimeout(soonT); soonT = setTimeout(() => sync('soon'), ms || 2000); };

  function start() {
    if (!code()) return;
    if (st.timer) return;
    setTimeout(() => sync('load'), 1200);
    let lastVis = Date.now();
    document.addEventListener('visibilitychange', () => {
      if (document.hidden) beacon();
      else if (Date.now() - lastVis > 15000) { lastVis = Date.now(); sync('visible'); }
    });
    addEventListener('pagehide', beacon);
    addEventListener('online', () => soon(1500));
    addEventListener('xj-cs-soon', () => soon(2000));
    st.timer = setInterval(() => { if (!document.hidden || window.__xjPlaying) sync('tick'); }, 5 * 60e3);
  }
  function stop() { clearInterval(st.timer); st.timer = 0; }

  async function create() {
    const j = await post('/new', {});
    if (!j.c || !CODE.test(j.c)) throw new Error('bad');
    if (typeof j.now === 'number') ls.set(K.off, String(Math.round(j.now - Date.now())));
    ls.set(K.code, j.c); ls.del(K.base); ls.del(K.rev); ls.del(K.pend); ls.del(K.own); ls.del(K.base2); ls.del(K.pend2);
    start(); await sync('create');
    return j.c;
  }
  async function join(raw) {
    const cand = clean(raw);
    if (!CODE.test(cand)) { const e = new Error('format'); e.code = 'format'; throw e; }
    await post('/sync', { c: cand, r: 0, ch: {} });
    ls.set(K.code, cand); ls.del(K.base); ls.del(K.rev); ls.del(K.pend); ls.del(K.own); ls.del(K.base2); ls.del(K.pend2);
    start(); const ok = await sync('join');
    if (!ok && st.err === 'nocode') { ls.del(K.code); const e = new Error('nocode'); e.code = 'nocode'; throw e; }
    return cand;
  }
  function leave() { beacon(); stop(); [K.code, K.base, K.rev, K.pend, K.at, K.own, K.base2, K.pend2].forEach(ls.del); st.lastOk = 0; st.err = ''; emit(); }

  window.XJCS = { code, pretty, sync, start, create, join, leave, state: () => ({ ...st, code: code() }), on: f => listeners.add(f), off: f => listeners.delete(f), soon };
  start();

  const box = document.getElementById('csb');
  if (!box) return;
  const sec0 = document.getElementById('csy'); if (sec0) sec0.hidden = false;
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const when = t => { if (!t) return ''; const d = new Date(t), n = new Date(), z = x => new Date(x.getFullYear(), x.getMonth(), x.getDate()).getTime(), df = Math.round((z(n) - z(d)) / 864e5), hm = `${d.getHours()}:${String(d.getMinutes()).padStart(2, '0')}`; return df === 0 ? `今天 ${hm}` : df === 1 ? `昨天 ${hm}` : `${d.getMonth() + 1}/${d.getDate()} ${hm}`; };
  const linkOf = c => new URL('./', location.href).href + '#sync=' + c;
  let mode = '', msg = '', busyUI = false, pendingJoin = '';
  const hm = /[#&]sync=([A-Za-z0-9-]{12,16})/.exec(location.hash);
  if (hm) { pendingJoin = clean(hm[1]); try { history.replaceState(null, '', location.pathname + location.search); } catch (e) {} }

  function render() {
    const c = code(), s = st;
    let h = '';
    if (!c) {
      if (pendingJoin && pendingJoin !== '-') {
        h = `<p class="cs-p">要在這台裝置用這組同步碼嗎？書籤、筆記、閱讀進度和校對時間會和你其他的裝置合在一起。</p>
          <p class="cs-p"><b>只能用您自己的同步碼。</b>如果這個連結是別人傳給您的，請按「取消」，不然您的書籤和筆記會和對方的合在一起，對方也看得到。</p>
          <p class="cs-code">${esc(pretty(pendingJoin))}</p>
          <div class="cs-act"><button type="button" class="rb sdl-b" data-cs="joinlink"${busyUI ? ' disabled' : ''}>${busyUI ? '連線中…' : '使用這組同步碼'}</button><button type="button" class="rb" data-cs="cancel">取消</button></div>`;
      } else if (mode === 'enter') {
        h = `<p class="cs-p">輸入另一台裝置上看到的同步碼（12 個英文字母和數字，大小寫都可以）。</p>
          <input class="cs-in" type="text" inputmode="text" autocomplete="off" autocapitalize="characters" spellcheck="false" maxlength="16" placeholder="XXXX-XXXX-XXXX" aria-label="同步碼">
          <div class="cs-act"><button type="button" class="rb sdl-b" data-cs="join"${busyUI ? ' disabled' : ''}>${busyUI ? '連線中…' : '連上'}</button><button type="button" class="rb" data-cs="cancel">取消</button></div>`;
      } else {
        h = `<p class="cs-p">在電腦、手機、平板之間同步書籤、筆記、讀到哪裡和校對時間。不用註冊帳號，用一組同步碼就好。</p>
          <div class="cs-act"><button type="button" class="rb sdl-b" data-cs="new"${busyUI ? ' disabled' : ''}>${busyUI ? '產生中…' : '開始同步'}</button><button type="button" class="rb" data-cs="enter">我有同步碼</button></div>
          <p class="cs-note">第一台裝置按「開始同步」會得到一組同步碼；其他裝置按「我有同步碼」輸入這組碼。</p>`;
      }
    } else {
      const stat = s.busy ? '同步中…' : s.err === 'offline' ? '現在沒有網路，連上網路後會自動同步' : s.err === 'nocode' ? '雲端找不到這組同步碼，可能已被刪除' : s.err === 'full' ? '這台裝置的儲存空間滿了，有些書籤和進度還沒存進來；清出空間後會自動補上' : s.err ? '這次沒有同步成功，稍後會自動再試' : s.lastOk ? `已同步・${when(s.lastOk)}` : '已開啟同步';
      h = `<p class="cs-st${s.err && !s.busy ? ' cs-warn' : ''}" role="status"><i class="cs-dot${s.err && !s.busy ? ' off' : ''}" aria-hidden="true"></i>${esc(stat)}</p>
        <p class="cs-lb">這台裝置的同步碼</p>
        <p class="cs-code">${esc(pretty(c))}</p>
        <div class="cs-act"><button type="button" class="rb" data-cs="copy">複製同步碼</button><button type="button" class="rb" data-cs="link">複製連結</button><button type="button" class="rb" data-cs="now"${s.busy ? ' disabled' : ''}>立即同步</button></div>
        <p class="cs-note">在其他裝置打開這個網站，到首頁「跨裝置同步」按「我有同步碼」輸入這組碼；或把連結傳給自己（例如用 LINE），在其他裝置點開。之後書籤、筆記、讀到哪裡都會自動同步。</p>
        <p class="cs-note">同步碼就像鑰匙，知道這組碼的人都能看到你的書籤和筆記，請不要公開分享。字型、字級、底色等設定每台裝置各自記。</p>
        <p class="rl-ft"><span></span><button type="button" class="rl-clr" data-cs="leave">這台裝置停止同步</button></p>`;
    }
    if (msg) h += `<p class="cs-msg" role="alert">${esc(msg)}</p>`;
    box.innerHTML = h;
    const inp = box.querySelector('.cs-in');
    if (inp) { inp.addEventListener('keydown', e => { if (e.key === 'Enter') box.querySelector('[data-cs="join"]').click(); }); if (mode === 'enter' && !busyUI) setTimeout(() => inp.focus(), 30); }
  }
  const toastCopy = async (text, ok) => { try { await navigator.clipboard.writeText(text); msg = ok; } catch (e) { prompt('請複製', text); msg = ''; } render(); setTimeout(() => { if (msg === ok) { msg = ''; render(); } }, 3000); };
  box.addEventListener('click', async e => {
    const b = e.target.closest('[data-cs]'); if (!b || busyUI) return;
    const a = b.dataset.cs; msg = '';
    if (a === 'enter') { mode = 'enter'; render(); return; }
    if (a === 'cancel') { mode = ''; pendingJoin = '-'; render(); return; }
    if (a === 'copy') return toastCopy(pretty(code()), '已複製同步碼');
    if (a === 'link') return toastCopy(linkOf(code()), '已複製連結，可以傳給自己，在其他裝置點開');
    if (a === 'now') { await sync('manual'); if (st.err === 'offline') msg = '現在沒有網路'; else if (st.err && st.err !== 'full') msg = '沒有同步成功，請稍後再試'; render(); return; }
    if (a === 'leave') { if (!confirm('這台裝置要停止同步嗎？\n書籤和閱讀紀錄會留在這台裝置上，其他裝置不受影響。')) return; leave(); mode = ''; render(); return; }
    const run = async (fn, okMsg) => {
      busyUI = true; render();
      try { await fn(); mode = ''; pendingJoin = '-'; msg = okMsg; }
      catch (err) { msg = err.code === 'nocode' ? '找不到這組同步碼，請再確認一次' : err.code === 'format' ? '同步碼是 12 個英文字母和數字，請再確認一次' : !err.code && navigator.onLine === false ? '現在沒有網路，請連上網路再試' : '連線不成功，請稍後再試'; }
      busyUI = false; render();
    };
    if (a === 'new') return run(create, '已開啟同步。到其他裝置輸入上面這組同步碼就能互通。');
    if (a === 'join') { const v = box.querySelector('.cs-in').value; return run(() => join(v), '已連上，書籤、閱讀進度和校對時間已經合在一起。'); }
    if (a === 'joinlink') return run(() => join(pendingJoin), '已連上，書籤、閱讀進度和校對時間已經合在一起。');
  });
  XJCS.on(() => { if (!busyUI) render(); });
  render();
  if (pendingJoin) { const sec = document.getElementById('csy'); if (sec) { const fc = document.getElementById('csb'); if (fc) fc.hidden = false; setTimeout(() => sec.scrollIntoView({ block: 'start', behavior: 'smooth' }), 300); } }
})();
