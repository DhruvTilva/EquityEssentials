const test = require('node:test'), assert = require('node:assert'), C = require('../assets/calc.js'), I = require('../assets/in-calc.js'), CII = C.RATES.cii, { load, read } = require('../tools/pages.js');
const near = (a, b, d = 1) => assert.ok(Math.abs(a - b) <= d, `${a} is not ${b}`), C5 = ['in', 'us', 'uk', 'ca', 'au'], E = Object.fromEntries(C5.map((c) => [c, load(c, read(`${c}/index.html`))])), P = Object.fromEntries(C5.map((c) => [c, E[c].WORLD?.[c]]));
const go = (c, id, put = {}) => { const t = E[c].TOOLS.find((x) => x.id === id), v = {}; for (const f of t.f) v[f.k] = f.opts ? f.d : +f.d; return t.run({ ...v, ...put }); }, row = (r, n) => r.rows.find((x) => x[0].startsWith(n))?.[1];
const SHARED = ['job-offer', 'self-employed', 'pay-or-invest', 'goal-date', 'car-cost', 'fire', 'delay', 'emergency'], OWN = { in: ['property-sale', 'education-loan'], us: ['lease-or-buy', 'college'], uk: ['lease-or-buy', 'maternity', 'state-pension'], ca: ['lease-or-buy', 'resp', 'ei', 'rrif'], au: ['lease-or-buy', 'rental', 'help-debt'] };

