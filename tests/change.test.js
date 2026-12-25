// What happens when a government changes a number: every page that uses it follows, and nothing else moves.
// All changes here are made up and stay in memory. The expected amounts are worked out by hand, not by the site's own code.
const { test } = require('node:test'), assert = require('node:assert'), { execFileSync } = require('node:child_process'), path = require('node:path');
const { simulate, differ } = require('../tools/impact.js'), { typed, fresh } = require('../tools/typed.js'), { site, read } = require('../tools/site.js'), { save } = require('../tools/save_values.js');
const { P } = site(), COUNTRIES = ['in', 'us', 'uk', 'ca', 'au'], base = Object.fromEntries(COUNTRIES.map((c) => [c, simulate(c, {})]));
const hit = (c, set) => differ(base[c], simulate(c, set)), run = (c, set, id, v) => simulate(c, set, (E) => { const t = E.TOOLS.find((x) => x.id === id), r = t.run({ ...Object.fromEntries(t.f.map((f) => [f.k, f.d])), ...v }); return Object.fromEntries([[r.main[0], r.main[1]], ...(r.rows || []).map(([k, n]) => [k, n])]); });
const row = (o, re) => { const k = Object.keys(o).find((x) => re.test(x)); assert.ok(k, `no line like ${re} in ${Object.keys(o)}`); return o[k]; }, close = (a, b, why) => assert.ok(Math.abs(a - b) < 1, `${why}: ${a}, expected ${b}`);
const has = (list, ids) => { for (const id of ids) assert.ok(list.includes(id), id + ' did not change: ' + list); };

test('India: the first tax slab ends ₹1,00,000 later', () => {
  // 5% on ₹1,00,000 less, and 4% cess on that: ₹5,200.
  const set = { 'in.tax.tops.0': P.in.tax.tops[0] + 1e5 }, v = { income: 2500000 }, id = 'income-tax';
  close(row(run('in', {}, id, v), /New regime/) - row(run('in', set, id, v), /New regime/), 5200, 'tax');
  has(hit('in', set), ['in/income-tax', 'in/salary', 'in/job-offer', 'learn/in/old-or-new-tax-regime']);
});
test('United States: the standard deduction of one year rises by $1,000', () => {
  // $100,000 for a single person is in the 22% bracket: $220 less federal tax.
  const y = Object.keys(P.us.years)[0], set = { [`us.years.${y}.deduction.single`]: P.us.years[y].deduction.single + 1000 }, v = (year) => ({ salary: 100000, status: 'single', year, give: 0, state: 'TX' }), other = Object.keys(P.us.years)[1];
  const tax = (s, year) => row(run('us', s, 'take-home', v(year)), /federal/i); close(tax({}, y) - tax(set, y), 220, 'tax'); assert.equal(tax({}, other), tax(set, other), 'the other year stays');
  has(hit('us', set), ['us/take-home', 'us/job-offer', 'learn/us/tax-brackets']);
});
test('United Kingdom: National Insurance starts £1,000 later', () => {
  // 8% of £1,000: £80.
  const set = { 'uk.work.ni.0': P.uk.work.ni[0] + 1000 }, ni = (s) => row(run('uk', s, 'take-home', { salary: 40000 }), /national insurance/i); close(ni({}) - ni(set), 80, 'NI');
  has(hit('uk', set), ['uk/take-home', 'uk/job-offer', 'learn/uk/national-insurance']);
});
test('Canada: a rate of British Columbia changes, and no other province', () => {
  const y = Object.keys(P.ca.pay)[0], bands = P.ca.pay[y].prov.bc.bands, set = { [`ca.pay.${y}.prov.bc.bands`]: bands.map(([t, r]) => [t, r + 1]) }, net = (s, prov) => row(run('ca', s, 'take-home', { salary: 90000, prov, year: y, give: 0 }), /take-home/i);
  assert.ok(net({}, 'bc') > net(set, 'bc') + 500); for (const p of Object.keys(P.ca.pay[y].prov)) if (p !== 'bc') assert.equal(net({}, p), net(set, p), p);
});
test('Australia: super rises by one point', () => {
  // 1% of $85,000: $850.
  const set = { 'au.sg': P.au.sg + 1 }, sup = (s) => row(run('au', s, 'take-home', { salary: 85000, inside: 'no' }), /into super/i); close(sup(set) - sup({}), 850, 'super');
  has(hit('au', set), ['au/take-home', 'au/job-offer']); assert.ok(hit('au', set).some((x) => x.startsWith('learn/')));
});
test('starting values and limits of a calculator follow too', () => {
  const f = (c, set, id, k) => simulate(c, set, (E) => ({ ...E.TOOLS.find((t) => t.id === id).f.find((x) => x.k === k) }));
  assert.equal(+f('in', { 'in.rule.ssyHigh': 200000 }, 'ssy', 'y').max, 200000); assert.equal(+f('au', { 'au.sg': 13 }, 'job-offer', 'aPut').d, 13); assert.equal(+f('uk', { 'uk.rule.bondMost': 60000 }, 'premium-bonds', 'amount').max, 60000);
});
test('a change stays in its own country and leaves other tools and examples alone', () => {
  const set = { 'uk.work.ni.0': 13570 }; for (const c of ['in', 'us', 'ca', 'au']) assert.deepEqual(hit(c, set), []);
  const list = hit('uk', set); for (const id of ['uk/sip', 'uk/lumpsum', 'uk/loan', 'uk/vat', 'learn/uk/emergency-savings']) assert.ok(!list.includes(id), id);
  assert.deepEqual(differ(base.uk, simulate('uk', {})), [], 'nothing is left behind');
});
test('a number of a guide changes in every guide that uses it', () => {
  assert.deepEqual(hit('us', { 'us-report-years': 8 }).sort(), ['learn/us/missed-card-payment', 'learn/us/read-credit-report']);
});
test('a wrong or half-finished update is refused, and the site keeps its numbers', () => {
  const before = JSON.stringify(P.uk); assert.throws(() => save({ set: { 'uk.work.ni.2': 80 } })); assert.throws(() => save({ set: { 'uk.nothing': 1 } })); assert.throws(() => save({ set: { 'uk.work.ni.2': 9, 'uk.work.ni.3': 'x' } }));
  assert.equal(JSON.stringify(site().P.uk), before); assert.throws(() => simulate('uk', { 'uk.nothing.here': 1 }), /no value/);
});
test('the preview command shows old and new, and writes nothing', () => {
  const go = (...a) => execFileSync('node', [path.join(__dirname, '../tools/impact.js'), ...a], { encoding: 'utf8', stdio: 'pipe' }), was = read('assets/rates-set.js');
  assert.match(go('uk.work.ni.2=9'), /now 8, new 9[\s\S]*uk\/take-home[\s\S]*pages would change/); assert.throws(() => go('uk.nothing=9')); assert.equal(read('assets/rates-set.js'), was);
});
test('no official number is typed into a sentence without somebody having looked at it', () => {
  const l = fresh(); assert.ok(typed().length > 50, 'the check still finds things');
  assert.equal(l.length, 0, 'Use the value itself, or run “node tools/typed.js --keep” if it is only an example (docs/official-numbers.md):\n' + l.slice(0, 5).map((x) => `${x.at}: ${x.s} (${x.p})`).join('\n'));
});
