/* Weather: live Open-Meteo forecast (same provider/params as V1), "not yet available" outside the window,
   and actual (historical) temperatures after the trip ends. Also draws V1's NOAA historical scenario curves. */
(function () {
  'use strict';
  const T = window.TRIP, WL = window.WL, h = WL.h;
  const SVG = 'http://www.w3.org/2000/svg';
  const FORECAST_DAYS = 16;
  const memo = {};

  const addDays = (s, n) => { const p = s.split('-').map(Number); const d = new Date(Date.UTC(p[0], p[1] - 1, p[2] + n)); return d.toISOString().slice(0, 10); };
  const fmtDate = s => { const p = s.split('-').map(Number); return new Date(p[0], p[1] - 1, p[2]).toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' }); };
  function describe(c) {
    if (c === 0) return ['☀️', 'Clear sky']; if (c === 1) return ['🌤️', 'Mainly clear']; if (c === 2) return ['⛅', 'Partly cloudy']; if (c === 3) return ['☁️', 'Overcast'];
    if (c === 45 || c === 48) return ['🌫️', 'Fog']; if (c >= 51 && c <= 57) return ['🌦️', 'Drizzle']; if (c >= 61 && c <= 67) return ['🌧️', 'Rain'];
    if (c >= 71 && c <= 77) return ['❄️', 'Snow']; if (c >= 80 && c <= 82) return ['🌧️', 'Rain showers']; if (c === 85 || c === 86) return ['🌨️', 'Snow showers']; if (c >= 95) return ['⛈️', 'Thunderstorm'];
    return ['🌡️', 'Conditions unavailable'];
  }
  const el = (n, a, text) => { const e = document.createElementNS(SVG, n); for (const k in a) e.setAttribute(k, a[k]); if (text !== undefined) e.textContent = text; return e; };
  const hourLabel = hr => { const l = hr % 24; return (l % 12 || 12) + ' ' + (l < 12 ? 'AM' : 'PM'); };

  // V1's hourly chart, with an optional "arrive" marker.
  function drawChart(svg, entries, color, label, arriveHour) {
    const W = 1000, H = 440, L = 66, R = 24, Tp = 24, B = 82, pw = W - L - R, ph = H - Tp - B;
    entries = entries.filter(p => Number.isFinite(p.temperature));
    const vals = entries.map(p => p.temperature);
    let lo = vals.length ? Math.min.apply(null, vals) : 20, hi = vals.length ? Math.max.apply(null, vals) : 100;
    let yMin = Math.floor((lo - 2) / 10) * 10, yMax = Math.ceil((hi + 2) / 10) * 10;
    if (yMax - yMin < 40) { const mid = (yMax + yMin) / 2; yMin = Math.floor((mid - 20) / 10) * 10; yMax = yMin + 40; }
    const x = hr => L + pw * hr / 24, y = tmp => Tp + ph * (yMax - tmp) / (yMax - yMin);
    svg.replaceChildren();
    svg.setAttribute('viewBox', '0 0 ' + W + ' ' + H);
    for (let tmp = yMin; tmp <= yMax; tmp += 10) { svg.append(el('line', { x1: L, y1: y(tmp), x2: W - R, y2: y(tmp), class: 'gridline' }), el('text', { x: L - 9, y: y(tmp) + 4, 'text-anchor': 'end' }, tmp + '°F')); }
    for (let hr = 0; hr <= 24; hr++) {
      svg.append(el('line', { x1: x(hr), y1: Tp, x2: x(hr), y2: Tp + ph, class: hr % 3 === 0 ? 'gridline' : 'hour-tick' }));
      if (hr % 3 === 0) svg.append(el('text', { x: x(hr), y: Tp + ph + 22, 'text-anchor': 'middle' }, hourLabel(hr)));
    }
    svg.append(el('line', { x1: L, y1: Tp, x2: L, y2: Tp + ph, class: 'axis' }), el('line', { x1: L, y1: Tp + ph, x2: W - R, y2: Tp + ph, class: 'axis' }),
      el('text', { x: L + pw / 2, y: H - 13, 'text-anchor': 'middle' }, 'Local time · midnight to midnight'));
    if (!entries.length) { svg.append(el('text', { x: L + pw / 2, y: Tp + ph / 2, 'text-anchor': 'middle' }, 'No hourly data')); return; }
    if (arriveHour != null) svg.append(el('line', { x1: x(arriveHour), y1: Tp, x2: x(arriveHour), y2: Tp + ph, class: 'arrive-line' }), el('text', { x: x(arriveHour) + 4, y: Tp + 14, fill: color }, 'arrive'));
    svg.append(el('path', { d: entries.map((p, i) => (i ? 'L' : 'M') + x(p.hour).toFixed(1) + ' ' + y(p.temperature).toFixed(1)).join(' '), class: 'curve', stroke: color }));
    entries.forEach(p => {
      const c = el('circle', { cx: x(p.hour), cy: y(p.temperature), r: 4, fill: color, class: 'temperature-point', tabindex: 0, role: 'img', 'aria-label': label + ' · ' + hourLabel(p.hour) + ' · ' + Math.round(p.temperature) + '°F' });
      const tip = el('title', {}, label + ' · ' + hourLabel(p.hour) + ' · ' + Math.round(p.temperature) + '°F'); c.append(tip); svg.append(c);
    });
  }
  WL.drawTempChart = drawChart;

  /* ---------- data loading ---------- */
  const cacheKey = (loc, kind, extra) => 'wl2-wx-' + loc + '-' + kind + (extra || '');
  async function getJson(url, key) {
    try {
      const r = await fetch(url, { cache: 'no-store' });
      if (!r.ok) throw new Error('HTTP ' + r.status);
      const j = await r.json(); WL.LS.set(key, JSON.stringify({ at: Date.now(), j })); return { j, stale: false };
    } catch (e) {
      const c = WL.LS.get(key, null);
      if (c) { const o = JSON.parse(c); return { j: o.j, stale: true, at: o.at }; }
      throw e;
    }
  }
  const unpack = (j) => {
    const hourly = {}; ((j.hourly && j.hourly.time) || []).forEach((tm, i) => { const d = tm.slice(0, 10); (hourly[d] = hourly[d] || []).push({ hour: Number(tm.slice(11, 13)), temperature: j.hourly.temperature_2m[i] }); });
    const daily = {}; const dd = j.daily || {};
    (dd.time || []).forEach((d, i) => { daily[d] = { code: dd.weather_code && dd.weather_code[i], high: dd.temperature_2m_max[i], low: dd.temperature_2m_min[i], precip: dd.precipitation_probability_max ? dd.precipitation_probability_max[i] : null, precipSum: dd.precipitation_sum ? dd.precipitation_sum[i] : null }; });
    return { hourly, daily, dates: dd.time || [] };
  };
  async function forecast(loc) {
    const l = T.weatherLocations[loc];
    const url = 'https://api.open-meteo.com/v1/forecast?latitude=' + l.lat + '&longitude=' + l.lon + '&daily=weather_code,temperature_2m_max,temperature_2m_min,precipitation_probability_max&hourly=temperature_2m&temperature_unit=fahrenheit&timezone=auto&past_days=7&forecast_days=' + FORECAST_DAYS;
    const r = await getJson(url, cacheKey(loc, 'fc')); return Object.assign(unpack(r.j), { stale: r.stale, at: r.at });
  }
  async function archive(loc, date) {
    const l = T.weatherLocations[loc];
    const url = 'https://archive-api.open-meteo.com/v1/archive?latitude=' + l.lat + '&longitude=' + l.lon + '&start_date=' + date + '&end_date=' + date + '&daily=weather_code,temperature_2m_max,temperature_2m_min,precipitation_sum&hourly=temperature_2m&temperature_unit=fahrenheit&timezone=auto';
    const r = await getJson(url, cacheKey(loc, 'ar', date)); return Object.assign(unpack(r.j), { stale: r.stale, at: r.at });
  }
  const once = (k, fn) => memo[k] || (memo[k] = fn().catch(e => { delete memo[k]; throw e; }));

  /* ---------- panel ---------- */
  async function loadDay(day) {
    const today = WL.todayStr(), tripOver = today > T.meta.end, loc = day.weather;
    if (tripOver) {
      try {
        const a = await once('ar' + loc + day.date, () => archive(loc, day.date));
        const d = a.daily[day.date];
        if (d && Number.isFinite(d.high)) return { kind: 'actual', data: a, daily: d, hourly: a.hourly[day.date] || [] };
      } catch (e) { /* archive can lag a few days or reject very recent dates; fall back below */ }
      // The archive can lag a few days; recent dates are still available from the forecast service's past days.
      const f = await once('fc' + loc, () => forecast(loc));
      if (f.daily[day.date] && Number.isFinite(f.daily[day.date].high)) return { kind: 'actual', data: f, daily: f.daily[day.date], hourly: f.hourly[day.date] || [], recent: true };
      return { kind: 'pending-actual' };
    }
    const f = await once('fc' + loc, () => forecast(loc));
    const d = f.daily[day.date];
    if (!d || !Number.isFinite(d.high)) {
      const last = f.dates[f.dates.length - 1];
      return { kind: 'none', last, opens: addDays(day.date, -(FORECAST_DAYS - 1)) };
    }
    return { kind: day.date < today ? 'recorded' : 'forecast', data: f, daily: d, hourly: f.hourly[day.date] || [] };
  }

  function panel(day, host) {
    const loc = T.weatherLocations[day.weather];
    host.replaceChildren(h('div', { class: 'statusline' }, 'Loading weather for ' + loc.label + '…'));
    loadDay(day).then(r => {
      const head = h('h3', null, `Day ${day.n} · ${fmtDate(day.date)} · ${loc.label}`);
      if (r.kind === 'none') { host.replaceChildren(head, h('div', { class: 'statusline' }, `Forecast not yet available for ${fmtDate(day.date)}. The 16-day forecast currently reaches ${fmtDate(r.last)}; this date should appear around ${fmtDate(r.opens)}. Historical averages are in the scenario charts on the Planning overview.`)); return; }
      if (r.kind === 'pending-actual') { host.replaceChildren(head, h('div', { class: 'statusline bad' }, 'The trip is over, but observed weather for this date is not published yet (historical data usually arrives within a few days). Check back soon.')); return; }
      const d = r.daily, w = describe(d.code);
      const nodes = [head];
      const label = r.kind === 'actual' ? 'Actual (observed / reanalysis)' : r.kind === 'recorded' ? 'Earlier today / past day' : 'Forecast';
      nodes.push(h('div', { class: 'statusline' }, label + ' · ' + (r.kind === 'actual' ? 'Open-Meteo historical weather' : 'Open-Meteo forecast') + (r.data.stale ? ' · OFFLINE: showing the copy saved ' + new Date(r.data.at).toLocaleString() : '')));
      nodes.push(h('div', { class: 'wx-big' }, h('div', null, h('span', null, 'High'), h('strong', null, Number.isFinite(d.high) ? Math.round(d.high) + '°F' : '—')), h('div', null, h('span', null, 'Low'), h('strong', null, Number.isFinite(d.low) ? Math.round(d.low) + '°F' : '—')),
        h('div', null, h('span', null, r.kind === 'actual' ? 'Precipitation' : 'Precip chance'), h('strong', null, r.kind === 'actual' ? (Number.isFinite(d.precipSum) ? d.precipSum.toFixed(2) + ' in' : '—') : (Number.isFinite(d.precip) ? d.precip + '%' : '—')))));
      nodes.push(h('p', { style: 'font:700 1.1rem Arial,sans-serif' }, w[0] + ' ' + w[1]));
      const shown = WL.dayForDisplay(day);
      // An arrival earlier than the departure is after midnight (next day), which this day's hourly chart does not cover.
      const pastMidnight = !!(shown.arrive && shown.depart && WL.toMin(shown.arrive) < WL.toMin(shown.depart));
      const arr = shown.arrive && day.kind === 'drive' && !pastMidnight ? Math.floor(WL.toMin(shown.arrive) / 60) : null;
      const at = hr => { const p = r.hourly.find(x => x.hour === hr); return p && Number.isFinite(p.temperature) ? Math.round(p.temperature) + '°F' : '—'; };
      if (r.hourly.length) {
        const hrs = [6, 9, 12, 15, 18, 21].concat(arr != null && ![6, 9, 12, 15, 18, 21].includes(arr) ? [arr] : []).sort((a, b) => a - b);
        nodes.push(h('div', { class: 'wx-strip' }, hrs.map(hr => h('div', { class: hr === arr ? 'arr' : null }, at(hr), h('small', null, hourLabel(hr) + (hr === arr ? ' · arrive' : ''))))));
        if (arr != null) nodes.push(h('p', { class: 'small' }, `When we get there: arriving about ${WL.arriveText(day)} at ${WL.placeOf(WL.campOf(day.camp).place).name} — expect about ${at(arr)} (the dashed line on the chart marks the arrival hour).`));
        else if (pastMidnight) nodes.push(h('p', { class: 'small' }, `This schedule arrives about ${WL.arriveText(day)}, after midnight, so there is no arrival marker on this day's chart.`));
      }
      const svg = document.createElementNS(SVG, 'svg'); svg.setAttribute('class', 'temperature-chart'); svg.setAttribute('role', 'img'); svg.setAttribute('aria-label', 'Hourly temperatures for ' + loc.label);
      nodes.push(h('div', { class: 'scroll' }, svg));
      host.replaceChildren(...nodes);
      drawChart(svg, r.hourly, r.kind === 'actual' ? '#a94736' : '#28647a', r.kind === 'actual' ? 'Actual' : 'Hourly forecast', arr);
    }).catch(() => host.replaceChildren(h('div', { class: 'statusline bad' }, 'Could not load weather. Check your connection and try again; weather needs signal.')));
  }

  WL.weatherWidget = function (focus) {
    const wrap = h('div'), host = h('div', { 'aria-live': 'polite' });
    const row = h('div', { class: 'dayrow', role: 'group', 'aria-label': 'Choose a day' });
    const btns = T.days.map(d => h('button', { type: 'button', 'aria-pressed': 'false', onclick: () => select(d) }, `Day ${d.n}`, h('small', null, WL.dateLabel(d)), h('small', null, T.weatherLocations[d.weather].label.split(',')[0])));
    row.append(...btns);
    function select(d) { btns.forEach((b, i) => b.setAttribute('aria-pressed', String(T.days[i] === d))); panel(d, host); if (document.body.dataset.page === 'weather') history.replaceState(null, '', '?d=' + d.n + (WL.params.get('today') ? '&today=' + WL.params.get('today') : '')); }
    wrap.append(h('p', { class: 'small' }, WL.todayStr() > T.meta.end ? 'The trip is over: each day shows the actual recorded weather for its location.' : 'Tap a day to see the forecast for where we will be. Dates beyond the 16-day forecast window show "not yet available". After Jan 2 this switches to actual recorded weather.'), row, host);
    select(focus || T.days[0]);
    return wrap;
  };

  /* ---------- weather page: Planning = full v1 page, Trip Mode = actuals only ---------- */
  const longDate = s => { const p = s.split('-').map(Number); return new Date(p[0], p[1] - 1, p[2]).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' }); };
  const shortDate = s => { const p = s.split('-').map(Number); return new Date(p[0], p[1] - 1, p[2]).toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' }); };
  const isNum = Number.isFinite;

  WL.weatherPage = function (focusDay) {
    const root = h('div'), today = WL.todayStr(), over = today > T.meta.end;
    const tripDates = T.days.map(d => d.date);
    const campLoc = day => T.weatherByCamp[day.camp] || T.weatherPicker[0];
    const st = { loc: null, date: null, touched: false };
    let seq = 0;

    function applyDefaults(trip) {
      if (focusDay) { st.loc = campLoc(focusDay); st.date = focusDay.date; return; }
      const s = WL.todayState();
      if (trip) { st.loc = campLoc(s.kind === 'after' ? T.days[0] : s.day); st.date = s.kind === 'after' ? T.days[0].date : today; return; }
      st.loc = T.weatherPicker[0]; st.date = today;
    }

    // Dates with real forecast data, today through the end of the 16-day window.
    const forecastDates = f => f.dates.filter(d => d >= today && d <= addDays(today, FORECAST_DAYS - 1) && f.daily[d] && isNum(f.daily[d].high) && (f.hourly[d] || []).length);

    function render() {
      const trip = WL.mode() === 'trip';
      if (st.loc === null || (!st.touched && !focusDay)) applyDefaults(trip);
      const actuals = trip && over;
      const result = h('div', { 'aria-live': 'polite' });
      const locSelect = h('select', { id: 'wx-loc', onchange: () => { st.loc = locSelect.value; st.touched = true; refresh(); } },
        T.weatherPicker.map(k => h('option', { value: k }, T.weatherLocations[k].label)));
      locSelect.value = st.loc;
      const dateSelect = h('select', { id: 'wx-date', onchange: () => { if (!dateSelect.value) return; st.date = dateSelect.value; st.touched = true; refresh(); } });
      const pickers = h('div', { class: 'wx-pick' }, h('label', null, h('span', null, 'Location'), locSelect), h('label', null, h('span', null, trip ? 'Day' : 'Forecast date'), dateSelect));
      const nodes = [];
      if (!trip) {
        const data = window.WEATHER_CURVES, yrs = data && data.locations.palo_duro.years_used;
        nodes.push(h('h2', null, 'Historical temperature scenarios'),
          h('p', { class: 'small' }, 'Two fixed 24-hour profiles, midnight to midnight, each with a colder than average, average and warmer than average line. They do not change with the pickers below. ' + (yrs ? `NOAA/NCEI Global Hourly, ${yrs.length} years (${yrs[0]}–${yrs[yrs.length - 1]}), generated ${longDate(data.generated_on)}. Colder and warmer are the 25th and 75th percentiles of annual anomalies. The stations are regional airport proxies and may not capture campsite microclimates. ` : '') + 'All temperatures are °F.'),
          WL.scenarioCharts(), h('h2', null, 'Live forecast'));
      }
      nodes.push(pickers, result);
      root.replaceChildren(...nodes);

      function msg(text, bad) { return h('div', { class: 'statusline' + (bad ? ' bad' : '') }, text); }
      function cards(d) {
        return h('div', { class: 'wx-big two' }, h('div', null, h('span', null, 'Daytime high'), h('strong', null, isNum(d.high) ? Math.round(d.high) + '°F' : '—')), h('div', null, h('span', null, 'Overnight low'), h('strong', null, isNum(d.low) ? Math.round(d.low) + '°F' : '—')));
      }
      function chart(entries, color, label, aria) {
        const svg = document.createElementNS(SVG, 'svg'); svg.setAttribute('class', 'temperature-chart'); svg.setAttribute('role', 'img'); svg.setAttribute('aria-label', aria);
        const box = h('div', { class: 'scroll' }, svg); drawChart(svg, entries, color, label); return box;
      }
      function fiveDay(f, dates, date) {
        const i = dates.indexOf(date);
        return h('div', { class: 'wx-five' }, dates.slice(i, i + 5).map(d => { const x = f.daily[d], w = describe(x.code);
          return h('article', null, h('h4', null, shortDate(d)), h('span', { class: 'ico', role: 'img', 'aria-label': w[1] }, w[0]), h('small', null, w[1]),
            h('span', null, 'High ' + (isNum(x.high) ? Math.round(x.high) + '°F' : '—')), h('span', null, 'Low ' + (isNum(x.low) ? Math.round(x.low) + '°F' : '—')), h('small', null, 'Precip ' + (isNum(x.precip) ? x.precip + '%' : '—'))); }));
      }
      function travelWeek(f, dates) {
        const travel = dates.filter(d => d >= T.meta.start && d <= '2027-01-01'), src = travel.length ? travel : dates.slice(-7), avg = [];
        for (let hr = 0; hr < 24; hr++) {
          const v = src.map(d => (f.hourly[d].find(p => p.hour === hr) || {}).temperature).filter(isNum);
          if (v.length) avg.push({ hour: hr, temperature: v.reduce((a, b) => a + b, 0) / v.length });
        }
        return [h('h3', null, 'Expected travel-week temperature curve'),
          h('p', { class: 'small' }, src.length ? `${travel.length ? 'Travel-window forecast' : 'Nearest available seven-day forecast'} · ${src.length} day${src.length === 1 ? '' : 's'} averaged · ${fmtDate(src[0])} through ${fmtDate(src[src.length - 1])}` : 'No hourly forecast dates are available to calculate the average.'),
          chart(avg, '#a94736', 'Average forecast', 'Average hourly forecast temperature for the travel week')];
      }

      async function refresh() {
        const my = ++seq, loc = st.loc, label = T.weatherLocations[loc].label;
        result.replaceChildren(msg('Loading weather for ' + label + '…'));
        let f = null, dates;
        try {
          if (actuals) dates = tripDates;
          else { f = await once('fc' + loc, () => forecast(loc)); dates = forecastDates(f); }
        } catch (e) { if (my === seq) result.replaceChildren(msg('Could not load weather. Check your connection and try again; weather needs signal.', true)); return; }
        if (my !== seq) return;
        const ok = dates.includes(st.date);
        dateSelect.replaceChildren(...(ok ? [] : [h('option', { value: '' }, 'Choose an available day…')]), ...dates.map(d => { const dn = T.days.find(x => x.date === d); return h('option', { value: d }, fmtDate(d) + (d === today ? ' (today)' : '') + (trip && dn ? ' · Day ' + dn.n : '')); }));
        dateSelect.value = ok ? st.date : '';
        const title = h('h3', null, label + ' · ' + fmtDate(st.date));
        if (!ok) {
          const last = dates[dates.length - 1];
          result.replaceChildren(title, msg(st.date < today && !actuals ? `${fmtDate(st.date)} has already passed. Choose an available day from the list.` : `Forecast not yet available for ${fmtDate(st.date)}.` + (last ? ` The 16-day forecast currently reaches ${fmtDate(last)}; this date should appear around ${fmtDate(addDays(st.date, -(FORECAST_DAYS - 1)))}. Choose an available day from the list.` : '')));
          return;
        }
        if (actuals) {
          let r; try { r = await loadDay({ date: st.date, weather: loc }); } catch (e) { r = null; }
          if (my !== seq) return;
          if (!r || r.kind !== 'actual') { result.replaceChildren(title, msg('The trip is over, but observed weather for this date is not published yet (historical data usually arrives within a few days). Check back soon.', true)); return; }
          result.replaceChildren(title, msg('Actual (observed / reanalysis) · Open-Meteo historical weather' + (r.data.stale ? ' · OFFLINE: showing the copy saved ' + new Date(r.data.at).toLocaleString() : '')), cards(r.daily), h('h3', null, 'Hourly temperature'), chart(r.hourly, '#a94736', 'Actual', 'Hourly temperatures for ' + label));
          return;
        }
        const d = f.daily[st.date], updated = f.stale ? 'OFFLINE: showing the copy saved ' + new Date(f.at).toLocaleString() : 'Updated ' + new Date().toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' });
        const out = [title, msg(`Open-Meteo forecast · ${updated} · ${dates.length} date${dates.length === 1 ? '' : 's'} available (${fmtDate(dates[0])} through ${fmtDate(dates[dates.length - 1])})`), cards(d)];
        if (!trip) out.push(h('h3', null, 'Five-day outlook'), fiveDay(f, dates, st.date));
        out.push(h('h3', null, 'Hourly forecast · ' + fmtDate(st.date)), chart(f.hourly[st.date], '#28647a', 'Hourly forecast', 'Hourly forecast temperatures for ' + label));
        if (!trip) out.push(...travelWeek(f, dates));
        out.push(h('p', { class: 'small' }, 'Forecasts are model-based guidance, not observations. All temperatures are °F. Source: ', h('a', { href: 'https://open-meteo.com/', target: '_blank', rel: 'noopener noreferrer' }, 'Open-Meteo'), '.'));
        result.replaceChildren(...out);
      }
      refresh();
    }

    document.addEventListener('wl-mode', render);
    render();
    return root;
  };

  /* ---------- NOAA historical scenario curves (from V1) ---------- */
  WL.scenarioCharts = function () {
    const data = window.WEATHER_CURVES; if (!data) return h('p', { class: 'small' }, 'Historical scenario data unavailable.');
    const meta = [{ k: 'colder_than_average_f', l: 'Colder than average', c: '#28647a' }, { k: 'average_f', l: 'Average', c: '#a94736' }, { k: 'warmer_than_average_f', l: 'Warmer than average', c: '#c58b35' }];
    const all = []; ['palo_duro', 'dauphin_island'].forEach(k => meta.forEach(m => all.push(...data.locations[k][m.k])));
    let yMin = Math.floor((Math.min(...all) - 2) / 10) * 10, yMax = Math.ceil((Math.max(...all) + 2) / 10) * 10; if (yMax - yMin < 40) { const mid = (yMax + yMin) / 2; yMin = Math.floor((mid - 20) / 10) * 10; yMax = yMin + 40; }
    const W = 1000, H = 440, L = 66, R = 24, Tp = 24, B = 82, pw = W - L - R, ph = H - Tp - B, x = hr => L + pw * hr / 24, y = v => Tp + ph * (yMax - v) / (yMax - yMin);
    const cards = [['palo_duro', 'Palo Duro Canyon · Dec 26'], ['dauphin_island', 'Dauphin Island · Dec 31']].map(([k, title]) => {
      const p = data.locations[k], svg = document.createElementNS(SVG, 'svg'); svg.setAttribute('class', 'temperature-chart'); svg.setAttribute('viewBox', '0 0 ' + W + ' ' + H); svg.setAttribute('role', 'img'); svg.setAttribute('aria-label', 'Hourly temperature scenarios for ' + title);
      for (let v = yMin; v <= yMax; v += 10) svg.append(el('line', { x1: L, y1: y(v), x2: W - R, y2: y(v), class: 'gridline' }), el('text', { x: L - 9, y: y(v) + 4, 'text-anchor': 'end' }, v + '°F'));
      for (let hr = 0; hr <= 24; hr++) { svg.append(el('line', { x1: x(hr), y1: Tp, x2: x(hr), y2: Tp + ph, class: hr % 3 === 0 ? 'gridline' : 'hour-tick' })); if (hr % 3 === 0) svg.append(el('text', { x: x(hr), y: Tp + ph + 22, 'text-anchor': 'middle' }, hourLabel(hr))); }
      svg.append(el('line', { x1: L, y1: Tp, x2: L, y2: Tp + ph, class: 'axis' }), el('line', { x1: L, y1: Tp + ph, x2: W - R, y2: Tp + ph, class: 'axis' }));
      meta.forEach(m => { const pts = p[m.k]; svg.append(el('path', { d: pts.map((v, i) => (i ? 'L' : 'M') + x(i).toFixed(1) + ' ' + y(v).toFixed(1)).join(' '), class: 'curve', stroke: m.c })); pts.forEach((v, hr) => { const c = el('circle', { cx: x(hr), cy: y(v), r: 3.5, fill: m.c, class: 'temperature-point' }); c.append(el('title', {}, m.l + ' · ' + hourLabel(hr) + ' · ' + Math.round(v) + '°F')); svg.append(c); }); });
      const yrs = p.years_used || [];
      return h('article', { class: 'card' }, h('h3', null, title), h('div', { class: 'scroll' }, svg), h('p', { class: 'small' }, `Station: ${p.station_name} (${p.station_id}); ${yrs.length} years, ${yrs[0]}–${yrs[yrs.length - 1]}. ${p.source_notes || ''} `, h('a', { href: p.source_url, target: '_blank', rel: 'noopener noreferrer' }, p.source_name + ' source')));
    });
    return h('div', null,
      h('div', { class: 'legend' }, meta.map(m => h('span', null, h('i', { style: '--sw:' + m.c }), m.l))),
      h('div', { class: 'grid' }, cards),
      h('p', { class: 'small' }, 'Scenario curves summarize historical variability (calculated from NOAA/NCEI station observations on ' + data.generated_on + '), not a date-specific forecast. They use regional airport proxy stations; check current NWS forecasts, alerts, road conditions, and park notices closer to departure.'));
  };
})();
