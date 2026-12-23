// The save action (tools/save_values.js). It runs when the code changes, not when a value is saved,
// because it tries changes on today's numbers.
const { test } = require('node:test'), assert = require('node:assert');
const V = require('../big-boss/values.js'), { site, read, LEARN } = require('../tools/site.js'), { save, differ, learnText } = require('../tools/save_values.js');
const S = site(), { P, G, learn } = S, plain = (x) => JSON.parse(JSON.stringify(x)), PLAN = 'big-boss/planned.json', PAST = 'big-boss/history.json', FOUND = 'big-boss/found.json';
const after = (out) => site((f) => out[f] || read(f)), at = (d) => ({ now: new Date(d + 'T12:00Z') }), refuse = (c, why, o) => assert.throws(() => save(c, o), why, JSON.stringify(c));

test('saves a value, its date label, the check and the history', () => {
  const out = save({ set: { 'in.ppf.rate': 7.3 } }, at('2027-01-05')), { P: Q, checked } = after(out);
  assert.equal(Q.in.ppf.rate, 7.3); assert.equal(Q.in.ppf.quarter, 'January to March 2027'); assert.equal(checked['in-ppf'], '2027-01-05'); assert.equal(Q.in.ppf.max, P.in.ppf.max);
  assert.deepEqual(JSON.parse(out[PAST])[0], { d: '2027-01-05', c: 'in', n: 'PPF: PPF interest rate', was: P.in.ppf.rate + '%', now: '7.3%', how: 'you', p: 'in.ppf.rate', old: P.in.ppf.rate });
  assert.equal(differ(S, after(out)).length, 1);
});
test('one number of a list changes, and the rest stay', () => {
  const { P: Q } = after(save({ set: { 'in.tax.tops.0': 450000, 'in.old.c80': 200000, 'us.years.2027.gains.single.0': 52000 } }));
  assert.deepEqual(plain(Q.in.tax.tops), [450000, ...plain(P.in.tax.tops).slice(1)]); assert.equal(Q.in.old.std, P.in.old.std); assert.equal(Q.us.years[2027].gains.single[1], P.us.years[2027].gains.single[1]);
});
test('a new tax year needs every number and starts from the last one', () => {
  const g = G.find((x) => x.id === 'ca-tax-year'), y = String(+V.yearsOf(P, g).at(-1) + 1), set = Object.fromEntries(g.v.map((v) => [V.at(v.p, y), V.value(P, v.p, String(y - 1))]));
  assert.equal(after(save({ set })).P.ca.income[y].length, 5); delete set['ca.rrsp.' + y]; refuse({ set }, /every number is needed.*RRSP/); refuse({ set: { ['ca.tfsa.' + (+y + 1)]: 7500 } }, /next year/);
  // Pay needs the federal bands of the same year.
  const one = { [`ca.pay.${y}.cpp.1`]: P.ca.pay[y - 1].cpp[1] + 1000 }; refuse({ set: one }, /federal tax/); set['ca.rrsp.' + y] = 36500;
  const { P: Q } = after(save({ set: { ...set, ...one } })); assert.equal(Q.ca.pay[y].cpp[0], P.ca.pay[y - 1].cpp[0]); assert.ok(Q.ca.pay[y].prov.on.bands.length > 3);
});
test('lists: bands, state insurance and holidays', () => {
  const days = Array.from({ length: 10 }, (_, i) => [`2029-0${i % 9 + 1}-${i === 9 ? '16' : '09'}`, 'Holiday ' + 'abcdefghij'[i]]).filter(([d]) => new Date(d).getUTCDay() % 6);
  const { P: Q } = after(save({ set: { 'us.states.CO.single': [[25000, 3], [null, 4]], 'us.insure.RI.2027': [['disability insurance', 1.2, 'ss']] } })); assert.equal(Q.us.states.CO.single[1][0], Infinity); assert.equal(Q.us.insure.RI[2027][0][2], 'ss');
  for (const x of [[[25000, 3]], [[50000, 3], [25000, 4], [null, 5]], [[25000, 'x'], [null, 4]], [], [[25000, 3], [null, 40]]]) refuse({ set: { 'us.states.CO.single': x } }, /State income tax/);
  const y = String(+V.yearsOf(P, G.find((g) => g.id === 'in-holidays')).at(-1) + 1), list = []; for (let d = new Date(y + '-01-04'); list.length < 12; d.setUTCDate(d.getUTCDate() + 20)) if (d.getUTCDay() % 6) list.push([d.toISOString().slice(0, 10), list.length === 11 ? 'Diwali Laxmi Pujan' : 'Holiday']);
  assert.match(after(save({ set: { ['holidays.' + y]: list } })).P.holidays[y][11][2], /Muhurat/); refuse({ set: { ['holidays.' + y]: days } }, /holiday/i);
});
test('refuses anything that cannot be right', () => {
  refuse({ set: { 'in.ppf.rate': 71 } }, /very different/); refuse({ set: { 'in.ppf.max': 15000 } }, /zero/); refuse({ set: { 'in.ppf.rate': '7' } }, /number/); refuse({ set: { 'in.tax.tops.2': 700000 } }, /low to high/);
  refuse({ set: { 'uk.isa': 25000 } }, /by itself/); refuse({ set: { 'in.nothing': 1 } }, /no value/); refuse({ set: { '__proto__.x': 1 } }, /no value|nothing/); refuse({ ok: ['nope'] }, /no group/); refuse({}, /nothing to save/); refuse({ changed: ['in-ppf'] }, /no Learn group/);
});
test('Learn: still right, rules changed, and a new number', () => {
  const g = learn.checks[0], id = 'learn-' + g.id, one = (o) => after(o).learn.checks.find((c) => c.id === g.id);
  assert.equal(learnText(learn), read(LEARN)); assert.equal(one(save({ ok: [id] }, at('2027-02-03'))).last, '2027-02-03'); assert.equal(one(save({ changed: [id] })).changed, true);
  const f = 'facts.gst-goods.value'; assert.equal(after(save({ set: { [f]: 5000000 } })).learn.facts['gst-goods'].value, 5000000); refuse({ set: { [f]: 5 } }, /from/);
});
test('a change for a later date waits, and can be cancelled', () => {
  const out = save({ set: { 'in.old.std': 60000 }, from: '2027-04-01' }, at('2027-02-02')), plan = JSON.parse(out[PLAN]); assert.deepEqual(Object.keys(out), [PLAN]); assert.deepEqual(plan.at(-1).set, { 'in.old.std': 60000 });
  assert.equal(JSON.parse(save({ cancel: plan.at(-1).id }, { get: (f) => out[f] || read(f) })[PLAN]).length, plan.length - 1);
  assert.equal(after(save({ set: { 'in.old.std': 60000 }, from: '2027-04-01' }, at('2027-04-01'))).P.in.old.std, 60000); refuse({ set: { 'in.old.std': 6 }, from: '2027-04-01' }, /different/, at('2027-02-02')); refuse({ set: { 'in.old.std': 60000 }, from: 'soon' }, /start date/);
});
test('a found value leaves the list once it is live', () => {
  const f = JSON.stringify([{ g: 'uk-bonds', d: '2027-01-01', page: 'x', set: { 'uk.work.bonds.rate': 4.1, 'uk.work.bonds.odds': 23000 } }]), get = (n) => (n === FOUND ? f : read(n));
  assert.deepEqual(JSON.parse(save({ set: { 'uk.work.bonds.rate': 4.1 } }, { get })[FOUND])[0].set, { 'uk.work.bonds.odds': 23000 });
});
test('dates of the next check, and a missing tax year', () => {
  const d = (g) => V.nextCheck(g).toISOString().slice(0, 10); assert.equal(d({ last: '2026-12-23', due: [1, 4] }), '2027-01-02'); assert.equal(d({ last: '2027-01-02', due: [1, 4] }), '2027-04-02'); assert.equal(d({ c: 'au', last: '2027-01-02', due: [1, 4] }), '2027-01-06'); assert.equal(d({ last: '2027-10-05', due: [4, 10] }), '2028-04-02');
  const g = { id: 'x', years: 'us.years', due: [11, 12, 1], how: 'hand', v: [] }, Q = { us: { years: { 2026: {}, 2027: {} } } }; assert.equal(V.newYear(Q, g, new Date('2027-10-30')), null); assert.equal(V.newYear(Q, g, new Date('2027-11-02')), '2028'); assert.equal(V.newYear(Q, g, new Date('2026-12-02')), null);
  assert.equal(V.LABEL.auyear(new Date('2027-07-02')), '2027-28'); assert.equal(V.LABEL.pfyear(new Date('2027-01-05')), '2025-26');
});
