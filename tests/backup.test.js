const test = require('node:test'), assert = require('node:assert'), B = require('../assets/backup.js');
const ALL = { 'ee.folio': JSON.stringify([{ name: 'Example', qty: 2, avg: 10, now: 12, on: '2026-12-01' }]), 'ee.us.stars': '["sip"]', 'ee.theme': 'dark', 'ee.country': 'uk', 'ee.in.sip': '{"m":"5000","r":"0","mo":""}', 'ee.uk.in.xirr': '{"flows":[["2024-01-01","-100"]]}', 'ee.admin': 'secret' };
test('a backup holds what people own, never the admin key, and typed numbers only when chosen', () => {
  const small = JSON.parse(B.make(ALL, false)).data, big = JSON.parse(B.make(ALL, true)).data;
  assert.deepEqual(Object.keys(small).sort(), ['ee.country', 'ee.folio', 'ee.theme', 'ee.us.stars']); assert.deepEqual(Object.keys(big).length, 6); assert.ok(!B.make(ALL, true).includes('secret'));
  const back = B.open(B.make(ALL, true), {}); assert.equal(back.skipped, 0); for (const x of back.items) { assert.equal(x.value, ALL[x.key]); assert.equal(x.mine, 'new'); }
});
test('what is already here is reported, not replaced', () => { const r = B.open(B.make(ALL, false), { 'ee.theme': 'dark', 'ee.us.stars': '["emi"]' }); assert.deepEqual(Object.fromEntries(r.items.map((x) => [x.key, x.mine])), { 'ee.folio': 'new', 'ee.us.stars': 'other', 'ee.theme': 'same', 'ee.country': 'new' }); });
test('broken or strange files are refused', () => {
  for (const x of ['', '[]', 'null', '{"kind":"x"}', '{"kind":"friendly-penny-backup","version":2,"data":{}}', '{"kind":"friendly-penny-backup","version":"1","data":{}}']) assert.ok(B.open(x, {}).err, x);
  const f = (data) => B.open(JSON.stringify({ kind: 'friendly-penny-backup', version: 1, data }), {});
  const r = f({ 'ee.admin': 'x', other: '1', 'ee.folio': '[{"name":"a","qty":-1,"avg":1,"now":1}]', 'ee.stars': '["<img>"]', 'ee.in.sip': '{"m":"<b>"}', 'ee.theme': 'red', 'ee.us.folio': 'nope', 'ee.in.emi': { p: 1 } }); assert.equal(r.items.length, 0); assert.equal(r.skipped, 8);
});
test('saved plans go in the backup only with the typed numbers, and damaged ones are refused', () => {
  const plan = { i: 'mk3a', t: 'take-home/texas', n: 'My card <b>', a: { bal: '3000', debts: [['1', '2', '3']] }, b: null, on: '2026-12-24', v: '2 years', o: 3000 }, all = { 'ee.uk.plans': JSON.stringify([plan]) };
  assert.deepEqual(JSON.parse(B.make(all, false)).data, {}); const r = B.open(B.make(all, true), {}); assert.deepEqual(JSON.parse(r.items[0].value), [plan]); assert.match(r.items[0].name, /saved plans/);
  const f = (p) => B.open(JSON.stringify({ kind: 'friendly-penny-backup', version: 1, data: { 'ee.plans': JSON.stringify(p) } }), {}).items.length;
  for (const bad of [{ i: '"><img>' }, { t: 'Javascript:' }, { a: { x: '<b>' } }, { a: null }, { b: [1] }, { on: 'x' }, { o: -1 }, { n: 'x'.repeat(61) }]) assert.equal(f([{ ...plan, ...bad }]), 0, JSON.stringify(bad)); assert.equal(f(Array(51).fill(plan)), 0); assert.equal(f([plan]), 1);
});
