const test = require('node:test'), assert = require('node:assert'), C = require('../assets/calc.js'), { load, read } = require('../tools/pages.js');
const near = (a, b, d = 1) => assert.ok(Math.abs(a - b) <= d, `${a} is not ${b}`), C5 = ['in', 'us', 'uk', 'ca', 'au'], E = Object.fromEntries(C5.map((c) => [c, load(c, read(`${c}/index.html`))]));
const go = (c, id, put = {}) => { const t = E[c].TOOLS.find((x) => x.id === id), v = {}; for (const f of t.f) v[f.k] = f.cols ? f.d.map((r) => Object.fromEntries(r.map((x, i) => [f.cols[i][0], +x]))) : f.opts || typeof f.d === 'string' ? f.d : +f.d; return t.run({ ...v, ...put }); };

test('no growth gives back what was put in, and a loss is allowed', () => {
  assert.equal(Math.round(go('in', 'sip', { m: 10000, n: 15, r: 0, step: 0 }).main[1]), 1800000);
  assert.equal(go('in', 'lumpsum', { p: 100000, r: 0, n: 10 }).main[1], 100000);
  near(go('in', 'lumpsum', { p: 100000, r: -10, n: 2, f: '1' }).main[1], 81000, 0.01);
  for (const c of C5) for (const t of E[c].TOOLS) for (const f of t.f) if (f.l === 'Expected yearly return') assert.ok(f.zero, `${c} ${t.id}`);
});
test('a loan without interest gets no advice to save interest', () => assert.match(go('in', 'emi', { r: 0 }).say, /no interest/));
test('fees raise the real yearly rate of a loan', () => {
  const e = C.emi(100000, 12, 12); near(C.realRate(100000, e.pay, 12), 12, 1e-6);
  const r = C.realRate(97000, e.pay, 12); assert.ok(r > 17 && r < 19); near(C.emi(97000, r, 12).pay, e.pay, 1e-6);
});
test('two debts: the highest rate first never costs more', () => {
  const l = [{ owe: 1000, rate: 0, pay: 100 }, { owe: 2000, rate: 24, pay: 100 }], a = C.debtPlan(l, 100, 'rate'), b = C.debtPlan(l, 100, 'size');
  assert.ok(a.interest < b.interest); assert.equal(a.ends.length, 2);
  assert.deepEqual([C.debtPlan([{ owe: 1000, rate: 0, pay: 100 }], 0, 'rate').months, C.debtPlan([{ owe: 1000, rate: 60, pay: 10 }], 0, 'rate')], [10, null]);
  const one = C.debtPlan([{ owe: 100000, rate: 12, pay: C.emi(100000, 12, 12).pay }], 0, 'rate'); near(one.interest, C.emi(100000, 12, 12).interest, 0.01);
});
test('fund fees, life cover and moving a loan match a hand check', () => {
  near(C.fees({ start: 1000, monthly: 0, years: 1, rate: 10, a: 1, b: 0 }).b, 1100, 6);
  assert.equal(C.need(1200, 10, 0), 12000); near(C.need(1000, 2, 10), 1000 + 1000 / 1.1, 0.01);
  const m = C.moveLoan({ left: 1200, rate: 0, years: 1, next: 0, fee: 50 }); assert.equal(m.save, -50); assert.equal(m.back, null);
});
test('pay rise and net worth', () => {
  const r = go('in', 'pay-rise', { pay: 100000, how: 'pct', x: 10, inf: 10, gap: 1 }); near(r.main[1], 110000, 0.01); assert.match(r.say, /only keeps up/);
  assert.equal(go('us', 'net-worth', { cash: 5, inv: 0, ret: 0, home: 0, other: 0, loan: 0, debt: 8 }).main[1], -3);
});
test('the first results of every new tool are complete in every country', () => {
  for (const c of C5) for (const id of ['card', 'budget', 'rent-or-buy', 'debt-order', 'net-worth', 'pay-rise', 'fund-fees', 'life-cover', ...(c === 'us' ? [] : ['switch-loan'])]) {
    const r = go(c, id); assert.ok(!r.err, `${c} ${id}`); assert.doesNotMatch(JSON.stringify(r), /NaN|undefined|null/, `${c} ${id}`);
    for (const x of E[c].TOOLS.find((t) => t.id === id).rel) assert.ok(E[c].TOOLS.some((t) => t.id === x) || x === 'portfolio', `${c} ${id} → ${x}`);
  }
});
