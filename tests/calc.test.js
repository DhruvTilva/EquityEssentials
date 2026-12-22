// Run with: node --test tests/
const { test } = require('node:test');
const assert = require('node:assert');
const C = require('../assets/calc.js');
const near = (a, b, tol = 0.01) => assert.ok(Math.abs(a - b) <= tol, `${a} is not within ${tol} of ${b}`);

test('average price', () => near(C.average([{ qty: 10, price: 100 }, { qty: 30, price: 80 }]).avg, 85));
test('shares for a target average round-trips', () => {
  const n = C.sharesForTarget(100, 500, 400, 450);
  near(C.average([{ qty: 100, price: 500 }, { qty: n, price: 400 }]).avg, 450);
  assert.equal(C.sharesForTarget(100, 500, 400, 390), null);
});
test('delivery trade costs, worked by hand', () => {
  const r = C.tradeCost({ seg: 'delivery', buy: 1000, sell: 1100, qty: 100, brokerPct: 0, brokerCap: 0, dp: 15.34 });
  near(r.stt, 210); near(r.stamp, 15); near(r.txn, 6.447); near(r.sebi, 0.21); near(r.gst, 1.198);
  near(r.total, 248.2); near(r.net, 9751.8);
});
test('brokerage cap applies per order, and options use a flat fee', () => {
  near(C.tradeCost({ seg: 'intraday', buy: 1000, sell: 1000, qty: 100, brokerPct: 0.03, brokerCap: 20, dp: 0 }).brokerage, 40);
  near(C.tradeCost({ seg: 'intraday', buy: 100, sell: 100, qty: 100, brokerPct: 0.03, brokerCap: 20, dp: 0 }).brokerage, 6);
  near(C.tradeCost({ seg: 'options', buy: 100, sell: 110, qty: 65, brokerPct: 0, brokerCap: 20, dp: 0 }).stt, 10.725);
});
test('breakeven gives zero net', () => {
  const t = { seg: 'intraday', buy: 250, qty: 40, brokerPct: 0.03, brokerCap: 20, dp: 0 };
  near(C.tradeCost({ ...t, sell: C.breakeven(t) }).net, 0);
});
test('position size is limited by risk, then by cash', () => {
  assert.equal(C.positionSize(500000, 1, 500, 480).qty, 250);
  assert.equal(C.positionSize(10000, 5, 500, 499).qty, 20);
});
test('recovery', () => { near(C.recovery(50), 100); near(C.recovery(20), 25); });
test('bonus and split keep the total cost', () => {
  assert.deepEqual(C.bonusSplit('bonus', 100, 300, 1, 2), { newQty: 150, newAvg: 200 });
  assert.deepEqual(C.bonusSplit('split', 100, 300, 10, 2), { newQty: 500, newAvg: 60 });
});
test('capital gains', () => {
  near(C.capitalGains('long', 500000, 800000, 0, 0).total, 175000 * 0.125 * 1.04);
  near(C.capitalGains('short', 100000, 150000, 0, 0).total, 10400);
  assert.equal(C.capitalGains('long', 100, 50, 0, 0).total, 0);
});
test('Black-Scholes textbook case and put-call parity', () => {
  const c = C.blackScholes('call', 100, 100, 365, 20, 5), p = C.blackScholes('put', 100, 100, 365, 20, 5);
  near(c.price, 10.4506, 0.001); near(p.price, 5.5735, 0.001); near(c.delta, 0.6368, 0.001);
  near(c.price - p.price, 100 - 100 * Math.exp(-0.05), 0.0001);
});
test('option payoff', () => {
  near(C.optionPnl('call', 'buy', 100, 5, 10, 120), 150);
  near(C.optionPnl('put', 'sell', 100, 5, 10, 80), -150);
});
test('valuation', () => {
  near(C.graham(10, 100), 150);
  near(C.dcf(100, 0, 5, 0, 10, 0, 1).ev, 1000);
});
test('SIP matches the closed-form annuity', () => {
  const i = 0.01, n = 120;
  near(C.sip(5000, 12, 10).value, (5000 * ((1 + i) ** n - 1) * (1 + i)) / i, 0.01);
  near(C.sip(C.sipForGoal(1e7, 12, 15, 10), 12, 15, 10).value, 1e7, 0.01);
});
test('SWP runs out when withdrawals are too high', () => {
  assert.equal(C.swp(120000, 10000, 0, 2).lasted, 12);
  assert.equal(C.swp(1e6, 5000, 8, 10).lasted, null);
});
test('CAGR and XIRR agree on a single holding', () => {
  near(C.cagr(100, 200, 5), 14.87);
  near(C.xirr([{ t: Date.UTC(2020, 0, 1), amount: -100 }, { t: Date.UTC(2020, 0, 1) + 5 * 31536e6, amount: 200 }]), 14.87);
  near(C.xirr([{ t: 0, amount: -100 }, { t: 31536e6, amount: 60 }]), -40);
  assert.equal(C.xirr([{ t: 0, amount: -100 }]), null);
});
test('PPF, 1.5 lakh a year for 15 years at 7.1%', () => near(C.ppf(150000, 7.1, 15).value, 4068209, 1));
test('EMI', () => { near(C.emi(1000000, 9, 120).pay, 12667.58); near(C.emi(1200, 0, 12).pay, 100); });
test('retirement corpus lasts exactly to the end', () => {
  const o = { expense: 50000, age: 30, retire: 60, life: 85, inflation: 6, pre: 12, post: 8, saved: 0 };
  const r = C.retirement(o);
  let bal = r.corpus, w = r.atRetire;
  for (let m = 0; m < 300; m++) { bal = (bal - w) * 1.08 ** (1 / 12); w *= 1.06 ** (1 / 12); }
  near(bal, 0, 1); near(C.sip(r.sip, 12, 30).value, r.corpus, 1);
});

test('FD or fund: FD is taxed yearly, the fund once at sale', () => {
  const r = C.fdOrFund(500000, 5, 7, 11, 20);
  near(r.fd, 659424.19); near(r.fund, 814250.3); near(r.fundTax, 28278.78);
  near(C.fdOrFund(500000, 5, 7, r.needed, 20).fund, r.fd);
  near(C.fdOrFund(100000, 1, 8, 5, 0).fund, 105000); // gain is inside the tax-free limit
});