test('every new tool gives a complete answer in every country, and its links work', () => {
  for (const c of C5) for (const id of [...SHARED, ...OWN[c]]) {
    const r = go(c, id), t = E[c].TOOLS.find((x) => x.id === id); assert.ok(t && !r.err, `${c} ${id} ${r.err}`); assert.doesNotMatch(JSON.stringify(r), /NaN|undefined|Infinity/, `${c} ${id}`);
    for (const x of t.rel) assert.ok(E[c].TOOLS.some((q) => q.id === x), `${c} ${id} → ${x}`);
  }
});
test('two equal job offers are worth the same, and hours change only the pay per hour', () => {
  for (const c of C5) {
    const t = E[c].TOOLS.find((x) => x.id === 'job-offer'), same = {}; for (const f of t.f) if (f.k[0] === 'b') same[f.k] = f.opts ? t.f.find((q) => q.k === 'a' + f.k.slice(1)).d : +t.f.find((q) => q.k === 'a' + f.k.slice(1)).d;
    assert.match(go(c, 'job-offer', same).main[0], /same/, c); const r = go(c, 'job-offer', { ...same, bHours: same.bHours * 2 }); near(row(r, 'Real pay per hour, offer A'), row(r, 'Real pay per hour, offer B') * 2, 0.01);
  }
});
test('paying off a loan and investing are equal at the return that is shown', () => {
  const v = { left: 200000, rate: 8, years: 15, extra: 500, earn: 9, tax: 0 }, r = C.payOrInvest(v); near(r.need, 8, 0.02);
  const e = C.payOrInvest({ ...v, tax: 20 }), at = C.payOrInvest({ ...v, tax: 20, earn: e.need }); near(at.loan, at.invest, at.loan * 0.001);
});
test('time to a goal, a car and a lease match a hand check', () => {
  assert.equal(C.goalDate({ goal: 1200, saved: 0, m: 100, step: 0, r: 0, inf: 0 }).months, 12); assert.equal(C.goalDate({ goal: 100, saved: 100, m: 0, step: 0, r: 5, inf: 0 }).months, 0);
  const car = C.carCost({ price: 12000, keep: 1, resale: 50, down: 12000, rate: 9, term: 3, dist: 100, road: 1, insure: 1200, service: 600, other: 50 }); near(car.total, 6000 + 1200 + 1200 + 600 + 600, 0.01); near(car.month, 800, 0.01); near(car.each, 8, 0.01);
  const l = C.leaseOrBuy({ up: 100, lease: 100, months: 12, price: 2400, down: 0, rate: 0, term: 24, value: 1500 }); near(l.lease, 1300, 0.01); near(l.buy, 2400 - 1500, 0.01);
});
test('India: selling a home and a study loan', () => {
  const s = { buy: 1000000, year: 2014, old: true, better: 0, sell: 5000000, cost: 0, again: 0, long: true, slab: 30 }, r = I.propertySale(s);
  near(r.plain, 4000000 * 0.125 * 1.04, 1); near(r.indexed, (5000000 - 1000000 * CII[2026] / CII[2014]) * 0.2 * 1.04, 1); assert.equal(r.tax, Math.min(r.plain, r.indexed));
  assert.equal(I.propertySale({ ...s, old: false }).indexed, null); assert.equal(I.propertySale({ ...s, again: 5000000 }).tax, 0); near(I.propertySale({ ...s, long: false }).tax, 4000000 * 0.3 * 1.04, 1);
  assert.ok(go('in', 'self-employed', { earn: 9e6 }).err); assert.equal(go('in', 'self-employed', { earn: 2000000 }).main[1], 0);
});
test('UK: baby pay, State Pension and Class 4', () => {
  const b = P.uk.baby, s = P.uk.statePension; near(go('uk', 'maternity', { pay: 52000, off: 39 }).main[1], 6 * 1000 * b.share / 100 + 33 * b.week, 0.01); assert.ok(go('uk', 'maternity', { pay: 5000 }).err);
  assert.equal(go('uk', 'state-pension', { have: 5, more: 0, buy: 0 }).main[1], 0); near(go('uk', 'state-pension', { have: 40, more: 5, buy: 0 }).main[1], s.week, 0.001);
  near(row(go('uk', 'self-employed', { earn: 30000, costs: 0 }), 'National'), (29000 - P.uk.work.ni[0]) * P.uk.self[0] / 100, 0.01);
});
test('Canada: grants stop at their limits, EI is capped, RRIF follows the table', () => {
  const g = P.ca.resp; near(row(go('ca', 'resp', { age: 0, month: 230 }), 'Grants'), g.life, 0.01); assert.match(go('ca', 'resp', { age: 0, month: 1000 }).say, /too early/); near(row(go('ca', 'resp', { age: 17, month: 50, saved: 5000, rate: 0 }), 'Grants'), 5000 * g.share / 100 + 600 * g.share / 100, 0.01);
  assert.equal(go('ca', 'ei', { pay: 200000 }).main[1], row(go('ca', 'ei'), 'Highest')); assert.ok(go('ca', 'ei', { kind: 'long' }).main[1] < go('ca', 'ei', { kind: 'baby' }).main[1]);
  near(go('ca', 'rrif', { balance: 100000, age: 65 }).main[1], 4000, 0.01); near(go('ca', 'rrif', { balance: 100000, age: 71 }).main[1], 5280, 0.01); near(go('ca', 'rrif', { balance: 100000, age: 99 }).main[1], 20000, 0.01);
});
test('Australia: rental home and study loan', () => {
  const r = go('au', 'rental', { rent: 1000, loan: 0, costs: 0, paper: 0, empty: 0, salary: 0 }); near(row(r, 'Rent in'), 52000, 0.01); assert.equal(r.tone, 1);
  const n = go('au', 'rental', { when: 'est' }); assert.ok(row(n, 'From July 2027') > n.main[1]); assert.ok(go('au', 'help-debt', { salary: 30000 }).err); near(go('au', 'help-debt', { debt: 1000, grow: 0, salary: 120000 }).rows[1][1], 1000, 0.01);
});
test('US: self-employment tax and college savings', () => {
  near(row(go('us', 'self-employed', { earn: 50000, costs: 0 }), 'Social'), 50000 * 0.9235 * 0.153, 1); const v = { up: 0, r: 0, age: 8, cost: 1000, part: 100, saved: 0, m: 0 }; near(go('us', 'college', v).main[1], 4000 / 120, 0.01);
});
