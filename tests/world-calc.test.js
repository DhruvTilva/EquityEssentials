const { test } = require('node:test');
const assert = require('node:assert');
const W = require('../assets/world-calc.js');
const C = require('../assets/calc.js');
const near = (a, b, tol = 0.01) => assert.ok(Math.abs(a - b) <= tol, `${a} is not within ${tol} of ${b}`);

test('US brackets match the running totals printed in the IRS tables', () => {
  const at = (y, s, n) => W.bandTax(W.usBands(y, s), n);
  near(at(2026, 'single', 50400), 5800); near(at(2026, 'single', 256225), 58448); near(at(2026, 'joint', 768700), 206583.5); near(at(2026, 'head', 640600), 191171);
  near(at(2027, 'single', 661375), 199237.75); near(at(2027, 'joint', 793650), 213290.5); near(at(2027, 'head', 661350), 197360);
});
test('US long-term gain is split across the 0%, 15% and 20% bands', () => {
  const g = (o) => W.usGains({ year: 2026, status: 'single', term: 'long', buy: 0, cost: 0, ...o });
  near(g({ sell: 10000, income: 30000 }).total, 0);
  const r = g({ sell: 10000, income: 44450 }); near(r.at[0], 5000); near(r.total, 750);
  const h = g({ sell: 100000, income: 500000 }); near(h.at[1], 45500); near(h.at[2], 54500); near(h.tax, 6825 + 10900); near(h.niit, 3800);
});
test('US short-term gain is taxed like income, and a loss has no tax', () => {
  near(W.usGains({ year: 2026, status: 'single', term: 'short', buy: 0, cost: 0, sell: 10000, income: 60000 }).total, 2200);
  assert.equal(W.usGains({ year: 2026, status: 'single', term: 'long', buy: 10, sell: 5, cost: 0, income: 0 }).total, 0);
});
test('401(k) limits by age, match and cap', () => {
  assert.equal(W.k401Limit(2027, 40), 25500); assert.equal(W.k401Limit(2027, 50), 34000); assert.equal(W.k401Limit(2027, 61), 37250); assert.equal(W.k401Limit(2027, 64), 34000);
  const r = W.k401({ year: 2027, salary: 100000, give: 6, match: 50, upTo: 6, age: 30, retire: 31, balance: 0, rate: 0, raise: 0 });
  near(r.mine, 6000); near(r.boss, 3000); near(r.value, 9000); near(r.missed, 0);
  near(W.k401({ year: 2027, salary: 100000, give: 3, match: 50, upTo: 6, age: 30, retire: 31, balance: 0, rate: 0, raise: 0 }).missed, 1500);
  assert.equal(W.k401({ year: 2027, salary: 400000, give: 10, match: 0, upTo: 0, age: 30, retire: 31, balance: 0, rate: 0, raise: 0 }).mine, 25500);
});
test('tax now or later is equal when the rates are equal', () => { const r = W.nowOrLater(5000, 20, 7, 22, 22); near(r.now, r.later); assert.ok(W.nowOrLater(5000, 20, 7, 22, 12).later > r.now); });
test('UK gains match the two worked examples on GOV.UK', () => {
  // GOV.UK gives taxable income of £20,000, which is £32,570 before the allowance.
  near(W.ukGains({ buy: 0, sell: 12600, cost: 0, used: 0, income: 32570 }).total, 1728);
  near(W.ukGains({ buy: 0, sell: 52600, cost: 0, used: 0, income: 32570 }).total, 3186 + 7656);
});
test('UK allowance taper and dividends', () => {
  near(W.ukAllowance(110000), 7570); near(W.ukAllowance(130000), 0);
  near(W.ukDividend(30000, 3000).tax, 2500 * 0.1075); near(W.ukDividend(60000, 3000).tax, 2500 * 0.3575); near(W.ukDividend(0, 12570).tax, 0);
  near(W.ukDividend(49270, 3000).tax, 500 * 0.1075 + 2000 * 0.3575); near(W.ukDividend(200000, 1500).tax, 393.5);
});
test('UK trade costs and break-even', () => { const r = W.ukTrade({ price: 10, qty: 100, sell: 11, fee: 5, stamped: true }); near(r.stamp, 5); near(r.total, 15); near(r.net, 85); near(r.breakeven, 10.15); });
test('Canadian mortgage uses twice-yearly interest', () => { near(W.canadaRate(5), 4.9487, 0.001); near(C.emi(400000, W.canadaRate(5), 300).pay, 2326.42, 0.05); });
test('Australian tax matches the published totals', () => {
  near(W.bandTax(W.WORLD.au.income, 45000), 4020); near(W.bandTax(W.WORLD.au.income, 135000), 31020); near(W.bandTax(W.WORLD.au.income, 190000), 51370);
  near(W.auTax(100000), 4020 + 16500 + 2000); near(W.auTax(20000), 270);
});
test('Australian gain: half is left out after 12 months', () => {
  near(W.auGains({ buy: 0, sell: 10000, cost: 0, long: true, income: 90000 }).total, 1600);
  near(W.auGains({ buy: 0, sell: 10000, cost: 0, long: false, income: 90000 }).total, 3200);
});
test('Franking credit is $30 on a fully franked $70 dividend, and can be refunded', () => {
  const r = W.franking({ dividend: 70, franked: 100, company: 30, income: 90000 }); near(r.credit, 30); near(r.due, 2);
  near(W.franking({ dividend: 70, franked: 100, company: 30, income: 0 }).due, -30);
});
test('Super: 12% employer money less 15% tax, limited by the cap', () => {
  near(W.superannuation({ salary: 100000, extra: 0, age: 30, retire: 31, balance: 0, rate: 0, raise: 0 }).value, 10200);
  const r = W.superannuation({ salary: 100000, extra: 50000, age: 30, retire: 31, balance: 0, rate: 0, raise: 0 }); near(r.value, 27625); assert.equal(r.capped, true);
});
test('Reinvested dividends and money transfers', () => {
  near(W.reinvest(1000, 5, 0, 0, 2).value, 1102.5); near(W.reinvest(1000, 5, 0, 0, 2).spent, 1100);
  const t = W.transfer(1000, 10, 0.9, 1); near(t.got, 891); near(t.hidden, 99); near(t.cost, 109);
});
test('A tax-free account beats a taxed one by the tax on the gain', () => { const s = W.shelter(1000, 2, 10, (g) => g * 0.2); near(s.value, 2310); near(s.tax, 62); });

