/* Owner's page. GitHub decides who may change anything: without the owner's key this page can only show the sign-in box.
   The key is kept in memory only, so it is gone when the page closes, and it is sent only to api.github.com. */
(function () {
  if (top !== self) { document.body.textContent = ''; return; }
  const OWNER = 'DhruvTilva', API = `https://api.github.com/repos/${OWNER}/EquityEssentials/`, FORM = 'change-rate.yml';
  const $ = (s, r = document) => r.querySelector(s), wait = (ms) => new Promise((r) => setTimeout(r, ms));
  const make = (tag, props = {}, ...kids) => { const e = Object.assign(document.createElement(tag), props); e.append(...kids); return e; };
  const { rows, facts } = window.Rates, P = facts(window), panel = $('#panel');
  let key = '';

  async function ask(url, options = {}) {
    const res = await fetch(url, { ...options, cache: 'no-store', headers: { Accept: 'application/vnd.github+json', ...(key && { Authorization: 'Bearer ' + key }) } });
    if (!res.ok) throw Object.assign(new Error('GitHub answered ' + res.status), { status: res.status });
    return res.status === 204 ? null : res.json();
  }
  const lastRun = (file, more = '') => ask(`${API}actions/workflows/${file}/runs?per_page=1${more}`).then((r) => r.workflow_runs[0]);

  async function open(k) {
    key = k.trim();
    try {
      const me = await ask('https://api.github.com/user');
      if (me.login.toLowerCase() !== OWNER.toLowerCase()) throw Object.assign(new Error(), { status: 'other' });
    } catch (e) {
      key = '';
      $('#say').textContent = e.status === 401 ? 'GitHub did not accept this key. It may be mistyped or expired.' : e.status === 'other' ? 'This key belongs to someone else.' : 'GitHub could not be reached. Please try again.';
      return;
    }
    $('#key').value = ''; $('#say').textContent = '';
    $('#door').hidden = true; panel.hidden = false; $('#out').hidden = false; draw();
  }

  function draw() {
    const runs = make('div', { className: 'runs' }, 'Checking the last updates…');
    panel.replaceChildren(make('h1', { textContent: 'Rates on the site' }), runs);
    for (const c of new Set(rows.map((r) => r.c))) {
      const body = make('tbody');
      for (const r of rows.filter((x) => x.c === c)) {
        const page = make('a', { href: r.page, target: '_blank', rel: 'noreferrer', textContent: 'Official page' });
        const last = r.form ? make('button', { className: 'b', type: 'button', textContent: 'Change', onclick: () => edit(r) }) : 'Automatic';
        if (r.form) last.setAttribute('aria-label', 'Change ' + r.n);
        const cells = [r.n, r.v(P), page, last].map((x) => make('td', {}, x));
        ['', 'On the site now', 'Check', 'Update'].forEach((l, i) => l && (cells[i].dataset.l = l));
        body.append(make('tr', {}, ...cells));
      }
      const head = make('tr', {}, ...['Rate', 'On the site now', 'Check', 'Update'].map((t) => make('th', { textContent: t })));
      panel.append(make('h2', { textContent: c }), make('table', { className: 'stack' }, make('thead', {}, head), body));
    }
    Promise.all([['Indian market data', 'update-actions.yml'], ['UK, US and exchange rates', 'update-world.yml']].map(async ([name, file]) => {
      const r = await lastRun(file).catch(() => null), when = r && new Date(r.updated_at).toLocaleString([], { day: 'numeric', month: 'short', hour: 'numeric', minute: '2-digit' });
      const state = !r ? 'not known' : r.status !== 'completed' ? 'updating now' : r.conclusion === 'success' ? `updated ${when}` : `failed ${when}`;
      return make('span', {}, name + ': ', make('strong', { className: r?.conclusion === 'failure' ? 'bad' : '', textContent: state }));
    })).then((l) => runs.replaceChildren(...l));
  }

  function edit(r) {
    const value = make(r.long ? 'textarea' : 'input', { id: 'v', required: true, placeholder: r.hint, autocomplete: 'off' });
    const year = r.year && make('input', { id: 'y', required: true, inputMode: 'numeric', pattern: '20[0-9]{2}', value: new Date().getFullYear() + 1 });
    const state = make('p', { id: 'state' }), send = make('button', { className: 'b main', textContent: 'Update the site' }), stop = make('button', { className: 'b', type: 'button', textContent: 'Close', onclick: () => box.close() });
    state.setAttribute('role', 'status');
    const form = make('form', {}, make('h2', { textContent: `${r.c}: ${r.n}` }), make('p', {}, 'On the site now: ', make('strong', { textContent: r.v(P) })), ...(r.note ? [make('p', { className: 'hint', textContent: r.note })] : []),
      ...(year ? [make('label', { htmlFor: 'y', textContent: 'Year' }), year] : []), make('label', { htmlFor: 'v', textContent: 'New value' }), value, make('div', { className: 'go' }, send, stop), state);
    const box = make('dialog', {}, form);
    box.onclose = () => box.remove();
    form.onsubmit = async (e) => {
      e.preventDefault();
      if (!key) { state.textContent = 'This is only a preview, so nothing was changed. Sign in with your key to update the site.'; return; }
      send.disabled = true;
      const say = (t, cls = '') => { state.className = cls; state.textContent = t; };
      try {
        say('Sending…');
        const before = (await lastRun(FORM, '&event=workflow_dispatch'))?.id;
        await ask(`${API}actions/workflows/${FORM}/dispatches`, { method: 'POST', body: JSON.stringify({ ref: 'main', inputs: { rate: r.form, value: value.value.replace(/\s*\n\s*/g, ' ').trim(), year: year ? year.value : '' } }) });
        say('GitHub is checking the new value. This takes about a minute.');
        let run;
        for (let i = 0; i < 60; i++) { await wait(4000); run = await lastRun(FORM, '&event=workflow_dispatch'); if (run && run.id !== before && run.status === 'completed') break; run = null; }
        if (!run) say('This is taking longer than usual. Look at the Actions page on GitHub in a few minutes.', 'bad');
        else if (run.conclusion === 'success') say(`Done. Before: ${r.v(P)}. Now: ${value.value.trim()}. The site shows it in a few minutes.`, 'good');
        else say('Nothing was changed. ' + (run.conclusion === 'cancelled' ? 'Another update was running. Please try again.' : await why(run)), 'bad');
      } catch (x) { say(x.status === 403 || x.status === 404 ? 'Nothing was changed. This key may not update the site. It needs “Actions: Read and write” for EquityEssentials.' : 'Something went wrong. Check your connection, then look at the site before you try again.', 'bad'); }
      send.disabled = false;
    };
    document.body.append(box); box.showModal(); value.focus();
  }
  // The reason that tools/set_rate.py gave.
  async function why(run) {
    try {
      const { jobs } = await ask(`${API}actions/runs/${run.id}/jobs`), notes = await ask(`https://api.github.com/repos/${OWNER}/EquityEssentials/check-runs/${jobs[0].id}/annotations`);
      const m = notes.find((a) => a.title === 'Nothing was changed').message;
      return m[0].toUpperCase() + m.slice(1) + '.';
    } catch { return 'Please check the value.'; }
  }

  $('#sign').onsubmit = (e) => { e.preventDefault(); $('#say').textContent = ''; open($('#key').value); };
  $('#out').onclick = () => location.reload();
  // Temporary: admin/#look shows the page without a key. It cannot change anything.
  if (location.hash === '#look') { $('#door').hidden = true; panel.hidden = false; draw(); }
})();
