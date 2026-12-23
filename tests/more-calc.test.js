const { test } = require('node:test');
const assert = require('node:assert');
const M = require('../assets/more-calc.js');
const near = (a, b, d = 1) => assert.ok(Math.abs(a - b) <= d, `${a} is not ${b}`);

test('US pay: Texas single 2026, checked by hand', () => {
  const p = M.usPay({ year: 2026, status: 'single', salary: 60000, state: 'TX' });
  near(p.fed, 1240 + (43900 - 12400) * 0.12); near(p.ss, 3720); near(p.medicare, 870); assert.equal(p.state, 0); near(p.net, 60000 - 5020 - 4590);
  near(M.usPay({ year: 2026, status: 'single', salary: 300000, state: 'TX' }).ss, 11439); near(M.usPay({ year: 2027, status: 'single', salary: 300000, state: 'TX' }).ss, 11922.6);
  near(M.usPay({ year: 2026, status: 'single', salary: 300000, state: 'TX' }).medicare, 4350 + 900);
});
test('every US state gives a sensible tax that rises with pay', () => {
  const codes = Object.keys(M.WORLD.us.states); assert.equal(codes.length, 51);
  for (const c of codes) for (const s of ['single', 'joint', 'head']) { let last = -1; for (let i = 0; i <= 400000; i += 2500) { const fed = M.usPay({ year: 2026, status: s, salary: Math.max(1, i), state: 'TX' }).fed, t = M.stateTax(c, s, i, fed, 2026); assert.ok(t >= last - 0.01 && t <= i * 0.11, `${c} ${s} ${i} ${t} after ${last}`); last = t; } }
});
test('US states by hand', () => {
  near(M.stateTax('IL', 'single', 60000, 0, 2026), (60000 - 2850) * 0.0495); near(M.stateTax('CO', 'joint', 100000, 0, 2026), 67800 * 0.044); near(M.stateTax('OH', 'single', 60000, 0, 2026), 332 + (57850 - 26050) * 0.0275);
  near(M.stateTax('CA', 'single', 75900, 0, 2026), 114.56 + 314.02 + 628.16 + 998.22 + 840.16 - 158); near(M.stateTax('SC', 'single', 95000, 0, 2026), 597 + 65000 * 0.0521);
});
test('Social Security and CPP ages', () => {
  near(M.ssShare(62), 70, 0.01); near(M.ssShare(64), 80, 0.01); near(M.ssShare(65), 86.67, 0.01); near(M.ssShare(70), 124, 0.01); near(M.cppShare(60), 64, 0.01); near(M.cppShare(70), 142, 0.01);
  const c = M.claim(1000, M.ssShare, 62, 70, 90); near(c.list[0].month, 700, 0.01); assert.equal(c.best.age, 70); near(M.evenAge(c.list[0], c.list[8]), (1240 * 70 - 700 * 62) / 540, 0.01);
});
test('refinance', () => { const r = M.refinance({ balance: 300000, rate: 7, left: 30, newRate: 6, newYears: 30, cost: 6000 }); near(r.now, 1995.91, 0.02); near(r.next, 1798.65, 0.02); near(r.even, 30.4, 0.1); });
test('Canada pay: contributions and tax by hand', () => {
  const max = M.caPay({ year: 2027, salary: 200000, prov: 'on' }); near(max.cpp, 4637, 0.01); near(max.ei, 1161.12, 0.01); near(M.caPay({ year: 2026, salary: 200000, prov: 'on' }).cpp, 4646.45, 0.01); near(M.caPay({ year: 2027, salary: 200000, prov: 'qc' }).cpp, 5039.6, 0.01); near(M.caPay({ year: 2027, salary: 200000, prov: 'qc' }).ei, 913.32 + 455.8, 0.01);
  const a = M.caPay({ year: 2027, salary: 60000, prov: 'ab' }), core = 56500 * 0.0475, inc = 60000 - 565; near(a.fed, 0.14 * (inc - 16879 - core - 984 - 1540)); near(a.prov, 0.08 * (inc - 23225 - core - 984));
  for (const y of [2026, 2027]) for (const p of Object.keys(M.WORLD.ca.names)) { let last = 0; for (let s = 5000; s < 500000; s += 5000) { const r = M.caPay({ year: y, salary: s, prov: p }); assert.ok(r.net > last && r.net <= s, `${p} ${s}`); last = r.net; } }
});
test('land transfer tax', () => {
  near(M.landTax({ place: 'on', price: 368000, first: true }).total, 0, 6); near(M.landTax({ place: 'toronto', price: 800000 }).total, 24950); near(M.landTax({ place: 'toronto', price: 800000, first: true }).total, 24950 - 8475);
  near(M.landTax({ place: 'bc', price: 800000, first: true }).total, 6000); near(M.landTax({ place: 'bc', price: 1101000, fresh: true }).total, 400.4, 0.1); near(M.landTax({ place: 'montreal', price: 700000 }).total, 9303.5, 0.1);
});
test('Canada: minimum down payment, insurance and the stress test', () => {
  assert.equal(M.caMinDown(500000), 25000); assert.equal(M.caMinDown(800000), 55000); assert.equal(M.caMinDown(1500000), 300000);
  const r = M.caAfford({ income: 120000, debts: 0, home: 400, down: 40000, rate: 4.5, years: 25 }); assert.equal(r.test, 6.5); assert.ok(r.price > 450000 && r.price < 560000, r.price); assert.ok(r.fee > 0);
  assert.ok(M.caAfford({ income: 400000, debts: 0, home: 400, down: 25000, rate: 4.5, years: 25 }).held);
});
test('UK: tax on buying a home', () => {
  const t = (place, buyer, price) => M.homeTax({ place, buyer, price });
  near(t('england', 'next', 295000), 4750); near(t('england', 'first', 500000), 10000); near(t('england', 'first', 500001), 15000); near(t('england', 'more', 300000), 20000);
  near(t('scotland', 'next', 300000), 4600); near(t('scotland', 'first', 300000), 4000); near(t('scotland', 'more', 300000), 28600); near(t('wales', 'next', 300000), 4500); near(t('wales', 'more', 300000), 9000 + 5950 + 5000);
});
test('UK: redundancy pay', () => {
  const r = M.redundancy({ age: 45, years: 10, week: 600 }); assert.equal(r.weeks, 12); assert.equal(r.total, 7200); assert.equal(M.redundancy({ age: 65, years: 30, week: 900 }).total, 22530); assert.equal(M.redundancy({ age: 23, years: 3, week: 400 }).weeks, 2);
});
test('Australia: pay and study loan', () => {
  const p = M.auPay({ salary: 100000, debt: true }); near(p.tax, 4020 + 16500); near(p.medicare, 2000); near(p.loan, (100000 - 69528) * 0.15); near(M.auPay({ salary: 129717, debt: true }).loan, 9028); near(M.auPay({ salary: 200000, debt: true }).loan, 20000); near(M.auPay({ salary: 112000, inside: true }).pay, 100000);
});
test('Australia: stamp duty matches the figures on official pages', () => {
  const d = (state, buyer, price, fresh) => M.auDuty({ state, buyer, price, fresh }).tax;
  near(d('nsw', 'first', 850000), 9797); near(d('nsw', 'first', 990000), 37228); near(d('nsw', 'next', 3870000), 194137); near(d('qld', 'first', 730000), 6555); near(d('qld', 'next', 850000), 24100); assert.equal(d('qld', 'first', 650000), 0);
  near(d('wa', 'next', 725000), 28453); near(d('sa', 'next', 650000), 29580); near(d('sa', 'next', 700000), 32330); near(d('tas', 'next', 500000), 18247.5); near(d('vic', 'next', 440000), 18370); near(d('vic', 'invest', 960000), 52670); near(d('nt', 'next', 525000), 25988);
  near(d('act', 'next', 500000), 8408); assert.equal(d('act', 'first', 900000), 0);
});
test('affordability in the US and Australia', () => {
  const u = M.usAfford({ income: 100000, debts: 0, down: 40000, rate: 6.5, years: 30, extra: 1.5 }); near(u.pay + u.side, 2333.33, 0.1);
  const a = M.auAfford({ income: 120000, spend: 3000, debts: 0, down: 100000, rate: 6, years: 30 }); assert.equal(a.test, 9); assert.ok(a.loan > 400000 && a.loan <= 720000, a.loan);
});
test('card payoff, rent or buy, pay and sales tax', () => {
  const c = M.cardPayoff(5000, 24, 200); assert.equal(c.months, 36); assert.equal(M.cardPayoff(5000, 24, 100), null); assert.equal(M.cardPayoff(1200, 0, 100).months, 12);
  const same = M.rentOrBuy({ price: 100000, down: 100000, rate: 5, term: 25, rent: 0, years: 10, grow: 5, rentUp: 0, earn: 0, keep: 0, buyCost: 0, sellCost: 0 }); near(same.buy, 162889.46); near(same.rent, 100000);
  near(M.payRate(25, 'hour', 40, 52).year, 52000); near(M.payRate(52000, 'year', 40, 52).hour, 25); near(M.salesTax(120, 20, 'take').tax, 20, 0.001); near(M.salesTax(100, 20, 'add').after, 120, 0.001);
});

