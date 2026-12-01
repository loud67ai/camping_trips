/* Shared view builders. Planning mode and Trip Mode render the same functions; CSS changes density. */
(function () {
  'use strict';
  const T = window.TRIP, WL = window.WL, h = WL.h, tok = WL.tok;
  const V = (WL.views = {});
  const ext = { target: '_blank', rel: 'noopener noreferrer' };

  const confirmList = ids => h('ul', { class: 'check' }, ids.map(id => { const c = T.confirm.find(x => x.id === id); return c ? h('li', null, h('span', { class: 'tag confirm' }, 'to confirm'), ' ', c.text) : null; }));
  V.confirmList = confirmList;

  const schedule = rows => h('ol', { class: 'sched' }, rows.map(r => h('li', null,
    h('span', { class: 't' }, r.t), h('span', { class: 'w', html: tok(r.w) }), r.n ? h('span', { class: 'n', html: tok(r.n) }) : null)));

  function legsList(ids) {
    return h('ul', { class: 'legs' }, ids.map(id => {
      const l = T.legs[id];
      const stop = (l.stop ? 'Stop ' + l.stop + ' min' : '') + (l.extraStop ? ' + ' + l.extraStop + ' min added fuel stop' : '') + (l.stopNote ? (l.stop || l.extraStop ? ' · ' : '') + l.stopNote : '');
      return h('li', null,
        h('span', { class: 'r' }, T.places[l.from].name + ' → ' + T.places[l.to].name),
        stop ? h('span', { class: 's' }, stop) : null,
        h('span', { class: 'm' }, l.mi + ' mi · ' + WL.fmtDur(l.min), h('br'), h('a', Object.assign({ href: WL.mapsDir(l.from, l.to) }, ext), 'Map')));
    }));
  }
  V.legsList = legsList;

  const chip = (v, l) => h('div', { class: 'chip' }, h('b', null, v), h('span', null, l));

  function chips(day) {
    const s = WL.dayStats(day), out = [];
    if (day.depart) out.push(chip(WL.fmtClock(WL.toMin(day.depart)), 'Depart'));
    if (day.arrive) out.push(chip(WL.arriveText(day), 'Arrive' + (day.arriveLocked ? ' (locked)' : '')));
    if (s.mi) { out.push(chip(WL.num(s.mi) + ' mi', 'Mapped miles')); out.push(chip(WL.fmtDur(s.drive), 'Mapped drive')); }
    if (s.elapsed) out.push(chip(WL.fmtDur(s.elapsed), 'With stops'));
    out.push(chip(day.sunset, 'Sunset'));
    return h('div', { class: 'chips' }, out);
  }

  function timingCheck(day) {
    const s = WL.dayStats(day), sim = WL.simulate(day), late = WL.toMin(day.arrive);
    const block = ['d2l8', 'd2l9'].reduce((a, id) => ({ mi: a.mi + T.legs[id].mi, min: a.min + T.legs[id].min }), { mi: 0, min: 0 });
    const diff = sim - late;
    return h('div', { class: 'note' },
      h('strong', null, 'Schedule check. '),
      `Mapped drive time (${WL.fmtDur(s.drive)}) plus the planned stops (${WL.fmtDur(s.stops)}, and waiting for the 9:00 AM museum opening) from a ${WL.fmtClock(WL.toMin(day.depart))} departure gives an arrival near ${WL.fmtClock(sim)}; the locked plan says ${WL.arriveText(day)}. `,
      diff > 0 ? `That is about ${diff} minutes after the late end of the locked window, mostly because Groom → Love's #229 → Cadillac Ranch is ${block.mi} miles / ${WL.fmtDur(block.min)} of driving but the locked 2:45–3:15 PM block allows 30 minutes. ` : 'The mapped times fit the locked window. ',
      'The locked times above were not changed; setup is in the dark either way. If the day runs long, trim a stop (for example an outdoor photo stop or part of the Big Texan stop).');
  }

  function stopDetails(id) {
    const p = T.places[id], bits = [p.addr];
    if (p.phone) bits.push(h('a', { href: 'tel:' + p.tel }, p.phone));
    if (p.hours) bits.push(p.hours);
    if (p.gas) bits.push(p.gas);
    if (p.parking) bits.push(p.parking);
    const out = []; bits.forEach((b, i) => { if (i) out.push(' · '); out.push(b); });
    return h('span', { class: 's' }, out);
  }

  // Final destination, complete route with all stops, and one link per stop (same data in both modes).
  function mapsBlock(day) {
    const m = WL.dayMapLinks(day), items = [];
    if (m.final) items.push(h('li', null, h('a', Object.assign({ class: 'btn primary', href: WL.mapsPlace(m.final) }, ext), 'Final destination: ' + T.places[m.final].name), stopDetails(m.final)));
    m.routes.forEach((r, i, a) => items.push(h('li', null, h('a', Object.assign({ class: 'btn primary', href: r.url }, ext), (a.length > 1 ? `Complete route, part ${i + 1} of ${a.length}: ` : 'Complete route with all stops: ') + r.from + ' → ' + r.to))));
    m.stops.forEach((id, i) => items.push(h('li', null, h('a', Object.assign({ class: 'btn', href: WL.mapsPlace(id) }, ext), `Stop ${i + 1}: ${m.stopLabel(id)}${T.places[id].name}`), stopDetails(id))));
    const nodes = [h('h3', null, 'Google Maps links'), day.routeNote ? h('p', { class: 'small' }, day.routeNote) : null, h('ul', { class: 'maplinks' }, items)];
    if (m.backups.length) {
      nodes.push(h('h3', null, 'Emergency backup stops'));
      if (day.backupNote) nodes.push(h('p', { class: 'small' }, day.backupNote));
      nodes.push(h('ul', { class: 'maplinks' }, m.backups.map(id => h('li', null, h('a', Object.assign({ class: 'btn', href: WL.mapsPlace(id) }, ext), 'Backup: ' + T.places[id].name), stopDetails(id)))));
    }
    return nodes;
  }
  V.mapsBlock = mapsBlock;

  function links(day) {
    const out = [];
    if (day.camp) out.push(h('a', { class: 'btn', href: 'campground.html?id=' + day.camp }, WL.campOf(day.camp).short + ' campground'));
    out.push(h('a', { class: 'btn', href: 'weather.html?d=' + day.n }, 'Weather'));
    if (day.trails) out.push(h('a', { class: 'btn', href: 'trails.html' }, 'MERUS trails'));
    (day.services || []).forEach(id => { const s = WL.serviceOf(id); out.push(h('a', { class: 'btn', href: 'helpful.html#' + id }, 'Laundry: ' + s.name)); });
    (day.links || []).forEach(l => out.push(h('a', Object.assign({ class: 'btn', href: l.url }, ext), l.label)));
    return h('div', { class: 'btnrow' }, out);
  }

  function optionBlock(day) {
    const b = day.optionB;
    const mk = (bday) => { const s = WL.dayStats(bday); return h('div', { class: 'chips' }, chip(WL.num(s.mi) + ' mi', 'Mapped miles'), chip(WL.fmtDur(s.drive), 'Mapped drive'), chip(WL.fmtDur(s.elapsed), 'Outing window')); };
    const A = h('div', null, schedule(day.rows));
    const B = h('div', { hidden: '' }, h('p', null, h('strong', null, b.title)), h('div', { class: 'note', html: tok(b.note) }), mk({ legs: b.legs, depart: b.depart, arrive: b.arrive }), schedule(b.rows), legsList(b.legs));
    const bA = h('button', { class: 'btn', type: 'button', 'aria-pressed': 'true' }, 'Option A: camp day');
    const bB = h('button', { class: 'btn', type: 'button', 'aria-pressed': 'false' }, 'Option B: MERUS day trip');
    const set = showB => { A.hidden = showB; B.hidden = !showB; bA.setAttribute('aria-pressed', String(!showB)); bB.setAttribute('aria-pressed', String(showB)); bA.classList.toggle('primary', !showB); bB.classList.toggle('primary', showB); };
    bA.addEventListener('click', () => set(false)); bB.addEventListener('click', () => set(true)); set(false);
    return h('div', null, h('div', { class: 'btnrow', role: 'group', 'aria-label': 'Day 3 plan' }, bA, bB), A, B);
  }

  // Everything for a day except its heading.
  V.dayBody = function (day) {
    const n = [chips(day)];
    if (day.alert) n.push(h('div', { class: 'note alert', html: tok(day.alert) }));
    n.push(h('div', { class: 'note', html: tok(day.note) }));
    n.push(day.optionB ? optionBlock(day) : schedule(day.rows));
    if (day.legs && day.legs.length) { n.push(h('h3', null, 'Leg by leg')); n.push(legsList(day.legs)); }
    else if (day.mapped) n.push(h('p', { class: 'small', html: tok(T.mappedOnly[day.mapped].note) }));
    if (day.after) n.push(h('div', { class: 'note', html: tok(day.after) }));
    if (day.timingCheck) n.push(timingCheck(day));
    n.push(...mapsBlock(day));
    n.push(links(day));
    if (day.meals) n.push(h('p', { class: 'small' }, h('strong', null, 'Meals: '), `Breakfast — ${day.meals.b}. Lunch — ${day.meals.l}. Dinner — ${day.meals.d}.`));
    if (day.confirm && day.confirm.length) { n.push(h('h3', null, 'Confirm before you go')); n.push(confirmList(day.confirm)); }
    return n;
  };

  V.dayHeading = day => h('div', { class: 'day-head' }, h('h2', null, `Day ${day.n} · ${WL.dateLabel(day)}`), h('p', { class: 'sub' }, day.title));

  /* ---------- fuel + costs ---------- */
  const LOCAL = { 3: 'Camp day', 6: 'Kilgore outing', 8: 'Island outings' };
  function cgReservationTotal(cg) { return cg.reservations.reduce((a, r) => a + (r.total != null ? r.total : (r.camping || 0) + (r.fee || 0) + (r.entry || 0)), 0); }
  V.cgTotal = cgReservationTotal;

  V.fuelView = function () {
    const wrap = h('div');
    const price = T.meta.fuelPrice;
    const sT = h('input', { type: 'range', min: 6, max: 20, step: 1, value: T.meta.mpg, id: 'mpg-tacoma' });
    const sB = h('input', { type: 'range', min: 6, max: 20, step: 1, value: T.meta.mpg, id: 'mpg-bronco' });
    const oT = h('output', null, String(T.meta.mpg)), oB = h('output', null, String(T.meta.mpg));
    const cb = h('input', { type: 'checkbox', id: 'opt-b' });
    wrap.append(h('div', { class: 'controls' },
      h('label', null, h('span', null, 'Tacoma mpg ', oT), sT), h('label', null, h('span', null, 'Bronco mpg ', oB), sB),
      h('label', null, h('span', null, 'Fuel price'), h('span', null, WL.money(price) + ' / gal')),
      h('label', null, h('span', null, 'Day 3 option'), h('span', null, cb, ' Include Option B (MERUS day trip)'))));
    const body = h('div');
    wrap.append(body);
    function draw() {
      const mT = Number(sT.value), mB = Number(sB.value); oT.textContent = mT; oB.textContent = mB;
      const rows = T.days.map(d => {
        let st = WL.dayStats(d);
        if (d.n === 3 && cb.checked) { const b = d.optionB; st = WL.dayStats({ legs: b.legs, depart: b.depart, arrive: b.arrive }); }
        return { d, st, local: !st.mi };
      });
      const tot = rows.reduce((a, r) => { a.mi += r.st.mi; a.drive += r.st.drive; a.el += r.st.elapsed || 0; return a; }, { mi: 0, drive: 0, el: 0 });
      const gT = tot.mi / mT, gB = tot.mi / mB;
      const tbl = h('div', { class: 'scroll only-planning' }, h('table', null,
        h('thead', null, h('tr', null, ['Day', 'Mapped miles', 'Mapped drive', 'Travel with stops', 'Tacoma gal', 'Tacoma cost', 'Bronco gal', 'Bronco cost', 'Combined'].map(x => h('th', null, x)))),
        h('tbody', null, rows.map(r => r.local
          ? h('tr', null, h('td', null, 'Day ' + r.d.n), h('td', { colspan: 2 }, 'Local / TBD'), h('td', null, LOCAL[r.d.n] || 'Camp day'), h('td', { colspan: 5 }, 'TBD'))
          : h('tr', null, h('td', null, 'Day ' + r.d.n), h('td', { class: 'n' }, WL.num(r.st.mi)), h('td', { class: 'n' }, WL.fmtDur(r.st.drive)), h('td', { class: 'n' }, WL.fmtDur(r.st.elapsed)),
            h('td', { class: 'n' }, (r.st.mi / mT).toFixed(2)), h('td', { class: 'n' }, WL.money(r.st.mi / mT * price)), h('td', { class: 'n' }, (r.st.mi / mB).toFixed(2)), h('td', { class: 'n' }, WL.money(r.st.mi / mB * price)), h('td', { class: 'n' }, WL.money((r.st.mi / mT + r.st.mi / mB) * price))))),
        h('tfoot', null, h('tr', null, h('th', null, 'Mapped subtotal'), h('th', { class: 'n' }, WL.num(tot.mi)), h('th', { class: 'n' }, WL.fmtDur(tot.drive)), h('th', { class: 'n' }, WL.fmtDur(tot.el)), h('th', { class: 'n' }, gT.toFixed(2)), h('th', { class: 'n' }, WL.money(gT * price)), h('th', { class: 'n' }, gB.toFixed(2)), h('th', { class: 'n' }, WL.money(gB * price)), h('th', { class: 'n' }, WL.money((gT + gB) * price))))));
      const cards = h('div', { class: 'only-trip' }, rows.filter(r => !r.local).map(r => h('div', { class: 'card', style: 'margin:8px 0' }, h('h3', null, `Day ${r.d.n} · ${WL.num(r.st.mi)} mi · ${WL.fmtDur(r.st.drive)}`),
        h('p', { class: 'small' }, `Tacoma ${(r.st.mi / mT).toFixed(1)} gal · ${WL.money(r.st.mi / mT * price)} — Bronco ${(r.st.mi / mB).toFixed(1)} gal · ${WL.money(r.st.mi / mB * price)}`))),
        h('div', { class: 'card', style: 'margin:8px 0' }, h('h3', null, `Total · ${WL.num(tot.mi)} mi`), h('p', null, `Tacoma ${gT.toFixed(1)} gal · ${WL.money(gT * price)}`), h('p', null, `Bronco ${gB.toFixed(1)} gal · ${WL.money(gB * price)}`), h('p', null, h('strong', null, 'Combined ' + WL.money((gT + gB) * price)))));
      body.replaceChildren(tbl, cards, h('p', { class: 'source', html: 'Mapped road legs only; local drives to trailheads, Kilgore and island outings, and off-road miles are not measured. Day 5 excludes the optional Southfork detour. Day 1 includes an added fuel stop in its time. Days 7 and 9 use the itinerary\'s road estimates. Not live holiday traffic. ' + tok(T.meta.method) }));
    }
    [sT, sB, cb].forEach(e => e.addEventListener('input', draw)); draw();
    return wrap;
  };

  V.costView = function () {
    const rows = T.campgrounds.map(cg => ({ cg, total: cgReservationTotal(cg) }));
    const sum = rows.reduce((a, r) => a + r.total, 0);
    return h('div', { class: 'scroll' }, h('table', null,
      h('thead', null, h('tr', null, ['Campground', 'Eric', 'Aaron', 'Total'].map(x => h('th', null, x)))),
      h('tbody', null, rows.map(r => h('tr', null, h('td', null, h('a', { href: 'campground.html?id=' + r.cg.id }, r.cg.name), h('br'), h('span', { class: 'small' }, r.cg.nights)), h('td', { class: 'n' }, WL.money(r.total / 2)), h('td', { class: 'n' }, WL.money(r.total / 2)), h('td', { class: 'n' }, WL.money(r.total))))),
      h('tfoot', null, h('tr', null, h('th', null, 'Total confirmed campground costs'), h('th', { class: 'n' }, WL.money(sum / 2)), h('th', { class: 'n' }, WL.money(sum / 2)), h('th', { class: 'n' }, WL.money(sum))))));
  };

  /* ---------- campgrounds ---------- */
  V.cgCard = cg => h('div', { class: 'card' }, h('h3', null, h('a', { href: 'campground.html?id=' + cg.id }, cg.name)),
    h('p', { class: 'small' }, `${cg.nights} · ${cg.short}`), h('p', null, h('strong', null, cg.status), ' · ', cg.sites), h('p', { class: 'small' }, `Paid ${WL.money(cgReservationTotal(cg))} · `, h('a', { href: 'day.html?d=' + cg.dayRef }, 'Arrival day (Day ' + cg.dayRef + ')')));

  V.campgroundPage = function (cg) {
    const out = [];
    const tel = cg.tel ? h('a', { class: 'btn primary', href: 'tel:' + cg.tel }, 'Call ' + cg.phone) : null;
    out.push(h('div', { class: 'btnrow' }, tel, h('a', Object.assign({ class: 'btn', href: WL.mapsPlace(cg.place) }, ext), 'Open in Google Maps'), cg.web ? h('a', Object.assign({ class: 'btn', href: cg.web }, ext), 'Website') : null,
      (cg.extraLinks || []).map(l => h('a', l.url.startsWith('http') ? Object.assign({ class: 'btn', href: l.url }, ext) : { class: 'btn', href: l.url }, l.label))));
    const facts = [['Status', cg.status], ['Stay', cg.nights], ['Sites', cg.sites], ['Hookups', cg.hookups], ['Check-in', cg.checkin], ['Check-out', cg.checkout], ['Address', cg.address], ['Phone', cg.phone || 'To confirm'], cg.email ? ['Email', cg.email] : null].filter(Boolean);
    out.push(h('dl', { class: 'facts' }, facts.map(f => [h('dt', null, f[0]), h('dd', null, /to confirm/i.test(f[1]) ? [h('span', { class: 'tag confirm' }, 'to confirm'), ' ' + f[1]] : f[1])])));
    out.push(h('h3', null, 'Reservation and payment'));
    const total = cgReservationTotal(cg);
    out.push(h('div', { class: 'scroll' }, h('table', null, h('thead', null, h('tr', null, ['Item', 'Confirmation', 'Camping / base', 'Fees / entry', 'Total'].map(x => h('th', null, x)))),
      h('tbody', null, cg.reservations.map(r => {
        const a = r.camping != null ? r.camping : null, b = (r.fee || 0) + (r.entry || 0), tt = r.total != null ? r.total : (r.camping || 0) + b;
        return h('tr', null, h('td', null, r.site, r.party ? h('br') : null, r.party ? h('span', { class: 'small' }, r.party) : null), h('td', null, r.link && !r.lookup ? h('a', Object.assign({ href: r.link }, ext), r.confirmation) : (r.confirmation || '—') + (r.lookup ? ' (reservation lookup)' : '')),
          h('td', { class: 'n' }, a != null ? WL.money(a) : '—'), h('td', { class: 'n' }, b ? WL.money(b) : '—'), h('td', { class: 'n' }, WL.money(tt)));
      })), h('tfoot', null, h('tr', null, h('th', { colspan: 4 }, 'Total paid'), h('th', { class: 'n' }, WL.money(total)))))));
    if (cg.entryNote) out.push(h('p', { class: 'small' }, cg.entryNote));
    if (cg.receipt) out.push(h('p', { class: 'small' }, `Paid ${cg.receipt.paidOn}.`, cg.receipt.local ? [' ', h('a', { href: cg.receipt.link }, 'Original invoice (PDF)')] : [' ', h('a', Object.assign({ href: cg.receipt.link }, ext), 'Original online receipt')]));
    out.push(h('p', { class: 'small' }, 'Local summary, not an official receipt. Card details and private booking links are intentionally omitted.'));
    if (cg.images) out.push(h('div', { class: 'gallery' }, cg.images.map(i => h('figure', null, h('a', { href: i.src }, h('img', { src: i.src, alt: i.alt, loading: 'lazy' })), h('figcaption', null, i.cap)))));
    cg.sections.forEach(s => {
      out.push(h('h3', null, s.h));
      (s.p || []).forEach(p => out.push(h('p', { html: tok(p) })));
      if (s.ol) out.push(h('ol', null, s.ol.map(x => h('li', { html: tok(x) }))));
      if (s.ul) out.push(h('ul', null, s.ul.map(x => h('li', { html: tok(x) }))));
    });
    if (cg.confirm && cg.confirm.length) { out.push(h('h3', null, 'Confirm before you go')); out.push(confirmList(cg.confirm)); }
    out.push(h('div', { class: 'btnrow' }, h('a', { class: 'btn', href: 'day.html?d=' + cg.dayRef }, 'Arrival day plan'), h('a', { class: 'btn', href: 'campgrounds.html' }, 'All campgrounds')));
    return out;
  };

  /* ---------- services (coin laundry) ---------- */
  V.serviceCard = function (s) {
    const f = [['Type', s.type + ' · ' + s.area]];
    const dl = [];
    dl.push(['Address', h('a', Object.assign({ href: WL.mapsPlace(s.id) }, ext), s.address)]);
    dl.push(['Phone', h('a', { href: 'tel:' + s.tel }, s.phone)]);
    dl.push(['Website', s.website ? h('a', Object.assign({ href: s.website }, ext), s.website) : s.websiteNote]);
    if (s.email) dl.push(['Email', h('a', { href: 'mailto:' + s.email }, s.email)]);
    dl.push(['Hours', s.hours + ' (holiday hours to confirm)']);
    dl.push(['Rating', s.rating + ' — ' + s.ratingNote]);
    dl.push(['Services', s.services]);
    dl.push(['Location', 'Coordinates ' + s.ll + (s.plusCode ? ' · Plus code ' + s.plusCode : '') + ' · Place ID ' + s.placeId]);
    const d = s.distance, from = T.places[d.fromPlace].name;
    dl.push(['From camp', d.mi != null ? `About ${d.mi} mi / ${WL.fmtDur(d.min)} from ${from}. ${d.note}` : h('span', { html: tok(d.note) })]);
    return h('article', { class: 'card svc', id: s.id },
      h('h3', null, s.name), h('p', { class: 'small' }, 'For Day ' + s.days.join(' and ') + ' · ', s.days.map(n => h('a', { href: 'day.html?d=' + n, style: 'margin-right:8px' }, 'Day ' + n))),
      h('dl', { class: 'facts' }, dl.map(x => [h('dt', null, x[0]), h('dd', null, x[1])])),
      h('p', null, h('span', { class: 'tag confirm' }, 'not verified'), ' ', s.notVerified),
      h('div', { class: 'btnrow' }, h('a', { class: 'btn primary', href: 'tel:' + s.tel }, 'Call ' + s.phone), h('a', Object.assign({ class: 'btn', href: WL.mapsPlace(s.id) }, ext), 'Google Maps'), s.website ? h('a', Object.assign({ class: 'btn', href: s.website }, ext), 'Website') : null));
  };

  V.helpfulStops = function () {
    const nodes = [];
    nodes.push(h('h3', null, 'Services'));
    nodes.push(h('div', { class: 'grid' }, T.services.map(V.serviceCard)));
    const seen = new Set(), fuel = [];
    Object.keys(T.legs).forEach(id => { const l = T.legs[id]; if (l.fuel && !seen.has(l.to)) { seen.add(l.to); fuel.push({ p: l.to, id }); } });
    nodes.push(h('h3', null, 'Planned fuel stops'));
    const dayFor = id => T.days.find(d => (d.legs || []).includes(id)).n;
    const list = [{ p: 'lovesHinton', n: 1, note: 'Top-off after dropping the campers' }].concat(fuel.map(f => ({ p: f.p, n: dayFor(f.id), note: T.legs[f.id].stopNote })));
    nodes.push(h('ul', { class: 'check' }, list.map(x => h('li', null, h('a', Object.assign({ href: WL.mapsPlace(x.p) }, ext), T.places[x.p].name), ' — ' + T.places[x.p].addr + ' · ', h('a', { href: 'day.html?d=' + x.n }, 'Day ' + x.n), ' · ' + x.note))));
    nodes.push(h('h3', null, 'Groceries'));
    nodes.push(h('ul', { class: 'check' }, T.groceryPlaces.map(p => h('li', null, h('a', Object.assign({ href: WL.mapsPlace(p) }, ext), T.places[p].name), ' — ' + T.places[p].addr))));
    nodes.push(h('h3', null, 'Other notes'));
    nodes.push(h('ul', { class: 'check' }, T.helpfulNotes.map(n => h('li', { html: tok(n) }))));
    return nodes;
  };

  V.confirmBlock = () => h('div', null, h('p', { class: 'small' }, 'None of these are confirmed. They stay visible until someone verifies them.'), confirmList(T.confirm.map(c => c.id)));
})();
