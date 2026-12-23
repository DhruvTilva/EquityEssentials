const { test } = require('node:test');
const assert = require('node:assert');
const I = require('../assets/in-calc.js'), C = require('../assets/calc.js');
const near = (a, b, tol = 0.01) => assert.ok(Math.abs(a - b) <= tol, `${a} is not within ${tol} of ${b}`);

test('new regime: slabs, rebate, marginal relief', () => {
  near(I.incomeTax(1200000, 'new').total, 0); near(I.incomeTax(1500000, 'new').total, 105000 * 1.04); near(I.incomeTax(2500000, 'new').total, 330000 * 1.04);
  near(I.incomeTax(1210000, 'new').total, 10000 * 1.04); near(I.incomeTax(1300000, 'new').total, 75000 * 1.04);
});
test('old regime by age', () => {
  near(I.incomeTax(500000, 'old').total, 0); near(I.incomeTax(1000000, 'old').total, 112500 * 1.04); near(I.incomeTax(1000000, 'old', 'b').total, 110000 * 1.04); near(I.incomeTax(1000000, 'old', 'c').total, 100000 * 1.04);
});
test('surcharge and its marginal relief', () => {
  const at50 = 300000 + 2600000 * 0.3; near(I.incomeTax(5000000, 'new').sur, 0);
  near(I.incomeTax(5100000, 'new').total, (at50 + 100000) * 1.04); near(I.incomeTax(8000000, 'new').sur, (300000 + 5600000 * 0.3) * 0.1);
  near(I.incomeTax(60000000, 'new').sur / I.incomeTax(60000000, 'new').tax, 0.25); near(I.incomeTax(90000000, 'old').sur / I.incomeTax(90000000, 'old').tax, 0.37);
  let last = 0; for (let x = 0; x < 7e7; x += 25000) for (const r of ['new']) { const t = I.incomeTax(x, r).total; assert.ok(t >= last - 0.01, 'tax fell at ' + x); last = t; }
});
test('break-even deductions make both regimes equal', () => {
  const t = I.compareTax({ income: 1500000, salaried: true, age: 'a', less: 0 }), u = I.compareTax({ income: 1500000, salaried: true, age: 'a', less: t.needed });
  near(u.was.total, u.now.total, 1);
});
test('salary adds up to the CTC', () => {
  const s = I.salary({ ctc: 1200000, basic: 50, pf: 'full', grat: true, pt: 2400, regime: 'new' });
  near(s.pf, 72000); near(s.gratuity, 28846.15); near(s.tax, 0); near(s.net + s.pf * 2 + s.gratuity + 2400 + s.tax, 1200000);
  near(I.salary({ ctc: 1200000, basic: 50, pf: 'limit', grat: false, pt: 0, regime: 'new' }).pf, 36000);
});
test('HRA takes the smallest of three', () => {
  assert.deepEqual(I.hra({ basic: 50000, got: 25000, rent: 20000, city: 'big' }), { free: 15000, taxed: 10000, by: 1 });
  near(I.hra({ basic: 50000, got: 30000, rent: 60000, city: 'other' }).free, 20000); near(I.hra({ basic: 50000, got: 30000, rent: 4000, city: 'big' }).free, 0);
});
test('gratuity and leave', () => {
  near(I.gratuity({ basic: 50000, total: 90000, years: 10, months: 0, covered: true }).amount, 288461.54); near(I.gratuity({ basic: 50000, total: 120000, years: 10, months: 7, covered: true }).amount, (60000 * 15 * 11) / 26);
  near(I.gratuity({ basic: 50000, total: 0, years: 10, months: 7, covered: false }).amount, 250000);
  near(I.leavePay({ basic: 60000, days: 90, years: 10, used: 0 }).free, 180000); near(I.leavePay({ basic: 60000, days: 400, years: 20, used: 0 }).free, 600000); near(I.leavePay({ basic: 60000, days: 90, years: 10, used: 2400000 }).free, 100000);
});
test('deposits match published post office and bank figures', () => {
  near(I.fd(100000, 7, 60), 141477.82, 0.5); near(I.rd(5000, 6.7, 60).value, 356830, 3); near(I.ssy(150000, 8.2).value, 7182119, 3000);
  near(1000 * 1.077 ** 5, 1449.03); near((900000 * 7.4) / 1200, 5550); near((3000000 * 8.2) / 400, 61500);
  assert.equal(Math.round((Math.log(2) / Math.log(1.075)) * 12), 115);
});
test('EPF: shares, pension part and interest', () => {
  const e = I.epf({ pay: 25000, on: 'full', rise: 0, saved: 0, rate: 8.25, years: 1 });
  near(e.mine, 36000); near(e.eps, 24990); near(e.boss, 11010); near(e.interest, (3917.5 * 66 * 0.0825) / 12);
  near(I.epf({ pay: 60000, on: 'limit', rise: 0, saved: 0, rate: 8.25, years: 1 }).mine, 36000);
});
test('Atal Pension amounts rise smoothly and fit the promised fund', () => {
  for (const [p, row] of Object.entries(I.APY)) {
    assert.equal(row.length, 23);
    row.forEach((m, k) => { const n = (42 - k) * 12, i = 0.08 / 12, fund = (m * ((1 + i) ** n - 1)) / i; assert.ok(Math.abs(fund / (p * 170) - 1) < 0.035, `${p} at ${18 + k}: ${Math.round(fund)}`); if (k) assert.ok(m > row[k - 1]); });
  }
});
test('loans', () => {
  const x = I.prepay({ p: 3000000, r: 8.5, n: 20, extra: 5000, once: 0 }); assert.equal(x.a.months, 240); near(x.a.interest, C.emi(3000000, 8.5, 240).interest, 5); assert.ok(x.b.months < 190 && x.saved > 700000);
  const f = I.flatRate(500000, 8, 5); near(f.pay, 11666.67); near(C.emi(500000, f.real, 60).pay, f.pay); assert.ok(f.real > 14 && f.real < 15);
  const l = I.loanLimit(80000, 45, 0, 8.5, 20); near(C.emi(l.loan, 8.5, 240).pay, 36000);
});
test('MTF and FIRE', () => {
  const m = I.mtf({ buy: 500, sell: 540, qty: 400, own: 30, rate: 15, days: 73, brokerPct: 0, brokerCap: 0 }); near(m.loan, 140000); near(m.interest, 4200); near(m.net, 16000 - m.charges - 4200);
  const f = I.fire({ expense: 40000, invest: 40000, saved: 0, r: 12, inf: 0, take: 4 }); near(f.today, 12000000); assert.ok(f.months > 140 && f.months < 146); assert.equal(I.fire({ expense: 100000, invest: 100, saved: 0, r: 1, inf: 9, take: 4 }).months, null);
});

test('a bonus inside the CTC is taxed but is not in the monthly pay', () => {
  const a = { ctc: 2000000, basic: 50, pf: 'limit', grat: false, pt: 0, regime: 'new' }, x = I.salary(a), y = I.salary({ ...a, bonus: 300000 });
  assert.equal(x.net, y.net); assert.ok(y.bonus > 0 && y.bonus < 300000); near(y.monthly * 12 + y.bonus, y.net);
  near(I.salary({ ...a, cuts: 12000 }).monthly, x.monthly - 1000);
});