test('UK: Child Benefit and Inheritance Tax', () => {
  const two = M.childUk(2, 50000); near(two.year, 2337.4); assert.equal(two.back, 0);
  assert.equal(M.childUk(1, 70000).share, 50); assert.equal(M.childUk(1, 60199).share, 0); assert.equal(M.childUk(3, 90000).net < 1, true);
  const E = (estate, home = 0, two = false, gift = 0) => M.estateTax({ estate, home, two, gift }).tax;
  assert.equal(E(500000), 70000); assert.equal(E(500000, 300000), 0); assert.equal(E(1000000, 400000, true), 0); assert.equal(E(2350000, 500000), (2350000 - 325000) * 0.4); assert.equal(E(600000, 100000), 70000); assert.equal(E(900000, 0, false, 600000), 0);
});
test('Canada: child benefit matches the examples on canada.ca', () => {
  for (const [u, o, income, pay] of [[1, 0, 45000, 7683.59], [1, 0, 100000, 4485.11], [2, 0, 60000, 13376], [2, 0, 125000, 7889.28], [0, 3, 50000, 18414.03], [0, 3, 150000, 6800.76], [0, 4, 45000, 25976.51], [0, 4, 200000, 6142.47]]) assert.ok(Math.abs(M.childCa(u, o, income).year - pay) < 0.02, `${u} ${o} ${income}`);
  assert.equal(M.childCa(1, 0, 900000).year, 0);
});
test('US: required withdrawals', () => {
  const r = M.rmd(75, 246000, 0); near(r[0].take, 10000); assert.equal(r.length, 10); near(M.rmd(100, 6400, 5)[0].take, 1000); assert.equal(M.rmd(120, 100, 0)[0].life, 2);
});
test('Australia: redundancy pay', () => {
  assert.deepEqual([0, 1, 5, 9, 10, 30].map((y) => M.auRedundancy(y, 1000).weeks), [0, 4, 10, 16, 12, 12]); assert.equal(M.auRedundancy(10, 1000).free, 81608);
});

