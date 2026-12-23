/* Saves what the owner did on the admin page (.github/workflows/save-values.yml).

     CHANGE='{"set":{"in.ppf.rate":7.2},"ok":["in-ppf"]}' node tools/save_values.js
     node tools/save_values.js --planned    puts changes live whose start date has come
     node tools/save_values.js --log        writes to the history what the daily update has just changed

   CHANGE holds: set (path: new value), ok (groups that are right), changed (Learn groups whose words need rewriting),
   from (a start date, if the change begins later) and cancel (the id of a planned change).
   Every value is checked against big-boss/values.js. If one is wrong, nothing is saved. */
const fs = require('node:fs'), path = require('node:path'), { execFileSync } = require('node:child_process');
const V = require('../big-boss/values.js'), { site, read, ROOT, LEARN, SET, CHECKED } = require('./site.js');
const HEAD = '/* Written by tools/save_values.js when the owner saves on the admin page. Do not edit by hand. */\nwindow.RATES_SET = ';
const PLANNED = 'big-boss/planned.json', HISTORY = 'big-boss/history.json', FOUND = 'big-boss/found.json';
const copy = (x) => JSON.parse(JSON.stringify(x)), json = (x) => JSON.stringify(x, null, 1) + '\n';
// These are saved as one piece, because a new year starts as a copy of the year before.
const UNIT = [/^us\.years\.\d{4}\.(income|gains|deduction|roth)/, /^ca\.pay\.\d{4}\.prov\.\w+/];
const MUHURAT = 'Short Muhurat trading session, time to be announced';

const learnText = (d) => { return `{\n  "facts": {\n${Object.entries(d.facts).map(([k, v]) => `    ${JSON.stringify(k)}: ${spaced(v)}`).join(',\n')}\n  },\n  "checks": [\n${d.checks.map((c) => '    ' + spaced(c)).join(',\n')}\n  ]\n}\n`; };
// One line, with a space after each comma and colon.
const spaced = (x) => (Array.isArray(x) ? `[${x.map(spaced).join(', ')}]` : x && typeof x === 'object' ? `{${Object.entries(x).map(([k, v]) => `${JSON.stringify(k)}: ${spaced(v)}`).join(', ')}}` : JSON.stringify(x));

// Finds the value that a path stands for: its group, its description and its year.
function find(G, p) {
  for (const g of G) for (const v of g.v) {
    if (v.p === p) return { g, v };
    if (v.p.includes('{y}')) { const [a, b] = v.p.split('{y}'); if (p.startsWith(a) && p.endsWith(b) && /^20\d\d$/.test(p.slice(a.length, p.length - b.length || undefined))) return { g, v, y: p.slice(a.length, p.length - b.length || undefined) }; }
  }
  throw new Error(`there is no value called ${p}`);
}
const put = (tree, way, x) => { const last = way.at(-1); let o = tree; for (const k of way.slice(0, -1)) o = o[k] ??= {}; o[last] = x; };

