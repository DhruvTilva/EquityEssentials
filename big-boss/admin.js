/* Owner's page. GitHub decides who may change anything: without the owner's key this page can only show the sign-in box.
   The key is saved in this browser only, locked with the owner's password (AES, with a slow PBKDF2 key), and is sent only to api.github.com. */
(function () {
  if (top !== self) { document.body.textContent = ''; return; }
  const OWNER = 'DhruvTilva', API = `https://api.github.com/repos/${OWNER}/EquityEssentials/`, SAVED = 'ee.admin';
  const $ = (s, r = document) => r.querySelector(s), wait = (ms) => new Promise((r) => setTimeout(r, ms));
  const make = (tag, props = {}, ...kids) => { const e = Object.assign(document.createElement(tag), props); e.append(...kids); return e; };
  const link = (href, textContent) => make('a', { href, textContent, target: '_blank', rel: 'noreferrer' });
  const day = (d) => new Date(d).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' });
  const { rows, facts, nextCheck } = window.Rates, P = facts(window), panel = $('#panel');
  const TITLE = Object.fromEntries((window.EE_LEARN || []).map((t) => [t[0], t[1]]));
  let key = '', learn = { facts: {}, checks: [] }, found = { found: [] }, tab = 'todo';

  /* The key, locked with the password */
  const b64 = (u) => btoa(String.fromCharCode(...new Uint8Array(u))), raw = (s) => Uint8Array.from(atob(s), (c) => c.charCodeAt(0));
  async function lock(pass, salt) {
    const k = await crypto.subtle.importKey('raw', new TextEncoder().encode(pass), 'PBKDF2', false, ['deriveKey']);
    return crypto.subtle.deriveKey({ name: 'PBKDF2', hash: 'SHA-256', salt, iterations: 800000 }, k, { name: 'AES-GCM', length: 256 }, false, ['encrypt', 'decrypt']);
  }
  async function keep(k, pass) {
    const salt = crypto.getRandomValues(new Uint8Array(16)), iv = crypto.getRandomValues(new Uint8Array(12));
    const data = await crypto.subtle.encrypt({ name: 'AES-GCM', iv }, await lock(pass, salt), new TextEncoder().encode(k));
    localStorage.setItem(SAVED, JSON.stringify([salt, iv, data].map(b64)));
  }
  async function unlock(pass) {
    const [salt, iv, data] = JSON.parse(localStorage.getItem(SAVED)).map(raw);
    return new TextDecoder().decode(await crypto.subtle.decrypt({ name: 'AES-GCM', iv }, await lock(pass, salt), data));
  }

  async function ask(url, options = {}) {
    const res = await fetch(url, { ...options, cache: 'no-store', headers: { Accept: 'application/vnd.github+json', Authorization: 'Bearer ' + key } });
    if (!res.ok) throw Object.assign(new Error('GitHub answered ' + res.status), { status: res.status });
    return res.status === 204 ? null : res.json();
  }
  const lastRun = (file, more = '') => ask(`${API}actions/workflows/${file}/runs?per_page=1${more}`).then((r) => r.workflow_runs[0]);
  const file = (url) => fetch(url, { cache: 'no-store' }).then((r) => { if (!r.ok) throw new Error(); return r.json(); });

  // Asks GitHub who owns the key. Returns the reason if it may not be used.
  async function check(k) {
    key = k.trim();
    try {
      const me = await ask('https://api.github.com/user');
      if (me.login.toLowerCase() === OWNER.toLowerCase()) return '';
      key = ''; return 'This key belongs to someone else.';
    } catch (e) { key = ''; return e.status === 401 ? 'GitHub did not accept this key. It may be mistyped or expired.' : 'GitHub could not be reached. Please try again.'; }
  }
  async function open() {
    try { [learn, found] = await Promise.all([file('../content/in/checks.json'), file('found.json')]); } catch { panel.dataset.missing = '1'; }
    document.querySelectorAll('#door input[type=password]').forEach((i) => { i.value = ''; });
    $('#door').hidden = true; panel.hidden = false; $('#out').hidden = false; draw();
  }

  /* Tables */
  function table(heads, list) {
    const body = make('tbody', {}, ...list.map((cells) => make('tr', {}, ...cells.map((x, i) => { const td = make('td', {}, ...[x].flat()); if (i) td.dataset.l = heads[i]; return td; }))));
    return make('table', { className: 'stack' }, make('thead', {}, make('tr', {}, ...heads.map((textContent) => make('th', { textContent })))), body);
  }
  const button = (textContent, label, onclick, main) => { const b = make('button', { className: 'b' + (main ? ' main' : ''), type: 'button', textContent, onclick }); b.setAttribute('aria-label', label); return b; };
  const news = () => found.found.map((f) => ({ ...f, r: rows.find((r) => r.form === f.form) })).filter((f) => f.r && !f.live && f.r.v(P) !== f.shown);
  const late = () => learn.checks.filter((c) => c.changed || nextCheck(c) <= new Date());
  const month = new Date().getMonth() + 1, dueRates = () => rows.filter((r) => r.form && !r.saved && r.due?.includes(month) && !r.done?.(P));
  const status = (c) => (c.changed ? make('strong', { className: 'bad', textContent: 'Words need rewriting' }) : nextCheck(c) <= new Date() ? make('strong', { className: 'bad', textContent: 'Check now' }) : make('span', {}, make('strong', { className: 'good', textContent: 'Fine' }), ` until ${day(nextCheck(c))}`));
  const learnTable = (l) => table(['Rules', 'Status', 'Last checked', 'Check', 'Update'], l.map((c) => [[make('strong', { textContent: c.name }), make('span', { className: 'hint', textContent: `${c.topics.length} pages` })], status(c), day(c.last), link(c.page, 'Official page'), button('Update', 'Update ' + c.name, () => learnBox(c))]));
  const rateTable = (l) => table(['Rate', 'On the site now', 'Check', 'Update'], l.map((r) => [r.n, r.v(P), link(r.page, 'Official page'), r.form ? button('Change', 'Change ' + r.n, () => rateBox(r)) : 'Automatic']));
  const none = (t) => make('p', { className: 'fine', textContent: t });

  function draw() {
    const count = news().length + late().length + dueRates().length;
    const TABS = [['todo', `To do (${count})`], ['learn', 'Learn updates'], ['rates', 'Rates']];
    const bar = make('div', { className: 'pick' }, ...TABS.map(([id, t]) => { const b = make('button', { type: 'button', textContent: t, onclick: () => { tab = id; draw(); $('.pick [aria-pressed=true]').focus(); } }); b.setAttribute('aria-pressed', id === tab); return b; }));
    const view = make('div', { id: 'view' });
    panel.replaceChildren(make('h1', { textContent: 'Admin panel' }), bar, view);
    if (panel.dataset.missing) view.append(make('p', { className: 'bad', textContent: 'The Learn list did not load. Reload this page to try again.' }));
    if (tab === 'todo') {
      const runs = make('div', { className: 'runs' }, 'Checking the last updates…'); view.append(runs); running(runs);
      view.append(make('h2', { textContent: 'New values found' }), news().length ? table(['Rate', 'On the site now', 'New value', 'Check', 'Update'], news().map((f) => [`${f.r.c}: ${f.r.n}`, f.r.v(P), make('strong', { textContent: f.shown }), link(f.page, 'Official page'), button('Put it live', 'Put it live: ' + f.r.n, () => rateBox(f.r, f), true)])) : none('Nothing new.'));
      view.append(make('h2', { textContent: 'Learn pages to check' }), late().length ? learnTable(late()) : none('All checked.'));
      view.append(make('h2', { textContent: 'Rates to check this month' }), dueRates().length ? table(['Rate', 'On the site now', 'Check', 'Update'], dueRates().map((r) => [`${r.c}: ${r.n}`, r.v(P), link(r.page, 'Official page'), button('Change', 'Change ' + r.n, () => rateBox(r))])) : none('Nothing this month.'));
    } else if (tab === 'learn') view.append(make('p', { textContent: 'Open the official page, compare, then press Update. A new number changes every Learn page that uses it.' }), learnTable(learn.checks));
    else for (const c of new Set(rows.map((r) => r.c))) view.append(make('h2', { textContent: c }), rateTable(rows.filter((r) => r.c === c)));
  }
  function running(box) {
    Promise.all([['Indian market data', 'update-actions.yml'], ['UK, US and exchange rates', 'update-world.yml']].map(async ([name, f]) => {
      const r = await lastRun(f).catch(() => null), when = r && new Date(r.updated_at).toLocaleString('en-GB', { day: 'numeric', month: 'short', hour: 'numeric', minute: '2-digit' });
      const state = !r ? 'not known' : r.status !== 'completed' ? 'updating now' : r.conclusion === 'success' ? `updated ${when}` : `failed ${when}`;
      return make('span', {}, name + ': ', make('strong', { className: r?.conclusion === 'failure' ? 'bad' : '', textContent: state }));
    })).then((l) => box.replaceChildren(...l));
  }

  /* Sends one change to a GitHub Action, waits for it and says what happened. */
  async function send(flow, inputs, say, done) {
    try {
      say('Sending…');
      const before = (await lastRun(flow, '&event=workflow_dispatch'))?.id;
      await ask(`${API}actions/workflows/${flow}/dispatches`, { method: 'POST', body: JSON.stringify({ ref: 'main', inputs }) });
      say('GitHub is checking it. This takes about a minute.');
      let run;
      for (let i = 0; i < 60; i++) { await wait(4000); run = await lastRun(flow, '&event=workflow_dispatch'); if (run && run.id !== before && run.status === 'completed') break; run = null; }
      if (!run) say('This is taking longer than usual. Look at the Actions page on GitHub in a few minutes.', 'bad');
      else if (run.conclusion === 'success') { say(done, 'good'); return true; }
      else say('Nothing was changed. ' + (run.conclusion === 'cancelled' ? 'Another update was running. Please try again.' : await why(run)), 'bad');
    } catch (x) { say(x.status === 403 || x.status === 404 ? 'Nothing was changed. This key may not update the site. It needs “Actions: Read and write” for EquityEssentials.' : 'Something went wrong. Check your connection, then look at the site before you try again.', 'bad'); }
    return false;
  }
  // The reason that tools/set_rate.py or tools/set_learn.py gave.
  async function why(run) {
    try {
      const { jobs } = await ask(`${API}actions/runs/${run.id}/jobs`), notes = await ask(`https://api.github.com/repos/${OWNER}/EquityEssentials/check-runs/${jobs[0].id}/annotations`);
      const m = notes.find((a) => a.title === 'Nothing was changed').message;
      return m[0].toUpperCase() + m.slice(1) + '.';
    } catch { return 'Please check the value.'; }
  }
  function show(form) {
    const state = make('p', { id: 'state' }), box = make('dialog', {}, form); state.setAttribute('role', 'status'); form.append(state);
    const say = (t, cls = '') => { state.className = cls; state.textContent = t; };
    box.onclose = () => { box.remove(); draw(); }; document.body.append(box); box.showModal();
    return { say, busy: (on) => box.querySelectorAll('button').forEach((b) => { b.disabled = on && b.textContent !== 'Close'; }) };
  }
  const close = () => make('button', { className: 'b', type: 'button', textContent: 'Close', onclick: (e) => e.target.closest('dialog').close() });

  function rateBox(r, f) {
    const value = make(r.long ? 'textarea' : 'input', { id: 'v', required: true, placeholder: r.hint, autocomplete: 'off', value: f ? f.value : '' });
    const year = r.year && make('input', { id: 'y', required: true, inputMode: 'numeric', pattern: '20[0-9]{2}', value: new Date().getFullYear() + 1 });
    const form = make('form', {}, make('h2', { textContent: `${r.c}: ${r.n}` }), make('p', {}, 'On the site now: ', make('strong', { textContent: r.v(P) })), ...(f ? [make('p', {}, 'New value: ', make('strong', { textContent: f.shown }), ' (', link(f.page, 'official page'), ')')] : []), ...(r.note ? [make('p', { className: 'hint', textContent: r.note })] : []),
      ...(year ? [make('label', { htmlFor: 'y', textContent: 'Year' }), year] : []), make('label', { htmlFor: 'v', textContent: 'New value' }), value, make('div', { className: 'go' }, make('button', { className: 'b main', textContent: f ? 'Put it live' : 'Update the site' }), close()));
    const ui = show(form); if (!f) value.focus();
    form.onsubmit = async (e) => {
      e.preventDefault(); ui.busy(true);
      const ok = await send('change-rate.yml', { rate: r.form, value: value.value.replace(/\s*\n\s*/g, ' ').trim(), year: year ? year.value : '' }, ui.say, `Done. Before: ${r.v(P)}. Now: ${value.value.trim()}. The site shows it in a few minutes.`);
      if (ok) { r.saved = true; found.found.forEach((x) => { if (x.form === r.form) x.live = true; }); }
      ui.busy(false);
    };
  }

  function learnBox(c) {
    const inputs = c.facts.map((id) => { const f = learn.facts[id]; return [id, make('input', { id: 'f-' + id, required: true, inputMode: 'decimal', autocomplete: 'off', pattern: '[0-9]+([.][0-9]{1,2})?', title: 'A plain number, such as 50000 or 12.5', value: f.value })]; });
    const unit = { inr: 'rupees', pct: '%', usd: 'US dollars', num: 'days' };
    // 4000000 is hard to read, so it is also shown as ₹40,00,000.
    const plain = (kind, i) => { if (kind !== 'inr' && kind !== 'usd') return []; const p = make('p', { className: 'hint' }), put = () => { p.textContent = Number.isFinite(+i.value) ? (kind === 'inr' ? '₹' + (+i.value).toLocaleString('en-IN') : 'US$' + (+i.value).toLocaleString('en-US')) : ''; }; i.addEventListener('input', put); put(); return [p]; };
    const pages = make('details', {}, make('summary', { textContent: `${c.topics.length} pages use these rules` }), make('ul', {}, ...c.topics.map((t) => make('li', {}, link(`../learn/india/${t}/`, TITLE[t] || t)))));
    const form = make('form', {}, make('h2', { textContent: c.name }), make('p', { textContent: c.ask }), make('p', {}, link(c.page, 'Open the official page')), pages,
      ...inputs.flatMap(([id, i]) => [make('label', { htmlFor: i.id, textContent: `${learn.facts[id].name} (${unit[learn.facts[id].kind]})` }), i, ...plain(learn.facts[id].kind, i)]),
      make('div', { className: 'go' }, make('button', { className: 'b main', textContent: inputs.length ? 'Save: everything is right' : 'Everything is right' }), make('button', { className: 'b', type: 'button', textContent: 'The rules changed', onclick: () => save('changed') }), close()),
      make('p', { className: 'hint', textContent: 'Press “The rules changed” if the words need rewriting. Those pages then tell readers to use the official website until they are corrected.' }));
    const ui = show(form);
    form.onsubmit = (e) => { e.preventDefault(); save('right'); };
    async function save(result) {
      const now = result === 'right' ? inputs.filter(([id, i]) => +i.value !== learn.facts[id].value) : [];
      ui.busy(true);
      const ok = await send('check-learn.yml', { check: c.id, result, values: now.map(([id, i]) => `${id}=${i.value.trim()}`).join('; ') }, ui.say, result === 'changed' ? 'Done. Those pages will show a notice in a few minutes.' : now.length ? `Done. ${now.map(([id, i]) => `${learn.facts[id].name}: ${learn.facts[id].value} is now ${i.value.trim()}`).join('. ')}. The pages show it in a few minutes.` : 'Done. Saved as checked today.');
      if (ok) { now.forEach(([id, i]) => { learn.facts[id].value = +i.value; }); c.last = new Date().toISOString().slice(0, 10); c.changed = result === 'changed'; }
      ui.busy(false);
    }
  }

  /* Sign in */
  const has = () => { try { return !!localStorage.getItem(SAVED); } catch { return false; } };
  const door = (first) => { $('#setup').hidden = !first; $('#enter').hidden = first; };
  const form = (id, work) => { const f = $(id), say = $('.say', f), b = $('.main', f); f.onsubmit = async (e) => { e.preventDefault(); say.textContent = ''; b.disabled = true; try { say.textContent = await work(); } catch { say.textContent = 'This browser could not save the key. Try another browser.'; } b.disabled = false; if (key) open(); }; };
  form('#setup', async () => { const k = $('#key').value.trim(), bad = await check(k); if (!bad) try { await keep(k, $('#new').value); } catch (e) { key = ''; throw e; } return bad; });
  form('#enter', async () => { let k; try { k = await unlock($('#pass').value); } catch { return 'Wrong password.'; } return check(k); });
  $('#forgot').onclick = () => { door(true); $('#key').focus(); };
  $('#out').onclick = () => location.reload();
  door(!has());
})();
