// Prints a short before/now table of what an update changed, compared with the last commit.
//   node tools/summary.js          every value; says "Nothing changed." if so
//   node tools/summary.js --rates  the same, but prints nothing when no value changed
//   node tools/summary.js --india  Indian market data
const V = require('../big-boss/values.js'), { site, read } = require('./site.js'), { differ, saved } = require('./save_values.js'), mode = process.argv[2];
const cell = (x) => String(x).replace(/\|/g, '/');
const table = (list) => `| What changed | Before | Now |\n|---|---|---|\n${list.map((r) => `| ${r.map(cell).join(' | ')} |`).join('\n')}`;
let list;
if (mode === '--india') {
  const NAMES = { 'actions-recent.json': 'Dividends, bonuses, splits (recent)', 'actions-archive.json': 'Dividends, bonuses, splits (older)', 'market-results.json': 'Results calendar', 'market-insider.json': 'Insider trades', 'market-watch.json': 'Risky share list' };
  const now = (f) => read('assets/' + f), before = (f) => saved('assets/' + f), rows = (get, f) => JSON.stringify(JSON.parse(get(f)).rows);
  list = Object.entries(NAMES).filter(([f]) => rows(before, f) !== rows(now, f)).map(([f, n]) => { const c = (get) => JSON.parse(get(f)).rows.length + ' entries'; return [n, c(before), c(now) + (c(before) === c(now) ? ' (some updated)' : '')]; });
} else list = differ(site(saved), site()).map((x) => [`${V.COUNTRY[x.c]}: ${x.n}`, x.was, x.now]);
if (list.length) console.log(table(list)); else if (mode !== '--rates') console.log('Nothing changed.');