// Returns the changed files. `now` is the moment of saving. `how` is written in the history.
function save(change, { get = read, now = new Date(), how = 'you' } = {}) {
  const { P, G, learn, checked } = site(get), set = JSON.parse(get(SET).split('window.RATES_SET = ')[1].trim().replace(/;$/, ''));
  let planned = JSON.parse(get(PLANNED)), found = JSON.parse(get(FOUND)); const history = JSON.parse(get(HISTORY)), out = {};
  const { set: values = {}, ok = [], changed = [], from = '', cancel } = change, day = (c) => now.toLocaleDateString('en-CA', { timeZone: { in: 'Asia/Kolkata', us: 'America/New_York', uk: 'Europe/London', ca: 'America/Toronto', au: 'Australia/Sydney' }[c] || 'Asia/Kolkata' });
  if (cancel) { if (!planned.some((x) => x.id === cancel)) throw new Error('this planned change was already removed'); planned = planned.filter((x) => x.id !== cancel); }
  if (!cancel && !Object.keys(values).length && !ok.length && !changed.length) throw new Error('there is nothing to save');
  const items = Object.entries(values).map(([p, x]) => ({ p, x, ...find(G, p) }));

  /* Check */
  for (const { p, x, g, v, y } of items) {
    if (g.how === 'auto') throw new Error(`${v.n} updates by itself`);
    if (y) {
      const known = V.yearsOf(P, g), last = +known.at(-1);
      if (!known.includes(y) && (g.after || +y !== last + 1)) throw new Error(g.after ? `enter the federal tax numbers for ${y} first` : `the next year must be ${last + 1}`);
      if (!known.includes(y) && !['ca-pay-year', 'ca-provinces'].includes(g.id)) { const miss = g.v.find((o) => !(V.at(o.p, y) in values)); if (miss) throw new Error(`${y} is a new year, so every number is needed. ${miss.n} is missing`); }
    }
    const bad = V.wrong({ ...v, p }, x, V.value(P, v.p, y)); if (bad) throw new Error(`${g.n}, ${v.n}: ${bad[0].toLowerCase() + bad.slice(1)}`);
  }
  for (const id of ok) if (!G.some((g) => g.id === id)) throw new Error(`there is no group called ${id}`);
  for (const id of changed) if (!G.some((g) => g.id === id && g.learn)) throw new Error(`there is no Learn group called ${id}`);

  /* A change that starts later waits in the list */
  if (from) {
    if (!/^20\d\d-\d\d-\d\d$/.test(from) || Number.isNaN(+new Date(from)) || new Date(from) - now > 800 * 864e5) throw new Error('pick a start date in the next two years');
    if (!items.length) throw new Error('a start date needs a new value');
    if (items.some((i) => from > day(i.g.c))) {
      planned.push({ id: `${from}-${now.getTime().toString(36)}`, from, set: values }); planned.sort((a, b) => (a.from < b.from ? -1 : 1));
      out[PLANNED] = json(planned); trySave(set, values, items, P); return out;
    }
  }

  /* Save */
  const groups = new Map(items.map((i) => [i.g.id, i.g]));
  for (const i of items) history.unshift({ d: day(i.g.c), c: i.g.c, n: `${i.g.n}: ${i.v.n}${i.y ? ', ' + i.y : ''}`, was: V.text(i.v, i.y ? P_at(P, i) : V.get(P, i.p)), now: V.text(i.v, i.x), how, ...back(i.p, V.get(P, i.p)) });
  trySave(set, values, items, P);
  for (const i of items) if (i.p.startsWith('facts.')) learn.facts[i.p.split('.')[1]].value = i.x;
  // Changing one number of a small group means that its page was looked at.
  const seen = new Set([...ok, ...[...groups.values()].filter((g) => !g.whole || g.years).map((g) => g.id)]);
  if (how !== 'you') for (const id of groups.keys()) if (!ok.includes(id)) seen.delete(id);
  for (const g of G) {
    if (g.learn && changed.includes(g.id)) Object.assign(learn.checks.find((c) => c.id === g.learn), { last: day(g.c), changed: true });
    else if (seen.has(g.id)) { if (g.learn) Object.assign(learn.checks.find((c) => c.id === g.learn), { last: day(g.c), changed: false }); else checked[g.id] = day(g.c); }
    if (!g.learn && (seen.has(g.id) || groups.has(g.id))) {
      for (const [p, k] of Object.entries(g.label || {})) put(set, [g.c, ...p.split('.')], V.LABEL[k](new Date(day(g.c))));
      put(set, [g.c, 'asOf'], now.toLocaleDateString('en-GB', { month: 'long', year: 'numeric', timeZone: 'UTC' }));
    }
  }
  out[SET] = HEAD + JSON.stringify(set) + ';\n'; out[LEARN] = learnText(learn); out[CHECKED] = json(checked); out[PLANNED] = json(planned); out[HISTORY] = json(history.slice(0, 300));
  const after = site((f) => out[f] || get(f)); found = found.map((f) => ({ ...f, set: Object.fromEntries(Object.entries(f.set).filter(([p, x]) => JSON.stringify(V.get(after.P, p)) !== JSON.stringify(x))) })).filter((f) => Object.keys(f.set).length);
  out[FOUND] = json(found); return out;
}
// The value before, so that the admin page can put it back. A new year has none.
const back = (p, x) => (x === undefined ? {} : { p, old: copy(x) });
const P_at = (P, i) => V.value(P, i.v.p, i.y);