// Copied from the calendars on the NYSE, London Stock Exchange, TSX and ASX websites in December 2026. * means an early close.
const CALENDARS = {
  us: '2026-12-24* 2026-12-25 2027-01-01 2027-01-18 2027-02-15 2027-03-26 2027-05-31 2027-06-18 2027-07-05 2027-09-06 2027-11-25 2027-11-26* 2027-12-24 2028-01-17 2028-02-21 2028-04-14 2028-05-29 2028-06-19 2028-07-03* 2028-07-04 2028-09-04 2028-11-23 2028-11-24* 2028-12-25',
  uk: '2026-12-24* 2026-12-25 2026-12-28 2026-12-31* 2027-01-01 2027-03-26 2027-03-29 2027-05-03 2027-05-31 2027-08-30 2027-12-24* 2027-12-27 2027-12-28 2027-12-31*',
  ca: '2026-12-24* 2026-12-25 2026-12-28 2027-01-01 2027-02-15 2027-03-26 2027-05-24 2027-07-01 2027-08-02 2027-09-06 2027-10-11 2027-12-24* 2027-12-27 2027-12-28',
  au: '2026-12-24* 2026-12-25 2026-12-28 2026-12-31* 2027-01-01 2027-01-26 2027-03-26 2027-03-29 2027-06-14 2027-12-24* 2027-12-27 2027-12-28 2027-12-31*',
};
test('holiday rules match every date the four exchanges have published', () => {
  for (const [c, text] of Object.entries(CALENDARS)) {
    const want = text.split(' '), last = want.at(-1).slice(0, 4), got = [2026, 2027, 2028].flatMap((y) => W.holidays(c, y)).filter((x) => x[0] >= '2026-12-22' && x[0].slice(0, 4) <= last).map((x) => x[0] + (x[2] ? '*' : ''));
    assert.deepEqual(got, want, c);
  }
});
test('holiday rules never give a weekend or the same day twice', () => {
  for (const c of ['us', 'uk', 'ca', 'au']) for (let y = 2026; y < 2060; y++) { const l = W.holidays(c, y).map((x) => x[0]); assert.equal(new Set(l).size, l.length, c + y); for (const d of l) assert.ok(new Date(d).getUTCDay() % 6, c + d); }
});
test('an official UK list adds one-off holidays', () => {
  const base = W.holidays('uk', 2028), list = base.filter((x) => !x[2]).map((x) => [x[0], x[1]]);
  assert.deepEqual(W.holidays('uk', 2028, list), base); assert.equal(W.holidays('uk', 2028, [...list, ['2028-06-05', 'Special day']]).length, base.length + 1);
});
test('tax years move forward with the clock', () => {
  const k = { 2026: 1, 2027: 1, 2028: 1 };
  assert.deepEqual(W.taxYears(k, 2026), { now: 2026, show: [2026, 2027] }); assert.deepEqual(W.taxYears(k, 2028), { now: 2028, show: [2027, 2028] }); assert.deepEqual(W.taxYears(k, 2035).now, 2028);
});

