/* Owner's page. GitHub decides who may change anything: without the owner's key this page can only show the sign-in box.
   The key is saved in this browser only, locked with the owner's password (AES, with a slow PBKDF2 key), and is sent only to api.github.com. */
(function () {
  if (top !== self) { document.body.textContent = ''; return; }
  const OWNER = 'DhruvTilva', API = `https://api.github.com/repos/${OWNER}/EquityEssentials/`, SAVED = 'ee.admin';
  const $ = (s, r = document) => r.querySelector(s), wait = (ms) => new Promise((r) => setTimeout(r, ms));
  const make = (tag, props = {}, ...kids) => { const e = Object.assign(document.createElement(tag), props); e.append(...kids); return e; };
  const link = (href, textContent) => make('a', { href, textContent, target: '_blank', rel: 'noreferrer' });
  const day = (d) => new Date(d).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' });
  const V = window.Values, panel = $('#panel'), C = V.COUNTRY, FLAG = { in: 'India', us: 'US', uk: 'UK', ca: 'Canada', au: 'Australia' };
  // What the owner has typed or pressed but not saved yet.
  const draft = { set: new Map(), ok: new Set(), changed: new Set() }, year = {}, open_ = new Set();
  let key = '', D = null, P, G, tab = 'todo', country = 'in', how = 'all', find = '';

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
    try {
      const [learn, checked, found, planned, history, used] = await Promise.all(['../content/checks.json', 'checked.json', 'found.json', 'planned.json', 'history.json', 'used.json'].map(file));
      D = { learn, checked, found, planned, history, used }; list();
    } catch { D = null; }
    document.querySelectorAll('#door input[type=password]').forEach((i) => { i.value = ''; });
    $('#door').hidden = true; panel.hidden = false; $('#out').hidden = false; draw();
  }
  // The groups, from the numbers on the site and what was saved in this visit.
  function list() { P = V.numbers(window, D.learn); G = V.groups(P, D.learn); for (const g of G) g.last ??= D.checked[g.id]; }

  /* ---------- small parts ---------- */
  const button = (textContent, onclick, cls = '', label = '') => { const b = make('button', { className: 'b ' + cls, type: 'button', textContent, onclick }); if (label) b.setAttribute('aria-label', label); return b; };
  const fine = (t) => make('p', { className: 'fine', textContent: t });
  const HOW = { auto: ['Updates by itself', 'good'], watch: ['Found for you', 'good'], hand: ['Check by hand', ''], code: ['Needs a code change', 'soft'] };
  const cell = (label, ...kids) => { const td = make('td', {}, ...kids); td.dataset.l = label; return td; };
  const table = (heads, rows) => make('table', { className: 'grid plain' }, make('thead', {}, make('tr', {}, ...heads.map((textContent) => make('th', { textContent })))), make('tbody', {}, ...rows.map((r) => make('tr', {}, ...r.map((x, i) => cell(heads[i], ...[x].flat()))))));
  const yearOf = (g) => (g.years ? year[g.id] ??= V.newYear(P, g) || V.yearsOf(P, g).at(-1) : '');
  const isNew = (g) => !!g.years && !V.yearsOf(P, g).includes(yearOf(g));
  const pathOf = (g, v) => (g.years ? V.at(v.p, yearOf(g)) : v.p), nowOf = (g, v) => V.value(P, v.p, yearOf(g));
  const where = (p) => { for (const g of G) for (const v of g.v) { const y = p.match(/\.(20\d\d)(\.|$)/)?.[1]; if (v.p === p || (y && V.at(v.p, y) === p)) return { g, v, y: v.p.includes('{y}') ? y : '' }; } return null; };
  const label = ({ g, v, y }) => `${C[g.c]}: ${g.n}, ${v.n}${y ? ' ' + y : ''}`;
  const plain = (x) => { const t = x.replace(/[,\s₹$£%]/g, ''); return /^\d*\.?\d+$/.test(t) ? +t : NaN; };
  const news = () => D.found.map((f) => ({ ...f, set: Object.fromEntries(Object.entries(f.set).filter(([p, x]) => JSON.stringify(V.get(P, p)) !== JSON.stringify(x))) })).filter((f) => Object.keys(f.set).length && G.some((g) => g.id === f.g));
  const due = () => G.filter((g) => V.isDue(P, g) && !draft.ok.has(g.id));

  // The calculators and Learn pages that use a group. Three are shown, and the rest open with one press.
  function usedIn(g) {
    const u = D.used.used[g.id] || { t: g.t || [], l: [] }, N = D.used.names;
    const t = [...u.t.map((id) => link(`../${g.c}/${id}/`, N[g.c][id] || id)), ...(g.id === 'us-state-tax' ? [link('../us/take-home/', '51 state pages')] : [])], l = u.l.map((id) => link(`../learn/${g.c === 'in' ? 'india' : g.c}/${id}/`, N['learn-' + g.c][id] || id));
    const ul = (x) => make('ul', { className: 'used' }, ...x.map((a) => make('li', {}, a))), more = (x, n) => make('details', {}, make('summary', { textContent: n }), ul(x));
    if (!t.length && !l.length) return ['Rates page only'];
    return [...(t.length ? [ul(t.slice(0, 4))] : []), ...(t.length > 4 ? [more(t.slice(4), `${t.length - 4} more`)] : []), ...(l.length ? [more(l, plural(l.length, 'Learn page'))] : [])];
  }
  function nextOf(g) {
    const [t, cls] = HOW[g.how], tag = make('span', { className: 'tag ' + cls, textContent: t });
    if (g.changed) return [make('strong', { className: 'bad', textContent: 'Words need rewriting' })];
    if (g.how === 'auto') return [tag];
    const y = V.newYear(P, g), d = V.nextCheck(g);
    if (g.how === 'watch') return [tag, ...(V.isDue(P, g) ? [make('strong', { className: 'bad', textContent: `Add ${y}` })] : [])];
    return [make('strong', { className: V.isDue(P, g) ? 'bad' : '', textContent: y ? `Add ${y} now` : d <= new Date() ? 'Check now' : day(d) }), tag];
  }

  /* ---------- the grid ---------- */
  const HEADS = ['What', 'On the site', 'New value', 'Used in', 'Next check'];
  function grid(groups, only) {
    const t = make('table', { className: 'grid' }, make('thead', {}, make('tr', {}, ...HEADS.map((textContent) => make('th', { textContent })))));
    for (const g of groups) t.append(block(g, only));
    return t;
  }
  function block(g, only) {
    const body = make('tbody', {}), again = () => { const n = block(g, only); body.replaceWith(n); return n; };
    const small = g.v.length <= 14 || open_.has(g.id) || (find && !hits(g.n + ' ' + g.s)), rows = g.v.filter((v) => !find || hits(g.n + ' ' + g.s) || hits(v.n)), y = yearOf(g);
    const name = make('th', { scope: 'rowgroup' }, make('strong', { textContent: only ? `${C[g.c]}: ${g.n}` : g.n }), ' ', link(g.page, 'Official page'), ...(g.ask ? [make('span', { className: 'hint', textContent: g.ask })] : []));
    const act = make('td', { className: 'act' });
    if (g.years) {
      const known = V.yearsOf(P, g), next = String(+known.at(-1) + 1), all = [...known, ...(g.how === 'auto' || g.after ? [] : [next])], s = make('select', { onchange: () => { year[g.id] = s.value; again().querySelector('select').focus(); } }, ...all.map((x) => make('option', { value: x, textContent: known.includes(x) ? x : `Add ${x}`, selected: x === y })));
      s.setAttribute('aria-label', `Year for ${g.n}`); act.append(s);
    }
    if (g.how === 'hand' || g.how === 'code') { const on = draft.ok.has(g.id), b = button(on ? '✓ Still right' : 'Still right', () => { on ? draft.ok.delete(g.id) : (draft.ok.add(g.id), draft.changed.delete(g.id)); again().querySelector('.right').focus(); bar(); }, 'right', `${g.n}: still right`); b.setAttribute('aria-pressed', on); if (!isNew(g)) act.append(b); }
    if (g.learn) { const on = draft.changed.has(g.id), b = button(on ? '✓ Rules changed' : 'Rules changed', () => { on ? draft.changed.delete(g.id) : (draft.changed.add(g.id), draft.ok.delete(g.id)); again().querySelector('.changed').focus(); bar(); }, 'changed', `${g.n}: rules changed`); b.setAttribute('aria-pressed', on); act.append(b); }
    act.dataset.l = 'New value';
    body.append(make('tr', { className: 'g' }, name, make('td', { className: 'gap' }), act, cell('Used in', ...usedIn(g)), cell('Next check', ...nextOf(g))));
    if (!small) body.append(make('tr', {}, Object.assign(make('td', { colSpan: 5 }, button(`Show ${g.v.length} values`, () => { open_.add(g.id); again().querySelector('input,button').focus(); }))))); else for (const v of rows) body.append(row(g, v));
    return body;
  }
  function row(g, v) {
    const p = pathOf(g, v), now = nowOf(g, v), tr = make('tr', { className: draft.set.has(p) ? 'edited' : '' }), put = make('td'), again = () => { const n = row(g, v); tr.replaceWith(n); return n; };
    put.dataset.l = 'New value';
    const old = make('span', { textContent: V.text(v, now) }), hint = make('span', { className: 'hint', id: 'h-' + p }); hint.setAttribute('role', 'status');
    if (g.how === 'auto') put.append(make('span', { className: 'fine', textContent: '–' }));
    else if (['bands', 'pay', 'days'].includes(v.k)) {
      const has = draft.set.has(p); if (has) put.append(make('strong', { textContent: V.text(v, draft.set.get(p)) }), ' ', button('Undo', () => { draft.set.delete(p); again().querySelector('button').focus(); bar(); }, '', `Undo ${v.n}`), ' ');
      put.append(button('Change', () => listBox(g, v, again), '', `Change ${v.n}`));
    } else {
      const i = make('input', { inputMode: 'decimal', autocomplete: 'off', value: draft.set.has(p) ? draft.set.get(p) : '', placeholder: isNew(g) ? 'needed' : '' }); i.setAttribute('aria-label', `${v.n}, new value`); i.setAttribute('aria-describedby', hint.id);
      const say = () => {
        const t = i.value.trim(), n = plain(t), bad = !t ? '' : Number.isNaN(n) ? 'Type a plain number' : V.wrong({ ...v, p }, n, now), same = t && !bad && n === now && !isNew(g);
        if (!t || bad || same) draft.set.delete(p); else draft.set.set(p, n);
        i.setAttribute('aria-invalid', !!bad); hint.className = 'hint' + (bad ? ' bad' : ''); hint.textContent = bad || (same ? 'Same as now' : t ? V.text(v, n) : ''); tr.className = draft.set.has(p) ? 'edited' : ''; bar();
      };
      i.oninput = say; put.append(i, hint); if (draft.set.has(p)) hint.textContent = V.text(v, draft.set.get(p));
    }
    tr.append(cell('What', v.n), cell('On the site', isNew(g) ? make('span', { className: 'fine', textContent: `${V.yearsOf(P, g).at(-1)}: ${old.textContent}` }) : old), put, make('td', { className: 'gap' }), make('td', { className: 'gap' }));
    return tr;
  }

  // A small table for values that are lists: tax bands, state insurance and holidays.
  function listBox(g, v, done) {
    const p = pathOf(g, v), had = draft.set.get(p) ?? JSON.parse(JSON.stringify(nowOf(g, v) ?? [])), lines = make('div', { className: 'lines' }), err = make('p', { className: 'bad' }); err.setAttribute('role', 'alert');
    const input = (value, name, type = 'decimal') => { const i = make('input', { value: value ?? '', inputMode: type, autocomplete: 'off' }); i.setAttribute('aria-label', name); return i; };
    const HEAD = { bands: ['Income or price up to', 'Rate %'], pay: ['What it is for', '% of pay', 'Pay limit'] }[v.k];
    const add = (r = []) => { const n = lines.children.length + 1, li = make('div', { className: 'line' }, ...(v.k === 'bands' ? [input(r[0] ?? (r.length ? 'no limit' : ''), `Line ${n}: up to`, 'text'), input(r[1], `Line ${n}: rate`)] : [input(r[0], `Line ${n}: what it is for`, 'text'), input(r[1], `Line ${n}: percent`), input(r[2] === 'ss' ? 'ss' : r[2] || (r.length ? 'no limit' : ''), `Line ${n}: limit`, 'text')]), button('Remove', () => li.remove(), '', `Remove line ${n}`)); lines.append(li); return li; };
    const area = v.k === 'days' && make('textarea', { value: isNew(g) && !draft.set.has(p) ? '' : had.map((d) => `${d[0]} ${d[1]}`).join('\n'), placeholder: `${yearOf(g)}-01-26 Republic Day` }); if (area) area.setAttribute('aria-label', 'One holiday on each line'); else had.forEach(add);
    const limit = (t) => (/^(no limit|none|)$/i.test(t.trim()) ? null : plain(t));
    const form = make('form', {}, make('h2', { textContent: `${g.n}: ${v.n}${g.years ? ' ' + yearOf(g) : ''}` }), make('p', {}, link(g.page, 'Open the official page')),
      ...(area ? [make('p', { className: 'hint', textContent: 'One weekday holiday on each line: the date, then its name.' }), area] : [make('p', { className: 'hint', textContent: v.k === 'pay' ? 'For the limit, type ss for the Social Security limit, or “no limit”.' : 'From low to high. The last line has “no limit”.' }), make('div', { className: 'line head' }, ...HEAD.map((textContent) => make('span', { textContent }))), lines, button('Add a line', () => add().querySelector('input').focus())]),
      err, make('div', { className: 'go' }, make('button', { className: 'b main', textContent: 'Use this' }), close()));
    const box = dialog(form, () => done().querySelector('button')?.focus());
    form.onsubmit = (e) => {
      e.preventDefault();
      const x = area ? area.value.split('\n').map((l) => l.trim()).filter(Boolean).map((l) => { const m = l.match(/^(\S+)\s+(.+)$/); return m ? [m[1], m[2]] : [l, '']; }) : [...lines.children].map((l) => { const c = [...l.querySelectorAll('input')].map((i) => i.value); return v.k === 'bands' ? [limit(c[0]), plain(c[1])] : [c[0].trim().toLowerCase(), plain(c[1]), /^ss$/i.test(c[2].trim()) ? 'ss' : limit(c[2]) ?? 0]; });
      err.textContent = V.wrong({ ...v, p }, x, nowOf(g, v)); if (err.textContent) return;
      if (JSON.stringify(x) === JSON.stringify(nowOf(g, v)) && !isNew(g)) draft.set.delete(p); else draft.set.set(p, x);
      box.close(); bar();
    };
  }

  /* ---------- pages ---------- */
  const hits = (t) => t.toLowerCase().includes(find.toLowerCase());
  const pick = (items, now, set, name) => { const d = make('div', { className: 'pick' }, ...items.map(([id, t]) => { const b = make('button', { type: 'button', textContent: t, onclick: () => { set(id); draw(); $(`.pick[aria-label="${name}"] [aria-pressed=true]`).focus(); } }); b.setAttribute('aria-pressed', id === now); return b; })); d.setAttribute('role', 'group'); d.setAttribute('aria-label', name); return d; };

  function draw() {
    if (!D) { panel.replaceChildren(make('h1', { textContent: 'Admin panel' }), make('p', { className: 'bad', textContent: 'The list did not load. Reload this page to try again.' })); return; }
    const count = news().length + due().length, view = make('div', { id: 'view' });
    panel.replaceChildren(make('h1', { textContent: 'Admin panel' }), pick([['todo', `To do (${count})`], ['calc', 'Calculators'], ['learn', 'Learn pages'], ['next', 'Coming up'], ['past', 'History']], tab, (id) => { tab = id; find = ''; }, 'Section'), view);
    ({ todo, calc, learn: learnTab, next, past })[tab](view); bar();
  }
  function todo(view) {
    const runs = make('div', { className: 'runs' }, 'Checking the last updates…'); view.append(runs); running(runs);
    view.append(make('h2', { textContent: 'New values found for you' }));
    if (!news().length) view.append(fine('Nothing new. Official pages that can be read are checked every working day.'));
    for (const f of news()) {
      const g = G.find((x) => x.id === f.g), rows = Object.entries(f.set).map(([p, x]) => { const w = where(p); return [`${w.v.n}${w.y ? ' ' + w.y : ''}`, V.text(w.v, V.value(P, w.v.p, w.y)), make('strong', { textContent: V.text(w.v, x) })]; });
      view.append(make('div', { className: 'found' }, make('h3', { textContent: `${C[g.c]}: ${g.n}` }), make('p', {}, `Found ${day(f.d)}. `, link(f.page, 'Official page')), table(['What', 'On the site', 'New value'], rows), make('p', {}, 'Used in: '), ...usedIn(g), button('Put it live', () => review({ set: new Map(Object.entries(f.set)), ok: new Set(), changed: new Set() }), 'main', `Put it live: ${g.n}`)));
    }
    const hand = G.filter((g) => V.isDue(P, g) && g.how !== 'code' && !g.changed), words = G.filter((g) => g.changed || (g.how === 'code' && V.isDue(P, g)));
    view.append(make('h2', { textContent: 'Check by hand now' }), hand.length ? make('p', { textContent: 'Open the official page. If nothing changed, press “Still right”. If a number changed, type it. Then save everything together.' }) : fine(`Nothing now. The next check is on ${day(coming()[0].d)}.`));
    if (hand.length) view.append(grid(hand, true));
    if (words.length) view.append(make('h2', { textContent: 'Needs new words or a code change' }), make('p', { textContent: 'These are rules, not single numbers. If one changed, ask Claude to update it.' }), grid(words, true));
  }
  function searchBox() {
    const i = make('input', { type: 'search', value: find, placeholder: 'Find a rate, for example PPF' }); i.setAttribute('aria-label', 'Find a rate');
    i.oninput = () => { find = i.value.trim(); $('#rows').replaceChildren(...rowsOf()); }; return i;
  }
  let rowsOf = () => [];
  const bySection = (l) => { const s = [...new Set(l.map((g) => g.s))]; return l.length ? s.flatMap((n) => [make('h2', { textContent: n }), grid(l.filter((g) => g.s === n))]) : [fine('Nothing matches.')]; };
  const match = (g) => !find || hits(g.n + ' ' + g.s) || g.v.some((v) => hits(v.n));
  function calc(view) {
    rowsOf = () => bySection(G.filter((g) => !g.learn && g.c === country && (how === 'all' || g.how === how) && match(g)));
    const n = (h) => G.filter((g) => !g.learn && g.c === country && g.how === h).length;
    view.append(pick(Object.entries(FLAG), country, (c) => { country = c; }, 'Country'), pick([['all', 'All'], ['hand', `Check by hand (${n('hand')})`], ['watch', `Found for you (${n('watch')})`], ['auto', `Updates by itself (${n('auto')})`], ['code', `Needs a code change (${n('code')})`]].filter(([h]) => h === 'all' || h === how || n(h)), how, (h) => { how = h; }, 'How it is updated'), searchBox(), make('div', { id: 'rows' }, ...rowsOf()));
  }
  function learnTab(view) {
    const has = Object.keys(FLAG).filter((c) => G.some((g) => g.learn && g.c === c)), c = has.includes(country) ? country : has[0];
    rowsOf = () => { const l = G.filter((g) => g.learn && g.c === c && match(g)); return l.length ? [grid(l)] : [fine('Nothing matches.')]; };
    if (has.length > 1) view.append(pick(has.map((x) => [x, FLAG[x]]), c, (x) => { country = x; }, 'Country'));
    view.append(make('p', { textContent: `${C[c]}. “Rules changed” puts a notice on those pages until the words are rewritten. A number that a calculator also uses is changed in Calculators, and these pages follow.` }), searchBox(), make('div', { id: 'rows' }, ...rowsOf()));
  }
  const coming = () => G.filter((g) => (g.how === 'hand' || g.how === 'code') && g.due.length).map((g) => ({ d: V.nextCheck(g), g })).sort((a, b) => a.d - b.d || (a.g.c < b.g.c ? -1 : 1));
  function next(view) {
    view.append(make('h2', { textContent: 'Changes waiting for their start date' }), D.planned.length ? table(['Starts', 'What', 'New value', ''], D.planned.map((x) => { const l = Object.entries(x.set).map(([p, v]) => ({ ...where(p), x: v })).filter((w) => w.g); return [day(x.from), make('ul', { className: 'used' }, ...l.map((w) => make('li', { textContent: label(w) }))), make('ul', { className: 'used' }, ...l.map((w) => make('li', { textContent: V.text(w.v, w.x) }))), x.id ? button('Cancel', () => review({ cancel: x }), '', `Cancel the change on ${day(x.from)}`) : make('span', { className: 'fine', textContent: 'Saved. Reload in a few minutes to cancel it.' })]; })) : fine('None. When you save a value, you can pick the date it starts.'));
    view.append(make('h2', { textContent: 'Next checks by hand' }), make('p', { textContent: 'GitHub reminds you when a check is due.' }), table(['Date', 'Country', 'What', 'Used in'], coming().map(({ d, g }) => [d <= new Date() ? make('strong', { className: 'bad', textContent: 'Now' }) : day(d), C[g.c], [make('strong', { textContent: g.n }), make('span', { className: 'hint', textContent: g.learn ? 'Learn pages' : g.s + (g.how === 'code' ? ', needs a code change' : '') })], usedIn(g)])));
  }
  function past(view) {
    const WHO = { you: 'You', auto: 'By itself', planned: 'Planned by you' };
    view.append(D.history.length ? table(['Date', 'What', 'Before', 'Now', 'Changed'], D.history.slice(0, 100).map((h) => [day(h.d), `${C[h.c]}: ${h.n}`, h.was, make('strong', { textContent: h.now }), WHO[h.how] || h.how])) : fine('No changes yet. Every change to a value will be listed here.'));
  }
  function running(box) {
    Promise.all([['Indian market data', 'update-actions.yml'], ['Other countries and new values', 'update-world.yml']].map(async ([name, f]) => {
      const r = await lastRun(f).catch(() => null), when = r && new Date(r.updated_at).toLocaleString('en-GB', { day: 'numeric', month: 'short', hour: 'numeric', minute: '2-digit' });
      const state = !r ? 'not known' : r.status !== 'completed' ? 'updating now' : r.conclusion === 'success' ? `updated ${when}` : `failed ${when}`;
      return make('span', {}, name + ': ', make('strong', { className: r?.conclusion === 'failure' ? 'bad' : '', textContent: state }));
    })).then((l) => box.replaceChildren(...l));
  }

  /* ---------- saving ---------- */
  const plural = (n, a, b = a + 's') => `${n} ${n === 1 ? a : b}`;
  function bar() {
    const n = draft.set.size, m = draft.ok.size + draft.changed.size, b = $('#bar'); b.hidden = !(n || m) || panel.hidden;
    $('span', b).textContent = [n ? plural(n, 'new value') : '', m ? plural(m, 'check') : ''].filter(Boolean).join(' and ') + ' not saved yet';
  }
  function dialog(form, after) { const box = make('dialog', {}, form); box.onclose = () => { box.remove(); after?.(); }; document.body.append(box); box.showModal(); return box; }
  const close = (t = 'Close') => make('button', { className: 'b', type: 'button', textContent: t, onclick: (e) => e.target.closest('dialog').close() });

  // Shows everything that will change, then sends it as one job.
  function review(d) {
    const set = new Map(d.set || []), bad = [];
    // A new tax year needs every number. A rate that was left empty stays as it was last year.
    for (const y of new Set([...set.keys()].map((p) => { const w = where(p); return w.y && !V.yearsOf(P, w.g).includes(w.y) && !['ca-pay-year', 'ca-provinces'].includes(w.g.id) ? w.g.id + ' ' + w.y : ''; }))) if (y) {
      const [id, n] = y.split(' '), g = G.find((x) => x.id === id);
      for (const v of g.v) if (!set.has(V.at(v.p, n))) { if (v.k === 'pct') set.set(V.at(v.p, n), V.value(P, v.p, n)); else bad.push(v.n); }
      if (bad.length) bad.unshift(`${g.n}: fill in every number for ${n}. Still empty`);
    }
    const rows = [...set].map(([p, x]) => { const w = where(p); return [label(w), V.text(w.v, V.value(P, w.v.p, w.y)), make('strong', { textContent: V.text(w.v, x) })]; }), names = (l) => [...l].map((id) => { const g = G.find((x) => x.id === id); return `${C[g.c]}: ${g.n}`; }).join('; ');
    const from = make('input', { type: 'date', id: 'from', min: V.today('in') }), state = make('p', { id: 'state' }); state.setAttribute('role', 'status');
    const go = make('button', { className: 'b main', autofocus: true, textContent: d.cancel ? 'Cancel this change' : 'Put it live' }), shut = close();
    const form = make('form', {}, make('h2', { textContent: d.cancel ? 'Cancel this planned change?' : 'Check before you save' }),
      ...(d.cancel ? [make('p', { textContent: `It was going to start on ${day(d.cancel.from)}.` })] : []),
      ...(rows.length ? [table(['What', 'On the site', 'New value'], rows)] : []), ...(d.ok?.size ? [make('p', {}, make('strong', { textContent: 'Still right: ' }), names(d.ok))] : []), ...(d.changed?.size ? [make('p', {}, make('strong', { textContent: 'Rules changed: ' }), names(d.changed))] : []),
      ...(rows.length ? [make('label', { htmlFor: 'from', textContent: 'Start date, if it does not start today' }), from] : []), ...(bad.length ? [make('p', { className: 'bad', textContent: `${bad[0]}: ${bad.slice(1, 6).join(', ')}${bad.length > 6 ? ' and more' : ''}.` })] : []), make('div', { className: 'go' }, go, shut), state);
    go.disabled = !!bad.length; from.onchange = () => { go.textContent = from.value > V.today('in') ? 'Save for that day' : 'Put it live'; };
    const box = dialog(form, () => draw()), say = (t, cls = '') => { state.className = cls; state.textContent = t; };
    form.onsubmit = async (e) => {
      e.preventDefault(); go.disabled = from.disabled = true;
      const later = from.value > V.today('in') ? from.value : '', change = d.cancel ? { cancel: d.cancel.id } : { set: Object.fromEntries(set), ok: [...d.ok], changed: [...d.changed], ...(later && { from: later }) };
      const done = d.cancel ? 'Done. The change is cancelled.' : later ? `Done. It starts by itself on ${day(later)}.` : 'Done. The site shows it in a few minutes.';
      if (await send('save-values.yml', { change: JSON.stringify(change) }, say, done)) { keepDone(d, change, later); go.hidden = true; } else go.disabled = from.disabled = false;
    };
    return box;
  }
  // Shows the saved state at once, without waiting for the site to be published.
  function keepDone(d, change, later) {
    const t = V.today('in');
    if (d.cancel) D.planned = D.planned.filter((x) => x.id !== d.cancel.id);
    else if (later) D.planned.push({ id: '', from: later, set: change.set });
    else {
      const lines = Object.entries(change.set).map(([p, x]) => { const w = where(p); return { w, p, x, was: V.text(w.v, V.value(P, w.v.p, w.y)) }; });
      for (const { w, p, x, was } of lines) {
        D.history.unshift({ d: t, c: w.g.c, n: `${w.g.n}: ${w.v.n}${w.y ? ', ' + w.y : ''}`, was, now: V.text(w.v, x), how: 'you' });
        if (p.startsWith('holidays.')) (window.RATES_SET.holidays ??= {})[w.y] = x;
        else { const way = p.split('.'), k = way.pop(); let o = P; way.forEach((s, i) => { const to = way.slice(0, i + 1).join('.'); o = o[s] ??= JSON.parse(JSON.stringify(w.y && s === w.y ? V.get(P, to.replace(w.y, String(w.y - 1))) || {} : {})); }); o[k] = x; }
      }
      const seen = new Set([...change.ok, ...lines.filter(({ w }) => !w.g.whole || w.g.years).map(({ w }) => w.g.id)]);
      for (const g of G) if (change.changed.includes(g.id) || seen.has(g.id)) { if (g.learn) Object.assign(D.learn.checks.find((c) => c.id === g.learn), { last: t, changed: change.changed.includes(g.id) }); else D.checked[g.id] = t; }
      list();
    }
    for (const p of Object.keys(change.set || {})) draft.set.delete(p); for (const id of change.ok || []) draft.ok.delete(id); for (const id of change.changed || []) draft.changed.delete(id);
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
  // The reason that tools/save_values.js gave.
  async function why(run) {
    try {
      const { jobs } = await ask(`${API}actions/runs/${run.id}/jobs`), notes = await ask(`https://api.github.com/repos/${OWNER}/EquityEssentials/check-runs/${jobs[0].id}/annotations`);
      const m = notes.find((a) => a.title === 'Nothing was changed').message;
      return m[0].toUpperCase() + m.slice(1) + '.';
    } catch { return 'Please check the value.'; }
  }

  /* Sign in */
  const has = () => { try { return !!localStorage.getItem(SAVED); } catch { return false; } };
  const door = (first) => { $('#setup').hidden = !first; $('#enter').hidden = first; };
  const form = (id, work) => { const f = $(id), say = $('.say', f), b = $('.main', f); f.onsubmit = async (e) => { e.preventDefault(); say.textContent = ''; b.disabled = true; try { say.textContent = await work(); } catch { say.textContent = 'This browser could not save the key. Try another browser.'; } b.disabled = false; if (key) open(); }; };
  form('#setup', async () => { const k = $('#key').value.trim(), bad = await check(k); if (!bad) try { await keep(k, $('#new').value); } catch (e) { key = ''; throw e; } return bad; });
  form('#enter', async () => { let k; try { k = await unlock($('#pass').value); } catch { return 'Wrong password.'; } return check(k); });
  $('#forgot').onclick = () => { door(true); $('#key').focus(); };
  $('#bar button').onclick = () => review(draft);
  // Closing the page would lose what was typed.
  addEventListener('beforeunload', (e) => { if (draft.set.size || draft.ok.size || draft.changed.size) e.preventDefault(); });
  $('#out').onclick = () => location.reload();
  door(!has());
})();
