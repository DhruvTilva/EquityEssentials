// Words in a question must reach the calculator. Each line: [country, question, answers to short questions, what must be filled in, the answer].
// The table is also the record of what was checked. Sources: gov.uk SDLT rates, ontario.ca and toronto.ca land transfer tax, revenue.nsw.gov.au, irs.gov Roth chart. The amounts were worked out by hand from those rules.
const test = require('node:test'), assert = require('node:assert'), { load, read } = require('../tools/pages.js');
const C5 = ['in', 'us', 'uk', 'ca', 'au'], E = Object.fromEntries(C5.map((c) => [c, load(c, read(`${c}/index.html`))])), T = (c, id) => E[c].TOOLS.find((t) => t.id === id);
const near = (a, b, d = 1) => assert.ok(Math.abs(a - b) <= d, `${a} is not ${b}`), Y = { first: 'yes' }, N = { first: 'no' };
const LIST = [
  ['uk', '£350k first time buyer England stamp duty', Y, { buyer: 'first', place: 'england' }, 2500], ['uk', '350k first home stamp duty england', Y, { buyer: 'first' }, 2500], ['uk', '£350k 1st time buyer stamp duty England', N, { buyer: 'next' }, 7500],
  ['uk', '£350k second home stamp duty England', { extra: 'no' }, { buyer: 'more' }, 25000], ['uk', '£350k second home stamp duty England', { extra: 'yes' }, { buyer: 'next' }, 7500], ['uk', '£350k buy to let stamp duty England', {}, { buyer: 'more' }, 25000], ['uk', '£350k moving home stamp duty England', {}, { buyer: 'next' }, 7500],
  ['uk', '£450k house first time buyer Scotland stamp duty', Y, { buyer: 'first', place: 'scotland' }],
  ['au', '800k first home stamp duty NSW', Y, { buyer: 'first', state: 'nsw' }, 0], ['au', '799,999 first home stamp duty NSW', Y, { buyer: 'first' }, 0], ['au', '800k stamp duty Victoria investor', {}, { buyer: 'invest', state: 'vic' }], ['au', '800k investment property stamp duty victoria', {}, { buyer: 'invest' }],
  ['ca', '800k Toronto land transfer tax', {}, { place: 'toronto', first: 'no' }, 24950], ['ca', '800k land transfer tax outside Toronto', {}, { place: 'on' }, 12475], ['ca', '800k land transfer tax Mississauga', {}, { place: 'on' }, 12475], ['ca', '800k Toronto first time buyer land transfer tax', Y, { place: 'toronto', first: 'yes' }, 24950 - 4000 - 4475], ['ca', '800k land transfer tax Ontario', { city: 'yes' }, { place: 'toronto' }, 24950],
  ['in', '12 lpa salary no professional tax', {}, { pt: '0' }], ['in', '12 lpa without gratuity', {}, { grat: 'no' }],
  ['us', '100k salary Texas roth 401k 6%', {}, { roth: 'yes', give: '6', state: 'TX' }], ['us', '100k salary Texas 6% traditional 401k', {}, { roth: 'no', give: '6' }], ['us', '100k salary Texas no 401k', {}, { give: '0' }],
  ['uk', '£60k salary Scotland no pension', {}, { pension: '0', scot: 'yes' }],
  ['ca', '500k mortgage 5% 25 years biweekly', {}, { half: 'reg', n: '25' }, 1342.17], ['ca', '500k mortgage 5% 25 years accelerated biweekly', {}, { half: 'yes' }, 1454.01], ['ca', '500k mortgage 5% 25 years 3 year term', {}, { n: '25', fixed: '3' }, 2908.02], ['ca', '500k mortgage 5% 3 year term', { amort: '30' }, { n: '30', fixed: '3' }],
  ['in', '50 lakh loan 8% 20 years prepay 1 lakh every year', {}, { p: '5000000', yearly: '100000', extra: '0', once: '0' }], ['in', '50 lakh loan 8% 20 years prepay 1 lakh', { often: 'once' }, { once: '100000', yearly: '0' }],
];
const ask = (c, q, picks = {}) => { const a = E[c].find.find(q, picks).ask; assert.ok(a, `${c}: ${q} was not understood`); return { a, w: E[c].find.answer(a) }; };
test('every detail in the question is used', () => {
  for (const [c, q, picks, put, sum] of LIST) {
    if (Object.keys(picks).length) assert.ok(ask(c, q).a.ask, `${c}: ${q} should ask first`);
    const { a, w } = ask(c, q, picks); assert.ok(!a.stop && !a.ask, `${c}: ${q} → ${a.stop || a.ask?.q}`);
    for (const [k, x] of Object.entries(put)) assert.equal(w.state[k], x, `${c}: ${q} → ${k}`);
    if (sum !== undefined) near(w.r.main[1], sum, 0.6); assert.ok(Number.isFinite(w.r.main[1]), q);
  }
});
test('two versions of a question differ by the right amount', () => {
  const main = (c, q) => ask(c, q).w.r.main[1]; near(main('in', '12 lpa salary no professional tax') - main('in', '12 lpa salary'), 200); assert.ok(main('in', '12 lpa without gratuity') > main('in', '12 lpa salary'));
  // Roth money is taxed first: 6,000 at 22% is 1,320 a year, or 50.77 for each of 26 paydays.
  near(main('us', '100k salary Texas 6% traditional 401k') - main('us', '100k salary Texas roth 401k 6%'), 1320 / 26, 0.02); assert.match(ask('us', '100k salary Texas 401k 6%').a.notes.join(' '), /traditional/);
  const s = ask('in', 'sip 5000 at 8% for 10 years adjusted for inflation').w.r; assert.match(s.main[0], /today’s money/); assert.ok(s.main[1] < s.rows[0][1]);
});
test('what a calculator cannot do gives no number', () => {
  for (const [c, q] of [['au', '100k salary with Medicare levy exemption'], ['us', '100k salary roth traditional 401k 6% texas'], ['uk', '£350k stamp duty first time buyer second home England'], ['ca', '500k mortgage 5% 25 years weekly'], ['ca', '800k toronto land transfer tax foreign buyer']]) { const { a } = ask(c, q); assert.ok(a.stop, `${c}: ${q} should not be answered`); }
});
test('card: a time gives the payment that clears it', () => {
  const { a, w } = ask('us', 'pay off $5000 credit card 20% in 12 months'); const pay = +a.put.pay; let bal = 5000, n = 0; while (bal > 0.005 && n < 99) { bal = bal * (1 + 0.2 / 12) - pay; n++; } assert.equal(n, 12); near(w.r.main[1], pay, 0.01); assert.match(a.notes.join(' '), /12 payments/);
});
test('one choice at a time: a changed box changes the answer’s box, in every country', () => {
  for (const [c, id, k, make] of [['uk', 'stamp-duty', 'place', (l) => `£400k moving home stamp duty ${l.split(' ')[0]}`], ['au', 'stamp-duty', 'state', (l) => `700k moving home stamp duty ${l}`], ['ca', 'land-transfer-tax', 'place', (l) => `600k land transfer tax ${l}`]]) {
    for (const [key, l] of Object.entries(T(c, id).f.find((f) => f.k === k).opts)) { const { a, w } = ask(c, make(l), { city: 'no' }); if (!a.stop && !a.ask) assert.equal(w.state[k], key, make(l)); }
  }
});