// Writes the values into `set`, then loads the calculators with them, to see that every list still makes sense.
function trySave(set, values, items, P) {
  for (const { p, x, v, y } of items) {
    if (p.startsWith('facts.')) continue;
    if (p.startsWith('holidays.')) { (set.holidays ??= {})[y] = [...x].sort((a, b) => (a[0] < b[0] ? -1 : 1)).map(([d, n]) => (/la[kx]+?s?h?mi pujan/i.test(n) ? [d, n, MUHURAT] : [d, n])); continue; }
    const way = p.split('.'), unit = UNIT.map((r) => p.match(r)?.[0]).find(Boolean);
    // A list is always saved whole. For a new year it starts as last year's.
    let n = unit ? unit.split('.').length : way.length; if (!unit) for (let i = 1; i < way.length; i++) if (Array.isArray(P_way(P, v, y, i))) { n = i; break; }
    if (n === way.length) { put(set, way, x); if (V.get(P, way.slice(0, -1).join('.'))) put(P, way, x); continue; }
    const whole = copy(V.get(P, way.slice(0, n).join('.')) ?? P_way(P, v, y, n)); put(whole, way.slice(n), x); put(set, way.slice(0, n), whole); put(P, way.slice(0, n), whole);
  }
  const { P: Q, G } = site((f) => (f === SET ? HEAD + JSON.stringify(set) + ';\n' : read(f)));
  const up = (l) => l.every((t, i) => !i || t == null || t > l[i - 1]);
  for (const y of Object.keys(Q.ca.pay)) if (!Q.ca.income[y]) throw new Error(`Canada: add the federal tax, TFSA and RRSP numbers for ${y} first`);
  for (const g of G) for (const v of g.v) if (v.k === 'bands') for (const y of g.years ? V.yearsOf(Q, g) : ['']) { const b = V.value(Q, v.p, y); if (b && !up(b.map((r) => r[0]))) throw new Error(`${v.n}: the limits must go from low to high`); }
  for (const [n, l] of [['Income tax, new regime', Q.in.tax.tops], ['Income tax, old regime', Q.in.old.tops], ['Surcharge', Q.in.surcharge.map((r) => r[0])], ['Income tax in Australia', Q.au.income.map((r) => r[0])], ['Study loans', [Q.au.help.from, Q.au.help.mid, Q.au.help.top]], ...Object.entries(Q.ca.income).map(([y, b]) => [`Federal tax in Canada, ${y}`, b.map((r) => r[0])]), ...Object.entries(Q.ca.pay).map(([y, p]) => [`CPP, ${y}`, p.cpp]), ...Object.entries(Q.us.years).flatMap(([y, u]) => Object.entries(u.income).map(([k, l]) => [`US tax ${y}, ${k}`, l]))]) if (!up(l)) throw new Error(`${n}: the limits must go from low to high`);
}
const P_way = (P, v, y, n) => { const w = v.p.split('.').slice(0, n).join('.'); return w.includes('{y}') ? V.value(P, w, y) : V.get(P, w); };

function write(out) { for (const [f, text] of Object.entries(out)) if (read(f) !== text) fs.writeFileSync(path.join(ROOT, f), text); }

// What differs between two versions of the site, as history lines.
function differ(a, b) {
  const list = [];
  for (const g of b.G) for (const v of g.v) for (const y of g.years ? V.yearsOf(b.P, g) : ['']) {
    const was = y ? V.get(a.P, V.at(v.p, y)) : V.get(a.P, v.p), now = y ? V.get(b.P, V.at(v.p, y)) : V.get(b.P, v.p);
    // A new year starts as a copy of the last one. Only what is different is worth a line.
    if (was === undefined && y && JSON.stringify(V.value(a.P, v.p, y)) === JSON.stringify(now)) continue;
    if (now !== undefined && JSON.stringify(was) !== JSON.stringify(now)) list.push({ c: g.c, n: `${g.n}: ${v.n}${y ? ', ' + y : ''}`, was: V.text(v, was), now: V.text(v, now) });
  }
  return list;
}
const saved = (f) => { try { return execFileSync('git', ['show', 'HEAD:' + f], { cwd: ROOT, encoding: 'utf8', maxBuffer: 1 << 28, stdio: ['ignore', 'pipe', 'ignore'] }); } catch { return read(f); } };

module.exports = { save, write, differ, saved, learnText, find };
if (require.main === module) try {
  if (process.argv[2] === '--log') {
    const list = differ(site(saved), site()); console.log(list.length, 'changed');
    if (list.length) fs.writeFileSync(path.join(ROOT, HISTORY), json([...list.map((x) => ({ d: new Date().toISOString().slice(0, 10), ...x, how: 'auto' })), ...JSON.parse(read(HISTORY))].slice(0, 300)));
  } else if (process.argv[2] === '--planned') {
    let n = 0;
    for (const x of JSON.parse(read(PLANNED))) {
      const due = Object.fromEntries(Object.entries(x.set).filter(([p]) => x.from <= V.today(p.slice(0, 2)))), rest = Object.fromEntries(Object.entries(x.set).filter(([p]) => !(p in due)));
      if (!Object.keys(due).length) continue;
      const out = save({ set: due }, { how: 'planned' }); out[PLANNED] = json(JSON.parse(out[PLANNED]).flatMap((o) => (o.id !== x.id ? [o] : Object.keys(rest).length ? [{ ...o, set: rest }] : []))); write(out); n++;
    }
    console.log(n, 'planned changes are now live');
  } else { write(save(JSON.parse(process.env.CHANGE))); console.log('saved'); }
} catch (e) {
  // The admin page shows this line.
  console.log(`::error title=Nothing was changed::${String(e.message).split('\n')[0]}`); process.exit(1);
}
