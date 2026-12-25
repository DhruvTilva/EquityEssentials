// “Can I afford this before payday?”: the maths is compared with a second, simple way of working it out.
const test = require('node:test'), assert = require('node:assert'), P = require('../assets/payday.js'), { load, read } = require('../tools/pages.js');
const C5 = ['in', 'us', 'uk', 'ca', 'au'], E = Object.fromEntries(C5.map((c) => [c, load(c, read(`${c}/index.html`))])), T = (c) => E[c].TOOLS.find((t) => t.id === 'payday');
const NOW = '2026-12-24', day = (n, from = NOW) => P.iso(P.num(from) + n);
const go = (x, c = 'in') => T(c).run({ now: NOW, on: NOW, cash: 12000, payday: day(10), bills: 7000, buy: 0, keep: 2000, list: [], coming: [], pay: 0, later: 0, gap: '30', ...x });

// Walks through every day, one payment at a time. Written on its own, so a mistake in the tool is not repeated here.
function walk({ cash, keep, bills, ins, n, buy = 0, on = 0, each = 0 }) {
  let bal = cash, worst = Infinity;
  for (let d = 0; d < n; d++) {
    if (d === on) bal -= buy;
    bal -= each; bills.filter((b) => b.day === d).forEach((b) => { bal -= b.amt; }); worst = Math.min(worst, bal - keep);
    ins.filter((b) => b.day === d).forEach((b) => { bal += b.amt; });
  }
  return worst;
}
test('the examples from the plan give the promised answers', () => {
  let r = go({}); assert.equal(r.free, 3000); assert.equal(r.each, 300); assert.equal(r.most, 3000);
  r = go({ buy: 1200 }); assert.equal(r.free, 1800); assert.equal(r.each, 180);
  r = go({ buy: 3500 }); assert.deepEqual(r.main.slice(0, 2), ['Money you wanted to keep, used', 500]); assert.match(r.say, /above zero/);
  r = go({ cash: 1000, bills: 0, keep: 0, list: [{ date: day(1), amt: 1500 }], coming: [{ date: day(5), amt: 3000 }] }); assert.deepEqual(r.main.slice(0, 2), ['You would be short by', 500]); assert.match(r.say, /tomorrow/); assert.equal(r.each, 0);
});
test('500 random months match the day-by-day walk', () => {
  let seed = 7; const rnd = (n) => { seed = (seed * 1103515245 + 12345) % 2147483648; return seed % n; };
  for (let k = 0; k < 500; k++) {
    const n = 1 + rnd(14), some = (m) => [...Array(rnd(m))].map(() => ({ day: rnd(n), amt: 1 + rnd(400) })), q = { cash: rnd(2500) - 200, keep: rnd(300), buy: rnd(3) ? rnd(900) : 0, bills: some(6), ins: some(4), n }, r = P.plan(q);
    assert.equal(r.t.free, walk(q)); let most = 0; while (walk({ ...q, buy: most + 1 }) >= 0) most++; assert.equal(r.most, most, JSON.stringify(q));
    let each = 0; while (walk({ ...q, each: each + 1 }) >= 0) each++; assert.equal(r.each, each, JSON.stringify(q));
    if (q.buy && r.t.free < 0 && r.base.free >= 0) { let w = -1; for (let d = 1; d < n && w < 0; d++) if (walk({ ...q, on: d }) >= 0) w = d; assert.equal(r.wait, w, JSON.stringify(q)); }
    // One more bill, or more money to keep, never lets someone spend more.
    const b = P.plan({ ...q, bills: [...q.bills, { day: rnd(n), amt: 50 }] }), h = P.plan({ ...q, keep: q.keep + 50 }); for (const x of [b, h]) { assert.ok(x.most <= r.most); assert.ok(x.each <= r.each); }
  }
});
test('dates: today, past, leap day, month end and clock changes', () => {
  assert.match(go({ payday: NOW }).err, /Payday is today/); assert.match(go({ payday: day(-1) }).err, /passed/); assert.match(go({ payday: day(90) }).err, /two months/);
  assert.equal(P.num('2028-03-01') - P.num('2028-02-28'), 2); assert.equal(P.num('2027-03-01') - P.num('2027-02-28'), 1); assert.equal(P.num('2027-03-29') - P.num('2027-03-27'), 2); // the UK clock changes on 28 March 2027
  assert.equal(P.today(new Date(2027, 0, 31, 23, 59)), '2027-01-31'); assert.equal(go({ now: '2028-02-28', on: '2028-02-28', payday: '2028-03-01' }).rows[0][1], 2);
});
test('late pay, unpaid old bills, refunds and an overdraft', () => {
  assert.ok(go({ payday: day(13) }).each < go({}).each); assert.equal(go({ bills: 0, list: [{ date: day(-3), amt: 7000 }] }).free, 3000);
  assert.equal(go({ list: [{ date: day(10), amt: 9000 }] }).free, 3000); assert.match(go({ list: [{ date: day(10), amt: 9000 }] }).say, /not counted/); assert.match(go({ coming: [{ date: day(-1), amt: 50 }] }).err, /has passed/);
  assert.equal(go({ cash: -500, bills: 0, keep: 0 }).main[1], 500); assert.equal(go({ bills: 0, keep: 0 }).each, 1200);
  // Money that arrives on the day of a bill does not cover that bill, because nobody knows which comes first.
  assert.equal(go({ cash: 100, bills: 0, keep: 0, list: [{ date: day(2), amt: 300 }], coming: [{ date: day(2), amt: 300 }] }).main[1], 200);
  assert.equal(go({ bills: 0, keep: 0, cash: 60000, list: [...Array(60)].map((_, i) => ({ date: day(i % 10), amt: 1000 })) }).free, 0);
});
test('after payday nothing is promised without the next pay', () => {
  assert.match(go({ buy: 9000 }).html, /Not known yet/); assert.match(go({ buy: 9000, pay: 40000, later: 20000 }).html, /Buy it on Sunday/); assert.match(go({ buy: 9000, pay: 25000, later: 20000 }).html, /Still too much/);
});
test('an old saved plan asks for today’s balance, and a new balance clears that', () => {
  for (const c of C5) {
    const t = T(c), f = E[c].form, d = f.defaults(t), old = { ...d, on: '2026-01-01' }; assert.ok(f.solve(t, d).r, c); assert.match(f.solve(t, old).err, /balance is from/); const r = t.run(f.parse(t, old).v); assert.ok(f.solve(t, { ...old, ...r.fix[1] }).r);
    assert.deepEqual(f.unpack(t, f.pack(t, d)), { ...d }); assert.doesNotMatch(JSON.stringify(f.solve(t, d).r), /NaN|undefined|Infinity/);
  }
});
test('the prepared page has a fixed example, not today’s date', () => {
  for (const c of C5) { const h = read(`${c}/payday/index.html`); assert.match(h, /Payday is in 10 days/); assert.match(h, /payday\.js/); }
});
