// The date “Rates matched with the official website on …” must never be shown without a real match.
const test = require('node:test'), assert = require('node:assert'), fs = require('node:fs'), path = require('node:path');
const { seen, flat, compare, dated, sign, singles } = require('../tools/verify.js'), { site, ROOT } = require('../tools/site.js');
const S = site(), used = JSON.parse(fs.readFileSync(path.join(ROOT, 'big-boss/used.json'), 'utf8')).used, book = JSON.parse(fs.readFileSync(path.join(ROOT, 'content/seen.json'), 'utf8'));

test('reads a number the way official pages write it', () => {
  for (const [t, v, k] of [['up to £12,570 a year', 12570, 'money'], ['₹1,50,000 in a year', 150000, 'money'], ['Rs. 1.5 lakh', 150000, 'money'], ['the rate is 8.0%', 8, 'pct'], ['5.8 per cent', 5.8, 'pct'], ['rate 0.0595 of pay', 5.95, 'pct'], ['£1 million home', 1000000, 'money']]) assert.ok(seen(flat(t), v, k), t);
  for (const [t, v, k] of [['£112,570', 12570, 'money'], ['12,5701', 12570, 'money'], ['18%', 8, 'pct'], ['8.5%', 8, 'pct'], ['8 years', 8, 'pct'], ['£12,570.50', 12570, 'money'], ['£25', 2, 'pct']]) assert.ok(!seen(flat(t), v, k), t);
});
test('one missing number is enough to refuse the match', () => {
  const g = S.G.find((g) => g.id === 'uk-loan-share'), good = 'You pay 9% and 6% of your income';
  assert.deepEqual(compare(S.P, g, good).missing, []); assert.equal(compare(S.P, g, 'You pay 9% of your income').missing.length, 1);
});
test('a date is shown only when every group behind the page was seen with the same numbers', () => {
  const g = S.G.filter((g) => g.c === 'uk' && used[g.id]?.t.includes('student-loan') && singles(S.P, g).length); assert.ok(g.length > 1);
  const all = Object.fromEntries(g.map((x, i) => [x.id, { on: `2026-12-2${i % 5}`, sign: sign(S.P, x) }])), ask = (b) => dated(S, used, b, 'uk', 't', 'student-loan');
  assert.equal(ask(all), '2026-12-20'); assert.equal(ask({}), null);
  const { [g[0].id]: _, ...less } = all; assert.equal(ask(less), null);
  assert.equal(ask({ ...all, [g[0].id]: { on: '2026-12-24', sign: 'old' } }), null, 'a rate that changed after the check');
});
test('the saved checks belong to real groups and real days', () => {
  const now = new Date().toISOString().slice(0, 10), ids = new Set(S.G.map((g) => g.id));
  for (const [id, x] of Object.entries(book)) { assert.ok(ids.has(id), id); assert.match(x.on, /^20\d\d-\d\d-\d\d$/); assert.ok(x.on <= now && x.n > 0 && x.sign, id); }
  for (const id of Object.keys(JSON.parse(fs.readFileSync(path.join(ROOT, 'content/proof.json'), 'utf8')))) assert.ok(ids.has(id), 'proof.json: ' + id);
});