test('mortgage: payment, extra, fixed deal, offset and half payments', () => {
  const q = { loan: 320000, rate: 6.5, years: 30 }, a = M.homeLoan(q); near(a.pay, 2022.62); assert.equal(a.months, 360); assert.ok(Math.abs(a.interest - 408142) < 5); assert.equal(a.points.length, 31);
  const e = M.homeLoan({ ...q, extra: 300 }); assert.ok(e.months < 300 && e.interest < a.interest - 90000);
  const h = M.homeLoan({ ...q, half: true }); assert.ok(h.months > 280 && h.months < 300, h.months);
  const f = M.homeLoan({ loan: 200000, rate: 4, years: 25, fixed: 5, later: 7 }); assert.ok(f.next > f.pay * 1.2); assert.equal(f.months, 300); near(f.next, M.monthly(f.atChange.left, 7, 240));
  assert.ok(M.homeLoan({ ...q, offset: 50000 }).interest < a.interest - 100000); assert.equal(M.homeLoan({ ...q, rate: 0 }).interest, 0);
  assert.equal(Math.round(M.homeLoan({ ...q, loan: 360000 }).monthAt(320000) / 12), 8);
});

test('rules that start in 2027 apply only to 2027', () => {
  const p = (year, state, salary = 100000) => M.usPay({ year, status: 'single', salary, state }).state, y = Object.keys(M.WORLD.us.years); assert.ok(y.includes('2027'));
  for (const k of ['CO', 'IN', 'MS', 'NC', 'MT', 'NE', 'NY', 'HI']) assert.ok(p(2027, k) < p(2026, k), k); assert.ok(p(2027, 'RI', 2e6) > p(2026, 'RI', 2e6) + 9000);
  near(M.WORLD.us.states.NY.single[0][1], 3.8); near(M.WORLD.us.states.NY.single[4][1], 5.8); assert.equal(M.WORLD.us.states.NY.before.single[0][1], 3.9);
  assert.ok(M.caPay({ year: 2027, salary: 80000, prov: 'qc' }).net > M.caPay({ year: 2026, salary: 80000, prov: 'qc' }).net);
  const t = M.landTax({ place: 'toronto', price: 4e6 }); assert.equal(Math.round(t.city - M.landTax({ place: 'toronto', price: 3e6 }).city), 44000);
  near(M.caFee(95, 25), 4); near(M.caFee(85, 30), 3); assert.equal(M.caFee(80, 30), 0);
});

test('state insurance taken from pay', () => {
  const p = (state, year = 2026, salary = 100000) => M.usPay({ year, status: 'single', salary, state }).insure;
  near(p('CA'), 1300); near(p('CA', 2027, 300000), 4200); near(p('NY'), 411.91 + 31.2); near(p('NY', 2027), 451.81 + 31.2); near(p('NJ'), 190.4 + 190 + 230); near(p('RI', 2027, 200000), 1200); near(p('CO', 2026, 300000), 184500 * 0.0044);
  near(p('TX'), 0); near(p('MD'), 0); near(p('MD', 2027), 450); assert.equal(M.insurance('CT', 2028)[0][1], 0.5);
  const all = M.usPay({ year: 2026, status: 'single', salary: 60000, state: 'CA' }); near(all.net, 60000 - all.fed - all.ss - all.medicare - all.state - 780);
});
