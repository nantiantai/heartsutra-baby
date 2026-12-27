const CACHE = 'xj-offline-v1', FONTS = 'xj-fonts-v2';
const DL = 'xj-dl-v1';
const dlm = r => caches.open(DL).then(c => c.match(r).then(m => m || c.match(r, { ignoreSearch: true })));
const fb = (r, p) => p.catch(() => dlm(r)).then(m => m || Promise.reject(new Error('offline')));
const dlx = r => caches.open(DL).then(c => c.match(r)).catch(() => undefined);
const VRE = /((?:src|href)=")([^"]*?\?v=)(\d+)(")/g;
const prune = c => c.keys().then(ks => {
  const best = {};
  ks.forEach(q => { const u = new URL(q.url), v = u.searchParams.get('v'); if (!v) return; if (!best[u.pathname] || +v > +best[u.pathname].v) best[u.pathname] = { v, q }; });
  return Promise.all(ks.filter(q => { const u = new URL(q.url), v = u.searchParams.get('v'); return v && best[u.pathname].q !== q; }).map(q => c.delete(q)));
});
self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(['./', './index.html'])).catch(() => {}));
  self.skipWaiting();
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => (k.startsWith('xj-offline-') && k !== CACHE) || (k.startsWith('xj-fonts-') && k !== FONTS)).map(k => caches.delete(k))))
    .then(() => caches.open(CACHE).then(prune)).catch(() => {}).then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url);
  if (u.origin !== location.origin || !u.pathname.endsWith('/version.txt') || !e.clientId) return;
  e.waitUntil(updClient(e.clientId, u.searchParams.get('p')).catch(() => {}));
});
self.addEventListener('fetch', e => {
  const r = e.request;
  if (r.method !== 'GET') return;
  const u = new URL(r.url);
  if (u.hostname === 'fonts.gstatic.com') {
    e.respondWith(caches.open(FONTS).then(c => c.match(r).then(m => m || fetch(r).then(res => { if (res && res.ok) c.put(r, res.clone()).catch(() => {}); return res; }))).catch(() => fetch(r)));
    return;
  }
  if (u.hostname === 'fonts.googleapis.com') {
    e.respondWith(caches.open(FONTS).then(c => c.match(r).then(m => {
      const net = fetch(r).then(res => { if (res && res.ok) c.put(r, res.clone()).catch(() => {}); return res; });
      if (m) { e.waitUntil(net.catch(() => {})); return m; }
      return net;
    })).catch(() => fetch(r)));
    return;
  }
  if (u.origin === location.origin && u.pathname.includes('/assets/fonts/')) {
    e.respondWith(fb(r, caches.open(FONTS).then(c => c.match(r).then(m => m || dlx(r)).then(m => m || fetch(r).then(res => { if (res && res.ok) c.put(r, res.clone()).catch(() => {}); return res; })))).catch(() => Response.error()));
    return;
  }
  if (u.origin !== location.origin || !u.pathname.startsWith(new URL('./', self.registration.scope).pathname)) return;
  if (u.pathname.endsWith('/version.txt')) return;
  if (u.searchParams.get('v') && /\/(assets|icons)\/|manifest\.webmanifest$/.test(u.pathname)) {
    e.respondWith(fb(r, caches.open(CACHE).then(c => c.match(r).then(m => m || dlx(r)).then(m => m || fetch(r).then(res => {
      if (res && res.ok && res.type === 'basic') e.waitUntil(c.put(r, res.clone()).then(() => prune(c)).catch(() => {}));
      return res;
    })))).catch(() => Response.error()));
    return;
  }
  const isPage = /\.html$/.test(u.pathname) || u.pathname.endsWith('/');
  if (r.mode === 'navigate' && isPage) {
    const key = u.origin + u.pathname;
    e.respondWith(caches.open(DL).then(c => c.match(key)).catch(() => undefined).then(saved => {
      if (!saved) return null;
      if (!u.searchParams.has('offtest')) e.waitUntil(refresh(r, key, saved.clone()).catch(() => {}));
      return saved.text().then(t => { if (e.resultingClientId) served.set(e.resultingClientId, verOf(t)); return t; }).then(t => Promise.race([fixVer(t, key).catch(() => t), new Promise(ok => setTimeout(() => ok(t), 150))]))
        .then(t => Promise.race([kfOf(t, key, e).catch(() => false), new Promise(ok => setTimeout(() => ok(false), 60))]).then(kf => t.replace(/<html\b/i, kf ? '<html data-xj-saved data-xj-kf' : '<html data-xj-saved')))
        .then(t => new Response(t, { headers: { 'Content-Type': 'text/html; charset=utf-8' } }));
    }).catch(() => null).then(m => m || Promise.race([netFirst(r), slowPage(r, key)])));
    return;
  }
  e.respondWith(netFirst(r));
});
const WOFF = /url\(\s*["']?([^"')]+\.woff2?)["']?\s*\)/g;
const fixVer = async (t, base) => {
  const refs = new Map();
  t.replace(VRE, (m, a, s, v) => { try { refs.set(s + v, new URL((s + v).replace(/&amp;/g, '&'), base).href); } catch (e) {} return m; });
  if (!refs.size) return t;
  const [c, d] = await Promise.all([caches.open(CACHE), caches.open(DL)]);
  const fix = new Map();
  await Promise.all([...refs].map(async ([k, h]) => {
    if (await c.match(h) || await d.match(h)) return;
    let best = 0;
    for (const n of [c, d]) { try { (await n.keys(h, { ignoreSearch: true })).forEach(q => { const v = +new URL(q.url).searchParams.get('v'); if (v > best) best = v; }); } catch (e) {} }
    if (best) fix.set(k, String(best));
  }));
  if (!fix.size) return t;
  return t.replace(VRE, (m, a, s, v, z) => fix.has(s + v) ? a + s + fix.get(s + v) + z : m);
};
const kfKey = css => new URL('./__kf/' + encodeURIComponent(css), self.registration.scope).href;
const kfOf = async (t, base, e) => {
  if (!t.includes('id="kai-pg"')) return false;
  const m = /<link[^>]*href="([^"]*reader\.css\?v=\d+)"/.exec(t); if (!m) return false;
  const css = new URL(m[1], base).href, fc = await caches.open(FONTS);
  const p = /url\("([^"]*assets\/fonts\/pg\/[^"]+)"\)/.exec(t);
  const [k, pg] = await Promise.all([fc.match(kfKey(css)), p ? fc.match(new URL(p[1], base).href).then(x => x || caches.open(DL).then(d => d.match(new URL(p[1], base).href))) : true]);
  if (!k) { e.waitUntil(fill([css]).catch(() => {})); return false; }
  return !!pg;
};
const fontsOf = async cssUrl => {
  const m = await caches.match(cssUrl); if (!m) return null;
  const out = []; (await m.text()).replace(WOFF, (z, s) => { try { out.push(new URL(s, cssUrl).href); } catch (e) {} return z; });
  return out;
};
const filling = new Set();
const fill = async list => {
  if (!list.length) return;
  await new Promise(ok => setTimeout(ok, 3000));
  const fc = await caches.open(FONTS);
  for (const css of list) {
    if (filling.has(css) || await caches.match(kfKey(css))) continue;
    filling.add(css);
    try {
      const fs = await fontsOf(css); if (!fs) continue;
      for (const f of fs) {
        if (await caches.match(f)) continue;
        const x = await fetch(f, { credentials: 'same-origin' }); if (!x.ok) return; await fc.put(f, x);
      }
      await fc.put(kfKey(css), new Response('1'));
    } catch (e) { return; } finally { filling.delete(css); }
  }
};
const refresh = async (r, key, saved) => {
  const res = await fetch(r.url, { cache: 'no-cache', credentials: 'same-origin' });
  if (!res.ok || res.type !== 'basic') return;
  const t = await res.text();
  if (!/<\/html>\s*$/i.test(t)) return;
  if (t === await saved.text()) return;
  const want = new Set();
  t.replace(/<(?:script|link)\b[^>]*?\b(?:src|href)="([^"]+\?v=\d+)"/g, (m, s) => { try { want.add(new URL(s.replace(/&amp;/g, '&'), key).href); } catch (e) {} return m; });
  t.replace(/url\(\s*["']?([^"')]+\.woff2?)["']?\s*\)/g, (m, s) => { try { want.add(new URL(s, key).href); } catch (e) {} return m; });
  for (const a of want) {
    if (await caches.match(a)) continue;
    const x = await fetch(a, { credentials: 'same-origin' });
    if (!x.ok) return;
    if (/\.css(\?|$)/.test(a)) {
      const ct = await x.clone().text(), fc = await caches.open(FONTS), fs = [];
      ct.replace(WOFF, (z, s) => { try { fs.push(new URL(s, a).href); } catch (e) {} return z; });
      for (const f of fs) { if (await caches.match(f)) continue; const y = await fetch(f, { credentials: 'same-origin' }); if (!y.ok) return; await fc.put(f, y); }
      await fc.put(kfKey(a), new Response('1'));
    }
    await (await caches.open(a.includes('/assets/fonts/') ? FONTS : CACHE)).put(a, x);
  }
  const h = { headers: { 'Content-Type': 'text/html; charset=utf-8' } };
  const dl = await caches.open(DL);
  await dl.put(key, new Response(t, h));
  if (key.endsWith('/index.html')) { const root = key.replace(/index\.html$/, ''); if (await dl.match(root)) await dl.put(root, new Response(t, h)); }
  else if (key.endsWith('/')) { if (await dl.match(key + 'index.html')) await dl.put(key + 'index.html', new Response(t, h)); }
  await (await caches.open(CACHE)).put(r.url.split('#')[0], new Response(t, h));
  return true;
};
const slowPage = (r, key) => new Promise(ok => {
  setTimeout(() => {
    caches.open(CACHE).then(c => c.match(r, { ignoreSearch: true })).then(m => m && m.text()).then(t => {
      if (t && /<\/html>\s*$/i.test(t)) return fixVer(t, key).catch(() => t).then(x => ok(new Response(x, { headers: { 'Content-Type': 'text/html; charset=utf-8' } })));
    }).catch(() => {});
  }, 6000);
});
const netFirst = r => (
    fetch(r).then(res => {
      if (res && res.ok && res.type === 'basic') { const cp = res.clone(); caches.open(CACHE).then(c => c.put(r, cp)).catch(() => {}); }
      return res;
    }).catch(() => caches.open(CACHE).then(c => c.match(r).then(m => m || c.match(r, { ignoreSearch: true })).then(m => m || dlm(r)).then(m => m || (r.mode === 'navigate' ? c.match('./index.html').then(x => x || dlm(new URL('./index.html', self.registration.scope).href)) : undefined)))
      .then(m => m || Response.error()))
);