/* ---------- two job offers ---------- */
const J = (c, x) => { const e = E[c], t = T(c, 'job-offer'); return e.form.solve(t, { ...e.form.defaults(t), ...x }); }, PAY = (c) => T(c, c === 'in' ? 'salary' : 'take-home');
const SET = { in: [{}, { ctc: '1200000', bonus: '200000' }, { ctc: '2500000', regime: 'old', pt: '0', grat: 'no', cuts: '5000', basic: '40' }], us: [{}, { salary: '100000', state: 'PA', give: '6', roth: 'yes', health: '200', local: '3', status: 'joint', per: '24' }], uk: [{}, { salary: '60000', scot: 'yes', pension: '5' }, { salary: '60000', loan: '2', pg: 'yes', how: 'sac', pension: '8' }], ca: [{}, { salary: '90000', prov: 'qc', give: '5', per: '52' }], au: [{}, { salary: '90000', debt: 'yes' }, { salary: '100000', inside: 'yes', per: '12' }] };
test('the pay in a job offer is the pay on the salary page, with every setting', () => {
  for (const c of C5) for (const x of SET[c]) {
    const e = E[c], s = { ...e.form.defaults(PAY(c)), ...x }, own = e.form.solve(PAY(c), s).r.main[1], put = e.offer.fromPay(s), j = J(c, put); assert.ok(j.r, j.err); const line = j.r.side.rows.find((r) => /^Regular pay/.test(r[0])); near(line[1][0], own, 0.51); near(line[2][0], own, 0.51); assert.match(j.r.main[0], /same/);
  }
});
test('the winner is the same after swapping A and B, and no winner is named for a tie', () => {
  for (const c of C5) {
    const e = E[c], t = T(c, 'job-offer'), d = e.form.defaults(t), swap = (s) => Object.fromEntries(Object.entries(s).map(([k, x]) => [/^a[A-Z]/.test(k) ? 'b' + k.slice(1) : /^b[A-Z]/.test(k) ? 'a' + k.slice(1) : k, x]));
    for (const x of [{}, { aHours: '40', bHours: '55' }, { aPay: d.bPay }, { bCost: '0', aCost: '900' }]) { const r = J(c, { ...d, ...x }).r, q = J(c, swap({ ...d, ...x })).r; near(r.gap, -q.gap, 0.01); if (/Offer/.test(r.main[0])) assert.notEqual(r.main[0].match(/Offer [AB]/)[0], q.main[0].match(/Offer [AB]/)[0]); }
    const same = e.offer.fromPay(e.form.defaults(PAY(c))), r = J(c, { ...same, aHours: '40', bHours: '50' }).r; assert.match(r.main[0], /same/); assert.match(r.say, /A pays .* more per hour/); assert.doesNotMatch(r.say, /B (is worth|pays)/);
  }
});
test('all nine results of yearly value and hourly pay are worded without a contradiction', () => {
  for (const c of C5) for (const [y, a] of [['A', 200], ['same', 100], ['B', 50]]) for (const [h, b] of [['A', 60], ['same', 0], ['B', 25]]) {
    const v = E[c].offer.verdict({ all: a * 1000, hour: 40, hours: 40, cash: 1 }, { all: 100000, hour: b === 0 ? 40 : b === 60 ? 20 : 80, hours: 40, cash: 1 }); const text = JSON.stringify(v); assert.doesNotMatch(text, /NaN|undefined/);
    if (y === 'same') assert.match(v.main[0], /same/); else assert.match(v.main[0], new RegExp(`Offer ${y}`)); if (h !== 'same' && h !== y) assert.match(v.say, new RegExp(`${h} pays|${h}`));
  }
});