test('take-home pay', () => {
  const t = (o) => W.takeHome({ salary: 35000, pension: 0, how: 'net', loan: 0, pg: false, scot: false, ...o });
  near(t({}).tax, 4486); near(t({}).ni, 1794.4); near(t({}).net, 28719.6);
  near(t({ salary: 12570 }).net, 12570);
  near(t({ salary: 60000 }).tax, 7540 + 3892); near(t({ salary: 60000 }).ni, 3016 + 194.6);
  near(t({ salary: 125140 }).tax, 7540 + (125140 - 37700) * 0.4);
  near(t({ scot: true }).tax, 3967 * 0.19 + 12989 * 0.2 + (22430 - 16956) * 0.21);
  near(t({ loan: 2, pg: true }).loan, 5615 * 0.09 + 14000 * 0.06);
  // Each way of paying 5% into a pension: before tax saves tax, salary sacrifice also saves National Insurance.
  near(t({ pension: 5 }).net, 28719.6 - 1750 + 350); near(t({ pension: 5, how: 'sac' }).net, 28719.6 - 1750 + 350 + 140); near(t({ pension: 5, how: 'ras' }).net, 28719.6 - 1400);
  near(t({ salary: 60000, pension: 10, how: 'ras' }).tax, t({ salary: 60000 }).tax - 6000 * 0.2);
});
test('tax on savings interest matches the GOV.UK examples and the 2027 rates', () => {
  near(W.savingsTax(16000, 200, '2026-12-01').tax, 0); near(W.savingsTax(30000, 1300, '2026-12-01').tax, 60); near(W.savingsTax(30000, 1300, '2027-04-06').tax, 72);
  near(W.savingsTax(60000, 1000, '2026-12-01').tax, 200); near(W.savingsTax(200000, 1000, '2026-12-01').tax, 450); near(W.savingsTax(0, 18570, '2026-12-01').tax, 0);
});
test('student loan', () => {
  const s = (o) => W.studentLoan({ balance: 45000, plan: '5', salary: 35000, raise: 0, lift: 0, left: 1, extra: 0, ...o });
  near(s({}).paid, 900); assert.ok(s({}).cancelled > 45000);
  const done = s({ balance: 900, left: 10, salary: 37000 }); assert.ok(done.months < 12 && !done.cancelled && done.paid > 900 && done.paid < 920);
  assert.equal(s({ salary: 20000, left: 40 }).paid, 0);
});
test('Premium Bonds chances', () => { const b = W.premiumBonds(21000); near(b.month, 63.21, 0.02); near(b.prizes, 12); near(W.premiumBonds(10000).average, 435); });
