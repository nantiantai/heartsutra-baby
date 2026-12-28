(function () {
  if (/[?&]perf\b/.test(location.search) && document.currentScript) { const s = document.createElement('script'); s.src = new URL('perf.js?v=494', document.currentScript.src).href; document.head.appendChild(s); }
  const ls = {
    get: k => { try { return localStorage.getItem(k); } catch (e) { return null; } },
    set: (k, v) => { try { localStorage.setItem(k, v); } catch (e) {} }
  };
  const de = document.documentElement;
  const night = () => { const h = new Date().getHours(); return h >= 19 || h < 6; };
  const apply = () => {
    const lv = +ls.get('xj-warm') || 0, auto = ls.get('xj-warm-auto') === '1', dim = +ls.get('xj-dim') || 0;
    const w = auto ? (night() ? (lv || 2) : 0) : lv;
    if (w) de.dataset.warm = w; else delete de.dataset.warm;
    if (dim) de.dataset.dim = dim; else delete de.dataset.dim;
  };
  apply();
  setInterval(apply, 5 * 60e3);
  document.addEventListener('visibilitychange', () => { if (!document.hidden) apply(); });

  const LV = ['關', '輕', '中', '強'];
  const sw = (cls, label) => `<button type="button" class="thm-ct eye-sw ${cls}" role="switch" aria-checked="false"><span class="tsw" aria-hidden="true"><span class="tsw-k"></span></span>${label}</button>`;
  const grid = (key, names) => `<div class="rt-g rt-g4 eye-g" data-g="${key}">` + names.map((n, i) => `<button type="button" role="menuitemradio" data-v="${i}">${n}</button>`).join('') + '</div>';
  const row = (key, label, names) => `<div class="eye-row"><span class="eye-l">${label}</span>` + grid(key, names) + '</div>';
  const html = () => '<div class="eye">'
    + row('xj-warm', '暖色護眼', LV)
    + sw('eye-auto', '只在晚上7點到早上6點變暖')
    + row('xj-dim', '螢幕再暗一點', LV)
    + sw('eye-rest', '每 25 分鐘提醒我休息眼睛') + '</div>';
  const THEMES = [['sepia', '米色<br>護眼', '米色護眼', '#f5ecd9'], ['green', '綠色<br>護眼', '綠色護眼', '#e3ecd9'], ['black', '黑底<br>白字', '黑底白字', '#000'], ['gray', '灰底<br>白字', '灰底白字', '#202124'], ['light', '白底<br>黑字', '白底黑字', '#fff'], ['auto', '自動', '自動（白天米色，晚上灰底）', 'linear-gradient(135deg,#f5ecd9 50%,#202124 50%)']];
  const ACC = [['gold', '金色'], ['amber', '琥珀'], ['pink', '粉紅'], ['green', '竹綠'], ['teal', '湖水綠'], ['blue', '天藍'], ['lav', '柔和紫']];
  const TIP = '晚上建議黑底或灰底；白天光線亮時可用米色或綠色。選「自動」會跟著手機的深色模式切換。看不清楚小字時，可以打開「字更清楚」。'
    + '主色是開關、選中的項目這些地方的顏色，選了全站一起換。'
    + '手機亮度調到最低還太亮時，用「螢幕再暗一點」。暖色會讓畫面偏黃，晚上看比較不刺眼、也比較好入睡。';
  const themeHtml = () => '<div class="t2-h"><p class="thm-tt">底色</p><button type="button" class="t2-q" aria-label="說明" aria-expanded="false">?</button></div>'
    + '<p class="thm-tip t2-help" hidden>' + TIP + '</p>'
    + '<div class="t2-th">' + THEMES.map(([k, short, name, c]) => `<button type="button" role="menuitemradio" data-k="${k}" aria-label="${name}" title="${name}"><span class="sw" style="background:${c}"></span><span class="t2-n">${short}</span></button>`).join('') + '</div>'
    + '<div class="t2-acc" role="group" aria-label="主色"><span class="t2-al">主色</span>' + ACC.map(([k, name]) => `<button type="button" class="acc-sw" role="menuitemradio" data-a="${k}" aria-label="主色：${name}" title="${name}"><i></i></button>`).join('') + '</div>'
    + '<button type="button" class="thm-ct" role="switch" aria-checked="false"><span class="tsw" aria-hidden="true"><span class="tsw-k"></span></span>字更清楚（加強對比）</button>'
    + html();
  const mark = menu => {
    menu.querySelectorAll('.eye-g').forEach(g => { const v = String(+ls.get(g.dataset.g) || 0); g.querySelectorAll('button').forEach(b => b.setAttribute('aria-checked', b.dataset.v === v)); });
    const a = menu.querySelector('.eye-auto'); if (a) a.setAttribute('aria-checked', ls.get('xj-warm-auto') === '1');
    const r = menu.querySelector('.eye-rest'); if (r) r.setAttribute('aria-checked', ls.get('xj-rest') === '1');
    const ac = de.dataset.acc || 'gold'; menu.querySelectorAll('button[data-a]').forEach(b => b.setAttribute('aria-checked', b.dataset.a === ac));
  };
  const click = (menu, t) => {
    const q = t.closest('.t2-q');
    if (q && menu.contains(q)) { const h = menu.querySelector('.t2-help'), on = h.hidden; h.hidden = !on; q.setAttribute('aria-expanded', on); return true; }
    const a = t.closest('button[data-a]');
    if (a && menu.contains(a)) { const k = a.dataset.a; de.dataset.acc = k; ls.set('xj-acc', k); mark(menu); return true; }
    const b = t.closest('.eye-g button, .eye-sw'); if (!b || !menu.contains(b)) return false;
    if (b.classList.contains('eye-auto')) {
      const on = ls.get('xj-warm-auto') !== '1'; ls.set('xj-warm-auto', on ? '1' : '0');
      if (on && !(+ls.get('xj-warm'))) ls.set('xj-warm', '2');
    } else if (b.classList.contains('eye-rest')) {
      const on = ls.get('xj-rest') !== '1'; ls.set('xj-rest', on ? '1' : '0'); rest.reset();
    } else ls.set(b.closest('.eye-g').dataset.g, b.dataset.v);
    apply(); mark(menu); return true;
  };

  const rest = (() => {
    let used = 0, lastAct = Date.now(), hiddenAt = 0, el = null;
    const act = () => { lastAct = Date.now(); };
    ['scroll', 'pointerdown', 'keydown', 'wheel', 'touchstart'].forEach(e => addEventListener(e, act, { passive: true, capture: true }));
    document.addEventListener('visibilitychange', () => { if (document.hidden) hiddenAt = Date.now(); else { if (hiddenAt && Date.now() - hiddenAt > 5 * 60e3) used = 0; act(); } });
    const show = () => {
      if (!el) {
        el = document.createElement('div'); el.className = 'eye-rest-t'; el.setAttribute('role', 'status');
        el.innerHTML = '<span>已經看了 25 分鐘，看看遠方 20 秒，讓眼睛休息一下吧。</span>';
        document.addEventListener('pointerdown', () => { if (!el.hidden && Date.now() - el._at > 400) el.hidden = true; }, true);
        addEventListener('keydown', e => { if (e.key === 'Escape') el.hidden = true; });
        document.body.appendChild(el);
      }
      el._at = Date.now(); el.hidden = false; clearTimeout(el._t); el._t = setTimeout(() => { el.hidden = true; }, 20000);
    };
    setInterval(() => {
      if (ls.get('xj-rest') !== '1' || document.hidden) return;
      if (window.__xjPlaying || Date.now() - lastAct < 3 * 60e3) used += 30;
      if (used >= 25 * 60) { used = 0; show(); }
    }, 30000);
    return { reset: () => { used = 0; } };
  })();

  if ('serviceWorker' in navigator && location.protocol === 'https:') {
    const me = document.currentScript && document.currentScript.src;
    if (me) addEventListener('load', () => { navigator.serviceWorker.register(new URL('../sw.js', me)).catch(() => {}); });
  }
  (() => {
    const me = document.currentScript && document.currentScript.src;
    if (!me || typeof caches === 'undefined') return;
    let loading = false;
    const go = gap => {
      if (navigator.onLine === false || document.hidden || /[?&]offtest/.test(location.search)) return;
      let ix = {}; try { ix = JSON.parse(ls.get('xj-dl') || '{}') || {}; } catch (e) {}
      if (!Object.keys(ix).length) return;
      if (Date.now() - (+ls.get('xj-dl-chk') || 0) < gap) return;
      if (window.XJDL) { window.XJDL.run(); return; }
      if (loading) return; loading = true;
      const s = document.createElement('script'); s.src = new URL('dlsync.js?v=494', me).href; s.async = true; document.head.appendChild(s);
    };
    addEventListener('load', () => setTimeout(() => go(30 * 60e3), 10000));
    addEventListener('online', () => setTimeout(() => go(5 * 60e3), 3000));
    document.addEventListener('visibilitychange', () => { if (!document.hidden) setTimeout(() => go(30 * 60e3), 8000); });
  })();

  (() => {
    const me = document.currentScript && document.currentScript.src;
    if (!me || typeof caches === 'undefined') return;
    let loading = false;
    const go = () => {
      if (navigator.onLine === false || document.hidden || /[?&]offtest/.test(location.search)) return;
      let p = null; try { p = JSON.parse(ls.get('xj-sdl-plan') || 'null'); } catch (e) {}
      if (!p || !p.id || p.ps) return;
      if (window.XJSDL) { window.XJSDL.drive(); return; }
      if (loading) return; loading = true;
      const s = document.createElement('script'); s.src = new URL('seriesdl.js?v=494', me).href; s.async = true; document.head.appendChild(s);
    };
    addEventListener('load', () => setTimeout(go, 4000));
    addEventListener('online', () => setTimeout(go, 2000));
    document.addEventListener('visibilitychange', () => { if (!document.hidden) setTimeout(go, 3000); });
  })();

  (() => {
    const me = document.currentScript && document.currentScript.src;
    if (!me) return;
    const go = () => {
      if (window.XJCS) return;
      const home = !!document.getElementById('csb'), on = /^[A-Z2-9]{12}$/.test(ls.get('xj-cs') || '');
      if (!home && !on) return;
      const s = document.createElement('script'); s.src = new URL('csync.js?v=494', me).href; s.async = true; document.head.appendChild(s);
    };
    const later = () => setTimeout(go, document.getElementById('csb') ? 400 : 1500);
    if (document.readyState === 'complete') later(); else addEventListener('load', later);
  })();

  (() => {
    const me = document.currentScript && document.currentScript.src;
    if (!me || typeof FontFace === 'undefined' || !document.fonts || !document.fonts.forEach) return;
    let rs = null, js = 0, q = new Set(), t = 0;
    const seen = new Set();
    const build = () => {
      rs = [];
      document.fonts.forEach(f => {
        if (!/^TW-Kai (Web|Pg)$/.test(f.family.replace(/["']/g, ''))) return;
        (f.unicodeRange || '').split(',').forEach(p => {
          const m = /U\+([0-9a-f?]+)(?:-([0-9a-f]+))?/i.exec(p.trim());
          if (!m) return;
          const a = parseInt(m[1].replace(/\?/g, '0'), 16), b = m[2] ? parseInt(m[2], 16) : parseInt(m[1].replace(/\?/g, 'f'), 16);
          if (b - a < 4096) rs.push([a, b]);
        });
      });
      rs.sort((x, y) => x[0] - y[0]);
    };
    const has = u => {
      let lo = 0, hi = rs.length - 1;
      while (lo <= hi) { const m = (lo + hi) >> 1; if (rs[m][1] < u) lo = m + 1; else if (rs[m][0] > u) hi = m - 1; else return true; }
      return false;
    };
    const flush = () => {
      if (!q.size) return;
      if (window.XJKA) { const l = [...q]; q = new Set(); window.XJKA.need(l); return; }
      if (js) return; js = 1;
      const s = document.createElement('script'); s.src = new URL('kaiall.js?v=494', me).href; s.async = true;
      s.onload = () => { if (window.XJKA) { const l = [...q]; q = new Set(); window.XJKA.need(l); } };
      document.head.appendChild(s);
    };
    const scan = str => {
      if (!str || !rs) return;
      for (const c of str) {
        const u = c.codePointAt(0);
        if (u < 0x2010 || seen.has(c)) continue;
        seen.add(c);
        if ((u >= 0xe000 && u <= 0xf8ff) || (u >= 0xfe00 && u <= 0xfe0f) || u === 0xfeff || (u >= 0xd800 && u <= 0xdfff)) continue;
        if (!has(u)) q.add(c);
      }
      if (q.size && !t) t = setTimeout(() => { t = 0; flush(); }, 300);
    };
    const start = () => {
      build();
      if (!rs.length || !document.body) return;
      scan(document.body.textContent);
      new MutationObserver(ms => {
        for (const m of ms) {
          if (m.type === 'characterData') scan(m.target.data);
          else m.addedNodes.forEach(n => scan(n.textContent));
        }
      }).observe(document.body, { childList: true, characterData: true, subtree: true });
      const iv = e => { const x = e.target; if (x && typeof x.value === 'string') scan(x.value); };
      document.addEventListener('input', iv, true);
      document.addEventListener('focusin', iv, true);
    };
    const later = () => setTimeout(start, 1200);
    if (document.readyState === 'complete') later(); else addEventListener('load', later);
  })();

  window.XJPL = (() => {
    const K = 'xj-heard', B = 'https://heartsutra-baby-audio.nantiantai.workers.dev/', U = B + '__play?f=', H = 12 * 36e5, told = {}, ended = {};
    const get = () => { try { const o = JSON.parse(ls.get(K)); if (o && Array.isArray(o.q) && o.t && typeof o.t === 'object') return o; } catch (e) {} return { q: [], t: {} }; };
    const put = o => ls.set(K, JSON.stringify(o));
    const fresh = (t, now) => t > now - H && t <= now;
    let busy = false;
    const send = async () => {
      if (busy || !window.fetch || navigator.onLine === false || /[?&]offtest/.test(location.search)) return;
      busy = true;
      const done = new Set();
      try {
        for (let n; (n = get().q.find(x => !done.has(x)));) {
          done.add(n);
          const r = await fetch(U + encodeURIComponent(n), { mode: 'cors', credentials: 'omit', cache: 'no-store', keepalive: true });
          if (r.status >= 500 || r.status === 429) break;
          const o = get(); o.q = o.q.filter(x => x !== n); put(o);
        }
      } catch (e) {}
      try {
        const f = get(), now = Date.now();
        if (Array.isArray(f.e) && f.e.length) {
          f.e = f.e.filter(x => Array.isArray(x) && x[1] > now - 6 * H && x[1] <= now).slice(-30); put(f);
          for (const x of f.e.slice()) {
            const r = await fetch(B + '__end?f=' + encodeURIComponent(x[0]), { mode: 'cors', credentials: 'omit', cache: 'no-store', keepalive: true });
            if (!r.ok) break;
            const o = get(); o.e = (o.e || []).filter(y => y[0] !== x[0]); put(o);
          }
        }
      } catch (e) {}
      busy = false;
    };
    const soon = () => setTimeout(send, 3000);
    if (document.readyState === 'complete') soon(); else addEventListener('load', soon);
    addEventListener('online', soon);
    document.addEventListener('visibilitychange', () => { if (!document.hidden) soon(); });
    const heard = (n, saved) => {
      if (!n || fresh(told[n], Date.now())) return;
      told[n] = Date.now();
      setTimeout(() => {
        try {
          const now = Date.now(), o = get(), had = fresh(o.t[n], now);
          if (had) return;
          for (const k in o.t) if (!fresh(o.t[k], now)) delete o.t[k];
          o.t[n] = now;
          if (saved && !o.q.includes(n)) o.q.push(n);
          put(o);
          if (saved) send();
        } catch (e) {}
      }, 3000);
    };
    let cur = '', at = 0, sum = 0;
    heard.at = (n, t, dur) => {
      if (n !== cur) { cur = n; at = t; sum = 0; return; }
      const d = t - at; at = t;
      if (d > 0 && d < 8) sum += d;
      if (!n || sum < 60 || !(dur - t < 30) || fresh(ended[n], Date.now())) return;
      const now = ended[n] = Date.now();
      try {
        const o = get(), g = o.g && typeof o.g === 'object' ? o.g : {};
        if (fresh(g[n], now)) return;
        for (const k in g) if (!fresh(g[k], now)) delete g[k];
        g[n] = now; o.g = g;
        o.e = (Array.isArray(o.e) ? o.e : []).filter(x => x[0] !== n).concat([[n, now]]);
        put(o); send();
      } catch (e) {}
    };
    return heard;
  })();

  (() => {
    const priv = () => !/^(#(\w*|[st]=[\d.]+(&(v|z|q)=[^&]*)*))?$/.test(location.hash);
    if (location.hostname !== 'nantiantai.github.io' || priv()) return;
    const to = /^https:\/\/([\w-]+\.)*cloudflareinsights\.com\//;
    const guard = () => {
      const X = XMLHttpRequest.prototype, open = X.open, send = X.send, sb = navigator.sendBeacon, ft = window.fetch;
      X.open = function (m, u) { this._cf = to.test(u); return open.apply(this, arguments); };
      X.send = function () { if (!this._cf || !priv()) return send.apply(this, arguments); };
      if (sb) navigator.sendBeacon = function (u) { return to.test(u) && priv() ? true : sb.apply(navigator, arguments); };
      if (ft) window.fetch = function (u) { return to.test(u && u.url || u) && priv() ? Promise.resolve(new Response()) : ft.apply(window, arguments); };
    };
    const go = () => {
      if (navigator.onLine === false || priv()) return;
      guard();
      const s = document.createElement('script');
      s.type = 'module'; s.src = 'https://static.cloudflareinsights.com/beacon.min.js';
      s.setAttribute('data-cf-beacon', '{"token":"008ef6501c64429a90d17d64c25c4ca7","spa":false}');
      document.body.appendChild(s);
    };
    const later = () => setTimeout(() => window.requestIdleCallback ? requestIdleCallback(go, { timeout: 2000 }) : go(), 1000);
    const start = () => { if (document.readyState === 'complete') later(); else addEventListener('load', later); };
    if (document.prerendering) document.addEventListener('prerenderingchange', start, { once: true }); else start();
  })();

  window.xjEye = { html, themeHtml, mark, click, apply };
})();