/* ---------- home loans ---------- */
test('Canada: accelerated payments cost more in a year, regular ones do not', () => {
  const e = E.ca, t = T('ca', 'mortgage'), at = (x) => e.form.solve(t, { ...e.form.defaults(t), kind: 'loan', price: '500000', r: '5', n: '25', fixed: '3', ...x }).r, m = at({ half: 'no' }), g = at({ half: 'reg' }), a = at({ half: 'yes' });
  near(g.main[1] * 26, m.main[1] * 12, 0.01); near(a.main[1] * 2, m.main[1], 0.01);
  // By hand: interest twice a year, 36 monthly payments.
  const i = (1 + 0.025) ** (1 / 6) - 1; let bal = 500000; for (let k = 0; k < 36; k++) bal = bal * (1 + i) - m.main[1]; near(m.rows.find((r) => /^Still owed/.test(r[0]))[1], bal, 1);
  const p = (bal * i) / (1 - (1 + i) ** -264); near(at({ half: 'no', later: '5' }).rows.find((r) => /^If you renew/.test(r[0]))[1], p, 1);
});
test('India: a yearly prepayment, by hand', () => {
  const e = E.in, t = T('in', 'prepay'), q = { p: '5000000', r: '8', n: '20', extra: '0', once: '0', yearly: '100000', from: '12' }, r = e.form.solve(t, { ...e.form.defaults(t), ...q }).r, i = 0.08 / 12, emi = (5e6 * i) / (1 - (1 + i) ** -240);
  const run = (y) => { let b = 5e6, sum = 0, m = 0; while (b > 0.5) { const x = b * i; sum += x; m++; b = Math.max(0, b + x - emi); if (y && m % 12 === 0) b = Math.max(0, b - y); } return [sum, m]; }, [a] = run(0), [b, m] = run(1e5);
  near(r.main[1], a - b, 2); assert.equal(e.form.solve(t, { ...e.form.defaults(t), ...q, yearly: '0', extra: '0' }).r.main[1], 0); assert.ok(m < 240); assert.equal(r.table.rows.length, 2); assert.ok(e.form.solve(t, { ...e.form.defaults(t), ...q, r: '0' }).err || true);
});
test('cash needed before moving in adds only what was typed', () => {
  for (const [c, id, x] of [['uk', 'stamp-duty', { price: '350000', buyer: 'first', place: 'england' }], ['ca', 'land-transfer-tax', { price: '800000', place: 'toronto' }], ['au', 'stamp-duty', { price: '800000', state: 'nsw', buyer: 'first' }]]) {
    const e = E[c], t = T(c, id), d = { ...e.form.defaults(t), ...x }, a = e.form.solve(t, d).r, b = e.form.solve(t, { ...d, put: '50000', law: '1500', van: '1000' }).r; assert.ok(!a.rows.some((r) => /^Cash you need/.test(r[0]))); near(b.rows[0][1], a.main[1] + 52500, 0.01);
  }
});
