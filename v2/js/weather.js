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
