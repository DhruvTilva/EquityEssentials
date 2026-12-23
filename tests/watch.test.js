const test = require('node:test'), assert = require('node:assert');
const { WATCH, look, site } = require('../tools/watch.js'), { rows, nextCheck } = require('../big-boss/rates.js');
const P = site(), bonds = (a, b) => `<h3>What's the annual prize fund rate?</h3><p>${a}%, variable</p><h3>What are the odds of winning?</h3><p>${b} to 1 for every £1 Bond</p>`, pension = (a) => `<p>This is &pound;${a} this tax year.</p>`;
const get = (a, b, c) => async (u) => (/nsandi/.test(u) ? bonds(a, b) : pension(c));
const now = (f) => rows.find((r) => r.form === f).v(P);

test('every watched rate is in the list', () => { for (const w of WATCH) assert.ok(now(w.form), w.form); });
test('finds only values that differ from the site', async () => {
  const [, rate, odds] = now(WATCH[0].form).match(/([\d.]+)%, ([\d,]+)/), limit = now(WATCH[1].form).slice(1);
  assert.deepEqual((await look(get(rate, odds, limit), P, [])).found, []);
  const { found } = await look(get('9.9', '30,000', limit), P, []);
  assert.deepEqual(found.map((f) => [f.value, f.shown]), [['9.9; 30000', '9.9%, 30,000 to 1']]);
});
test('a page that cannot be read keeps what was found before', async () => {
  const old = [{ form: WATCH[0].form, value: '1; 1', shown: 'x', page: 'y' }], r = await look(async () => { throw new Error(); }, P, old);
  assert.deepEqual(r.found, old); assert.equal(r.failed.length, WATCH.length);
});
test('a check is due on the 2nd of its next month', () => {
  assert.equal(nextCheck({ last: '2026-12-23', months: [1, 4] }).toISOString().slice(0, 10), '2027-01-02');
  assert.equal(nextCheck({ last: '2027-01-02', months: [1, 4] }).toISOString().slice(0, 10), '2027-04-02');
  assert.equal(nextCheck({ last: '2027-10-05', months: [4, 10] }).toISOString().slice(0, 10), '2028-04-02');
});
