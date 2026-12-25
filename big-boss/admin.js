/* Owner's page. GitHub decides who may change anything: without the owner's key this page can only show the sign-in box.
   The key is saved in this browser only, locked with the owner's password (AES, with a slow PBKDF2 key), and is sent only to api.github.com. */
(function () {
  if (top !== self) { document.body.textContent = ''; return; }
  const OWNER = 'DhruvTilva', API = `https://api.github.com/repos/${OWNER}/EquityEssentials/`, SAVED = 'ee.admin';
  const $ = (s, r = document) => r.querySelector(s), wait = (ms) => new Promise((r) => setTimeout(r, ms));
  const make = (tag, props = {}, ...kids) => { const e = Object.assign(document.createElement(tag), props); e.append(...kids); return e; };
  const link = (href, textContent) => make('a', { href, textContent, target: '_blank', rel: 'noreferrer' });
  const day = (d) => new Date(d).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' });
  const V = window.Values, Ev = window.Events, panel = $('#panel'), C = V.COUNTRY, FLAG = { in: 'India', us: 'US', uk: 'UK', ca: 'Canada', au: 'Australia' };
  // What the owner has typed or pressed but not saved yet.
  const draft = { set: new Map(), ok: new Set(), changed: new Set() }, year = {}, open_ = new Set();
  let key = '', D = null, P, G, tab = 'home', country = 'all', how = '', home_ = 'in', kind = 'all', find = '', jobs = null, sel = null, urls = null, walk = null, edited = null;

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
      const [learn, checked, found, planned, history, used, book] = await Promise.all(['../content/checks.json', 'checked.json', 'found.json', 'planned.json', 'history.json', 'used.json', '../content/seen.json'].map(file));
      D = { learn, checked, found, planned, history, used, book }; list(); await sitemap().catch(() => {});
    } catch { D = null; }
    document.querySelectorAll('#door input[type=password]').forEach((i) => { i.value = ''; });
    $('#door').hidden = true; panel.hidden = false; $('#out').hidden = false; draw(); history.replaceState(now_(), '');
  }
  // The groups, from the numbers on the site and what was saved in this visit.
  function list() { P = V.numbers(window, D.learn); G = V.groups(P, D.learn); for (const g of G) g.last ??= D.checked[g.id]; }

  /* ---------- small parts ---------- */
  const button = (textContent, onclick, cls = '', label = '') => { const b = make('button', { className: 'b ' + cls, type: 'button', textContent, onclick }); if (label) b.setAttribute('aria-label', label); return b; };
  const fine = (t) => make('p', { className: 'fine', textContent: t });
  const HOW = { auto: ['By itself', 'green'], watch: ['You approve', 'blue'], hand: ['You check', 'amber'], code: ['You check, Claude changes it', 'amber'] };
  const cell = (label, ...kids) => { const td = make('td', {}, ...kids); td.dataset.l = label; return td; };
  const table = (heads, rows) => make('table', { className: 'grid plain' }, make('thead', {}, make('tr', {}, ...heads.map((textContent) => make('th', { textContent })))), make('tbody', {}, ...rows.map((r) => make('tr', {}, ...r.map((x, i) => cell(heads[i], ...[x].flat()))))));
  const yearOf = (g) => (g.years ? year[g.id] ??= V.newYear(P, g) || V.yearsOf(P, g).at(-1) : '');
  const isNew = (g) => !!g.years && !V.yearsOf(P, g).includes(yearOf(g));
  const pathOf = (g, v) => (g.years ? V.at(v.p, yearOf(g)) : v.p), nowOf = (g, v) => V.value(P, v.p, yearOf(g));
  const where = (p) => { for (const g of G) for (const v of g.v) { const y = p.match(/\.(20\d\d)(\.|$)/)?.[1]; if (v.p === p || (y && V.at(v.p, y) === p)) return { g, v, y: v.p.includes('{y}') ? y : '' }; } return null; };
  const label = ({ g, v, y }) => `${C[g.c]}: ${g.n}, ${v.n}${y ? ' ' + y : ''}`;
  const plain = (x) => { const t = x.replace(/[,\s₹$£%]/g, ''); return /^\d*\.?\d+$/.test(t) ? +t : NaN; };
  const news = () => D.found.map((f) => ({ ...f, set: Object.fromEntries(Object.entries(f.set).filter(([p, x]) => JSON.stringify(V.get(P, p)) !== JSON.stringify(x))) })).filter((f) => Object.keys(f.set).length && G.some((g) => g.id === f.g));

  // A press copies a message that the owner can send to Claude.
  const copy = (t, name) => { const b = button('Copy a message for Claude', async () => { try { await navigator.clipboard.writeText(t); b.textContent = '✓ Copied. Paste it in your chat'; } catch { prompt('Copy this message:', t); } }, '', `Copy a message for Claude: ${name}`); return b; };

  // The calculators and Learn pages that use a group. Three are shown, and the rest open with one press.
  // GitHub reads the official pages every Sunday. This says if it found all numbers of a topic there.
  const met = (g) => (g.how === 'auto' || g.how === 'code' ? '' : V.found(P, g, D.book));
  const metLine = (g) => (g.how === 'auto' || !g.v.length ? [] : [make('span', { className: 'hint' + (met(g) ? ' good' : ''), textContent: met(g) ? `✓ Found on the official page, ${day(met(g))}` : 'Not found by GitHub. Check by eye' })]);
  // A calculator topic that is due, but whose numbers were all found on its check day or later.
  const ready = (g) => !g.learn && !g.changed && !V.newYear(P, g) && met(g) && late(g) && new Date(met(g)) >= V.nextCheck(g);
  function usedIn(g) {
    const u = D.used.used[g.id] || { t: g.t || [], l: [] }, N = D.used.names;
    const t = [...u.t.map((id) => link(`../${g.c}/${id}/`, N[g.c][id] || id)), ...(g.id === 'us-state-tax' ? [link('../us/take-home/', '51 state pages')] : [])], l = u.l.map((id) => link(`../learn/${g.c === 'in' ? 'india' : g.c}/${id}/`, N['learn-' + g.c][id] || id));
    const line = (x) => make('span', { className: 'used' }, ...x.flatMap((a, i) => (i ? [', ', a] : [a]))), more = (x, n) => make('details', {}, make('summary', { textContent: n }), line(x));
    if (!t.length && !l.length) return ['Rates page only'];
    return [...(t.length ? [line(t.slice(0, 3))] : []), ...(t.length > 3 ? [more(t.slice(3), `${t.length - 3} more`)] : []), ...(l.length ? [more(l, plural(l.length, 'Learn guide'))] : [])];
  }
  const tagOf = (g) => { const [t, cls] = HOW[g.how]; return make('span', { className: 'badge ' + cls, textContent: t }); };
  function whenOf(g) {
    if (g.changed) return [make('strong', { className: 'bad', textContent: 'Words need a rewrite' })];
    if (g.how === 'auto') return ['No work for you'];
    const y = V.newYear(P, g), d = V.nextCheck(g);
    if (V.isDue(P, g)) return [make('strong', { className: 'bad', textContent: y ? `Add ${y} now` : 'Check now' })];
    return [g.how === 'watch' ? 'GitHub looks every working day' : d ? `Next check: ${day(d)}` : ''];
  }

  /* ---------- one card for each topic: its numbers now, a box for the new ones, and one button when all is correct ---------- */
  const grid = (groups) => make('div', { className: 'numcards' }, ...groups.map(block));
  function block(g) {
    const card = make('section', { className: 'numcard' }), again = (focus) => { const n = block(g); card.replaceWith(n); if (focus) n.querySelector(focus)?.focus(); bar(); };
    const small = g.v.length <= 14 || open_.has(g.id) || g.v.some((v) => draft.set.has(pathOf(g, v))), y = yearOf(g);
    const top_ = make('div', { className: 'topictop' }, make('div', {}, make('h3', { textContent: g.n }), make('p', { className: 'hint' }, `${C[g.c]} · `, link(g.page, 'Open the official page ↗'))), make('div', { className: 'who' }, tagOf(g), make('span', { className: 'hint' }, ...whenOf(g))));
    card.append(top_);
    if (g.years) {
      const known = V.yearsOf(P, g), next = String(+known.at(-1) + 1), all = [...known, ...(g.how === 'auto' || g.after ? [] : [next])], s = make('select', { onchange: () => { year[g.id] = s.value; again('select'); } }, ...all.map((x) => make('option', { value: x, textContent: known.includes(x) ? x : `Add ${x}`, selected: x === y })));
      card.append(make('label', { className: 'yr' }, 'Year ', s));
    }
    if (g.ask) card.append(make('p', { className: 'asknote', textContent: g.ask }));
    if (!g.v.length) card.append(make('p', { className: 'asknote', textContent: 'This topic has only words, no numbers.' }));
    else if (!small) card.append(button(`Show ${g.v.length} numbers`, () => { open_.add(g.id); again('input,td button'); }));
    else card.append(boxes(g, again));
    const foot = make('div', { className: 'topicfoot' }), press = (cls, text, mine, other) => { const on = mine.has(g.id), b = button(on ? '✓ ' + text : text, () => { on ? mine.delete(g.id) : (mine.add(g.id), other.delete(g.id)); again('.' + cls); }, cls, `${g.n}: ${text.toLowerCase()}`); b.setAttribute('aria-pressed', on); foot.append(b); };
    if (small && (g.how === 'hand' || g.how === 'code') && !isNew(g)) press('right', 'All correct', draft.ok, draft.changed);
    if (g.learn) press('changed', 'The words need a rewrite', draft.changed, draft.ok);
    if (g.how === 'code' || g.changed) foot.append(copyFor(g));
    if (foot.children.length) card.append(foot);
    card.append(make('details', { className: 'uses' }, make('summary', { textContent: 'Pages that change with it' }), make('p', {}, ...usedIn(g))));
    return card;
  }
  function boxes(g, again) {
    return make('table', { className: 'grid nums' }, make('thead', {}, make('tr', {}, ...['Number', 'On your site now', g.how === 'auto' ? '' : 'New number'].map((textContent) => make('th', { textContent })))), make('tbody', {}, ...g.v.map((v) => row(g, v, again))));
  }
  function row(g, v, again) {
    const p = pathOf(g, v), now = nowOf(g, v), tr = make('tr', { className: draft.set.has(p) ? 'edited' : '' }), put = make('td');
    put.dataset.l = 'New number';
    const old = make('span', { textContent: V.text(v, now) }), hint = make('span', { className: 'hint', id: 'h-' + p }); hint.setAttribute('role', 'status');
    if (g.how === 'auto') put.append(make('span', { className: 'fine', textContent: 'Updates by itself' }));
    else if (['bands', 'pay', 'days'].includes(v.k)) {
      const again_ = () => again(`[aria-label="Change ${v.n}"]`);
      put.append(button('Change', () => listBox(g, v, again_), '', `Change ${v.n}`));
      if (draft.set.has(p)) put.append(button('Undo', () => { draft.set.delete(p); again_(); }, '', `Undo ${v.n}`), make('strong', { className: 'hint', textContent: V.text(v, draft.set.get(p)) }));
    } else {
      const i = make('input', { inputMode: 'decimal', autocomplete: 'off', value: draft.set.has(p) ? draft.set.get(p) : '', placeholder: isNew(g) ? 'Needed' : 'Same' }); i.setAttribute('aria-label', `${v.n}, new number`); i.setAttribute('aria-describedby', hint.id);
      const say = () => {
        const t = i.value.trim(), n = plain(t), bad = !t ? '' : Number.isNaN(n) ? 'Type a plain number' : V.wrong({ ...v, p }, n, now), same = t && !bad && n === now && !isNew(g);
        if (!t || bad || same) draft.set.delete(p); else draft.set.set(p, n);
        i.setAttribute('aria-invalid', !!bad); hint.className = 'hint' + (bad ? ' bad' : ''); hint.textContent = bad || (same ? 'Same as now' : t ? V.text(v, n) : ''); tr.className = draft.set.has(p) ? 'edited' : ''; bar();
      };
      // Enter goes to the next box, as in a spreadsheet.
      i.onkeydown = (e) => { if (e.key === 'Enter') { const all = [...document.querySelectorAll('.grid input')]; all[all.indexOf(i) + (e.shiftKey ? -1 : 1)]?.focus(); } };
      i.oninput = say; put.append(i, hint); if (draft.set.has(p)) hint.textContent = V.text(v, draft.set.get(p));
    }
    tr.append(cell('Number', v.n), cell('On your site now', isNew(g) ? make('span', { className: 'fine', textContent: `${V.yearsOf(P, g).at(-1)}: ${old.textContent}` }) : old), put);
    return tr;
  }

  // A small table for values that are lists: tax bands, state insurance and holidays.
  function listBox(g, v, done) {
    const p = pathOf(g, v), had = draft.set.get(p) ?? JSON.parse(JSON.stringify(nowOf(g, v) ?? [])), lines = make('div', { className: 'listrows' }), err = make('p', { className: 'bad' }); err.setAttribute('role', 'alert');
    const input = (value, name, type = 'decimal') => { const i = make('input', { value: value ?? '', inputMode: type, autocomplete: 'off' }); i.setAttribute('aria-label', name); return i; };
    const HEAD = { bands: ['Income or price up to', 'Rate %'], pay: ['What it is for', '% of pay', 'Pay limit'] }[v.k];
    const add = (r = []) => { const n = lines.children.length + 1, li = make('div', { className: 'listrow' }, ...(v.k === 'bands' ? [input(r[0] ?? (r.length ? 'no limit' : ''), `Line ${n}: up to`, 'text'), input(r[1], `Line ${n}: rate`)] : [input(r[0], `Line ${n}: what it is for`, 'text'), input(r[1], `Line ${n}: percent`), input(r[2] === 'ss' ? 'ss' : r[2] || (r.length ? 'no limit' : ''), `Line ${n}: limit`, 'text')]), button('Remove', () => li.remove(), '', `Remove line ${n}`)); lines.append(li); return li; };
    const area = v.k === 'days' && make('textarea', { value: isNew(g) && !draft.set.has(p) ? '' : had.map((d) => `${d[0]} ${d[1]}`).join('\n'), placeholder: `${yearOf(g)}-01-26 Republic Day` }); if (area) area.setAttribute('aria-label', 'One holiday on each line'); else had.forEach(add);
    const limit = (t) => (/^(no limit|none|)$/i.test(t.trim()) ? null : plain(t));
    const form = make('form', {}, make('h2', { textContent: `${g.n}: ${v.n}${g.years ? ' ' + yearOf(g) : ''}` }), make('p', {}, link(g.page, 'Open the official page')),
      ...(area ? [make('p', { className: 'hint', textContent: 'One weekday holiday on each line: the date, then its name.' }), area] : [make('p', { className: 'hint', textContent: v.k === 'pay' ? 'For the limit, type ss for the Social Security limit, or “no limit”.' : 'From low to high. The last line has “no limit”.' }), make('div', { className: 'listrow listhead' }, ...HEAD.map((textContent) => make('span', { textContent }))), lines, button('Add a line', () => add().querySelector('input').focus())]),
      err, make('div', { className: 'go' }, make('button', { className: 'b main', textContent: 'Use this' }), close()));
    const box = dialog(form, done);
    form.onsubmit = (e) => {
      e.preventDefault();
      const x = area ? area.value.split('\n').map((l) => l.trim()).filter(Boolean).map((l) => { const m = l.match(/^(\S+)\s+(.+)$/); return m ? [m[1], m[2]] : [l, '']; }) : [...lines.children].map((l) => { const c = [...l.querySelectorAll('input')].map((i) => i.value); return v.k === 'bands' ? [limit(c[0]), plain(c[1])] : [c[0].trim().toLowerCase(), plain(c[1]), /^ss$/i.test(c[2].trim()) ? 'ss' : limit(c[2]) ?? 0]; });
      err.textContent = V.wrong({ ...v, p }, x, nowOf(g, v)); if (err.textContent) return;
      if (JSON.stringify(x) === JSON.stringify(nowOf(g, v)) && !isNew(g)) draft.set.delete(p); else draft.set.set(p, x);
      box.close(); bar();
    };
  }

  /* ---------- pages ---------- */
  const hits = (t) => find.toLowerCase().split(/\s+/).every((w) => t.toLowerCase().includes(w));
  const pick = (items, now, set, name) => { const d = make('div', { className: 'pick' }, ...items.map(([id, t]) => { const b = make('button', { type: 'button', textContent: t, onclick: () => { set(id); draw(); $(`.pick[aria-label="${name}"] [aria-pressed=true]`)?.focus(); } }); b.setAttribute('aria-pressed', id === now); return b; })); d.setAttribute('role', 'group'); d.setAttribute('aria-label', name); return d; };

  const TABS = [['home', 'To do'], ['numbers', 'Update a number'], ['next', 'Calendar'], ['pages', 'Pages'], ['past', 'History'], ['jobs', 'Automatic jobs'], ['help', 'Help']];
  const late = (g) => V.isDue(P, g) && !draft.ok.has(g.id);
  // Every place in the panel is kept in the browser's history, so Back and Forward work as on any site.
  const put = (s) => { walk = null; tab = s.tab; country = s.country; how = s.how; find = s.find; sel = s.sel; draw(); scrollTo(0, 0); };
  const now_ = () => ({ tab, country, how, find, sel });
  const go = (to, more = {}) => { history.replaceState(now_(), ''); put({ tab: to, country: to === 'numbers' ? home_ : 'all', how: '', find: '', sel: null, ...more }); history.pushState(now_(), ''); $('#panel h1')?.focus(); };
  addEventListener('popstate', (e) => { if (D && e.state) put(e.state); });
  const pending = () => draft.set.size + draft.ok.size + draft.changed.size;
  function draw() {
    edited = null;
    if (!D) { panel.replaceChildren(make('h1', { textContent: 'Admin' }), make('p', { className: 'bad', textContent: 'The list did not load. Reload this page to try again.' })); return; }
    const n = todo(), view = make('div', { id: 'view' });
    $('#tabs').hidden = false; $('#tabs').replaceChildren(...TABS.map(([id, t]) => { const b = make('button', { type: 'button', onclick: () => go(id) }, t); if (id === 'home' && n) b.append(make('span', { className: 'count', textContent: n })); if (id === tab) b.setAttribute('aria-current', 'page'); return b; }));
    panel.replaceChildren(make('h1', { tabIndex: -1, textContent: walk ? 'Checks' : TABS.find(([id]) => id === tab)[1] }), view);
    if (walk) guide(view); else if (sel) detail(view); else ({ home, numbers, next, pages, past, jobs: jobsTab, help })[tab](view); bar();
  }
  // The number of lines in “To do”.
  const todo = () => { const l = G.filter(late); return broken().length + news().length + new Set(l.filter((g) => !g.changed).map((g) => g.c)).size + l.filter((g) => g.changed).length; };
  const lead = (t) => make('p', { className: 'lead', textContent: t });

  // A message that the owner can send to Claude, when the words or the code must change.
  function copyFor(g) {
    const u = D.used.used[g.id]?.l || [], names = u.map((id) => D.used.names['learn-' + g.c]?.[id] || id).join('; ');
    const t = g.how === 'code' ? `Friendly Penny, ${C[g.c]}: please check “${g.n}” and change the calculator if the rule changed. ${g.ask || ''} Official page: ${g.page}` : `Friendly Penny, ${C[g.c]}: a rule changed for “${g.n}”. Please check these Learn pages and rewrite what is no longer right: ${names}. Official page: ${g.page}`;
    return copy(t, g.n);
  }
  const checks = () => G.filter((g) => (g.how === 'hand' || g.how === 'code') && V.nextCheck(g)), broken = () => (jobs || []).filter((j) => j.last?.conclusion === 'failure' || /disabled/.test(j.state));
  const byCountry = (l) => Object.keys(FLAG).flatMap((c) => l.filter((g) => g.c === c));
  const changes = (f) => Object.entries(f.set).slice(0, 4).map(([p, x]) => { const w = where(p); return make('span', { className: 'change' }, `${w.v.n}${w.y ? ' ' + w.y : ''}: ${V.text(w.v, V.value(P, w.v.p, w.y))} → `, make('strong', { textContent: V.text(w.v, x) })); }).concat(Object.keys(f.set).length > 4 ? [make('span', { className: 'change', textContent: `and ${Object.keys(f.set).length - 4} more` })] : []);
  const asDraft = (f) => ({ set: new Map(Object.entries(f.set)), ok: new Set(), changed: new Set() });

  /* ---------- to do: the work of today, one line and one button each ---------- */
  function home(view) {
    const due = byCountry(G.filter(late)), work = due.filter((g) => !g.changed), words = due.filter((g) => g.changed), fresh = news(), easy = work.filter(ready);
    const first = checks().map(V.nextCheck).filter((d) => d > new Date()).sort((a, b) => a - b)[0], then = checks().filter((g) => first && +V.nextCheck(g) === +first);
    const line = make('h2', { className: 'big' }), list_ = make('div', { className: 'todo' }), health = make('p', { className: 'health' }); health.setAttribute('role', 'status');
    const item = (kind_, cls, title, text, ...act) => make('div', { className: 'item' }, make('span', { className: 'kind ' + cls, textContent: kind_ }), make('div', {}, make('strong', { textContent: title }), ...[text].flat().map((x) => (typeof x === 'string' ? make('p', { textContent: x }) : x))), make('div', { className: 'act' }, ...act));
    const names = (l) => make('details', {}, make('summary', { textContent: 'See the list' }), make('ul', {}, ...l.map((g) => make('li', { textContent: g.n + (V.newYear(P, g) ? `: add ${V.newYear(P, g)}` : '') }))));
    const items = () => [
      ...broken().map((j) => item(/disabled/.test(j.state) ? 'Paused' : 'Failed', 'red', JOBS[j.f][0], 'This automatic job needs a look. Your site keeps its last good numbers.', button('Open the job', () => go('jobs'), 'main'))),
      ...fresh.map((f) => { const g = G.find((x) => x.id === f.g); return item('Approve', 'blue', `${FLAG[g.c]}: ${g.n}`, ['GitHub found a new number on the official page.', ...changes(f), make('p', {}, link(f.page, 'Open the official page ↗'))], button('Put it live', () => review(asDraft(f)), 'main', `Put it live: ${g.n}`)); }),
      ...Object.keys(FLAG).map((c) => [c, work.filter((g) => g.c === c)]).filter(([, l]) => l.length).map(([c, l]) => item('Check', 'amber', `${FLAG[c]}: ${plural(l.length, 'topic')} to check`, ['Compare our numbers with the official pages. You see one topic at a time.', names(l)], button(l.length > 1 ? `Start ${l.length} checks` : 'Start the check', () => begin(l), 'main', `${FLAG[c]}: start ${plural(l.length, 'check')}`))),
      ...words.map((g) => item('Rewrite', 'red', `${FLAG[g.c]}: ${g.n}`, 'You said that a rule changed. Send this to Claude, then mark it as correct.', copyFor(g), button('Open it', () => go('numbers', { country: g.c, sel: { topic: g.id } }), '', `Open it: ${g.n}`))),
    ];
    const fill = () => {
      const l = items(); line.className = 'big ' + (l.length ? '' : 'good'); line.textContent = l.length ? plural(l.length, 'thing to do', 'things to do') : '✓ Nothing to do today';
      list_.replaceChildren(...l, ...(easy.length ? [make('p', {}, button(`Mark ${easy.length} as correct`, () => { for (const g of easy) draft.ok.add(g.id); review(draft); }), ` GitHub found the numbers of ${plural(easy.length, 'topic')} on the official pages, so you can mark them together.`)] : []));
    };
    fill();
    const next_ = !work.length && then.length ? [make('p', { className: 'nextday' }, 'Your next check day is ', make('strong', { textContent: day(first) }), `: ${FLAG[then[0].c]}, ${plural(then.length, 'topic')}. `, button('Do it early', () => begin(then), 'plain'))] : [];
    const i = make('input', { type: 'search', placeholder: 'For example: PPF, salary calculator, TFSA' }), f = make('form', { className: 'findbox' }, make('label', { htmlFor: 'want', textContent: 'Want to change a number? Type its name, or the name of a tool or guide' }), make('div', {}, i, make('button', { className: 'b main', textContent: 'Find' }))); i.id = 'want'; f.setAttribute('role', 'search');
    f.onsubmit = (e) => { e.preventDefault(); if (i.value.trim()) go('numbers', { country: 'all', find: i.value.trim() }); };
    // Who does the work, in three boxes.
    const count = (...h) => G.filter((g) => h.includes(g.how)).reduce((n, g) => n + g.v.length, 0), who = (n, t, text, h) => { const b = make('button', { type: 'button', className: 'tile', onclick: () => go('numbers', { country: 'all', how: 'all:' + h }) }, make('strong', { textContent: n.toLocaleString('en-US') }), make('span', { className: 'name', textContent: t }), make('span', { textContent: text })); return b; };
    const near = Ev.coming(G, V.nextCheck).slice(0, 5), past_ = D.history.slice(0, 5);
    view.append(make('div', { className: 'today' }, line, ...next_, health), list_, f,
      make('h2', { textContent: 'Who keeps the numbers right' }), make('div', { className: 'tiles' }, who(count('auto'), 'By itself', 'GitHub reads the official page and updates your site.', 'auto'), who(count('watch'), 'You approve', 'GitHub finds the new number. It waits here for one press.', 'watch'), who(count('hand', 'code'), 'You check', 'On a check day, you compare them with the official page.', 'hand')),
      make('div', { className: 'pair' },
        make('section', {}, make('h2', { textContent: 'Coming next' }), make('ul', { className: 'plainlist' }, ...near.map((e) => make('li', {}, make('strong', { textContent: (e.near ? 'About ' : '') + day(e.d) }), ` ${FLAG[e.c]}: ${e.n}${e.n === 'Regular check' ? `, ${plural(e.g.length, 'topic')}` : ''}`))), button('Open the calendar', () => go('next'), 'plain')),
        make('section', {}, make('h2', { textContent: 'Changed lately' }), past_.length ? make('ul', { className: 'plainlist' }, ...past_.map((h) => make('li', {}, make('strong', { textContent: day(h.d) }), ` ${FLAG[h.c]}: ${h.n}, ${h.was} → ${h.now}`))) : fine('No number has changed yet.'), button('Open the history', () => go('past'), 'plain'))));
    health.textContent = 'Looking at the automatic jobs…';
    loadJobs().then(() => {
      if (!line.isConnected) return;
      const n = todo(), menu = $('#tabs button'), last = (jobs || []).filter((j) => /^update-/.test(j.f) && j.last).map((j) => j.last.updated_at).sort().at(-1); fill(); $('.count', menu)?.remove(); if (n) menu.append(make('span', { className: 'count', textContent: n }));
      health.textContent = !jobs ? 'GitHub did not answer, so I cannot tell if the automatic jobs work.' : broken().length ? 'An automatic job needs a look.' : last ? `Automatic jobs are working. Last run: ${time(last)}.` : 'Automatic jobs are on.';
    });
  }

  /* ---------- one check at a time ---------- */
  const begin = (l) => { l = byCountry(l); walk = { ids: l.map((g) => g.id), i: 0, skipped: new Set() }; draw(); scrollTo(0, 0); };
  function guide(view) {
    const { ids, i, skipped } = walk, step = (to) => { walk.i = to; draw(); scrollTo(0, 0); $('#panel h2')?.focus(); }, stop = button('Stop', () => { walk = null; draw(); });
    const head = (t) => { const h = make('h2', { className: 'big', textContent: t, tabIndex: -1 }); return h; };
    if (i >= ids.length) {
      const n = pending(), part = [draft.ok.size && `${draft.ok.size} correct`, draft.set.size && plural(draft.set.size, 'new number'), draft.changed.size && `${draft.changed.size} for a rewrite`, skipped.size && `${skipped.size} skipped`].filter(Boolean).join(', ');
      view.append(make('div', { className: 'guide' }, head(n ? 'All done. Save it now' : 'Nothing to save'), make('p', { textContent: part ? part[0].toUpperCase() + part.slice(1) + '.' : '' }), make('div', { className: 'go' }, ...(n ? [button('Review and save', () => review(draft), 'main')] : []), button('Back', () => step(ids.length - 1)), stop))); return;
    }
    const g = G.find((x) => x.id === ids[i]), body = make('div', { className: 'guide' }), typed = () => g.v.some((v) => draft.set.has(pathOf(g, v)));
    const bar_ = make('progress', { max: ids.length, value: i }); bar_.setAttribute('aria-label', 'Checks finished');
    const next = () => step(i + 1), same = button('', () => { if (!typed()) { draft.ok.add(g.id); draft.changed.delete(g.id); } skipped.delete(g.id); next(); }, 'main');
    const rule = button('The words need a rewrite', () => { draft.changed.add(g.id); draft.ok.delete(g.id); skipped.delete(g.id); next(); }), skip = button('Skip', () => { draft.ok.delete(g.id); draft.changed.delete(g.id); skipped.add(g.id); next(); });
    const values_ = () => {
      const t = make('table', { className: 'grid plain compare' }, make('thead', {}, make('tr', {}, ...['Number', 'On your site now', 'New number, only if different'].map((textContent) => make('th', { textContent }))))), b = make('tbody'); t.append(b);
      for (const v of g.v) b.append(row(g, v, () => draw())); return t;
    };
    const years = g.years ? [make('p', { textContent: isNew(g) ? `The year ${yearOf(g)} is missing. Fill in every number. If it is not published yet, press “Skip”.` : `These are the numbers for ${yearOf(g)}.` })] : [];
    body.append(make('p', { className: 'soft', textContent: `Check ${i + 1} of ${ids.length}` }), bar_, head(`${C[g.c]}: ${g.n}`),
      make('h3', { textContent: '1. Open the official page' }), ...metLine(g).map((x) => { const p = make('p', { className: x.className.replace('hint', '') }); p.textContent = met(g) ? `GitHub found all these numbers there on ${day(met(g))}. Look only for a new year or a new rule.` : 'GitHub could not find all these numbers by itself, so please compare them.'; return p; }), make('p', {}, Object.assign(link(g.page, 'Open the official page ↗'), { className: 'b' })), ...(g.ask ? [make('p', { textContent: g.ask })] : []),
      make('h3', { textContent: g.v.length ? '2. Compare the numbers' : '2. Compare the words' }), ...years, g.v.length ? values_() : make('p', { textContent: g.how === 'code' ? 'This rule is written in the calculator.' : 'Open the pages below and see if they still say what the official page says.' }), make('p', { className: 'soft' }, 'Used in: ', ...usedIn(g)),
      make('h3', { textContent: '3. Choose what you found' }), make('div', { className: 'go' }, same, ...(g.learn ? [rule] : []), ...(g.how === 'code' || g.changed ? [copyFor(g)] : []), skip, ...(i ? [button('Back', () => step(i - 1))] : []), stop));
    edited = () => { const t = typed(); same.textContent = t ? 'Use the new number' : g.changed ? 'The words are right now' : 'All correct'; same.disabled = !t && isNew(g); }; edited();
    if (g.learn) body.querySelectorAll('.soft details').forEach((d) => { d.open = true; });
    // The year box of the grid is not here, so an old year can only be changed in “Update a number”.
    view.append(body);
  }

  const only = (g) => country === 'all' || g.c === country;
  const countries = (all = true) => pick([...(all ? [['all', 'All']] : []), ...Object.entries(FLAG)], country, (c) => { country = c; if (c !== 'all') home_ = c; }, 'Country');

  /* ---------- update a number: choose a country, then a tool, a guide or one number ---------- */
  let shown = 60;
  const mineOf = (x) => G.filter((g) => x.g.includes(g.id)), WAY = { any: () => true, auto: (g) => g.how === 'auto', watch: (g) => g.how === 'watch', hand: (g) => g.how === 'hand' || g.how === 'code', eye: (g) => g.how !== 'auto' && g.v.length && !met(g) };
  const dueOf = (l) => { if (l.some(late)) return make('strong', { className: 'bad', textContent: 'Now' }); const d = l.filter((g) => checks().includes(g)).map(V.nextCheck).sort((a, b) => a - b)[0]; return d ? day(d) : 'Not needed'; };
  const tools = (l) => table(['Page', 'Numbers', 'Next check', ''], l.map((x) => { const m = mineOf(x), n = m.reduce((s, g) => s + g.v.length, 0); return [[make('strong', { textContent: x.name }), ...(country === 'all' ? [make('span', { className: 'hint', textContent: `${FLAG[x.c]}, ${x.kind === 'Tool' ? 'tool' : 'guide'}` })] : [])], n ? String(n) : 'Only words', dueOf(m), button('Open', () => go('numbers', { country, sel: { page: x.at } }), '', `Open the numbers of ${x.name}`)]; }));
  const lines = (l) => table(['Number', 'On your site now', 'Who updates it', 'Next check', ''], l.map(({ g, v }) => { const y = g.years ? V.yearsOf(P, g).at(-1) : ''; return [[make('strong', { textContent: v.n }), make('span', { className: 'hint', textContent: `${country === 'all' ? FLAG[g.c] + ': ' : ''}${g.n}${y ? ', ' + y : ''}` })], V.text(v, V.value(P, v.p, y)), tagOf(g), g.how === 'auto' ? 'Not needed' : dueOf([g]), button(g.how === 'auto' ? 'Open' : 'Change', () => go('numbers', { country, sel: { topic: g.id } }), '', `${g.how === 'auto' ? 'Open' : 'Change'}: ${FLAG[g.c]}, ${g.n}, ${v.n}`)]; }));
  function numbers(view) {
    const [see, way = 'any'] = (how || 'tool').split(':'), box = make('div', { id: 'rows' });
    const pages_ = (k) => (urls || []).filter((x) => x.kind === k && only(x) && x.g.length).sort((a, b) => mineOf(b).some(late) - mineOf(a).some(late) || a.name.localeCompare(b.name));
    const every = G.filter(only).flatMap((g) => g.v.map((v) => ({ g, v })));
    const cut = (l, draw_, none) => (l.length ? [draw_(l.slice(0, shown)), ...(l.length > shown ? [make('p', {}, button(`Show all ${l.length}`, () => { shown = Infinity; show(); }))] : [])] : [fine(none)]);
    const show = () => {
      if (find) {
        const t = [...pages_('Tool'), ...pages_('Learn page')].filter((x) => hits(x.name)), n = every.filter(({ g, v }) => hits(`${v.n} ${g.n} ${g.s}`));
        box.replaceChildren(...(t.length + n.length ? [...(n.length ? [make('h2', { textContent: `Numbers (${n.length})` }), ...cut(n, lines)] : []), ...(t.length ? [make('h2', { textContent: `Tools and guides (${t.length})` }), ...cut(t, tools)] : [])] : [fine(`Nothing matches “${find}”${country === 'all' ? '' : ` in ${FLAG[country]}. Try “All”`}. A tool that uses no official number is not listed.`)])); return;
      }
      if (see === 'all') { const l = every.filter((x) => WAY[way](x.g)); box.replaceChildren(pick([['any', 'All'], ['auto', 'By itself'], ['watch', 'You approve'], ['hand', 'You check'], ['eye', 'Not found by GitHub']], way, (w) => { how = 'all:' + w; shown = 60; }, 'Who updates it'), fine(`${plural(l.length, 'number')}${way === 'eye' ? '. GitHub could not find these on the official pages by itself, so compare them by eye.' : ''}`), ...cut(l, lines, 'Nothing here.')); return; }
      const k = see === 'tool' ? 'Tool' : 'Learn page', l = pages_(k), rest = (urls || []).filter((x) => x.kind === k && only(x)).length - l.length;
      box.replaceChildren(...cut(l, tools, 'The list of pages did not load. Reload to try again.'), ...(rest ? [fine(`${plural(rest, 'other ' + (see === 'tool' ? 'tool uses' : 'guide uses'), 'other ' + (see === 'tool' ? 'tools use' : 'guides use'))} no official number, so there is nothing to update.`)] : []));
    };
    const i = make('input', { type: 'search', value: find, placeholder: 'Find a number, a tool or a guide' }); i.setAttribute('aria-label', 'Find a number, a tool or a guide'); i.oninput = () => { find = i.value.trim(); shown = 60; show(); };
    view.append(lead('Open a tool or a guide, type the new number and save. Every page that uses the number changes with it.'), make('div', { className: 'tools' }, countries(), i), make('div', { className: 'tools' }, pick([['tool', 'By tool'], ['guide', 'By Learn guide'], ['all', 'Every number']], see, (h) => { how = h; find = ''; shown = 60; }, 'List')), box); show();
  }
  // One tool, one guide or one topic, with all its numbers. Pages opens the same screen.
  function detail(view) {
    const back = button(tab === 'pages' ? '← All pages' : '← Back to the list', () => go(tab, { country, how }), 'plain');
    if (sel.topic) { const g = G.find((x) => x.id === sel.topic); view.append(back, grid([g])); return; }
    const x = urls.find((u) => u.at === sel.page), u = BASE + x.at, l = mineOf(x), copied = make('span', { className: 'good' }); copied.setAttribute('role', 'status');
    view.append(back, make('h2', { className: 'big', textContent: x.name }), make('p', { className: 'links' }, link(u, 'Open the page ↗'), link('https://www.google.com/search?q=' + encodeURIComponent('site:' + u), 'Is it in Google? ↗'), button('Copy the link', async () => { try { await navigator.clipboard.writeText(u); copied.textContent = 'Copied'; } catch { copied.textContent = u; } }, 'plain'), copied));
    if (l.length) view.append(lead(l.every((g) => g.how === 'auto') ? 'These numbers update by themselves.' : 'Type a new number in a box, then press “Review and save” at the bottom. Leave the other boxes empty.'), grid(byDue(l))); else view.append(fine('This page uses no official number, so there is nothing to update.'));
  }
  const byDue = (l) => [...l].sort((a, b) => late(b) - late(a) || (a.how === 'auto') - (b.how === 'auto'));

  // The pages that an event or a planned change touches.
  function affects(l) {
    const N = D.used.names, t = new Map(), a = new Map();
    for (const g of l) { const u = D.used.used[g.id] || { t: g.t || [], l: [] }; for (const id of u.t) t.set(id, [`../${g.c}/${id}/`, N[g.c][id] || id]); for (const id of u.l) a.set(id, [`../learn/${g.c === 'in' ? 'india' : g.c}/${id}/`, N['learn-' + g.c]?.[id] || id]); }
    const part = (m, one) => (m.size ? [make('details', {}, make('summary', { textContent: plural(m.size, one) }), make('span', { className: 'used' }, ...[...m.values()].flatMap(([h, x], i) => (i ? [', ', link(h, x)] : [link(h, x)]))))] : []);
    const out = [...part(t, 'tool'), ...part(a, 'guide')]; return out.length ? out : ['Rates page only'];
  }
  /* ---------- calendar: month by month, what happens and what the owner does ---------- */
  function next(view) {
    const list = Ev.coming(G, V.nextCheck).filter(only), when = (e) => { const n = Math.ceil((e.d - new Date()) / 864e5); return [make('strong', { textContent: (e.near ? 'About ' : '') + day(e.d) }), make('span', { className: 'hint', textContent: n < 0 ? (e.near ? 'Any day now' : 'Check now') : n < 1 ? 'Today' : n === 1 ? 'Tomorrow' : n < 60 ? `In ${n} days` : `In ${Math.round(n / 30.4)} months` })]; };
    view.append(lead('Dates when an official number may change. “About” means that the exact day is not fixed. You do not need to remember them: they show in “To do” when it is time.'), make('div', { className: 'tools' }, countries()));
    const mine = D.planned.map((x) => ({ x, l: Object.entries(x.set).map(([p, v]) => ({ ...where(p), x: v })).filter((w) => w.g && only(w.g)) })).filter((p) => p.l.length);
    if (mine.length) view.append(make('h2', { textContent: 'Changes you planned' }), table(['Starts', 'What', 'New number', 'Pages', ''], mine.map(({ x, l }) => [day(x.from), l.map((w) => make('span', { className: 'change', textContent: label(w) })), l.map((w) => make('span', { className: 'change', textContent: V.text(w.v, w.x) })), affects([...new Set(l.map((w) => w.g))]), x.id ? button('Cancel', () => review({ cancel: x }), '', `Cancel the change on ${day(x.from)}`) : make('span', { className: 'fine', textContent: 'Saved. Reload in a few minutes to cancel it.' })])));
    const job = (e) => { const l = e.g.filter((g) => checks().includes(g)), names = (m) => make('details', {}, make('summary', { textContent: 'See the topics' }), make('ul', {}, ...m.map((g) => make('li', { textContent: g.n })))); return [l.length ? `Check ${plural(l.length, 'topic')}` : e.g.every((g) => g.how === 'auto') ? 'Nothing. It updates by itself' : 'Approve the new number when GitHub finds it', names(e.g)]; };
    const months = new Map(); for (const e of list) { const k = e.d.toLocaleDateString('en-GB', { month: 'long', year: 'numeric', timeZone: 'UTC' }); months.set(k, [...(months.get(k) || []), e]); }
    for (const [m, l] of months) { const t = table(['Date', 'Country', 'What happens', 'What you do', 'Pages', ''], l.map((e) => { const c = e.g.filter((g) => checks().includes(g)); return [when(e), FLAG[e.c], make('strong', { textContent: e.n }), job(e), affects(e.g), c.length ? button('Check early', () => begin(c), '', `Check early: ${FLAG[e.c]}, ${e.n}, ${day(e.d)}`) : '']; })); t.classList.add('cal'); view.append(make('h2', { textContent: m }), t); }
  }

  // Every page of the site. Choosing one shows the numbers behind it, so a mistake that somebody reports is quick to correct.
  const BASE = new URL('../', location.href).href;
  async function sitemap() {
    if (urls) return urls;
    const t = await fetch('../sitemap.xml', { cache: 'no-store' }).then((r) => { if (!r.ok) throw new Error(); return r.text(); });
    return (urls = [...t.matchAll(/<loc>https:\/\/[^/]+\/(?:EquityEssentials\/)?([^<]*)<\/loc>/g)].map(([, at]) => {
      const w = at.split('/').filter(Boolean), topic = w[0] === 'learn', c = topic ? (w[1] === 'india' ? 'in' : w[1]) : w[0], id = topic ? w[2] : w[1], N = D.used.names, state = at.startsWith('us/take-home/') && w[2];
      const words = (s) => s[0].toUpperCase() + s.slice(1).replace(/-/g, ' '), name = topic ? (id ? N['learn-' + c]?.[id] || words(id) : c ? `Learn ${FLAG[c]}` : 'Learn') : state ? `Paycheck: ${words(state)}` : id ? N[c]?.[id] || words(id) : FLAG[c] ? `${FLAG[c]} home page` : words(w[0] || 'home');
      return { at, c: FLAG[c] ? c : '', name, kind: topic && id ? 'Learn page' : state ? 'State page' : N[c]?.[id] ? 'Tool' : 'Other', g: id ? G.filter((g) => { const u = D.used.used[g.id]; return g.c === c && ((topic ? u?.l : u?.t)?.includes(id) || (state && ['us-state-tax', 'us-state-pay'].includes(g.id))); }).map((g) => g.id) : [] };
    }));
  }
  function pages(view) {
    const box = make('div', { id: 'rows' }, fine('Loading…'));
    const i = make('input', { type: 'search', value: find, placeholder: 'Find a page, for example gratuity' }), all = button('Check every page', () => checkSite(box, all), 'main'); i.setAttribute('aria-label', 'Find a page');
    view.append(make('div', { className: 'tools' }, countries(), all, i), box);
    const show = () => {
      const w = find.toLowerCase().split(/\s+/).filter(Boolean), l = urls.filter((x) => (country === 'all' || x.c === country) && w.every((s) => (x.name + ' ' + x.at).toLowerCase().includes(s)));
      box.replaceChildren(make('p', { className: 'fine', textContent: `${plural(l.length, 'page')}${l.length > 60 ? '. The first 60 are shown.' : ''}` }), l.length ? table(['Page', 'Country', 'Kind', 'Numbers behind it', ''], l.slice(0, 60).map((x) => [link(BASE + x.at, x.name), FLAG[x.c] || 'All', x.kind, x.g.length ? mineOf(x).slice(0, 3).map((g) => g.n).join(', ') + (x.g.length > 3 ? ` and ${x.g.length - 3} more` : '') : '–', x.g.length ? button('See the numbers', () => go('pages', { country, sel: { page: x.at } }), '', `See the numbers: ${x.name}`) : ''])) : fine('Nothing matches.'));
    };
    i.oninput = () => { find = i.value.trim(); if (urls) show(); };
    sitemap().then(() => { if (box.isConnected) show(); }, () => box.replaceChildren(make('p', { className: 'bad', textContent: 'The list of pages did not load. Reload to try again.' })));
  }
  // Opens every page in the background and lists what a visitor or Google would find wrong.
  async function checkSite(box, start) {
    start.disabled = true; const say = make('p', { textContent: 'Starting…' }), bad = [], titles = new Map(), links = new Map(); say.setAttribute('role', 'status'); box.replaceChildren(say);
    const get = async (u) => { for (let n = 0; ; n++) try { const r = await fetch(u, { cache: 'no-store' }); if (r.status < 500 || n) return r; } catch (e) { if (n) throw e; } };
    const each = async (l, work) => { let n = 0; await Promise.all(Array.from({ length: 8 }, async () => { while (n < l.length && box.isConnected) await work(l[n++], n); })); };
    try { await sitemap(); } catch { say.textContent = 'The list of pages did not load. Reload to try again.'; start.disabled = false; return; }
    await each(urls, async (x, n) => {
      const u = BASE + x.at, add = (t) => bad.push([x, t]); if (n % 20 === 0) say.textContent = `Checking page ${n} of ${urls.length}…`;
      let r; try { r = await get(u); } catch { add('It did not open'); return; }
      if (!r.ok) { add(`It did not open (${r.status})`); return; }
      const d = new DOMParser().parseFromString(await r.text(), 'text/html'), t = d.title.trim();
      if (!t) add('It has no title'); else if (titles.has(t)) add(`Same title as ${titles.get(t)}`); else titles.set(t, x.name);
      if (!d.querySelector('meta[name=description]')?.content) add('It has no description for Google');
      if (!d.querySelector('h1')) add('It has no heading');
      d.querySelectorAll('script,style').forEach((e) => e.remove()); const odd = d.body.textContent.match(/NaN|undefined|\{\{|\[\[/); if (odd) add(`It shows “${odd[0]}”`);
      for (const a of d.querySelectorAll('a[href]')) { let h; try { h = new URL(a.getAttribute('href'), u); } catch { add('It has a broken link'); continue; } const at = h.origin + h.pathname; if (at.startsWith(BASE) && !links.has(at)) links.set(at, x); }
    });
    const known = new Set(urls.map((x) => BASE + x.at)), rest = [...links].filter(([u]) => !known.has(u));
    await each(rest, async ([u, x]) => { let ok; try { ok = (await get(u)).ok; } catch { ok = false; } if (!ok) bad.push([x, `A link does not work: ${u.slice(BASE.length)}`]); });
    if (!box.isConnected) return;
    start.disabled = false; say.className = bad.length ? 'bad' : 'good'; say.textContent = bad.length ? `${plural(urls.length, 'page')} checked. ${plural(bad.length, 'problem')} found.` : `All ${urls.length} pages work, and so do the links between them.`;
    if (bad.length) box.append(table(['Page', 'Problem'], bad.slice(0, 100).map(([x, t]) => [link(BASE + x.at, x.name), t])));
  }

  // One time line: every changed value and every run on GitHub.
  const WHO = { you: 'You', auto: 'By itself', planned: 'Planned by you' }, time = (d) => new Date(d).toLocaleString('en-GB', { day: 'numeric', month: 'short', hour: 'numeric', minute: '2-digit' });
  const state = (r) => { const [t, cls] = !r ? ['Not run yet', 'soft'] : r.status !== 'completed' ? ['Running now', ''] : { success: ['Worked', 'good'], failure: ['Failed', 'bad'], cancelled: ['Replaced by a newer run', 'soft'] }[r.conclusion] || [r.conclusion, 'soft']; return make('strong', { className: cls, textContent: t }); };
  // Puts an old value back, if nothing changed it again since.
  function undo(h) {
    const w = h.p && where(h.p); if (!w || w.g.how === 'auto' || V.text(w.v, V.get(P, h.p)) !== h.now || h.was === h.now) return '';
    return button('Undo', () => review({ set: new Map([[h.p, h.old]]), ok: new Set(), changed: new Set() }), '', `Undo: ${h.n}`);
  }
  function past(view) {
    const box = make('div', {}, fine('Loading…'));
    const KIND = [['all', 'Everything'], ['value', 'Value changes'], ['run', 'GitHub Actions']];
    view.append(make('div', { className: 'tools' }, pick(KIND, kind, (k) => { kind = k; }, 'Kind')), box);
    const changes = D.history.slice(0, 200).map((h) => ({ d: h.d, k: 'value', row: [day(h.d), 'Value change', `${FLAG[h.c]}: ${h.n}`, [`${h.was} → `, make('strong', { textContent: h.now })], WHO[h.how] || h.how, undo(h)] }));
    const draw_ = (runs, bad) => {
      const l = [...changes, ...runs].filter((x) => kind === 'all' || x.k === kind).sort((a, b) => (a.d < b.d ? 1 : -1)).slice(0, 150);
      box.replaceChildren(...(bad && kind !== 'value' ? [make('p', { className: 'bad', textContent: 'GitHub did not send its list of runs. Reload to try again.' })] : []), l.length ? table(['Date', 'Kind', 'What', 'Result', 'By', ''], l.map((x) => x.row)) : fine('No changes yet. Every change to a value will be listed here.'));
    };
    if (kind === 'value') { draw_([]); return; }
    // The publishing step runs after every change, so it is left out.
    ask(`${API}actions/runs?per_page=100`).then((r) => draw_(r.workflow_runs.filter((x) => JOBS[fileOf(x)] && x.event !== 'dynamic').map((x) => ({ d: x.updated_at, k: 'run', row: [time(x.updated_at), 'GitHub Action', link(x.html_url, JOBS[fileOf(x)][0]), state(x), x.event === 'schedule' ? 'By itself' : 'You', ''] }))), () => draw_([], true));
  }

  /* ---------- GitHub Actions ---------- */
  // file: name, what it does, when it runs, and the answers it needs when it is started here (null: it is started by saving)
  const JOBS = {
    'update-actions.yml': ['Indian market data', 'Gets dividends, bonuses, splits and market data from BSE.', 'Every day, about 8:23 and 18:23 in India', {}],
    'update-world.yml': ['Rates and new values', 'Reads the official UK, US and exchange rate pages. Updates what it can. The rest waits for you in “To do”.', 'Monday to Friday, about 22:07 in India', {}],
    'check-rates.yml': ['Match with official pages', 'Looks for your numbers on the official pages and writes down which ones it found. It never changes a rate. If a number has left its page, it opens a GitHub issue for you.', 'Every Sunday, about 10:53 in India', {}],
    'check-links.yml': ['Official links', 'Opens every official page that the guides and calculators link to. It changes nothing. If a page is gone, it opens a GitHub issue that says which guides use it.', 'On the 9th of each month', {}],
    'planned-values.yml': ['Planned changes', 'Puts your planned changes live on their start date.', '4 times a day', {}],
    'reminder.yml': ['Reminder', 'Opens a GitHub issue with what you should check. Started here, it only shows the list on GitHub.', 'From the 2nd to the 6th of each month, one country a day, and 28 December', { date: V.today('in') }],
    'pages-build-deployment': ['Publish the site', 'Puts every change on the live site.', 'After every change', null],
    'save-values.yml': ['Save from this panel', 'Checks and publishes what you save here.', 'When you press “Put it live”', null],
  };
  const fileOf = (x) => (x.path || '').split('/').pop().split('@')[0];
  // Asked once, and again after something was started or paused.
  let asked;
  const loadJobs = (again) => (asked = !again && asked || (async () => {
    try {
      const { workflows } = await ask(`${API}actions/workflows?per_page=50`);
      jobs = await Promise.all(Object.keys(JOBS).map(async (f) => { const w = workflows.find((x) => fileOf(x) === f); return { f, state: w?.state || 'active', last: w && await lastRun(w.id) }; }));
    } catch { jobs = null; asked = null; }
  })());
  function jobsTab(view) {
    view.append(lead('GitHub runs these by itself. You only come here if “To do” says that a job failed, or if you want fresh data now.'));
    const box = make('div', {}, fine('Loading…')), say = make('p', { id: 'job' }); say.setAttribute('role', 'status'); view.append(box, say);
    const tell = (t, cls = '') => { say.className = cls; say.textContent = t; };
    const show = async (again) => {
      await loadJobs(again); if (!box.isConnected) return;
      if (!jobs) { box.replaceChildren(make('p', { className: 'bad', textContent: 'GitHub did not send the list. Reload to try again.' })); return; }
      box.replaceChildren(table(['Job', 'What it does', 'Runs by itself', 'Last run', 'Control'], jobs.map((j) => {
        const [name, what, when, inputs] = JOBS[j.f], off = /disabled/.test(j.state), busy = (on) => box.querySelectorAll('button').forEach((b) => { b.disabled = on; });
        const run = button('Run now', async () => { busy(true); await send(j.f, inputs, (t, c) => tell(`${name}: ${t}`, c), 'Done.' + (j.f === 'reminder.yml' ? ' Open the last run to read the list.' : ' Reload this page in a few minutes to see what it found.'), 'The last run says why.'); await show(true); }, 'main', `Run now: ${name}`);
        const turn = button(off ? 'Turn on' : 'Pause', async () => { busy(true); try { await ask(`${API}actions/workflows/${j.f}/${off ? 'enable' : 'disable'}`, { method: 'PUT' }); tell(`${name}: ${off ? 'it runs by itself again.' : 'paused. It does not run until you turn it on.'}`, 'good'); } catch { tell(`${name}: GitHub did not accept this. Please try again.`, 'bad'); } await show(true); }, '', `${off ? 'Turn on' : 'Pause'}: ${name}`);
        run.disabled = off;
        return [make('strong', { textContent: name }), what, off ? make('strong', { className: 'bad', textContent: 'Paused' }) : when, [state(j.last), ...(j.last ? [' ', link(j.last.html_url, time(j.last.updated_at))] : [])], inputs ? [run, turn] : 'Starts by itself'];
      })));
      $('table', box).classList.add('jobs');
    };
    show();
  }

  /* ---------- help: how to run the site from here ---------- */
  function help(view) {
    const open = (t, to, more) => button(t, () => go(to, more)), steps = (...l) => make('ol', {}, ...l.map((textContent) => make('li', { textContent })));
    const ask_ = (q, ...a) => make('details', {}, make('summary', { textContent: q }), ...a.map((x) => (typeof x === 'string' ? make('p', { textContent: x }) : x)));
    const part = (t, ...l) => make('section', {}, make('h2', { textContent: t }), ...l);
    view.append(make('div', { className: 'help' },
      part('The only routine you need', steps('Open “To do”. If it says “Nothing to do today”, you are finished.', 'If something is there, press its button and follow the steps.', 'Press “Review and save”, then “Put it live”.'),
        make('p', { textContent: 'You do not need to come every day. When a check is due, GitHub opens a reminder, and emails you if email is on in your GitHub settings. Checks come in the first week of a month: India on the 2nd, the US on the 3rd, the UK on the 4th, Canada on the 5th and Australia on the 6th.' }), open('Open “To do”', 'home')),
      part('How do I…',
        ask_('Change a number in one tool?', steps('Open “Update a number” and pick the country.', 'Find the tool and press “Open”.', 'Type the new number in the box beside the old one.', 'Press “Review and save”, then “Put it live”.'), 'Every other page that uses the same number changes too.', open('Update a number', 'numbers')),
        ask_('Know that my change is live?', 'Stay on the box after you press “Put it live”. It shows three steps: checking, saving and live. It turns green when visitors can see the new number.'),
        ask_('Do a check?', steps('Press “Start” in “To do”.', 'Open the official page.', 'If the numbers are the same, press “All correct”.', 'If one is different, type the new number.', 'If you cannot find it, press “Skip”. It stays on your list.'), open('Open “To do”', 'home')),
        ask_('Approve a number that GitHub found?', 'It waits in “To do” with the old and the new number. Look at the official page, then press “Put it live”.'),
        ask_('Save a change that starts later?', 'Type the number as usual. In the last box, pick the start date. It goes live by itself on that day. You can cancel it in the calendar until then.', open('Open the calendar', 'next')),
        ask_('Add a new tax year?', 'When a year is missing, the check asks for every number of that year. If the government has not published it yet, press “Skip”.'),
        ask_('Handle a rule that changed in words?', steps('Press “The words need a rewrite” and save. Those guides then show visitors a notice.', 'In “To do”, press “Copy a message for Claude” and paste it in your chat.', 'When the words are right again, open it and press “All correct”.')),
        ask_('Undo a mistake?', 'Open History, find the change and press “Undo”.', open('Open History', 'past')),
        ask_('Correct a number that a visitor reported?', 'Open Pages, find the page and press “See the numbers”.', open('Open Pages', 'pages')),
        ask_('Check that the whole site works?', 'Open Pages and press “Check every page”.', open('Open Pages', 'pages'))),
      part('If something goes wrong',
        ask_('The site still shows the old number', 'Wait a few minutes and refresh the page. If it is still old, open “Automatic jobs” and see if “Save from this panel” worked.', open('Open Automatic jobs', 'jobs')),
        ask_('It says “This is very different”', 'The number is far from the old one, so it is not saved. Look for a missing dot or an extra zero.'),
        ask_('An automatic job failed', 'Visitors see no error, because the site keeps its last good numbers. Press “Run now” to try again. If it fails for two days, an official page has probably changed. Tell Claude in your chat.', open('Open Automatic jobs', 'jobs')),
        ask_('I forgot my password, or my key stopped working', 'A key lasts about one year. On the sign-in page, press “Forgot the password, or have a new key” and follow the four steps.'),
        ask_('I use a new phone or computer', 'The key and password are saved in one browser only. Set up the new one the same way as the first time.')),
      part('Keep it safe', make('p', { textContent: 'Never share your key or password, not even with Claude, and never show them in a screenshot. If someone saw your key, delete it on GitHub and make a new one.' }), make('p', {}, link('https://github.com/settings/personal-access-tokens', 'Your keys on GitHub'), ' · ', link('https://github.com/settings/notifications', 'Your email settings on GitHub')))));
  }

  /* ---------- saving ---------- */
  const plural = (n, a, b = a + 's') => `${n} ${n === 1 ? a : b}`;
  function bar() {
    const n = draft.set.size, m = draft.ok.size + draft.changed.size, b = $('#bar'); edited?.(); b.hidden = !(n || m) || panel.hidden || !!walk;
    $('span', b).textContent = [n ? plural(n, 'new number') : '', m ? plural(m, 'check') : ''].filter(Boolean).join(' and ') + ' not saved yet';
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
    const from = make('input', { type: 'date', id: 'from', min: V.today('in') }), state = make('p', { id: 'state' }), path = make('ol', { className: 'savesteps', hidden: true }, ...['Check', 'Save', 'Live'].map((textContent) => make('li', { textContent }))); state.setAttribute('role', 'status');
    const at = (n) => { path.hidden = false; [...path.children].forEach((li, i) => { li.className = i < n ? 'done' : i === n ? 'now' : ''; }); };
    const go = make('button', { className: 'b main', autofocus: true, textContent: d.cancel ? 'Cancel this change' : 'Put it live' }), shut = close();
    const form = make('form', {}, make('h2', { textContent: d.cancel ? 'Cancel this planned change?' : 'Check before you save' }),
      ...(d.cancel ? [make('p', { textContent: `It was going to start on ${day(d.cancel.from)}.` })] : []),
      ...(rows.length ? [table(['Number', 'On your site now', 'New number'], rows)] : []), ...(d.ok?.size ? [make('p', {}, make('strong', { textContent: 'All correct: ' }), names(d.ok))] : []), ...(d.changed?.size ? [make('p', {}, make('strong', { textContent: 'The words need a rewrite: ' }), names(d.changed))] : []),
      ...(rows.length ? [make('label', { htmlFor: 'from', textContent: 'Starts on another day? Pick the date' }), from] : []), ...(bad.length ? [make('p', { className: 'bad', textContent: `${bad[0]}: ${bad.slice(1, 6).join(', ')}${bad.length > 6 ? ' and more' : ''}.` })] : []), make('div', { className: 'go' }, go, shut), path, state);
    go.disabled = !!bad.length; from.onchange = () => { go.textContent = from.value > V.today('in') ? 'Save for that day' : 'Put it live'; };
    const box = dialog(form, () => { if (walk && !pending()) walk = null; draw(); }), say = (t, cls = '') => { state.className = cls; state.textContent = t; };
    form.onsubmit = async (e) => {
      e.preventDefault(); go.disabled = from.disabled = true;
      const later = from.value > V.today('in') ? from.value : '', change = d.cancel ? { cancel: d.cancel.id } : { set: Object.fromEntries(set), ok: [...d.ok], changed: [...d.changed], ...(later && { from: later }) };
      const done = d.cancel ? 'Done. The change is cancelled.' : later ? `Done. It starts by itself on ${day(later)}.` : set.size ? 'Saved. Now it goes to the live site. This takes a few minutes, and you may close this box.' : 'Done. It is saved.';
      const before = set.size && !later && !d.cancel ? await onSite(set) : null; if (before !== null) at(0);
      if (await send('save-values.yml', { change: JSON.stringify(change) }, say, done)) {
        const waits = before !== null && new Map(set); keepDone(d, change, later); go.hidden = true;
        if (!waits) return;
        at(2); state.className = '';
        for (let i = 0; i < 60 && box.isConnected; i++) { await wait(8000); if (await onSite(waits) > before) { at(3); say('It is live. Visitors see the new number now.', 'good'); return; } }
        if (box.isConnected) say('Saved, but the live site does not show it yet. Look at “Automatic jobs” in a few minutes.', 'bad');
      } else { path.hidden = true; go.disabled = from.disabled = false; }
    };
    return box;
  }
  // How often the live site's own history holds these numbers. After a save it is higher only when the new version is really published.
  async function onSite(set) {
    try { const l = await file('history.json?x=' + Date.now()); return [...set].reduce((n, [p, x]) => { const w = where(p), t = V.text(w.v, x), name = `${w.g.n}: ${w.v.n}${w.y ? ', ' + w.y : ''}`; return n + l.filter((h) => h.c === w.g.c && h.n === name && h.now === t).length; }, 0); } catch { return null; }
  }
  // Shows the saved state at once, without waiting for the site to be published.
  function keepDone(d, change, later) {
    const t = V.today('in');
    if (d.cancel) D.planned = D.planned.filter((x) => x.id !== d.cancel.id);
    else if (later) D.planned.push({ id: '', from: later, set: change.set });
    else {
      const lines = Object.entries(change.set).map(([p, x]) => { const w = where(p); const o = V.get(P, p); return { w, p, x, old: o === undefined ? o : JSON.parse(JSON.stringify(o)), was: V.text(w.v, V.value(P, w.v.p, w.y)) }; });
      for (const { w, p, x, was, old } of lines) {
        D.history.unshift({ d: t, c: w.g.c, n: `${w.g.n}: ${w.v.n}${w.y ? ', ' + w.y : ''}`, was, now: V.text(w.v, x), how: 'you', ...(old === undefined ? {} : { p, old }) });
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
  async function send(flow, inputs, say, done, bad = '') {
    try {
      say('Sending…');
      const before = (await lastRun(flow, '&event=workflow_dispatch'))?.id;
      await ask(`${API}actions/workflows/${flow}/dispatches`, { method: 'POST', body: JSON.stringify({ ref: 'main', inputs }) });
      say('GitHub is checking it. This takes about a minute.');
      let run;
      for (let i = 0; i < 60; i++) { await wait(4000); run = await lastRun(flow, '&event=workflow_dispatch'); if (run && run.id !== before && run.status === 'completed') break; run = null; }
      if (!run) say('This is taking longer than usual. Look at the Actions page on GitHub in a few minutes.', 'bad');
      else if (run.conclusion === 'success') { say(done, 'good'); return true; }
      else say(run.conclusion === 'cancelled' ? 'Another update was running. Please try again.' : bad ? 'It failed. ' + bad : 'Nothing was changed. ' + await why(run), 'bad');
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
