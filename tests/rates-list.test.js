const { test } = require('node:test');
const assert = require('node:assert');
const fs = require('node:fs'), vm = require('node:vm');
const { rows, facts, FILES } = require('../big-boss/rates.js');
const page = vm.createContext({}); page.window = page;
for (const f of FILES) vm.runInContext(fs.readFileSync(`${__dirname}/../assets/${f}`, 'utf8'), page);

test('every rate in the list has a value', () => {
  const P = facts(page); for (const r of rows) { const v = r.v(P); assert.ok(v && !/undefined|NaN|null/.test(v), r.n + ': ' + v); assert.ok(r.auto || r.form, r.n); assert.match(r.page, /^https:/); }
});
test('the list, the GitHub form and set_rate.py have the same choices', () => {
  const list = rows.filter((r) => r.form).map((r) => r.form).sort();
  const form = [...fs.readFileSync(`${__dirname}/../.github/workflows/change-rate.yml`, 'utf8').matchAll(/^ {10}- '(.+)'$/gm)].map((m) => m[1]).sort();
  assert.deepEqual(list, form); const py = fs.readFileSync(`${__dirname}/../tools/set_rate.py`, 'utf8'); for (const f of form) assert.ok(py.includes(`"${f}"`), f);
});
