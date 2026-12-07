/* Core: storage, formatting, {{token}} resolution, computed trip numbers, page chrome (header, mode/theme pills, nav). */
(function () {
  'use strict';
  const T = window.TRIP;
  const WL = (window.WL = window.WL || {});

  /* ---------- storage ---------- */
  const LS = {
    get(k, d) { try { const v = localStorage.getItem(k); return v === null ? d : v; } catch (e) { return d; } },
    set(k, v) { try { localStorage.setItem(k, v); } catch (e) { /* storage unavailable */ } },
    del(k) { try { localStorage.removeItem(k); } catch (e) { /* ignore */ } }
  };
  WL.LS = LS;

  /* ---------- DOM helper ---------- */
  function h(tag, a, ...kids) {
    const e = document.createElement(tag);
    if (a) for (const k in a) {
      const v = a[k];
      if (v == null || v === false) continue;
      if (k === 'class') e.className = v;
      else if (k === 'html') e.innerHTML = v;
      else if (k === 'text') e.textContent = v;
      else if (k.slice(0, 2) === 'on') e.addEventListener(k.slice(2), v);
      else e.setAttribute(k, v === true ? '' : v);
    }
    kids.flat(Infinity).forEach(c => { if (c != null && c !== false) e.append(c.nodeType ? c : document.createTextNode(c)); });
    return e;
  }
  WL.h = h;
  const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;');

  /* ---------- time + number formatting ---------- */
  const toMin = s => { const p = s.split(':').map(Number); return p[0] * 60 + p[1]; };
  const fmtClock = min => {
    min = ((min % 1440) + 1440) % 1440;
    let hr = Math.floor(min / 60); const m = min % 60; const ap = hr >= 12 ? 'PM' : 'AM';
    hr = hr % 12 || 12;
    return hr + ':' + String(m).padStart(2, '0') + ' ' + ap;
  };
  const fmtDur = min => { const hr = Math.floor(min / 60), m = min % 60; return hr ? hr + ' hr' + (m ? ' ' + String(m).padStart(2, '0') + ' min' : '') : m + ' min'; };
  const money = v => '$' + v.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  const num = v => v.toLocaleString('en-US');
  // Leg miles can carry one decimal; round sums so floating-point noise never shows.
  const r1 = v => Math.round(v * 10) / 10;
  // Always one decimal (718.0, not 718) so fuel-page miles match the day pages.
  const mi1 = v => r1(v).toLocaleString('en-US', { minimumFractionDigits: 1, maximumFractionDigits: 1 });
  Object.assign(WL, { toMin, fmtClock, fmtDur, money, num, esc, r1, mi1 });

  /* ---------- data lookups ---------- */
  function get(path) {
    let o = T;
    for (const k of path.split('.')) {
      if (o == null) return undefined;
      o = Array.isArray(o) ? o.find(x => x.id === k || String(x.n) === k) : o[k];
    }
    return o;
  }
  const dayOf = n => T.days.find(d => d.n === Number(n));
  const tacomaMpg = () => Number(LS.get('wl2-tacoma-mpg', String(T.meta.tacomaMpgChoices[0])));
  const setTacomaMpg = mpg => {
    if (!T.meta.tacomaMpgChoices.includes(Number(mpg))) return;
    LS.set('wl2-tacoma-mpg', String(mpg));
    document.dispatchEvent(new CustomEvent('wl-mpg', { detail: { mpg: Number(mpg) } }));
  };
  const dayForDisplay = (day, mpg) => {
    if (day && day.fortPlans && fortChoice() === 'nofort') return Object.assign({}, day, { fortPlans: null }, day.fortPlans.nofort);
    if (!day || !day.plans) return day;
    const selected = Number(mpg || tacomaMpg());
    return Object.assign({}, day, { plans: null }, day.plans['mpg' + selected]);
  };
  // Fort Gaines choice (Day 9). The base day entry is the with-fort schedule; 'nofort' overrides it.
  const fortChoice = () => (LS.get('wl2-fort', 'fort') === 'nofort' ? 'nofort' : 'fort');
  const setFortChoice = v => {
    LS.set('wl2-fort', v === 'nofort' ? 'nofort' : 'fort');
    document.dispatchEvent(new CustomEvent('wl-fort', { detail: { choice: fortChoice() } }));
  };
  // Trip totals (fuel page, home page) always use the default with-fort Day 9, whatever the device's toggle says.
  const canonical = d => (d && d.fortPlans ? Object.assign({}, d, { fortPlans: null }) : d);
  const legDay = id => T.days.find(d => (d.legs || []).includes(id));
  const placeOf = id => T.places[id];
  const campOf = id => T.campgrounds.find(c => c.id === id);
  const serviceOf = id => T.services.find(s => s.id === id);
  Object.assign(WL, { get, dayOf, placeOf, campOf, serviceOf, tacomaMpg, setTacomaMpg, dayForDisplay, fortChoice, setFortChoice, canonical });

  function cum(id) {
    const d = legDay(id); let t = 0;
    for (const l of d.legs) { t += T.legs[l].mi; if (l === id) break; }
    return r1(t);
  }

  function dayStats(day) {
    day = dayForDisplay(day);
    let mi = 0, drive = 0, stops = 0;
    if (day.mapped) { const m = T.mappedOnly[day.mapped]; mi = m.mi; drive = m.min; }
    else (day.legs || []).forEach(id => { const l = T.legs[id]; mi += l.mi; drive += l.min + (l.wait || 0); stops += (l.stop || 0) + (l.extraStop || 0); });
    if (day.totalMi != null) mi = day.totalMi;
    if (day.totalMin != null) drive = day.totalMin;
    let elapsed = day.depart && day.arrive ? toMin(day.arrive) - toMin(day.depart) : null;
    if (elapsed != null && elapsed < 0) elapsed += 1440; // arrival after midnight
    return { mi: r1(mi), drive, stops, elapsed };
  }

  // Simulates depart + drive + stops (waiting for any opening time) to cross-check the authored arrival.
  function simulate(day) {
    day = dayForDisplay(day);
    let t = toMin(day.depart);
    (day.legs || []).forEach(id => {
      const l = T.legs[id];
      t += l.min;
      if (l.notBefore) t = Math.max(t, toMin(l.notBefore));
      t += (l.stop || 0) + (l.extraStop || 0);
    });
    return t;
  }
  Object.assign(WL, { dayStats, simulate });

  function arriveText(day) {
    day = dayForDisplay(day);
    if (!day.arrive) return '';
    const end = fmtClock(toMin(day.arrive));
    if (!day.arriveFrom) return end;
    const a = fmtClock(toMin(day.arriveFrom));
    return a.slice(-2) === end.slice(-2) ? a.slice(0, -3) + '–' + end : a + '–' + end;
  }
  WL.arriveText = arriveText;

  function totals() {
    let mi = 0, drive = 0, elapsed = 0, gallonsBase = 0;
    T.days.forEach(d => {
      const s = dayStats(canonical(d)); mi += s.mi; drive += s.drive; elapsed += s.elapsed || 0;
    });
    return { mi: r1(mi), drive, elapsed, gallonsBase };
  }
  WL.totals = totals;

  /* ---------- maps ---------- */
  const clean = s => s.replace(/\s*\([^)]*\)/g, '');
  const text = p => p.addrOnly ? clean(p.addr) : clean(p.name) + ', ' + clean(p.addr);
  // Place links: verified coordinates + Google place id (Love's), or name + address text.
  const mapsPlace = id => {
    const p = T.places[id];
    const base = 'https://www.google.com/maps/search/?api=1&query=';
    if (p.mapq) return base + encodeURIComponent(p.mapq);
    if (p.pid) return base + encodeURIComponent(p.ll) + '&query_place_id=' + encodeURIComponent(p.pid);
    return base + encodeURIComponent(p.dirLL ? p.ll : text(p));
  };
  // Directions use name + address text so every stop is kept as a named waypoint (MERUS keeps its entrance coordinates).
  const dq = p => p.dirq || ((p.ll && p.dirLL) ? p.ll : text(p));
  const q = p => p.ll || text(p);
  const mapsDir = (a, b) => 'https://www.google.com/maps/dir/?api=1&origin=' + encodeURIComponent(dq(T.places[a])) + '&destination=' + encodeURIComponent(dq(T.places[b])) + '&travelmode=driving';
  function dayPoints(day) {
    day = dayForDisplay(day);
    if (day.routePoints) return day.routePoints.slice();
    const pts = []; (day.legs || []).forEach((id, i) => { const l = T.legs[id]; if (!i) pts.push(l.from); pts.push(l.to); });
    if (!pts.length && day.mapped) { const m = T.mappedOnly[day.mapped]; pts.push(m.from, m.to); }
    return pts;
  }
  function dayRoutes(day) {
    const pts = dayPoints(day);
    if (pts.length < 2) return [];
    const out = []; let i = 0;
    while (i < pts.length - 1) {
      const j = Math.min(i + 8, pts.length - 1); const seg = pts.slice(i, j + 1);
      const u = 'https://www.google.com/maps/dir/?api=1&origin=' + encodeURIComponent(dq(T.places[seg[0]])) + '&destination=' + encodeURIComponent(dq(T.places[seg[seg.length - 1]])) +
        (seg.length > 2 ? '&waypoints=' + seg.slice(1, -1).map(p => encodeURIComponent(dq(T.places[p]))).join('%7C') : '') + '&travelmode=driving';
      out.push({ url: u, from: T.places[seg[0]].name, to: T.places[seg[seg.length - 1]].name });
      i = j;
    }
    return out;
  }
  // Every day: (a) final destination, (b) complete route with all stops, (c) one link per stop.
  function dayMapLinks(day) {
    day = dayForDisplay(day);
    const pts = dayPoints(day);
    const finalId = pts.length ? pts[pts.length - 1] : (T.campgrounds.find(c => c.id === day.camp) || {}).place;
    const stopIds = (day.includeOrigin ? [pts[0]] : []).concat(pts.slice(1, -1), day.stopPlaces || [], day.topoff ? [day.topoff] : []);
    const seen = new Set(); const stops = [];
    stopIds.forEach(id => { if (!seen.has(id) && id !== finalId) { seen.add(id); stops.push(id); } });
    return {
      final: finalId, routes: dayRoutes(day), stops,
      stopLabel: id => (id === day.topoff ? 'Top-off: ' : ''),
      backups: day.backups || []
    };
  }
  const loopUrl = () => 'https://www.google.com/maps/dir/' + ['evansville', 'territory', 'hackberry', 'merus', 'bigpines', 'dauphin', 'evansville'].map(p => encodeURIComponent(p === 'evansville' ? '8650 Manchester Ct, Evansville, IN 47725' : q(T.places[p]))).join('/');
  Object.assign(WL, { mapsPlace, mapsDir, dayRoutes, dayMapLinks, loopUrl });

  /* ---------- {{token}} resolution ---------- */
  function tok(str) {
    return String(str).replace(/\{\{(\w+)(?::([^}|]*))?(?:\|([^}]*))?\}\}/g, (m, k, a, b) => {
      const dy = () => dayForDisplay(dayOf(a));
      switch (k) {
        case 'mi': return String(T.legs[a].mi);
        case 'dur': return fmtDur(T.legs[a].min);
        case 'stop': return String(T.legs[a].stop);
        case 'extra': return String(T.legs[a].extraStop);
        case 'cum': return String(cum(a));
        case 'dayMi': return num(dayStats(dy()).mi);
        case 'dayMi1': return mi1(dayStats(dy()).mi);
        case 'dayDrive': return fmtDur(dayStats(dy()).drive);
        case 'dayElapsed': return fmtDur(dayStats(dy()).elapsed);
        case 'depart': return fmtClock(toMin(dy().depart));
        case 'arrive': return arriveText(dy());
        case 'sunset': return dy().sunset;
        case 'sunsetGap': {
          // Arrival vs. sunset, from the day's plan (b names the plan key for two-plan days).
          const base = dayOf(a), shown = b && base.plans ? Object.assign({}, base, base.plans[b]) : dayForDisplay(base);
          const m = /(\d+):(\d+)\s*(AM|PM)/i.exec(base.sunset);
          const sun = (Number(m[1]) % 12 + (/pm/i.test(m[3]) ? 12 : 0)) * 60 + Number(m[2]);
          const gap = toMin(shown.arrive) - sun;
          return fmtDur(Math.abs(gap)) + (gap >= 0 ? ' after' : ' before') + ' sunset at ' + base.sunset;
        }
        case 'dark': return dy().dark;
        case 'place': return esc(T.places[a].name);
        case 'addr': return esc(T.places[a].addr);
        case 'gmap': return '<a href="' + mapsPlace(a) + '" target="_blank" rel="noopener noreferrer">' + esc(b || T.places[a].name) + '</a>';
        case 'day': return '<a href="day.html?d=' + a + '">' + esc(b || 'Day ' + a) + '</a>';
        case 'cg': return '<a href="campground.html?id=' + a + '">' + esc(b || campOf(a).name) + '</a>';
        case 'svc': return '<a href="helpful.html#' + a + '">' + esc(b || serviceOf(a).name) + '</a>';
        case 'link': return '<a href="' + a + '">' + esc(b || a) + '</a>';
        case 'dist': return String(serviceOf(a).distance.mi);
        case 'path': { const v = get(a); return v == null ? '' : esc(v); }
        case 'durp': return fmtDur(Number(get(a)));
        case 'mpg': return String(T.meta.mpg);
        case 'tankTacoma': return String(T.meta.tankTacoma);
        case 'tacRange': return String(Math.round(T.meta.tankTacoma * T.meta.mpg));
        case 'maxLeg': return String(Math.max.apply(null, dy().legs.map(id => T.legs[id].mi)));
        case 'reserveMi': return String(Math.round(T.meta.tankTacoma * T.meta.mpg - Math.max.apply(null, dy().legs.map(id => T.legs[id].mi))));
        case 'sum': return String(r1(a.split(',').reduce((s, id) => s + T.legs[id].mi, 0)));
        case 'dayStops': return fmtDur(dayStats(dy()).stops);
        case 'gal': return (Number(get(a)) / T.meta.mpg).toFixed(1);
        case 'galLeft': return (T.meta.tankTacoma - Number(get(a)) / T.meta.mpg).toFixed(0);
        case 'price': return money(T.meta.fuelPrice);
        default: return m;
      }
    });
  }
  WL.tok = tok;
  const t = s => ({ html: tok(s) });
  WL.t = t;

  /* ---------- mode, theme, today ---------- */
  const params = new URLSearchParams(location.search);
  WL.params = params;
  WL.mode = () => LS.get('wl2-mode', 'planning');
  WL.theme = () => LS.get('wl2-theme', 'light');
  function applyEnv() { document.documentElement.dataset.mode = WL.mode(); document.documentElement.dataset.theme = WL.theme(); }

  const pad = n => String(n).padStart(2, '0');
  function todayStr() {
    const o = params.get('today');
    if (o && /^\d{4}-\d{2}-\d{2}$/.test(o)) return o;
    const d = new Date();
    return d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate());
  }
  WL.todayStr = todayStr;
  // Before Dec 25 -> Day 1; Dec 25..Jan 2 -> that day; after Jan 2 -> recap.
  WL.todayState = () => {
    const s = todayStr();
    if (s < T.meta.start) return { kind: 'before', day: T.days[0] };
    if (s > T.meta.end) return { kind: 'after' };
    return { kind: 'during', day: T.days.find(d => d.date === s) };
  };
  const dateLabel = d => { const p = d.date.split('-').map(Number); return d.dow + ', ' + new Date(p[0], p[1] - 1, p[2]).toLocaleDateString('en-US', { month: 'short', day: 'numeric' }); };
  WL.dateLabel = dateLabel;

  /* ---------- chrome ---------- */
  const NAV = [['Overview', 'index.html'], ['Routes & Maps', 'routes.html'], ['Campgrounds', 'campgrounds.html'], ['Fuel & Costs', 'fuel.html'], ['Weather', 'weather.html'], ['Checklists', 'checklists.html'], ['Contacts', 'contacts.html'], ['Dogs', 'dogs.html'], ['Food', 'food.html'], ['Helpful stops', 'helpful.html']];
  WL.chrome = function (opts) {
    applyEnv();
    const page = location.pathname.split('/').pop() || 'index.html';
    const isHome = opts.home === 'planning', isTripHome = opts.home === 'trip';
    const modeBtn = h('button', { class: 'pill', type: 'button', id: 'mode-toggle' });
    const themeBtn = h('button', { class: 'pill', type: 'button', id: 'theme-toggle' });
    function label() {
      const trip = WL.mode() === 'trip';
      modeBtn.textContent = trip ? 'Planning' : 'Trip Mode';
      modeBtn.setAttribute('aria-label', trip ? 'Switch to Planning mode' : 'Switch to Trip Mode');
      const dark = WL.theme() === 'dark';
      themeBtn.textContent = dark ? 'Light' : 'Dark';
      themeBtn.setAttribute('aria-label', dark ? 'Switch to light theme' : 'Switch to dark theme');
    }
    modeBtn.addEventListener('click', () => {
      const next = WL.mode() === 'trip' ? 'planning' : 'trip';
      LS.set('wl2-mode', next);
      if (isHome || isTripHome) { location.href = (next === 'trip' ? 'trip.html' : 'index.html') + (params.get('today') ? '?today=' + params.get('today') : ''); return; }
      applyEnv(); label();
      document.dispatchEvent(new Event('wl-mode'));
    });
    themeBtn.addEventListener('click', () => { LS.set('wl2-theme', WL.theme() === 'dark' ? 'light' : 'dark'); applyEnv(); label(); document.dispatchEvent(new Event('wl-theme')); });
    label();
    const tp = params.get('today') ? '?today=' + params.get('today') : '';
    const nav = h('nav', { class: 'sitenav', 'aria-label': 'Site' }, NAV.map(n => h('a', { href: n[1] + (n[1] === 'index.html' ? tp : ''), 'aria-current': n[1] === page ? 'page' : null }, n[0])));
    const header = h('header', { class: 'site-header' },
      h('div', { class: 'topbar' }, h('a', { class: 'brand', href: WL.mode() === 'trip' && !isHome ? 'trip.html' : 'index.html' }, 'The Winter Loop'), h('div', { class: 'pills' }, h('a', { class: 'pill', href: '../index.html', id: 'all-trips' }, 'All trips'), themeBtn, modeBtn)),
      nav,
      h('div', { class: 'hero' }, h('p', { class: 'eyebrow' }, opts.eyebrow || '2026 Winter Texas Trip'), h('h1', null, opts.title), opts.lede ? h('p', { class: 'lede' }, opts.lede) : null));
    document.body.prepend(header);
    const bn = (href, icon, text) => h('a', { href, 'aria-current': page === href ? 'page' : null }, h('b', null, icon), text);
    document.body.append(h('nav', { class: 'bottomnav', 'aria-label': 'Trip Mode' },
      bn('trip.html', '⌂', 'Home'), bn('today.html', '★', 'Today'), bn('weather.html', '☀', 'Weather'), bn('checklists.html', '✔', 'Lists'), bn('routes.html', '➤', 'Maps')));
    document.body.append(h('footer', { class: 'site-footer' }, h('p', null, 'Private trip site for the Winter Loop. Pages are marked noindex/nofollow to discourage search engines; anyone with the link can still open it.'), h('p', { class: 'only-planning' }, T.meta.method)));
    if ('serviceWorker' in navigator && /^https?:$/.test(location.protocol)) navigator.serviceWorker.register('sw.js').catch(() => { /* offline cache is optional */ });
  };
  WL.setTripModeOnVisit = () => LS.set('wl2-mode', 'trip');
})();
