(() => {
  if (window.XJDL) return;
  const DLC = 'xj-dl-v1', IDX = 'xj-dl', CHK = 'xj-dl-chk', RUN = 'xj-dl-run', ACHK = 'xj-dl-achk', AET = 'xj-dl-aet';
  const AUD = 'https://heartsutra-baby-audio.nantiantai.workers.dev/';
  const HEADN = 16384;
  const me = document.currentScript && document.currentScript.src;
  const ROOT = new URL('../', me || location.href).href;
  const ls = {
    get: k => { try { return localStorage.getItem(k); } catch (e) { return null; } },
    set: (k, v) => { try { localStorage.setItem(k, v); } catch (e) {} }
  };
  const idx = () => { try { return JSON.parse(ls.get(IDX) || '{}') || {}; } catch (e) { return {}; } };
  const norm = t => t.replace(/\?v=\d+/g, '');
  const same = (a, b) => { if (a.length !== b.length) return false; for (let i = 0; i < a.length; i++) if (a[i] !== b[i]) return false; return true; };
  const isOff = () => navigator.onLine === false || /[?&]offtest/.test(location.search);
  const slow = () => { const c = navigator.connection; return !!(c && /^(slow-2g|2g)$/.test(c.effectiveType || '')); };
  const nap = ms => new Promise(r => setTimeout(r, ms));
  try { localStorage.removeItem('xj-dl-apend'); localStorage.removeItem('xj-dl-asnz'); localStorage.removeItem('xj-dl-pchk'); } catch (e) {}

  const assetsOf = (html, base) => {
    const out = new Set();
    html.replace(/<(?:script|link)\b[^>]*?\b(?:src|href)="([^"]+)"/g, (m, s) => {
      try { const x = new URL(s.replace(/&amp;/g, '&'), base); x.hash = ''; if (x.origin === location.origin && x.href.startsWith(ROOT) && !/\/sw\.js$|\/__dl\//.test(x.pathname) && !/\.html$/.test(x.pathname)) out.add(x.href); } catch (e) {}
      return m;
    });
    html.replace(/url\(\s*["']?([^"')]+\.woff2?)["']?\s*\)/g, (m, s) => {
      try { const x = new URL(s, base); if (x.origin === location.origin && x.href.startsWith(ROOT)) out.add(x.href); } catch (e) {}
      return m;
    });
    return out;
  };
  const prune = async c => {
    const ks = await c.keys(), best = {};
    ks.forEach(q => { const u = new URL(q.url), v = u.searchParams.get('v'); if (v && (!best[u.pathname] || +v > +best[u.pathname])) best[u.pathname] = v; });
    await Promise.all(ks.filter(q => { const u = new URL(q.url), v = u.searchParams.get('v'); return v && v !== best[u.pathname]; }).map(q => c.delete(q)));
  };

  async function audioChanged(u, ob) {
    try {
      const ac = window.AbortController ? new AbortController() : null;
      const r = await fetch(u, { mode: 'cors', credentials: 'omit', cache: 'no-store', headers: { Range: 'bytes=0-' + (HEADN - 1) }, signal: ac ? ac.signal : undefined });
      if (r.status === 206) {
        const tot = +((r.headers.get('Content-Range') || '').split('/')[1] || 0);
        const hb = new Uint8Array(await r.arrayBuffer());
        if (tot > 0 && hb.length) return !(tot === ob.size && same(hb, new Uint8Array(await ob.slice(0, hb.length).arrayBuffer())));
      } else if (r.ok) {
        const n = +r.headers.get('Content-Length') || 0;
        try { ac && ac.abort(); } catch (e) {}
        if (n > 0) return n !== ob.size;
      } else if (r.status === 404) return null;
    } catch (e) {}
    try {
      const h = await fetch(u, { method: 'HEAD', mode: 'cors', credentials: 'omit', cache: 'no-store' });
      const n = h.ok ? +h.headers.get('Content-Length') || 0 : 0;
      if (n > 0) return n !== ob.size;
    } catch (e) {}
    return null;
  }

  async function getAudio(u, o) {
    const ac = window.AbortController ? new AbortController() : null;
    const res = await fetch(u, { mode: 'cors', credentials: 'omit', cache: 'no-store', signal: ac ? ac.signal : undefined });
    if (!res.ok) throw new Error('http ' + res.status);
    const total = +res.headers.get('Content-Length') || 0;
    if (total && navigator.storage && navigator.storage.estimate) {
      let est = null; try { est = await navigator.storage.estimate(); } catch (e) {}
      if (est && est.quota && est.quota - (est.usage || 0) < total * 1.15 + 5e6) { try { ac && ac.abort(); } catch (e) {} throw new Error('space'); }
    }
    let blob;
    const rd = res.body && res.body.getReader ? res.body.getReader() : null;
    if (rd) {
      const parts = []; let got = 0;
      for (;;) {
        const { done, value } = await rd.read();
        if (done) break;
        parts.push(value); got += value.length;
        if (o.failAudio && got > total / 3) { try { rd.cancel(); } catch (e) {} throw new Error('test-fail'); }
        if (isOff()) { try { rd.cancel(); } catch (e) {} throw new Error('offline'); }
      }
      blob = new Blob(parts, { type: 'audio/mpeg' }); parts.length = 0;
    } else blob = await res.blob();
    if (!blob.size || (total && blob.size !== total)) throw new Error('short');
    return blob;
  }

  async function audList() {
    try {
      const r = await fetch(AUD + '__list', { mode: 'cors', credentials: 'omit', cache: 'no-store' });
      if (!r.ok) return null;
      const j = await r.json();
      return j && j.f && typeof j.f === 'object' && !Array.isArray(j.f) ? j.f : null;
    } catch (e) { return null; }
  }

  let busy = false;
  async function run(o = {}) {
    const rep = { pages: [], audio: [], err: [] };
    const log = (k, u, s) => rep[k].push([decodeURIComponent(u.replace(ROOT, '')), s]);
    if (busy || typeof caches === 'undefined' || !window.fetch || isOff()) return rep;
    if (slow() && !o.force) return rep;
    const ix = idx(), keys = Object.keys(ix);
    if (!keys.length && !o.force) return rep;
    const lr = +ls.get(RUN) || 0;
    if (!o.force && Date.now() - lr < 10 * 60e3) return rep;
    busy = true; ls.set(RUN, String(Date.now()));
    try {
      const c = await caches.open(DLC);
      const all = (await c.keys()).map(q => q.url);
      const have = new Set(all);
      const pages = keys.map(p => new URL(p, location.origin).href);
      [ROOT + 'index.html', ROOT].forEach(u => { if (have.has(u)) pages.push(u); });
      const want = new Set();
      for (const u of pages) {
        try {
          if (isOff()) break;
          if (rep.pages.length || rep.err.length) await nap(o.force ? 0 : 400);
          const old = await c.match(u);
          const r = await fetch(u, { cache: 'no-cache', credentials: 'same-origin' });
          if (!r.ok || (r.type && r.type !== 'basic')) { log('err', u, 'http ' + r.status); continue; }
          const t = await r.text();
          if (!/<\/html>\s*$/i.test(t)) { log('err', u, 'short'); continue; }
          const ot = old ? await old.text() : null;
          if (ot != null && norm(ot) === norm(t)) { log('pages', u, 'same'); continue; }
          assetsOf(t, u).forEach(a => want.add(a));
          await c.put(u, new Response(t, { headers: { 'Content-Type': 'text/html; charset=utf-8' } }));
          log('pages', u, ot == null ? 'saved' : 'updated');
        } catch (e) { log('err', u, String(e && e.message || e)); }
      }
      for (const a of want) {
        if (have.has(a)) continue;
        try { const r = await fetch(a, { credentials: 'same-origin' }); if (r.ok) await c.put(a, r); } catch (e) {}
      }
      if (want.size) try { await prune(c); } catch (e) {}
      const aDue = o.force || Date.now() - (+ls.get(ACHK) || 0) > 6 * 3600e3;
      let aErr = false;
      const aKs = aDue ? all.filter(u => /\/__dl\//.test(u)) : [];
      const L = aKs.length && !isOff() ? await audList() : null;
      let et = {}; try { et = JSON.parse(ls.get(AET) || '{}') || {}; } catch (e) {}
      const etPut = (nm, v) => { et[nm] = v; ls.set(AET, JSON.stringify(et)); };
      for (const k of aKs) {
        try {
          if (isOff()) break;
          const old = await c.match(k); if (!old) continue;
          const u = AUD + k.split('/__dl/')[1];
          const nm = decodeURIComponent(k.split('/__dl/')[1]);
          const e = L ? L[nm] : null;
          let ch;
          if (L && !(Array.isArray(e) && e[1])) { log('audio', k, 'kept'); continue; }
          if (e && !o.forceAudio) {
            const sz = +old.headers.get('Content-Length') || (await old.blob()).size;
            if (et[nm] === e[1] && sz === +e[0]) { log('audio', k, 'same'); continue; }
            if (et[nm] && et[nm] !== e[1]) ch = true;
          }
          if (ch === undefined) {
            ch = await audioChanged(u, await old.blob());
            if (ch === null) { aErr = true; log('audio', k, 'unknown'); continue; }
            if (!ch && e) etPut(nm, e[1]);
          }
          if (!ch && !o.forceAudio) { log('audio', k, 'same'); continue; }
          const b = await getAudio(u, o);
          await c.put(k, new Response(b, { headers: { 'Content-Type': 'audio/mpeg', 'Content-Length': String(b.size) } }));
          if (e) etPut(nm, e[1]);
          const ix2 = idx(); let chg = false;
          for (const p in ix2) if (ix2[p] && ix2[p].a === nm) { ix2[p].s = b.size; ix2[p].u = Date.now(); chg = true; }
          if (chg) ls.set(IDX, JSON.stringify(ix2));
          log('audio', k, 'updated');
        } catch (e) { aErr = true; log('err', k, 'kept old: ' + String(e && e.message || e)); }
      }
      if (aDue && !aErr && !isOff()) ls.set(ACHK, String(Date.now()));
      if (!rep.err.length) ls.set(CHK, String(Date.now()));
    } catch (e) { rep.err.push(['', String(e && e.message || e)]); }
    finally { busy = false; ls.set(RUN, '0'); }
    return rep;
  }
  window.XJDL = { run };
  if (!document.currentScript || !document.currentScript.hasAttribute('data-manual')) run();
})();
