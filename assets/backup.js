/* The backup file on the Privacy page: made and read on the device only. The owner's admin key is never included. */
(function (root) {
  const KIND = 'friendly-penny-backup', VERSION = 1, LANDS = { '': 'India', 'us.': 'United States', 'uk.': 'United Kingdom', 'ca.': 'Canada', 'au.': 'Australia' };
  const KEY = /^ee\.(?:(country|theme)|((?:us|uk|ca|au)\.)?(folio|plans|stars|recent|learn|in\.[a-z0-9-]{1,40}))$/;
  const str = (x, n) => typeof x === 'string' && x.length <= n, plain = (x) => x && typeof x === 'object' && !Array.isArray(x), id = (x) => str(x, 60) && /^[a-z0-9/-]+$/.test(x);
  // Returns the value in a safe form, or undefined when it is not what this site would have written.
  function check(key, text) {
    const m = KEY.exec(key); if (!m || !str(text, 200000)) return;
    if (m[1]) return (m[1] === 'theme' ? ['light', 'dark'] : ['in', 'us', 'uk', 'ca', 'au']).includes(text) ? text : undefined;
    let v; try { v = JSON.parse(text); } catch { return; }
    if (m[3] === 'folio') { if (!Array.isArray(v) || v.length > 1000 || !v.every((r) => plain(r) && str(r.name, 60) && r.name && [r.qty, r.avg, r.now].every(Number.isFinite) && r.qty > 0 && r.avg > 0 && r.now >= 0 && (!r.on || /^\d{4}-\d\d-\d\d$/.test(r.on)))) return; v = v.map(({ name, qty, avg, now, on }) => ({ name, qty, avg, now, ...(on ? { on } : {}) })); } else if (m[3] === 'stars' || m[3] === 'recent') { if (!Array.isArray(v) || v.length > 400 || !v.every(id)) return; } else if (m[3] === 'learn') {
      // Guides that were opened, saved or understood, and the ticks in the plans.
      const ids = (l) => (Array.isArray(l) ? l.filter(id).slice(0, 300) : []); if (!plain(v) || (v.ticks !== undefined && !plain(v.ticks))) return;
      v = { last: ids(v.last), saved: ids(v.saved), done: ids(v.done), ticks: Object.fromEntries(Object.entries(v.ticks || {}).filter(([k, x]) => id(k) && Array.isArray(x) && x.length <= 30 && x.every((n) => Number.isInteger(n) && n >= 0 && n < 30))) };
    } else {
      const cell = (x) => (typeof x === 'number' && Number.isFinite(x)) || (str(x, 40) && /^[\w .:-]*$/.test(x));
      const typed = (v) => plain(v) && Object.keys(v).length <= 60 && Object.entries(v).every(([k, x]) => /^\w{1,20}$/.test(k) && k !== '__proto__' && (cell(x) || (Array.isArray(x) && x.length <= 200 && x.every((r) => Array.isArray(r) && r.length <= 8 && r.every(cell)))));
      if (m[3] === 'plans') {
        if (!Array.isArray(v) || v.length > 50 || !v.every((p) => plain(p) && str(p.i, 16) && /^[a-z0-9]+$/.test(p.i) && id(p.t) && str(p.n, 60) && typed(p.a) && (!p.b || typed(p.b)) && /^\d{4}-\d\d-\d\d$/.test(p.on) && str(p.v ?? '', 80) && (p.o === undefined || (Number.isFinite(p.o) && p.o >= 0)))) return;
        v = v.map(({ i, t, n, a, b, on, v, o }) => ({ i, t, n, a, b: b || null, on, v: v || '', ...(o === undefined ? {} : { o }) }));
      } else if (!typed(v)) return;
    }
    return JSON.stringify(v);
  }
  // all: { key: text } from the browser's storage. numbers: also what was typed in calculators.
  function make(all, numbers, now = new Date()) { const data = {}; for (const [k, x] of Object.entries(all)) { if (!numbers && /\b(in\.[a-z0-9-]+|plans)$/.test(k)) continue; const v = check(k, x); if (v !== undefined) data[k] = v; } return JSON.stringify({ kind: KIND, version: VERSION, made: now.toISOString(), data }, null, 1); }
  // → { err } or { made, items: [{ key, name, value, mine }], skipped }. mine: 'new', 'same' or 'other'.
  function open(text, all) {
    let f; try { f = JSON.parse(text); } catch { return { err: 'This is not a backup file from Friendly Penny.' }; }
    if (!plain(f) || f.kind !== KIND || !plain(f.data)) return { err: 'This is not a backup file from Friendly Penny.' };
    if (!Number.isInteger(f.version) || f.version < 1 || f.version > VERSION) return { err: 'This backup was made by a newer version of the site. Refresh this page and try again.' };
    const items = []; let skipped = 0;
    for (const [key, raw] of Object.entries(f.data)) { const value = check(key, raw); if (value === undefined) { skipped++; continue; } items.push({ key, value, name: name(key, value), mine: !Object.hasOwn(all, key) ? 'new' : all[key] === value ? 'same' : 'other' }); }
    return { made: Date.parse(f.made) ? f.made : null, items, skipped };
  }
  function name(key, value) {
    const [, one, land, what] = KEY.exec(key); if (one) return one === 'theme' ? 'Light or dark setting' : 'Your country';
    const n = () => JSON.parse(value).length, of = LANDS[land || ''];
    return what === 'folio' ? `${of}: portfolio, ${n()} ${n() === 1 ? 'company' : 'companies'}` : what === 'plans' ? `${of}: saved plans, ${n()}` : what === 'stars' ? `${of}: favourites, ${n()}` : what === 'recent' ? `${of}: tools used recently` : `${of}: numbers in “${what.slice(3).replace(/-/g, ' ')}”`;
  }
  const B = { make, open, check };
  if (typeof module !== 'undefined') { module.exports = B; return; }
  const $ = (x) => document.getElementById(x), box = $('bk'); if (!box) return;
  const all = () => { const o = {}; try { for (let i = 0; i < localStorage.length; i++) { const k = localStorage.key(i); if (KEY.test(k)) o[k] = localStorage.getItem(k); } } catch { /* nothing can be saved here */ } return o; };
  const say = (t) => { box.textContent = ''; const p = document.createElement('p'); p.className = 'note'; p.textContent = t; box.append(p); };
  $('bk-out').onclick = () => {
    const text = make(all(), $('bk-nums').checked), n = Object.keys(JSON.parse(text).data).length; if (!n) { say('There is nothing to back up yet.'); return; }
    const a = document.createElement('a'), u = URL.createObjectURL(new Blob([text], { type: 'application/json' })); a.href = u; a.download = `friendly-penny-backup-${new Date().toISOString().slice(0, 10)}.json`; a.click(); setTimeout(() => URL.revokeObjectURL(u), 5000); say('Your backup is downloaded. Keep it private.');
  };
  $('bk-pick').onclick = () => $('bk-file').click();
  $('bk-file').onchange = async (e) => {
    const file = e.target.files[0]; e.target.value = ''; if (!file) return; if (file.size > 3e6) { say('This file is too big to be a backup from this site.'); return; }
    const got = open(await file.text(), all()); if (got.err) { say(got.err); return; }
    const list = got.items.filter((x) => x.mine !== 'same'); if (!list.length) { say(got.items.length ? 'Everything in this file is already on this device.' : 'There is nothing in this file that can be used.'); return; }
    box.textContent = ''; const form = document.createElement('form'); form.className = 'note';
    const p = document.createElement('p'); p.textContent = `${got.made ? `Made on ${new Date(got.made).toLocaleDateString()}. ` : ''}Tick what you want to bring in. Things you already have here are not ticked, because ticking them replaces yours.${got.skipped ? ` ${got.skipped} part${got.skipped > 1 ? 's' : ''} could not be read and will be left out.` : ''}`; form.append(p);
    list.forEach((x, i) => { const l = document.createElement('label'), c = document.createElement('input'); l.className = 'tick'; c.type = 'checkbox'; c.checked = x.mine === 'new'; c.name = i; l.append(c, ` ${x.name}${x.mine === 'other' ? ' (replaces yours)' : ''}`); form.append(l); });
    const b = document.createElement('button'); b.className = 'b main'; b.textContent = 'Bring these in'; form.append(b); box.append(form); b.focus();
    form.onsubmit = (ev) => { ev.preventDefault(); let n = 0; try { list.forEach((x, i) => { if (form.elements[i].checked) { localStorage.setItem(x.key, x.value); n++; } }); say(n ? `Done. ${n} thing${n > 1 ? 's are' : ' is'} on this device now.` : 'Nothing was changed.'); } catch { say(`Your browser stopped saving after ${n}. Free some space and try again.`); } };
  };
})(this);
