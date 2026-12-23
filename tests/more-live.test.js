// Runs the pay and home tools with the values the updater and the form saved.
const { test } = require('node:test');
const assert = require('node:assert');
const fs = require('node:fs'), vm = require('node:vm');
const load = (set) => { const p = vm.createContext({ console }); p.window = p; for (const f of ['rates-set.js', 'calc.js', 'world-live.js', 'world-calc.js', 'more-calc.js']) { vm.runInContext(fs.readFileSync(`${__dirname}/../assets/${f}`, 'utf8'), p); if (f === 'rates-set.js' && set) p.RATES_SET = set; } return p; };

test('saved values give sensible pay and home taxes', () => {
  const { More: M, World: W } = load(), R = W.WORLD, bands = (b) => { assert.equal(b.at(-1)[0], Infinity); assert.ok(b.every(([t], i) => !i || t > b[i - 1][0])); };
  for (const [k, s] of Object.entries(R.us.states)) for (const f of ['single', 'joint', 'head']) { bands(s[f]); for (const y of Object.keys(R.us.years)) { const p = M.usPay({ year: y, status: f, salary: 80000, state: k }); assert.ok(p.net > 50000 && p.net < 75000, `${k} ${f} ${p.net}`); } }
  for (const y of Object.keys(R.ca.pay)) for (const p of Object.keys(R.ca.names)) { bands(R.ca.pay[y].prov[p].bands); const n = M.caPay({ year: y, salary: 80000, prov: p }).net; assert.ok(n > 52000 && n < 68000, `${p} ${y} ${n}`); }
  for (const k of ['england', 'scotland', 'wales', 'walesMore']) bands(R.uk.home[k]);
  for (const b of Object.values(R.au.duty)) bands(b);
  for (const state of ['nsw', 'vic', 'qld', 'wa', 'sa', 'tas', 'act', 'nt']) { const t = M.auDuty({ state, buyer: 'invest', price: 700000 }).tax; assert.ok(t > 20000 && t < 45000, state + t); }
  assert.ok(M.homeTax({ place: 'england', buyer: 'next', price: 600000 }) > 10000);
});
test('a value from the form changes only its own number', () => {
  const p = load({ us: { states: { CO: { single: [[null, 4.1]] } } }, au: { duty: { nsw: [[20000, 1.25], [null, 5]] } }, ca: { tfsa: { 2028: 7500 }, pay: { 2028: { cpp: [5.75, 79000, 90000], prov: { on: { free: 13500, bands: [[56000, 5.05], [null, 13.16]] } } } } } }), R = p.World.WORLD;
  assert.equal(R.us.states.CO.single[0][1], 4.1); assert.equal(R.us.states.CO.single[0][0], Infinity); assert.equal(R.us.states.CO.n, 'Colorado'); assert.equal(R.us.states.CA.single.length, 9);
  assert.equal(R.au.duty.nsw.length, 2); assert.ok(R.au.duty.vic.length > 3); assert.equal(R.ca.pay[2028].prov.on.free, 13500); assert.equal(R.ca.pay[2028].prov.ab.free, 23225); assert.equal(R.ca.pay[2028].ei[0], 1.64);
});
