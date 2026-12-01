/* Checklists: live fetch of each Google Doc's text export (items are lines starting with a checkbox glyph),
   tap-to-check state kept on this device only, Reset clears local checks, last fetched copy cached for offline. */
(function () {
  'use strict';
  const T = window.TRIP, WL = window.WL, h = WL.h;
  const ITEM = /^\s*[☐☑☒□■✓✔]\s*(.+?)\s*$/;
  const slug = s => s.toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim();

  function parse(text) {
    const lines = text.replace(/\r/g, '').split('\n').map(l => l.replace(/^\uFEFF/, '').trim()).filter(Boolean);
    const out = []; let group = { head: '', intro: '', items: [] };
    out.push(group);
    lines.forEach((l, i) => {
      const m = ITEM.exec(l);
      if (m) { group.items.push({ text: m[1], key: slug(group.head) + '|' + slug(m[1]) }); return; }
      if (i === 0) return; // document title
      if (!group.items.length && !group.head && l.length > 60) { group.intro = l; return; }
      group = { head: l, intro: '', items: [] }; out.push(group);
    });
    return out.filter(g => g.items.length || g.intro);
  }

  async function fetchDoc(list) {
    const url = 'https://docs.google.com/document/d/' + list.docId + '/export?format=txt';
    const cKey = 'wl2-doc-' + list.id;
    try {
      const r = await fetch(url, { cache: 'no-store' });
      if (!r.ok) throw new Error('HTTP ' + r.status);
      const text = await r.text();
      if (!ITEM.test(text.split('\n').find(l => ITEM.test(l)) || '')) throw new Error('No checklist items found (is the Doc shared "Anyone with the link"?)');
      WL.LS.set(cKey, JSON.stringify({ at: Date.now(), text }));
      return { text, live: true, at: Date.now() };
    } catch (e) {
      const c = WL.LS.get(cKey, null);
      if (c) { const o = JSON.parse(c); return { text: o.text, live: false, at: o.at, error: e.message }; }
      throw e;
    }
  }

  function mountList(list) {
    const sKey = 'wl2-checks-' + list.id;
    const load = () => { try { return new Set(JSON.parse(WL.LS.get(sKey, '[]'))); } catch (e) { return new Set(); } };
    const save = set => WL.LS.set(sKey, JSON.stringify([...set]));
    const status = h('p', { class: 'statusline' }, 'Loading from Google Docs…');
    const count = h('span', { class: 'cl-count' });
    const body = h('div');
    let groups = [];
    function paint() {
      const checked = load(); let total = 0, done = 0;
      body.replaceChildren(...groups.map(g => h('div', null,
        g.head ? h('div', { class: 'cl-group' }, g.head) : null, g.intro ? h('p', { class: 'small' }, g.intro) : null,
        g.items.map(it => {
          total++; const on = checked.has(it.key); if (on) done++;
          return h('button', { type: 'button', class: 'cl-item', role: 'checkbox', 'aria-checked': String(on), onclick: () => { const s = load(); if (s.has(it.key)) s.delete(it.key); else s.add(it.key); save(s); paint(); } },
            h('span', { class: 'box', 'aria-hidden': 'true' }, on ? '✓' : ''), h('span', { class: 'txt' }, it.text));
        }))));
      count.textContent = done + ' of ' + total + ' checked';
    }
    function refresh() {
      status.className = 'statusline'; status.textContent = 'Loading from Google Docs…';
      fetchDoc(list).then(r => {
        groups = parse(r.text); paint();
        status.textContent = r.live ? 'Live from the Google Doc · fetched ' + new Date(r.at).toLocaleTimeString() + '. Edit the Doc and tap Refresh.' : 'OFFLINE or Doc unavailable — showing the last copy saved ' + new Date(r.at).toLocaleString() + '.';
        if (!r.live) status.className = 'statusline bad';
      }).catch(e => { status.className = 'statusline bad'; status.textContent = 'Could not load this checklist (' + e.message + '). Open it in Google Docs, or share the Doc as "Anyone with the link can view" so the site can read it.'; body.replaceChildren(); count.textContent = ''; });
    }
    const reset = h('button', { type: 'button', class: 'btn', onclick: () => { if (window.confirm('Clear all checks on "' + list.name + '"? This only affects this device, not the Google Doc.')) { WL.LS.del(sKey); paint(); } } }, 'Reset checks');
    const wrap = h('section', { class: 'panel', id: list.id }, h('h2', null, list.name), status,
      h('div', { class: 'cl-bar' }, count, reset, h('button', { type: 'button', class: 'btn', onclick: refresh }, 'Refresh'), h('a', { class: 'btn', href: list.edit, target: '_blank', rel: 'noopener noreferrer' }, 'Open in Google Docs')), body);
    refresh();
    return wrap;
  }
  WL.checklists = () => h('div', null, T.checklists.map(mountList));
  WL._parseChecklist = parse;
})();
