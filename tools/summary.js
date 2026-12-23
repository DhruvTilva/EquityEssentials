// Prints a short before/now table of what an update changed, compared with the last commit.
//   node tools/summary.js          rates
//   node tools/summary.js --rates  rates without the daily exchange rates; prints nothing when no rate changed
//   node tools/summary.js --india  Indian market data
const fs = require('node:fs'), vm = require('node:vm'), path = require('node:path'), { execFileSync } = require('node:child_process');
const { rows, facts, FILES } = require('../big-boss/rates.js'), root = path.join(__dirname, '..'), mode = process.argv[2];
const now = (f) => fs.readFileSync(path.join(root, 'assets', f), 'utf8');
const saved = (f) => execFileSync('git', ['show', 'HEAD:assets/' + f], { cwd: root, encoding: 'utf8', maxBuffer: 1 << 28, stdio: ['ignore', 'pipe', 'ignore'] });
// A file added since the last save has no older version, so today's is used.
const before = (f) => { try { return saved(f); } catch { return fs.readFileSync(path.join(root, 'assets', f), 'utf8'); } };
const load = (get) => { const page = vm.createContext({}); page.window = page; FILES.forEach((f) => vm.runInContext(get(f), page)); return facts(page); };
const cell = (x) => String(x).replace(/\|/g, '/');
const table = (list) => `| What changed | Before | Now |\n|---|---|---|\n${list.map((r) => `| ${r.map(cell).join(' | ')} |`).join('\n')}`;

let list;
if (mode === '--india') {
  const NAMES = { 'actions-recent.json': 'Dividends, bonuses, splits (recent)', 'actions-archive.json': 'Dividends, bonuses, splits (older)', 'market-results.json': 'Results calendar', 'market-insider.json': 'Insider trades', 'market-watch.json': 'Risky share list' };
  const read = (get, f) => JSON.stringify(JSON.parse(get(f)).rows);
  list = Object.entries(NAMES).filter(([f]) => read(before, f) !== read(now, f)).map(([f, n]) => { const c = (get) => JSON.parse(get(f)).rows.length + ' entries'; return [n, c(before), c(now) + (c(before) === c(now) ? ' (some updated)' : '')]; });
} else {
  const a = load(before), b = load(now);
  list = rows.filter((r) => !(mode === '--rates' && r.daily)).map((r) => [`${r.c}: ${r.n}`, r.v(a), r.v(b)]).filter((r) => r[1] !== r[2]);
}
if (list.length) console.log(table(list)); else if (mode !== '--rates') console.log('Nothing changed.');
