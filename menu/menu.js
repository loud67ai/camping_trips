/* Trip menu: lists upcoming and past trips from window.TRIPS. Mode-neutral; shares the site's dark-mode setting. */
(function () {
  'use strict';
  const KEY = 'wl2-theme';
  const store = {
    get(k, d) { try { const v = localStorage.getItem(k); return v === null ? d : v; } catch (e) { return d; } },
    set(k, v) { try { localStorage.setItem(k, v); } catch (e) { /* storage unavailable */ } }
  };
  const el = (tag, attrs, ...kids) => {
    const e = document.createElement(tag);
    for (const k in attrs || {}) { if (attrs[k] != null && attrs[k] !== false) { if (k === 'class') e.className = attrs[k]; else if (k.slice(0, 2) === 'on') e.addEventListener(k.slice(2), attrs[k]); else e.setAttribute(k, attrs[k]); } }
    kids.flat().forEach(c => { if (c != null) e.append(c.nodeType ? c : document.createTextNode(c)); });
    return e;
  };

  const pad = n => String(n).padStart(2, '0');
  // ?today=YYYY-MM-DD overrides the date for testing, like the trip site.
  const today = (() => {
    const o = new URLSearchParams(location.search).get('today');
    if (o && /^\d{4}-\d{2}-\d{2}$/.test(o)) return o;
    const d = new Date();
    return d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate());
  })();
  const parse = s => { const p = s.split('-').map(Number); return new Date(p[0], p[1] - 1, p[2]); };
  const fmt = s => parse(s).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
  const dateRange = t => fmt(t.start) + ' – ' + fmt(t.end);
  const dayCount = t => Math.round((parse(t.end) - parse(t.start)) / 86400000) + 1;
  const status = t => (t.end < today ? 'past' : t.start > today ? 'upcoming' : 'now');

  function applyTheme() { document.documentElement.dataset.theme = store.get(KEY, 'light'); }
  applyTheme();

  const themeBtn = el('button', { class: 'pill', type: 'button', id: 'theme-toggle' });
  function label() {
    const dark = store.get(KEY, 'light') === 'dark';
    themeBtn.textContent = dark ? 'Light' : 'Dark';
    themeBtn.setAttribute('aria-label', dark ? 'Switch to light theme' : 'Switch to dark theme');
  }
  themeBtn.addEventListener('click', () => { store.set(KEY, store.get(KEY, 'light') === 'dark' ? 'light' : 'dark'); applyTheme(); label(); });
  label();

  const trips = (window.TRIPS || []).map((t, i) => Object.assign({ order: i }, t));
  const card = t => {
    const st = status(t);
    return el('li', { class: 'trip-item' },
      el('div', null,
        el('h3', null, el('span', { class: 'badge' + (st === 'past' ? ' past' : '') }, st === 'past' ? 'Past' : st === 'now' ? 'In progress' : 'Upcoming'), ' ', (t.label ? t.label + ': ' : '') + dateRange(t) + ' — ' + t.description),
        el('p', { class: 'small' }, dayCount(t) + ' days')),
      el('a', { class: 'btn primary', href: t.url, 'aria-label': 'Open ' + (t.label || 'trip') + ': ' + t.description }, 'Open trip'));
  };
  const section = (title, list, empty) => el('section', { class: 'block' }, el('h2', null, title),
    list.length ? el('ul', { class: 'trip-list' }, list.map(card)) : el('p', { class: 'small' }, empty));

  // In-progress trips stay under Upcoming until their end date passes.
  const upcoming = trips.filter(t => status(t) !== 'past').sort((a, b) => a.start.localeCompare(b.start) || a.order - b.order);
  const past = trips.filter(t => status(t) === 'past').sort((a, b) => b.end.localeCompare(a.end) || a.order - b.order);

  const header = el('header', { class: 'site-header' },
    el('div', { class: 'topbar' }, el('a', { class: 'brand', href: './' }, 'Camping Trips'), el('div', { class: 'pills' }, themeBtn)),
    el('div', { class: 'hero' }, el('p', { class: 'eyebrow' }, 'Private trip sites'), el('h1', null, 'Choose a trip'),
      el('p', { class: 'lede' }, 'Upcoming trips are listed first. A trip moves to Past on its own once its end date has passed.')));
  const main = el('main', { class: 'shell', id: 'app' },
    section('Upcoming trips', upcoming, 'No upcoming trips.'),
    section('Past trips', past, 'No past trips yet.'));
  const footer = el('footer', { class: 'site-footer' }, el('p', null, 'Private trip site. Pages are marked noindex/nofollow to discourage search engines; anyone with the link can still open it.'));
  document.body.prepend(header);
  document.body.append(main, footer);
})();
