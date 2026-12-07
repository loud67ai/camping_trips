/* Page dispatcher: each HTML file sets <body data-page="..."> and this builds its content from window.TRIP. */
(function () {
  'use strict';
  const T = window.TRIP, WL = window.WL, V = WL.views, h = WL.h, tok = WL.tok;
  const page = document.body.dataset.page;
  const app = document.getElementById('app');
  const ext = { target: '_blank', rel: 'noopener noreferrer' };
  const block = (title, ...kids) => h('section', { class: 'block' }, title ? h('h2', null, title) : null, ...kids);
  const dayNum = () => { const n = Number(WL.params.get('d')); return n >= 1 && n <= 9 ? n : null; };

  /* ---------- Trip Mode: Today ---------- */
  function startMin(t) {
    const m = /(\d{1,2}):(\d{2})\s*(AM|PM)?(?:\s*[–-]\s*(\d{1,2}):(\d{2})\s*(AM|PM)?)?/i.exec(t); if (!m) return null;
    let ap = m[3] || m[6]; if (!ap) return null;
    let hr = Number(m[1]) % 12; if (/pm/i.test(ap)) hr += 12;
    // "11:45 AM–12:15 PM" style keeps its own suffix; "5:15–6:00 AM" borrows the second.
    return hr * 60 + Number(m[2]);
  }
  function nextUp(day) {
    const realToday = new Date(); const pad = n => String(n).padStart(2, '0');
    const real = realToday.getFullYear() + '-' + pad(realToday.getMonth() + 1) + '-' + pad(realToday.getDate());
    const rows = WL.dayForDisplay(day).rows;
    if (!(day.date === real && !WL.params.get('today'))) return h('div', { class: 'next' }, 'First up: ', h('span', { html: tok(rows[0].t + ' — ' + rows[0].w) }));
    const now = realToday.getHours() * 60 + realToday.getMinutes();
    let idx = -1; rows.forEach((r, i) => { const s = startMin(r.t); if (s != null && s <= now) idx = i; });
    const cur = idx >= 0 ? rows[idx] : null, nxt = rows[idx + 1];
    return h('div', { class: 'next' }, cur ? h('div', null, 'Now: ', h('span', { html: tok(cur.t + ' — ' + cur.w) })) : null, nxt ? h('div', null, 'Next: ', h('span', { html: tok(nxt.t + ' — ' + nxt.w) })) : h('div', null, 'Last item for today.'));
  }
  function todayCard(state) {
    if (state.kind === 'after') return recap();
    const d = WL.dayForDisplay(state.day), s = WL.dayStats(d);
    return h('div', { class: 'today-card' },
      state.kind === 'before' ? h('p', { class: 'note' }, `The trip starts ${WL.dateLabel(T.days[0])}. Showing Day 1 until then.`) : null,
      h('h2', null, `Today · Day ${d.n}`), h('p', { class: 'sub' }, h('strong', null, WL.dateLabel(d) + ' — ' + d.title)),
      h('div', { class: 'chips' },
        d.depart ? h('div', { class: 'chip' }, h('b', null, WL.fmtClock(WL.toMin(d.depart))), h('span', null, 'Depart')) : null,
        d.arrive ? h('div', { class: 'chip' }, h('b', null, WL.arriveText(d)), h('span', null, 'Arrive')) : null,
        s.mi ? h('div', { class: 'chip' }, h('b', null, WL.mi1(s.mi) + ' mi'), h('span', null, 'Miles')) : null,
        h('div', { class: 'chip' }, h('b', null, d.sunset), h('span', null, 'Sunset'))),
      h('div', { class: 'btnrow' }, h('a', { class: 'btn primary', href: 'day.html?d=' + d.n }, 'Full day plan'), h('a', { class: 'btn', href: 'weather.html?d=' + d.n }, 'Weather'),
        WL.dayRoutes(d)[0] ? h('a', Object.assign({ class: 'btn', href: WL.dayRoutes(d)[0].url }, ext), WL.dayRoutes(d).length > 1 ? 'Route (part 1)' : 'Route') : null, h('a', { class: 'btn', href: 'campground.html?id=' + d.camp }, WL.campOf(d.camp).short)),
      nextUp(d),
      d.alert ? h('div', { class: 'note alert', html: tok(d.alert) }) : null);
  }
  function recap() {
    const t = WL.totals(false);
    return h('div', { class: 'today-card' }, h('h2', null, 'Trip recap'),
      h('p', null, `The Winter Loop ran ${WL.dateLabel(T.days[0])} to ${WL.dateLabel(T.days[8])}: ${T.days.length} days, ${T.days.length - 1} campground nights, ${WL.mi1(t.mi)} planned road miles.`),
      h('div', { class: 'btnrow' }, h('a', { class: 'btn primary', href: 'weather.html' }, 'Actual weather by day'), h('a', { class: 'btn', href: 'fuel.html' }, 'Fuel & costs'), h('a', { class: 'btn', href: 'routes.html' }, 'Routes & maps')),
      h('div', { class: 'tiles days' }, T.days.map(d => h('a', { class: 'tile', href: 'day.html?d=' + d.n }, h('b', null, 'Day ' + d.n), h('span', null, WL.dateLabel(d) + ' · ' + d.short)))),
      h('p', { class: 'small' }, 'Recap shows the plan and recorded weather; it does not store what actually happened beyond your device\'s checklist ticks.'));
  }

  const TOPICS = [['Today', 'today.html', 'Right now'], ['Routes & Maps', 'routes.html', 'Google Maps links'], ['Campgrounds', 'campgrounds.html', 'Sites, gates, phones'], ['Fuel & Costs', 'fuel.html', 'Gallons and dollars'], ['Weather', 'weather.html', 'Forecast by day'], ['Checklists', 'checklists.html', 'Tap to check off'], ['Contacts & Reservations', 'contacts.html', 'Numbers and confirmations'], ['Dogs', 'dogs.html', 'Rules and plans'], ['Food & Groceries', 'food.html', 'Meals and stores'], ['Emergency / Helpful stops', 'helpful.html', 'Laundry, fuel, ice'], ['Confirm before you go', 'confirm.html', 'Still unverified']];

  /* ---------- pages ---------- */
  const R = {
    trip() {
      WL.setTripModeOnVisit();
      WL.chrome({ home: 'trip', title: 'Trip Mode', eyebrow: 'On the road' });
      const tp = WL.params.get('today') ? '&today=' + WL.params.get('today') : '';
      app.append(block('', todayCard(WL.todayState())),
        block('Days', h('div', { class: 'tiles days' }, T.days.map(d => h('a', { class: 'tile', href: 'day.html?d=' + d.n }, h('b', null, 'Day ' + d.n), h('span', null, WL.dateLabel(d)), h('span', null, d.short))))),
        block('Topics', h('div', { class: 'tiles' }, TOPICS.map((p, i) => h('a', { class: 'tile' + (i === 0 ? ' today' : ''), href: p[1] }, h('b', null, p[0]), h('span', null, p[2]))))));
    },
    today() {
      WL.chrome({ title: 'Today', eyebrow: 'Trip Mode' });
      const s = WL.todayState();
      if (s.kind === 'after') { app.append(block('', recap())); return; }
      app.append(block('', todayCard(s)), block('', ...V.dayBody(s.day)));
    },
    day() {
      const n = dayNum() || 1, d = WL.dayOf(n);
      document.title = `Day ${n} | The Winter Loop`;
      WL.chrome({ title: `Day ${n} · ${WL.dateLabel(d)}`, eyebrow: d.title });
      const prev = n > 1 ? h('a', { class: 'btn', href: 'day.html?d=' + (n - 1) }, '← Day ' + (n - 1)) : null, next = n < 9 ? h('a', { class: 'btn', href: 'day.html?d=' + (n + 1) }, 'Day ' + (n + 1) + ' →') : null;
      app.append(block('', ...V.dayBody(d), h('div', { class: 'btnrow' }, prev, next, h('a', { class: 'btn only-planning', href: 'index.html#day-' + n }, 'In the full overview'))));
    },
    campgrounds() {
      WL.chrome({ title: 'Campgrounds', eyebrow: 'Where we stay' });
      app.append(block('', h('div', { class: 'grid' }, T.campgrounds.map(V.cgCard))));
    },
    campground() {
      const wanted = WL.params.get('id'), cg = wanted ? WL.campOf(wanted) : T.campgrounds[0];
      if (!cg) {
        document.title = 'Campground not found | The Winter Loop';
        WL.chrome({ title: 'Campground not found', eyebrow: 'Where we stay' });
        app.append(block('', h('p', null, `There is no campground with the id "${wanted}" on this trip.`), h('div', { class: 'btnrow' }, T.campgrounds.map(c => h('a', { class: 'btn', href: 'campground.html?id=' + c.id }, c.name)), h('a', { class: 'btn primary', href: 'campgrounds.html' }, 'All campgrounds'))));
        return;
      }
      document.title = cg.name + ' | The Winter Loop';
      WL.chrome({ title: cg.name, eyebrow: cg.nights + ' · ' + cg.short });
      app.append(block('', ...V.campgroundPage(cg)));
    },
    routes() {
      WL.chrome({ title: 'Routes & Maps', eyebrow: 'Google Maps' });
      const sel = h('div', { class: 'btnrow' }, h('a', Object.assign({ class: 'btn primary', href: WL.loopUrl() }, ext), 'Full loop in Google Maps'), h('a', { class: 'btn', href: 'driving.html' }, 'Driving summary (depart, arrive, stops, gas)'));
      app.append(block('', sel), ...T.days.map(d => {
        const s = WL.dayStats(d), shown0 = WL.dayForDisplay(d);
        return h('section', { class: 'block' }, h('h2', null, `Day ${d.n} · ${d.short}`),
          s.mi ? h('p', null, `${WL.mi1(s.mi)} mi · ${WL.fmtDur(s.drive)} mapped · depart ${WL.fmtClock(WL.toMin(shown0.depart))}, arrive ${WL.arriveText(d)}`) : h('p', { class: 'small' }, 'No towing day; local drives only.'),
          d.fortPlans ? (() => { const alt = WL.fortChoice() === 'fort' ? Object.assign({}, d, { fortPlans: null }, d.fortPlans.nofort) : WL.canonical(d), as = WL.dayStats(alt);
            return h('p', { class: 'small' }, `Showing the "${shown0.planLabel}" schedule, as chosen with the toggle on the `, h('a', { href: 'day.html?d=9' }, 'Day 9 page'), `. The other schedule ("${alt.planLabel}"): ${WL.mi1(as.mi)} mi, ${WL.fmtDur(as.drive)} mapped, depart ${WL.fmtClock(WL.toMin(alt.depart))}, arrive ${WL.arriveText(alt)}.`); })() : null,
          ...V.mapsBlock(d), h('div', { class: 'btnrow' }, h('a', { class: 'btn', href: 'day.html?d=' + d.n }, 'Day plan')),
          (() => { const shown = WL.dayForDisplay(d); return shown.legs && shown.legs.length ? V.legsList(shown.legs) : null; })());
      }));
    },
    fuel() {
      WL.chrome({ title: 'Fuel & Costs', eyebrow: 'Gallons and dollars' });
      app.append(h('div', { class: 'btnrow' }, h('a', { class: 'btn', href: 'driving.html' }, 'Driving summary (depart, arrive, stops, gas)')), block('Daily fuel estimate', V.fuelView()), block('Campground and toll costs', V.costView(), h('p', { class: 'small' }, 'Split evenly between Eric and Aaron. Receipt details are on each campground page. Tolls are Day 1 only, paid by PlatePay (bill by mail).')), block('Trip grand total', V.costSummary()));
    },
    driving() {
      WL.chrome({ title: 'Driving Summary', eyebrow: 'Depart, arrive, stops, miles, gas' });
      const price = T.meta.fuelPrice, bMpg = T.meta.mpg;
      const tenth = v => Math.round(v * 10);
      const fmt = t => (t / 10).toFixed(1);
      const cityOf = id => { const m = /,\s*([^,]+),\s*[A-Z]{2}\b/.exec(T.places[id].addr || ''); return m ? m[1] : ''; };
      const label = id => { const p = T.places[id], c = cityOf(id); return c && !p.name.includes(c) ? `${p.name} (${c})` : p.name; };
      // One entry per schedule shown: [day, variant day object, Tacoma mpg, primary?]
      const entries = [];
      T.days.filter(d => d.kind === 'drive').forEach(d => {
        if (d.plans) T.meta.tacomaMpgChoices.forEach((mpg, i) => entries.push({ d, shown: WL.dayForDisplay(d, mpg), tMpg: mpg, primary: i === 0 }));
        else if (d.routePlans) Object.keys(d.routePlans).forEach((id, i) => entries.push({ d, shown: Object.assign({}, d, { routePlans: null }, d.routePlans[id]), tMpg: d.fixedMpg || bMpg, primary: i === 0 }));
        else if (d.fortPlans) {
          entries.push({ d, shown: WL.canonical(d), tMpg: d.fixedMpg || bMpg, primary: true });
          entries.push({ d, shown: Object.assign({}, d, { fortPlans: null }, d.fortPlans.nofort), tMpg: d.fixedMpg || bMpg, primary: false });
        } else entries.push({ d, shown: d, tMpg: d.fixedMpg || bMpg, primary: true });
      });
      const rows = entries.map(e => {
        const s = e.shown, st = WL.dayStats(s), legs = s.legs.map(id => T.legs[id]);
        // A stop is any leg that ends with time spent off the road. A "+ picnic" at a non-fuel stop (Day 2's museum) is its own scheduled stop; a picnic at a fuel stop (Day 1) is part of that stop.
        const stops = legs.reduce((n, l) => n + ((l.stop || 0) + (l.extraStop || 0) > 0 ? 1 + (!l.fuel && /\+\s*picnic/i.test(l.stopNote || '') ? 1 : 0) : 0), 0);
        const tGal = tenth(st.mi / e.tMpg), bGal = tenth(st.mi / bMpg);
        const overnight = s.arrive && WL.toMin(s.arrive) < WL.toMin(s.depart);
        return Object.assign(e, { st, stops, mi: tenth(st.mi), tGal, bGal, overnight,
          from: label(legs[0].from), to: label(legs[legs.length - 1].to),
          variant: s.planLabel || '' });
      });
      const multi = n => rows.filter(r => r.d.n === n).length > 1;
      const note = r => r.d.n === 4 ? 'Arrives at the MERUS main gate, where the campers are dropped in the lot. Camp setup at Site 311 is 4:00 PM, after the trails.' : '';
      const trow = r => h('tr', null,
        h('td', null, 'Day ' + r.d.n), h('td', null, WL.dateLabel(r.d)),
        h('td', null, `${r.from} → ${r.to}`, multi(r.d.n) ? h('div', { class: 'small' }, r.variant) : null, note(r) ? h('div', { class: 'small' }, note(r)) : null),
        h('td', { class: 'n' }, WL.fmtClock(WL.toMin(r.shown.depart))),
        h('td', { class: 'n' }, WL.arriveText(r.shown), r.overnight ? h('div', { class: 'small' }, '(next day)') : null),
        h('td', { class: 'n' }, String(r.stops)), h('td', { class: 'n' }, fmt(r.mi)),
        h('td', { class: 'n' }, fmt(r.tGal)), h('td', { class: 'n' }, fmt(r.bGal)), h('td', { class: 'n' }, fmt(r.tGal + r.bGal)));
      const prim = rows.filter(r => r.primary);
      const sum = k => prim.reduce((a, r) => a + r[k], 0);
      const totalRow = h('tr', null, h('th', { colspan: 5 }, 'Total (Day 5 Plan A, Day 7 Route A, Day 9 With Fort Gaines)'),
        h('th', { class: 'n' }, String(sum('stops'))), h('th', { class: 'n' }, WL.num(Number(fmt(sum('mi'))))), h('th', { class: 'n' }, fmt(sum('tGal'))), h('th', { class: 'n' }, fmt(sum('bGal'))), h('th', { class: 'n' }, fmt(sum('tGal') + sum('bGal'))));
      const heads = ['Day', 'Date', 'Route', 'Depart', 'Arrive', 'Stops', 'Distance (miles)', 'Gas Tacoma (gal)', 'Gas Bronco (gal)', 'Gas combined (gal)'];
      const table = h('div', { class: 'scroll' }, h('table', null, h('thead', null, h('tr', null, heads.map(x => h('th', null, x)))), h('tbody', null, rows.map(trow)), h('tfoot', null, totalRow)));
      const d6 = T.days.find(d => d.n === 6), d6st = WL.dayStats(d6), trip = WL.totals(false);
      app.append(block('Driving days', h('p', { class: 'small' }, 'Only the days the convoy moves to a new destination. Days 3, 6 and 8 are basecamp days and are not listed. Every variant of Days 5, 7 and 9 is shown as its own row.'), table,
        h('div', { class: 'note' }, h('strong', null, 'How to read this. '),
          `Stops are the scheduled pull-offs (fuel, food, sightseeing, groceries, museums); the departure point, the final arrival, and drive-bys are not counted. Gas is miles divided by the mpg in effect (Tacoma ${bMpg} mpg through Day 4, ${T.meta.tacomaMpgChoices.join(' or ')} mpg on Day 5 for Plan A or Plan B, ${bMpg} mpg on Days 6, 7 and 9; Bronco ${bMpg} mpg), rounded to 0.1 gal per vehicle; combined is the sum of the two rounded figures, and the total adds the rounded rows shown. `,
          `The total excludes basecamp-day local driving (Day 6 local loop, ${WL.mi1(d6st.mi)} mi and about ${(d6st.mi / (d6.fixedMpg || bMpg)).toFixed(1)} gal per vehicle; Day 8 island outings are not measured), which is why it is less than the ${WL.mi1(trip.mi)} mi trip total on the home page and Fuel & Costs page.`),
        h('div', { class: 'btnrow' }, h('a', { class: 'btn', href: 'routes.html' }, 'Routes & maps'), h('a', { class: 'btn', href: 'fuel.html' }, 'Fuel & costs'))));
    },
    weather() {
      WL.chrome({ title: 'Weather', eyebrow: 'Forecast · then actuals after Jan 2' });
      const n = dayNum();
      app.append(block('', WL.weatherWidget(n ? WL.dayOf(n) : (() => { const s = WL.todayState(); return s.kind === 'after' ? T.days[0] : s.day; })())));
    },
    checklists() { WL.chrome({ title: 'Checklists', eyebrow: 'Live from Google Docs' }); app.append(WL.checklists(), h('p', { class: 'small' }, 'Checks are saved on this device only. Ticking an item never edits the Google Doc; Reset clears this device\'s ticks only.')); },
    contacts() {
      WL.chrome({ title: 'Contacts & Reservations', eyebrow: 'Numbers and confirmations' });
      const rows = T.campgrounds.map(cg => h('div', { class: 'card' }, h('h3', null, h('a', { href: 'campground.html?id=' + cg.id }, cg.name)), h('p', { class: 'small' }, cg.nights + ' · ' + cg.sites),
        h('p', null, cg.tel ? h('a', { class: 'btn primary', href: 'tel:' + cg.tel }, 'Call ' + cg.phone) : h('span', null, h('span', { class: 'tag confirm' }, 'to confirm'), ' phone not in our records')),
        h('p', { class: 'small' }, 'Confirmation: ', cg.reservations.filter(r => r.confirmation).map(r => `${r.site} ${r.confirmation}`).join(' · ') || 'to confirm'), h('p', { class: 'small' }, `Check-in ${cg.checkin} · Check-out ${cg.checkout} · Paid ${WL.money(V.cgTotal(cg))}`)));
      const other = [...Object.values(T.places).filter(p => p.tel && !p.addrOnly).map(p => [p.name, p.phone, p.tel]), ...T.services.map(s => [s.name, s.phone, s.tel])];
      app.append(block('Reservations', h('div', { class: 'grid' }, rows)), block('Other numbers', h('ul', { class: 'check' }, other.map(o => h('li', null, o[0] + ': ', h('a', { href: 'tel:' + o[2] }, o[1]))))));
    },
    dogs() {
      WL.chrome({ title: 'Dogs', eyebrow: T.dogs.intro });
      app.append(block('Dog notes', h('ul', { class: 'check' }, T.dogs.items.map(i => h('li', null, i)))), block('Related to confirm', V.confirmList(['lighthouse', 'hackberryLate', 'd6lunch', 'dauphinHours'])));
    },
    food() {
      WL.chrome({ title: 'Food & Groceries', eyebrow: 'Meals and stores' });
      const decided = T.days.filter(d => d.foodNotes || d.mealNotes), toPlan = T.days.filter(d => !(d.foodNotes || d.mealNotes));
      const dayCard = (d, body) => h('div', { class: 'card', style: 'margin:8px 0' }, h('h3', null, h('a', { href: 'day.html?d=' + d.n }, `Day ${d.n} · ${WL.dateLabel(d)}`)), h('p', { class: 'small' }, d.title), body);
      // At-a-glance table: one meal per row; the same four status labels everywhere.
      const mealTable = block('Meals at a glance', h('div', { class: 'scroll' }, h('table', { class: 'meal-table' },
        h('thead', null, h('tr', null, ['Day', 'Meal', 'What it is', 'Where', 'Status'].map(x => h('th', null, x)))),
        h('tbody', null, T.mealTable.flatMap(g => { const d = WL.dayOf(g.n); return g.rows.map(r => h('tr', null,
          h('td', null, h('a', { href: 'day.html?d=' + d.n }, `Day ${d.n}`), h('br'), h('span', { class: 'small' }, WL.dateLabel(d))),
          h('td', null, r[0]), h('td', null, r[1]), h('td', null, r[2]),
          h('td', null, h('span', { class: 'status ' + r[3].toLowerCase().replace(/\s+/g, '-') }, r[3])))); })))),
        h('p', { class: 'small' }, 'Statuses: Planned, Proposed (a suggested dish, not locked), Pick on the day, Not planned. Detail for each day is below.'));
      app.append(mealTable, block('Meals, Days 1–' + decided[decided.length - 1].n, ...decided.map(d => dayCard(d, h('ul', { class: 'check' }, (d.foodNotes || d.mealNotes).map(x => h('li', { html: tok(x) })))))),
        block('Meals, Days 8–9: to be planned', h('p', { class: 'small' }, 'Day 9 meals are planned. Day 8 lunch is planned; Day 8 breakfast and dinner are proposed, not locked.'),
          ...toPlan.map(d => dayCard(d, h('div', null, h('p', null, d.mealsPlanned ? h('span', { class: 'tag' }, 'planned') : h('span', { class: 'tag confirm' }, 'to be planned')), h('p', { class: 'small' }, `${d.mealsPlanned ? 'Meals' : 'Original outline'}: Breakfast — ${d.meals.b}. Lunch — ${d.meals.l}. Dinner — ${d.meals.d}.`)))), V.confirmList(['d49meals'])),
        block('Grocery stops', h('ul', { class: 'check' }, T.groceryPlaces.map(p => h('li', null, h('a', Object.assign({ href: WL.mapsPlace(p) }, ext), T.places[p].name), ' — ' + T.places[p].addr))), h('p', { class: 'small' }, 'A grocery list lives on the day you buy, not the day you eat. Day 2 groceries are at United Supermarkets in Amarillo (not Canyon), with the fuel top-off at the Phillips 66 (United Express) in the same lot; the shopping list for the Day 3 camp meals is on ', h('a', { href: 'day.html?d=2#groceries' }, 'the Day 2 page'), '. The Day 4 list (United in Canyon) is on ', h('a', { href: 'day.html?d=4#groceries' }, 'the Day 4 page'), '.'), V.confirmList(['unitedHours', 'unitedCanyonHours', 'firewood'])));
    },
    helpful() { WL.chrome({ title: 'Emergency / Helpful stops', eyebrow: 'Services, fuel, ice' }); app.append(block('', ...V.helpfulStops())); if (location.hash) { const e = document.getElementById(location.hash.slice(1)); if (e) e.scrollIntoView(); } },
    confirm() { WL.chrome({ title: 'Confirm before you go', eyebrow: 'Not yet verified' }); app.append(block('', V.confirmBlock())); },
    trails() {
      WL.chrome({ title: 'MERUS Trails', eyebrow: 'Dec 28, 12:00–4:00 PM' });
      const sel = new Set(); const sum = h('p', { class: 'cl-count' });
      const upd = () => {
        const t = T.trails.filter(x => sel.has(x.id)), m = t.filter(x => x.mi != null), nt = t.filter(x => x.min != null);
        sum.textContent = `${t.length} selected · ${m.reduce((a, x) => a + x.mi, 0).toFixed(2)} mi` + (t.length > m.length ? ` (${t.length - m.length} with no distance given)` : '') + ` · ${nt.reduce((a, x) => a + x.min, 0)} min` + (t.length > nt.length ? ` (${t.length - nt.length} with no time given)` : '');
      }; upd();
      const tag = x => x.pick === 'suggested' ? h('span', { class: 'tag' }, 'SUGGESTED') : x.pick === 'avoid' ? h('span', { class: 'tag confirm' }, 'AVOID') : null;
      const head = x => `${x.name} — ${x.color && x.level ? `${x.color} (${x.level})` : (x.color || x.level)}` + (x.rating ? `, rating ${x.rating}` : '');
      const order = x => x.pick === 'suggested' ? 0 : x.pick === 'avoid' ? 2 : 1;
      const list = T.trails.map((x, i) => [x, i]).sort((a, b) => order(a[0]) - order(b[0]) || a[1] - b[1]).map(p => p[0]);
      app.append(block('Pick from the list (nothing is locked)', h('p', { class: 'small', html: tok(T.trailsIntro) }), h('p', { class: 'small' }, T.trailsSource), sum,
        h('div', { class: 'grid' }, list.map(x => h('article', { class: 'card', id: x.id },
          h('label', { style: 'display:flex;gap:10px;align-items:center;font:700 1rem Arial,sans-serif' }, h('input', { type: 'checkbox', style: 'width:22px;height:22px', onchange: e => { if (e.target.checked) sel.add(x.id); else sel.delete(x.id); upd(); } }), head(x)),
          h('p', null, tag(x)),
          h('p', { class: 'small' }, (x.mi != null ? `${x.mi} mi` : 'distance not given') + ' · ' + (x.min != null ? `about ${x.min} min` : 'time not given') + (x.onx ? ' · ' + x.onx : '')), h('p', null, x.desc), h('p', null, h('strong', null, 'Consider: '), x.consider), h('p', null, h('strong', null, 'Access: '), x.access),
          h('div', { class: 'gallery' }, (x.imgs || []).map((im, i) => h('figure', null, h('a', { href: `img/merus/trails/merus-trail-${im}.jpg` }, h('img', { src: `img/merus/trails/merus-trail-${im}.jpg`, alt: `${x.name} photo ${i + 1}`, loading: 'lazy' }))))))))),
        block('', h('div', { class: 'btnrow' }, h('a', { class: 'btn', href: 'img/merus/merus-park-map.png' }, 'Park map image (14 MB)'), h('a', { class: 'btn', href: 'campground.html?id=merus' }, 'MERUS campsite info'), h('a', { class: 'btn', href: 'day.html?d=4' }, 'Day 4 plan'))));
      if (location.hash) { const e = document.getElementById(location.hash.slice(1)); if (e) e.scrollIntoView(); }
    },

    /* ---------- Planning: one long overview ---------- */
    planning() {
      WL.chrome({ home: 'planning', title: 'The Winter Loop', eyebrow: '2026 Winter Texas Trip · Dec 25, 2026 – Jan 2, 2027',
        lede: 'A nine-day route from Evansville through Oklahoma, Palo Duro Canyon, MERUS Adventure Park, East Texas and Dauphin Island before returning home, with stops along Route 66, at the East Texas Oil Museum, and on the Gulf Coast.' });
      const t = WL.totals(false), driveDays = T.days.filter(d => d.kind === 'drive').length, campDays = T.days.length - driveDays;
      app.append(block('Trip at a glance',
        h('p', null, 'This nine-day loop travels from Evansville through Oklahoma and the Texas Panhandle to MERUS, Tyler, and Dauphin Island before returning home. Long travel days alternate with basecamp days for hiking, overlanding, beach walks, and relaxed campsite meals. Two nights each at Palo Duro, Tyler, and Dauphin Island frame the one-night stays in Hinton and at MERUS.'),
        h('div', { class: 'stats' }, [[driveDays, 'Driving days'], [campDays, 'Basecamp days'], [T.days.length - 1, 'Campground nights'], [null, 'Mapped road miles']].map(s => {
          const num = h('strong', null, s[0] === null ? '' : String(s[0]));
          // The mileage total follows the Tacoma MPG toggle (Day 5 plan A/B), so refresh it on every toggle.
          if (s[0] === null) { const upd = () => { num.textContent = WL.mi1(WL.totals(false).mi) + ' mi'; }; upd(); document.addEventListener('wl-mpg', upd); }
          return h('div', { class: 'stat' }, num, h('span', null, s[1]));
        })),
        h('div', { class: 'btnrow' }, h('a', Object.assign({ class: 'btn primary', href: WL.loopUrl() }, ext), 'Open full loop in Google Maps'), h('a', { class: 'btn', href: '#weather' }, 'Weather'), h('a', { class: 'btn', href: '#helpful' }, 'Laundry & helpful stops'), h('a', { class: 'btn', href: '#confirm' }, 'Confirm before you go')),
        h('div', { class: 'timeline' }, [[1, 1], [2, 4], [5, 6], [7, 8]].map(g => h('div', { class: 'tgroup' }, h('b', null, g[0] === g[1] ? 'Night ' + g[0] : `Nights ${g[0]}–${g[1]}`),
          T.days.filter(d => d.n >= g[0] && d.n <= g[1]).map(d => h('div', { class: 'tnight' }, h('strong', null, `Night ${d.n}`), ' · ', WL.dateLabel(d), h('br'), h('a', { href: 'campground.html?id=' + d.camp }, WL.campOf(d.camp).name), h('br'), WL.campOf(d.camp).short, ' · ', d.kind === 'drive' ? (d.camp === 'merus' ? 'Boondock' : 'Drive in') : 'Basecamp')))))),
      block('Trip inputs', h('div', { class: 'grid' },
        h('div', { class: 'card' }, h('h3', null, 'Travelers and dogs'), T.travelers.map(f => h('p', null, `${f.family}: ${f.people} with ${f.dogs}.`))),
        h('div', { class: 'card' }, h('h3', null, 'Shared start'), h('p', null, 'Home: ' + T.start.home + '.'), h('p', null, T.start.text)),
        h('div', { class: 'card' }, h('h3', null, 'Vehicles'), T.travelers.map(f => h('p', null, `${f.family}: ${f.vehicle}.`))),
        h('div', { class: 'card' }, h('h3', null, 'Campers and fuel'), T.travelers.map(f => h('p', null, `${f.family}: ${f.camper}; ${f.heat}.`)), h('p', null, `Planning fuel economy: 11 mpg through Day 4, then Tacoma 12 or 10 mpg and Bronco 11 mpg from Day 5 forward, at ${WL.money(T.meta.fuelPrice)}/gal. Tacoma tank ${T.meta.tankTacoma} gal; Bronco ${T.meta.tankBronco} gal assumed for the 4-door.`))),
        h('div', { class: 'note' }, 'Both campers use the same campground at each overnight stop. No dump station is needed.')),
      block('Reservations', h('div', { class: 'grid' }, T.campgrounds.map(V.cgCard)), h('p', { class: 'small' }, 'Reservations are confirmed; separately verify site fit, hookup access, late-arrival instructions, and park-road conditions before travel.')),
      h('div', { class: 'btnrow' }, h('button', { class: 'btn', type: 'button', onclick: () => document.querySelectorAll('details.day-detail').forEach(x => (x.open = true)) }, 'Expand all days'), h('button', { class: 'btn', type: 'button', onclick: () => document.querySelectorAll('details.day-detail').forEach(x => (x.open = false)) }, 'Collapse all days')),
      ...T.days.map(d => { const det = h('details', { class: 'day-detail', id: 'day-' + d.n }, h('summary', null, h('h2', null, `Day ${d.n}: ${WL.dateLabel(d)}`), h('p', { class: 'sub' }, d.title), h('span', { class: 'lab' }, 'Expand details')), ...V.dayBody(d)); if (d.n === 2 || location.hash === '#day-' + d.n) det.open = true; return det; }),
      h('section', { class: 'block', id: 'fuel' }, h('h2', null, 'Fuel and Costs'), V.fuelView(), h('h3', null, 'Campground and toll costs'), V.costView(), h('h3', null, 'Trip grand total'), V.costSummary()),
      h('section', { class: 'block', id: 'campgrounds' }, h('h2', null, 'Campgrounds'), h('p', { class: 'small' }, 'Full arrival guides, receipts, and maps are on each campground page.'), h('div', { class: 'grid' }, T.campgrounds.map(V.cgCard)), h('div', { class: 'btnrow' }, h('a', { class: 'btn', href: 'campgrounds.html' }, 'All campground pages'), h('a', { class: 'btn', href: 'trails.html' }, 'MERUS trail guide'))),
      h('section', { class: 'block', id: 'weather' }, h('h2', null, 'Weather'), WL.weatherWidget(T.days[0]), h('h3', null, 'Historical temperature scenarios'), WL.scenarioCharts()),
      h('section', { class: 'block', id: 'helpful' }, h('h2', null, 'Helpful stops & services'), ...V.helpfulStops()),
      h('section', { class: 'block', id: 'dogs' }, h('h2', null, 'Dogs and food'), h('ul', { class: 'check' }, T.dogs.items.map(i => h('li', null, i))), h('div', { class: 'btnrow' }, h('a', { class: 'btn', href: 'food.html' }, 'Meals & groceries'), h('a', { class: 'btn', href: 'checklists.html' }, 'Checklists (live from Google Docs)'), h('a', { class: 'btn', href: 'contacts.html' }, 'Contacts & reservations'))),
      h('section', { class: 'block', id: 'confirm' }, h('h2', null, 'Confirm before you go'), V.confirmBlock()),
      h('section', { class: 'block' }, h('p', { class: 'source' }, T.meta.sources)));
      if (location.hash) { const e = document.getElementById(location.hash.slice(1)); if (e) { if (e.tagName === 'DETAILS') e.open = true; e.scrollIntoView(); } }
    }
  };

  (R[page] || R.planning)();
})();
