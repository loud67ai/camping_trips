/* Shared view builders. Planning mode and Trip Mode render the same functions; CSS changes density. */
(function () {
  'use strict';
  const T = window.TRIP, WL = window.WL, h = WL.h, tok = WL.tok;
  const V = (WL.views = {});
  const ext = { target: '_blank', rel: 'noopener noreferrer' };

  const confirmList = ids => h('ul', { class: 'check' }, ids.map(id => { const c = T.confirm.find(x => x.id === id); return c ? h('li', null, c.resolved ? h('span', { class: 'tag' }, 'resolved') : h('span', { class: 'tag confirm' }, 'to confirm'), ' ', c.text) : null; }));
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
    if (s.mi) { out.push(chip(WL.mi1(s.mi) + ' mi', 'Mapped miles')); out.push(chip(WL.fmtDur(s.drive), 'Mapped drive')); }
    if (s.elapsed) out.push(chip(WL.fmtDur(s.elapsed), 'With stops'));
    out.push(chip(day.sunset, 'Sunset'));
    return h('div', { class: 'chips' }, out);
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
    const nodes = [h('h3', null, 'Google Maps links')];
    if (day.routeNote) nodes.push(h('p', { class: 'small' }, day.routeNote));
    nodes.push(h('ul', { class: 'maplinks' }, items));
    if (day.lunch) {
      nodes.push(h('h3', null, 'Lunch options (individual links; not part of the route)'));
      nodes.push(h('ul', { class: 'maplinks' }, day.lunch.options.map(o => h('li', null, h('a', Object.assign({ class: 'btn', href: WL.mapsPlace(o.place) }, ext), 'Lunch option: ' + T.places[o.place].name), stopDetails(o.place)))));
    }
    if (m.backups.length) {
      nodes.push(h('h3', null, 'Emergency backup stops'));
      if (day.backupNote) nodes.push(h('p', { class: 'small', html: tok(day.backupNote) }));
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

  // Facts block (e.g. Lighthouse Trail, trail gear), verbatim MERUS text, and grocery list; all render the same data in either mode.
  function quoteBlock(q) {
    const s = q.source;
    return h('div', null, h('h3', null, 'MERUS directions and arrival (quoted word for word)'),
      h('p', { class: 'small' }, 'Source: ', h('a', Object.assign({ href: s.url }, ext), s.label), ' (' + s.note + ').'),
      h('blockquote', { class: 'quote' }, q.warning.map((l, i) => h('p', null, i === 0 ? h('strong', null, l) : l))),
      h('blockquote', { class: 'quote' }, q.arrival.map(l => h('p', null, l))),
      h('p', { class: 'small' }, q.note));
  }
  V.quoteBlock = quoteBlock;
  function factsBlock(f) {
    if (f.ref) return quoteBlock(T.merusInfo);
    return h('div', null, h('h3', null, f.h), f.source ? h('p', { class: 'small' }, 'Source: ' + f.source) : null,
      h('ul', { class: 'check' }, f.items.map(i => typeof i === 'string' ? h('li', { html: tok(i) }) : h('li', null, h('span', { class: 'tag confirm' }, 'to confirm'), ' ', i.t))));
  }
  // Day 4: pick-from trail list, nothing locked. Reads the same trail data as the trails page.
  function trailPickBlock() {
    const li = x => h('li', null, h('a', { href: 'trails.html#' + x.id }, x.name), ' — ' + x.why + (x.onx ? ' ' + x.onx : ''));
    const others = T.trails.filter(x => !x.pick).map(x => x.name).join(', ');
    return h('div', { id: 'trail-pick' }, h('h3', null, 'Trails: pick from the list (0 selected, no route locked)'),
      h('p', { class: 'small' }, T.trailsSource),
      h('h4', null, 'Suggested'), h('ul', { class: 'check' }, T.trails.filter(x => x.pick === 'suggested').map(li)),
      h('h4', null, 'Also on the trails page'), h('p', { class: 'small' }, others + '. Keep the Blue routes as options, not the plan for this afternoon.'),
      h('h4', null, 'Avoid'), h('ul', { class: 'check' }, T.trails.filter(x => x.pick === 'avoid').map(li)),
      h('div', { class: 'btnrow' }, h('a', { class: 'btn primary', href: 'trails.html' }, 'Open the trails page and pick routes')));
  }
  function groceriesBlock(g) {
    return h('div', { id: 'groceries' }, h('h3', null, g.h), h('p', { class: 'small', html: tok(g.note) }),
      g.groups.map(gr => h('div', null, h('h4', null, gr.h), h('ul', { class: 'check' }, gr.items.map(i => h('li', null, i))))),
      h('div', { class: 'btnrow' }, h('a', Object.assign({ class: 'btn', href: WL.mapsPlace(g.place) }, ext), 'Open ' + T.places[g.place].name + ' in Google Maps')));
  }

  // Meals for one day; Days 1–3 carry a longer note list.
  function mealsBlock(day) {
    if (day.mealNotes) return h('div', null, h('h3', null, 'Meals'), h('ul', { class: 'check' }, day.mealNotes.map(x => h('li', { html: tok(x) }))));
    return h('p', { class: 'small' }, h('strong', null, 'Meals: '), `Breakfast — ${day.meals.b}. Lunch — ${day.meals.l}. Dinner — ${day.meals.d}.`);
  }
  V.mealsBlock = mealsBlock;

  function mpgToggle() {
    const wrap = h('div', { class: 'mpg-toggle', role: 'group', 'aria-label': 'Tacoma fuel economy from Day 5 forward' });
    const label = h('strong', null, 'Tacoma MPG from Day 5 forward');
    const ranges = h('span', { class: 'small' }, `Absolute tank ranges: Tacoma ${T.meta.tankTacoma} gal = ${(T.meta.tankTacoma * 12).toFixed(1)} mi at 12 mpg, ${(T.meta.tankTacoma * 10).toFixed(0)} mi at 10 mpg (${(T.meta.tankTacoma * T.meta.mpg).toFixed(1)} mi at the old 11 mpg assumption); Bronco ${T.meta.tankBronco} gal = ${(T.meta.tankBronco * T.meta.mpg).toFixed(1)} mi at 11 mpg.`);
    const buttons = T.meta.tacomaMpgChoices.map(mpg => h('button', { type: 'button', class: 'btn', onclick: () => WL.setTacomaMpg(mpg) }, mpg + ' mpg'));
    const sync = () => buttons.forEach((button, i) => {
      const on = T.meta.tacomaMpgChoices[i] === WL.tacomaMpg();
      button.classList.toggle('primary', on);
      button.setAttribute('aria-pressed', String(on));
    });
    document.addEventListener('wl-mpg', sync);
    sync();
    wrap.append(label, ...buttons, ranges);
    return wrap;
  }

  function routeToggle(day, select) {
    const wrap = h('div', { class: 'mpg-toggle', role: 'group', 'aria-label': 'Day 7 route' });
    const buttons = ['A', 'B'].map(id => h('button', { type: 'button', class: 'btn', onclick: () => select(id) }, id === 'A' ? 'Route A · Primary' : 'Route B · Alternate'));
    const sync = id => buttons.forEach((button, i) => {
      const on = ['A', 'B'][i] === id;
      button.classList.toggle('primary', on);
      button.setAttribute('aria-pressed', String(on));
    });
    wrap.append(h('strong', null, 'Choose the Day 7 route'), ...buttons);
    return { wrap, sync };
  }

  // Day-of lunch picker: no default selection; picking an option shows its details and a Maps link. Not part of the route.
  function lunchBlock(l) {
    const detail = h('div', { 'aria-live': 'polite' });
    const select = h('select', { id: 'lunch-pick', 'aria-label': l.h, onchange: () => {
      const o = l.options[Number(select.value)];
      if (select.value === '' || !o) { detail.replaceChildren(); return; }
      const p = T.places[o.place], rows = [
        ['Type', o.kind + (o.rating ? ' · ' + o.rating : '')],
        ['Hours', o.hours],
        ['Known for', o.food],
        ['Distance', o.dist],
        ['Address', p.addr]
      ];
      if (p.phone) rows.push(['Phone', h('a', { href: 'tel:' + p.tel }, p.phone)]);
      detail.replaceChildren(h('div', { class: 'card lunch-card' }, h('h4', null, p.name),
        h('dl', { class: 'facts' }, rows.map(r => [h('dt', null, r[0]), h('dd', null, r[1])])),
        h('p', { class: 'small' }, o.note),
        h('div', { class: 'btnrow' }, h('a', Object.assign({ class: 'btn primary', href: WL.mapsPlace(o.place) }, ext), 'Open ' + p.name + ' in Google Maps'))));
    } }, h('option', { value: '' }, 'Choose lunch on the day…'), l.options.map((o, i) => h('option', { value: String(i) }, T.places[o.place].name + ' — ' + o.kind)));
    return h('div', { id: 'lunch' }, h('h3', null, l.h), h('p', { class: 'small' }, l.note), h('label', { class: 'lunch-label' }, h('span', null, 'Lunch option'), select), detail);
  }

  function dayBodyContent(day) {
    const n = [chips(day)];
    if (day.alert) n.push(h('div', { class: 'note alert', html: tok(day.alert) }));
    n.push(h('div', { class: 'note', html: tok(day.note) }));
    n.push(schedule(day.rows));
    if (day.lunch) n.push(lunchBlock(day.lunch));
    if (day.trailPick) n.push(trailPickBlock());
    if (day.facts) [].concat(day.facts).forEach(f => n.push(factsBlock(f)));
    if (day.legs && day.legs.length) { n.push(h('h3', null, 'Leg by leg')); n.push(legsList(day.legs)); }
    else if (day.mapped) n.push(h('p', { class: 'small', html: tok(T.mappedOnly[day.mapped].note) }));
    if (T.tolls && day.n === T.tolls.day) n.push(tollsBlock());
    if (day.after) n.push(h('div', { class: 'note', html: tok(day.after) }));
    n.push(...mapsBlock(day));
    n.push(links(day));
    if (day.meals) n.push(mealsBlock(day));
    if (day.groceries) n.push(groceriesBlock(day.groceries));
    if (day.lateArrival) { n.push(h('h3', null, 'Tyler State Park late arrival')); n.push(h('ul', { class: 'check' }, day.lateArrival.map(x => h('li', null, x)))); }
    if (day.confirm && day.confirm.length) { n.push(h('h3', null, 'Confirm before you go')); n.push(confirmList(day.confirm)); }
    return n;
  }

  // Tolls: totals are derived from T.tolls so the Day 1 page and the Fuel & Costs page always agree.
  function tollTotals() {
    const t = T.tolls, perRig = t.roads.reduce((a, r) => a + r.platePay, 0), pikePerRig = t.roads.reduce((a, r) => a + r.pikePass, 0);
    return { perRig, both: perRig * t.rigs, pikePerRig };
  }
  V.tollTotals = tollTotals;

  function tollsBlock() {
    const t = T.tolls, s = tollTotals();
    return h('div', { id: 'tolls' }, h('h3', null, 'Tolls (Oklahoma turnpikes)'),
      h('ul', { class: 'check' }, t.roads.map(r => h('li', null, `${r.name}, ${r.route}: ${WL.money(r.platePay)} per rig`)),
        h('li', null, h('strong', null, `Day ${t.day} toll total: ${WL.money(s.perRig)} per rig, ${WL.money(s.both)} both rigs`))),
      h('p', { class: 'small' }, `Payment: ${t.payment} ${t.rigNote} For reference only, PikePass would be ${WL.money(s.pikePerRig)} per rig; neither rig has one.`));
  }

  function fortToggle() {
    const wrap = h('div', { class: 'mpg-toggle', role: 'group', 'aria-label': 'Day 9 schedule' });
    const opts = [['fort', 'With Fort Gaines'], ['nofort', 'Without Fort Gaines (early start)']];
    const buttons = opts.map(o => h('button', { type: 'button', class: 'btn', onclick: () => WL.setFortChoice(o[0]) }, o[1]));
    const sync = () => buttons.forEach((b, i) => { const on = opts[i][0] === WL.fortChoice(); b.classList.toggle('primary', on); b.setAttribute('aria-pressed', String(on)); });
    document.addEventListener('wl-fort', sync);
    sync();
    wrap.append(h('strong', null, 'Choose the Day 9 schedule'), ...buttons, h('span', { class: 'small' }, 'Both schedules use the same four fuel stops. The choice is remembered on this device.'));
    return wrap;
  }

  // Everything for a day except its heading.
  V.dayBody = function (day) {
    if (day.fortPlans) {
      const body = h('div');
      const draw = () => body.replaceChildren(...dayBodyContent(WL.dayForDisplay(day)));
      document.addEventListener('wl-fort', draw);
      draw();
      return [fortToggle(), body];
    }
    if (day.routePlans) {
      const body = h('div');
      let selected = 'A';
      const toggle = routeToggle(day, id => { selected = id; draw(); toggle.sync(id); });
      const draw = () => {
        const shown = Object.assign({}, day, { routePlans: null }, day.routePlans[selected]);
        body.replaceChildren(...dayBodyContent(shown));
      };
      toggle.sync(selected);
      draw();
      return [toggle.wrap, body];
    }
    if (!day.plans) return dayBodyContent(day);
    const body = h('div');
    const draw = () => body.replaceChildren(...dayBodyContent(WL.dayForDisplay(day)));
    document.addEventListener('wl-mpg', draw);
    draw();
    return [mpgToggle(), body];
  };

  V.dayHeading = day => h('div', { class: 'day-head' }, h('h2', null, `Day ${day.n} · ${WL.dateLabel(day)}`), h('p', { class: 'sub' }, day.title));

  /* ---------- fuel + costs ---------- */
  const LOCAL = { 3: 'Camp day', 8: 'Island outings' };
  function cgReservationTotal(cg) { return cg.reservations.reduce((a, r) => a + (r.total != null ? r.total : (r.camping || 0) + (r.fee || 0) + (r.entry || 0)), 0); }
  V.cgTotal = cgReservationTotal;

  let fuelCombined = 0;

  V.fuelView = function () {
    const wrap = h('div');
    const price = T.meta.fuelPrice;
    wrap.append(h('div', { class: 'controls' },
      mpgToggle(),
      h('label', null, h('span', null, 'Tacoma through Day 4'), h('span', null, T.meta.mpg + ' mpg')),
      h('label', null, h('span', null, 'Bronco all days'), h('span', null, T.meta.mpg + ' mpg')),
      h('label', null, h('span', null, 'Fuel price'), h('span', null, WL.money(price) + ' / gal'))));
    const body = h('div');
    wrap.append(body);
    function draw() {
      const mT = WL.tacomaMpg(), mB = T.meta.mpg;
      const rows = T.days.map(d => {
        const shown = d.n === 7 ? Object.assign({}, d, { routePlans: null }, d.routePlans.A) : WL.canonical(d);
        const st = WL.dayStats(shown);
        const dayMpg = d.fixedMpg || (d.n >= 5 ? mT : T.meta.mpg);
        const fixed = d.n === 5 ? d.fuelPlans['mpg' + mT] : (d.n === 7 ? {
          tacomaGallons: d.fuelRoutes.A.gallonsEach, tacomaCost: d.fuelRoutes.A.costEach,
          broncoGallons: d.fuelRoutes.A.gallonsEach, broncoCost: d.fuelRoutes.A.costEach,
          combined: d.fuelRoutes.A.combined
        } : null);
        return {
          d, st, local: !st.mi,
          tGal: fixed ? fixed.tacomaGallons : st.mi / dayMpg,
          tCost: fixed ? fixed.tacomaCost : st.mi / dayMpg * price,
          bGal: fixed ? fixed.broncoGallons : st.mi / mB,
          bCost: fixed ? fixed.broncoCost : st.mi / mB * price,
          combined: fixed ? fixed.combined : (st.mi / dayMpg + st.mi / mB) * price
        };
      });
      const tot = rows.reduce((a, r) => {
        a.mi += r.st.mi; a.drive += r.st.drive; a.el += r.st.elapsed || 0;
        if (!r.local) { a.tGal += r.tGal; a.tCost += r.tCost; a.bGal += r.bGal; a.bCost += r.bCost; a.combined += r.combined; }
        return a;
      }, { mi: 0, drive: 0, el: 0, tGal: 0, tCost: 0, bGal: 0, bCost: 0, combined: 0 });
      tot.mi = WL.r1(tot.mi);
      fuelCombined = tot.combined;
      const d9 = T.days.find(d => d.n === 9), nf = WL.dayStats(Object.assign({}, d9, { fortPlans: null }, d9.fortPlans.nofort)), nfGal = nf.mi / d9.fixedMpg;
      const nfRow = h('tr', { class: 'alt-row' }, h('td', null, 'Day 9 alternate: without Fort Gaines (not in the total)'), h('td', { class: 'n' }, WL.mi1(nf.mi)), h('td', { class: 'n' }, WL.fmtDur(nf.drive)), h('td', { class: 'n' }, WL.fmtDur(nf.elapsed)),
        h('td', { class: 'n' }, nfGal.toFixed(2)), h('td', { class: 'n' }, WL.money(nfGal * price)), h('td', { class: 'n' }, nfGal.toFixed(2)), h('td', { class: 'n' }, WL.money(nfGal * price)), h('td', { class: 'n' }, WL.money(nfGal * price * 2)));
      const tbl = h('div', { class: 'scroll only-planning' }, h('table', null,
        h('thead', null, h('tr', null, ['Day', 'Mapped miles', 'Mapped drive', 'Travel with stops', 'Tacoma gal', 'Tacoma cost', 'Bronco gal', 'Bronco cost', 'Combined'].map(x => h('th', null, x)))),
        h('tbody', null, rows.flatMap(r => r.local
          ? [h('tr', null, h('td', null, 'Day ' + r.d.n), h('td', { colspan: 2 }, 'Local / TBD'), h('td', null, LOCAL[r.d.n] || 'Camp day'), h('td', { colspan: 5 }, 'TBD'))]
          : [h('tr', null, h('td', null, 'Day ' + r.d.n + (r.d.n === 9 ? ' (with Fort Gaines)' : '')), h('td', { class: 'n' }, WL.mi1(r.st.mi)), h('td', { class: 'n' }, WL.fmtDur(r.st.drive)), h('td', { class: 'n' }, WL.fmtDur(r.st.elapsed)),
            h('td', { class: 'n' }, r.tGal.toFixed(2)), h('td', { class: 'n' }, WL.money(r.tCost)), h('td', { class: 'n' }, r.bGal.toFixed(2)), h('td', { class: 'n' }, WL.money(r.bCost)), h('td', { class: 'n' }, WL.money(r.combined)))].concat(r.d.n === 9 ? [nfRow] : []))),
        h('tfoot', null, h('tr', null, h('th', null, 'Trip total (mapped)'), h('th', { class: 'n' }, WL.mi1(tot.mi)), h('th', { class: 'n' }, WL.fmtDur(tot.drive)), h('th', { class: 'n' }, WL.fmtDur(tot.el)), h('th', { class: 'n' }, tot.tGal.toFixed(2)), h('th', { class: 'n' }, WL.money(tot.tCost)), h('th', { class: 'n' }, tot.bGal.toFixed(2)), h('th', { class: 'n' }, WL.money(tot.bCost)), h('th', { class: 'n' }, WL.money(tot.combined))))));
      const cards = h('div', { class: 'only-trip' }, rows.filter(r => !r.local).map(r => h('div', { class: 'card', style: 'margin:8px 0' }, h('h3', null, `Day ${r.d.n} · ${WL.mi1(r.st.mi)} mi · ${WL.fmtDur(r.st.drive)}`),
        h('p', { class: 'small' }, `Tacoma ${r.tGal.toFixed(1)} gal · ${WL.money(r.tCost)} — Bronco ${r.bGal.toFixed(1)} gal · ${WL.money(r.bCost)}`))),
        h('div', { class: 'card', style: 'margin:8px 0' }, h('h3', null, `Total · ${WL.mi1(tot.mi)} mi`), h('p', null, `Tacoma ${tot.tGal.toFixed(1)} gal · ${WL.money(tot.tCost)}`), h('p', null, `Bronco ${tot.bGal.toFixed(1)} gal · ${WL.money(tot.bCost)}`), h('p', null, h('strong', null, 'Combined ' + WL.money(tot.combined)))));
      const d5 = T.days.find(d => d.n === 5);
      const d7 = T.days.find(d => d.n === 7);
      const day7Compare = h('div', null, h('h3', null, 'Day 7 route comparison'),
        h('div', { class: 'grid' }, ['A', 'B'].map(id => {
          const route = d7.routePlans[id], st = WL.dayStats(Object.assign({}, d7, { routePlans: null }, route)), fuel = d7.fuelRoutes[id];
          return h('div', { class: 'card' }, h('h4', null, id === 'A' ? 'Route A · Primary' : 'Route B · Alternate'),
            h('p', null, `${WL.mi1(st.mi)} mi · ${WL.fmtDur(st.drive)} driving`),
            h('p', null, `${fuel.gallonsEach.toFixed(1)} gal / ${WL.money(fuel.costEach)} per vehicle`),
            h('p', null, h('strong', null, 'Combined ' + WL.money(fuel.combined))));
        })));
      const tripFor = mpg => T.days.reduce((a, d) => {
            const ds = WL.dayStats(WL.dayForDisplay(WL.canonical(d), mpg));
            if (!ds.mi) return a;
            const fixed = d.n === 5 ? d.fuelPlans['mpg' + mpg] : (d.n === 7 ? {
              tacomaGallons: d.fuelRoutes.A.gallonsEach, tacomaCost: d.fuelRoutes.A.costEach,
              broncoGallons: d.fuelRoutes.A.gallonsEach, broncoCost: d.fuelRoutes.A.costEach,
              combined: d.fuelRoutes.A.combined
            } : null);
            const dayMpg = d.fixedMpg || (d.n >= 5 ? mpg : T.meta.mpg);
            a.mi += ds.mi;
            a.tGal += fixed ? fixed.tacomaGallons : ds.mi / dayMpg;
            a.tCost += fixed ? fixed.tacomaCost : ds.mi / dayMpg * price;
            a.bGal += fixed ? fixed.broncoGallons : ds.mi / T.meta.mpg;
            a.bCost += fixed ? fixed.broncoCost : ds.mi / T.meta.mpg * price;
            a.combined += fixed ? fixed.combined : (ds.mi / dayMpg + ds.mi / T.meta.mpg) * price;
            return a;
          }, { mi: 0, tGal: 0, tCost: 0, bGal: 0, bCost: 0, combined: 0 });
      const compare = h('div', null, h('h3', null, 'Day 5 plan comparison'),
        h('div', { class: 'grid' }, T.meta.tacomaMpgChoices.map(mpg => {
          const p = d5.fuelPlans['mpg' + mpg], s = WL.dayStats(WL.dayForDisplay(d5, mpg));
          const trip = tripFor(mpg);
          return h('div', { class: 'card' }, h('h4', null, mpg === 12 ? 'Plan A · 12 mpg' : 'Plan B · 10 mpg'),
            h('p', null, `${WL.mi1(s.mi)} mi · ${WL.fmtDur(s.drive)} driving`),
            h('p', null, `Tacoma ${p.tacomaGallons.toFixed(1)} gal / ${WL.money(p.tacomaCost)}`),
            h('p', null, `Bronco ${p.broncoGallons.toFixed(1)} gal / ${WL.money(p.broncoCost)}`),
            h('p', null, h('strong', null, 'Day 5 combined ' + WL.money(p.combined))),
            h('p', { class: 'small' }, `Mapped trip total: ${WL.mi1(trip.mi)} mi · Tacoma ${trip.tGal.toFixed(1)} gal / ${WL.money(trip.tCost)} · Bronco ${trip.bGal.toFixed(1)} gal / ${WL.money(trip.bCost)} · combined ${WL.money(trip.combined)}`));
        })));
      const day9Note = h('div', { class: 'note' }, h('strong', null, 'Day 9 variants. '),
        `With Fort Gaines (the row above and the trip total): ${WL.mi1(rows.find(r => r.d.n === 9).st.mi)} mi / ${WL.fmtDur(rows.find(r => r.d.n === 9).st.drive)} driving, ${rows.find(r => r.d.n === 9).tGal.toFixed(1)} gal per vehicle, ${WL.money(rows.find(r => r.d.n === 9).tCost)} per vehicle, ${WL.money(rows.find(r => r.d.n === 9).combined)} combined. Without Fort Gaines (early start): ${WL.mi1(nf.mi)} mi / ${WL.fmtDur(nf.drive)} driving, ${nfGal.toFixed(1)} gal per vehicle, ${WL.money(nfGal * price)} per vehicle, ${WL.money(nfGal * price * 2)} combined. Method: OSRM legs (see the method note below for the two Pilot #441 legs), a flat ${d9.fixedMpg} mpg for both vehicles on Day 9 (the Tacoma 10/12 mpg toggle does not apply), $${price.toFixed(2)}/gal.`);
      const selPlan = mT === T.meta.tacomaMpgChoices[0] ? 'A' : 'B', otherMpg = T.meta.tacomaMpgChoices.find(m => m !== mT), otherPlan = selPlan === 'A' ? 'B' : 'A';
      const totalNote = h('div', { class: 'note' }, h('strong', null, `Trip total: ${WL.mi1(tot.mi)} mi`),
        ` = ${rows.filter(r => !r.local).map(r => `Day ${r.d.n} ${WL.mi1(r.st.mi)}`).join(' + ')}. Method: Tacoma ${mT} mpg from Day 5 forward (Plan ${selPlan}); each day's mapped legs added together (Day 7 uses primary Route A, Day 9 uses the with-fort schedule). The Plan ${otherPlan} (Tacoma ${otherMpg} mpg) total would be ${WL.mi1(tripFor(otherMpg).mi)} mi. Plan B's route is 0.1 mi longer because it runs via Vernon and Decatur; the trip total follows the selected Tacoma plan (Plan A at 12 mpg). See the Plan A / Plan B comparison above. Drive time totals ${WL.fmtDur(tot.drive)} and travel with stops ${WL.fmtDur(tot.el)}. Day 6's local Kilgore loop is included. Day 3 and Day 8 outings, trailhead and island drives, and off-road miles are not measured.`);
      body.replaceChildren(compare, day7Compare, tbl, totalNote, day9Note, cards, h('p', { class: 'source', html: 'Mapped road legs only; local drives to trailheads and island outings, and off-road miles are not measured. Day 5 includes the scheduled Southfork stop. Days 6, 7 and 9 are fixed at 11 mpg per vehicle. Day 7 uses primary Route A; Day 9 uses the with-fort schedule. Not live holiday traffic. ' + tok(T.meta.method) }));
    }
    document.addEventListener('wl-mpg', draw); draw();
    return wrap;
  };

  V.costView = function () {
    const rows = T.campgrounds.map(cg => ({ cg, total: cgReservationTotal(cg) }));
    const sum = rows.reduce((a, r) => a + r.total, 0);
    const toll = tollTotals();
    return h('div', null, h('div', { class: 'scroll' }, h('table', null,
      h('thead', null, h('tr', null, ['Campground', 'Eric', 'Aaron', 'Total'].map(x => h('th', null, x)))),
      h('tbody', null, rows.map(r => h('tr', null, h('td', null, h('a', { href: 'campground.html?id=' + r.cg.id }, r.cg.name), h('br'), h('span', { class: 'small' }, r.cg.nights)), h('td', { class: 'n' }, WL.money(r.total / 2)), h('td', { class: 'n' }, WL.money(r.total / 2)), h('td', { class: 'n' }, WL.money(r.total))))),
      h('tfoot', null, h('tr', null, h('th', null, 'Total confirmed campground costs'), h('th', { class: 'n' }, WL.money(sum / 2)), h('th', { class: 'n' }, WL.money(sum / 2)), h('th', { class: 'n' }, WL.money(sum)))))),
      h('h3', null, `Tolls (Day ${T.tolls.day})`),
      h('div', { class: 'scroll' }, h('table', null,
        h('thead', null, h('tr', null, ['Item', 'Eric', 'Aaron', 'Total'].map(x => h('th', null, x)))),
        h('tbody', null, h('tr', null, h('td', null, `Oklahoma turnpikes, PlatePay (${T.tolls.roads.map(r => r.name).join(' + ')})`, h('br'), h('span', { class: 'small' }, `${WL.money(toll.perRig)} per rig · bill by mail, no cash`)), h('td', { class: 'n' }, WL.money(toll.perRig)), h('td', { class: 'n' }, WL.money(toll.perRig)), h('td', { class: 'n' }, WL.money(toll.both)))),
        h('tfoot', null, h('tr', null, h('th', null, 'Total tolls'), h('th', { class: 'n' }, WL.money(toll.perRig)), h('th', { class: 'n' }, WL.money(toll.perRig)), h('th', { class: 'n' }, WL.money(toll.both)))))));
  };

  // Trip grand total: fuel + campgrounds + tolls. Fuel follows the Tacoma mpg toggle, so redraw after fuelView does.
  V.costSummary = function () {
    const wrap = h('div');
    const draw = () => {
      const camp = T.campgrounds.reduce((a, cg) => a + cgReservationTotal(cg), 0), toll = tollTotals().both;
      wrap.replaceChildren(h('div', { class: 'scroll' }, h('table', null,
        h('tbody', null, [['Fuel (both vehicles, mapped legs)', fuelCombined], ['Campgrounds (confirmed)', camp], ['Tolls (Day ' + T.tolls.day + ', PlatePay)', toll]].map(r => h('tr', null, h('td', null, r[0]), h('td', { class: 'n' }, WL.money(r[1]))))),
        h('tfoot', null, h('tr', null, h('th', null, 'Trip grand total'), h('th', { class: 'n' }, WL.money(fuelCombined + camp + toll)))))));
    };
    document.addEventListener('wl-mpg', draw); draw();
    return wrap;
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
      if (s.ref) { out.push(quoteBlock(T.merusInfo)); return; }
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
    Object.keys(T.legs).forEach(id => { const l = T.legs[id], p = l.fuelPlace || l.to; if (l.fuel && !seen.has(p)) { seen.add(p); fuel.push({ p, id }); } });
    nodes.push(h('h3', null, 'Planned fuel stops'));
    const dayFor = id => T.days.find(d =>
      (d.legs || []).includes(id) ||
      Object.values(d.plans || {}).some(p => (p.legs || []).includes(id)) ||
      Object.values(d.routePlans || {}).some(p => (p.legs || []).includes(id)) ||
      Object.values(d.fortPlans || {}).some(p => (p.legs || []).includes(id))
    ).n;
    const list = fuel.map(f => ({ p: f.p, n: dayFor(f.id), note: T.legs[f.id].stopNote }));
    T.days.forEach(d => { if (d.topoff) list.push({ p: d.topoff, n: d.n, note: 'Top-off after arrival' }); });
    nodes.push(h('ul', { class: 'check' }, list.map(x => h('li', null, h('a', Object.assign({ href: WL.mapsPlace(x.p) }, ext), T.places[x.p].name), ' — ' + T.places[x.p].addr + ' · ', h('a', { href: 'day.html?d=' + x.n }, 'Day ' + x.n), ' · ' + x.note))));
    nodes.push(h('h3', null, 'Groceries'));
    nodes.push(h('ul', { class: 'check' }, T.groceryPlaces.map(p => h('li', null, h('a', Object.assign({ href: WL.mapsPlace(p) }, ext), T.places[p].name), ' — ' + T.places[p].addr))));
    nodes.push(h('h3', null, 'Other notes'));
    nodes.push(h('ul', { class: 'check' }, T.helpfulNotes.map(n => h('li', { html: tok(n) }))));
    return nodes;
  };

  V.confirmBlock = () => {
    const open = T.confirm.filter(c => !c.resolved).map(c => c.id), done = T.confirm.filter(c => c.resolved).map(c => c.id);
    return h('div', null, h('p', { class: 'small' }, 'None of these are confirmed. They stay visible until someone verifies them.'), confirmList(open),
      done.length ? h('div', null, h('h3', null, 'Recently resolved'), confirmList(done)) : null);
  };
})();