const PART = 'xj-dl-part', AUD = 'https://heartsutra-baby-audio.nantiantai.workers.dev/';
const bgKey = id => new URL('./__bg/' + encodeURIComponent(id), self.registration.scope).href;
const bgDone = (e, how) => e.waitUntil((async () => {
  const id = e.registration.id;
  if (!/^xj-sdl:/.test(id)) return;
  const pc = await caches.open(PART), mk = await pc.match(bgKey(id)), del = !!mk && (await mk.text()) === 'del';
  if (!del) {
    const dl = await caches.open(DL);
    for (const rec of await e.registration.matchAll()) {
      try {
        const u = rec.request.url; if (!u.startsWith(AUD)) continue;
        const res = await rec.responseReady; if (!res || !res.ok) continue;
        const b = await res.blob(), len = +res.headers.get('Content-Length') || 0;
        if (!b.size || (len && b.size !== len)) continue;
        await dl.put(new URL('./__dl/' + u.slice(AUD.length), self.registration.scope).href, new Response(new Blob([b], { type: 'audio/mpeg' }), { headers: { 'Content-Type': 'audio/mpeg', 'Content-Length': String(b.size) } }));
      } catch (x) {}
    }
  }
  await pc.put(bgKey(id), new Response(del ? 'del' : how));
  if (how !== 'abort' && e.updateUI) { try { await e.updateUI({ title: how === 'ok' ? '心經寶寶・音檔下載完成' : '心經寶寶・音檔下載中斷了，打開網站會接著下載' }); } catch (x) {} }
  (await self.clients.matchAll({ type: 'window', includeUncontrolled: true })).forEach(c => c.postMessage({ xjsdl: how, id }));
})());
self.addEventListener('backgroundfetchsuccess', e => bgDone(e, 'ok'));
self.addEventListener('backgroundfetchfail', e => bgDone(e, 'fail'));
self.addEventListener('backgroundfetchabort', e => bgDone(e, 'abort'));
self.addEventListener('backgroundfetchclick', e => e.waitUntil(self.clients.openWindow(new URL('./', self.registration.scope).href)));

const verOf = t => { const m = /(?:eye\.js|reader\.css|reader\.js)\?v=(\d+)/.exec(t); return m ? m[1] : ''; };
const served = new Map();
const updClient = async (id, pv) => {
  const c = await self.clients.get(id); if (!c || c.type !== 'window') return;
  const u = new URL(c.url), key = u.origin + u.pathname, dl = await caches.open(DL);
  const saved = await dl.match(key); if (!saved) return;
  const changed = await refresh(new Request(u.href.split('#')[0]), key, saved.clone()).catch(() => false);
  const now = await dl.match(key); if (!now) return;
  const t = await now.text(), nv = verOf(t);
  const old = served.get(id), hv = old || pv;
  if (pv) { if (changed || (nv && nv !== hv)) c.postMessage({ xjupd: nv || '1' }); return; }
  if (changed || (old && nv && old !== nv) || (!old && t.includes('version.txt?p=') )) { try { await c.navigate(c.url); } catch (x) {} }
};
