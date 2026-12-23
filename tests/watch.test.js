const test = require('node:test'), assert = require('node:assert');
const { WATCH, look, irs, irsYear, words, note } = require('../tools/watch.js'), { site } = require('../tools/site.js'), V = require('../big-boss/values.js');
const S = site(), v = (p) => V.get(S.P, p), n = (x) => x.toLocaleString('en-US'), K = v('uk.work'), U = v('us');
// The words that each reader looks for, with the site's own numbers in them.
const PAGES = (o = {}) => ({
  'premium-bonds': `<h3>What's the annual prize fund rate?</h3><p>${o.rate ?? K.bonds.rate}%, variable</p><h3>What are the odds of winning?</h3><p>${n(o.odds ?? K.bonds.odds)} to 1 for every £1</p>`,
  'annual-allowance': `<p>This is &pound;${n(v('uk.pension'))} this tax year.</p>`, 'lifetime-isa': `If the property costs more than £${n(v('uk.lisaHome'))}, you pay`,
  'income-tax-rates': `Basic rate £12,571 to £50,270 ${v('uk.income.0')}% Higher rate £50,271 to £125,140 ${v('uk.income.1')}% Additional rate over £125,140 ${v('uk.income.2')}%`,
  'what-you-pay': `<li>${K.share.main}% of your income over the threshold if you're on Plan 1, 2</li><li>${K.share.pg}% of your income over the threshold if you're on a Postgraduate Loan`,
  tc751: `tax rate for Social Security is ${U.fica.ss}% for the current rate for Medicare is ${U.fica.medicare}% for withholding the ${U.fica.extra}% Additional Medicare`,
  tc559: `the NIIT is ${U.niit.rate} percent on $${n(U.niit.joint)} for married filing jointly $${n(U.niit.single)} for single or head of household`, tc409: `is the lesser of $${n(U.lossLimit)} (`,
});
const get = (o) => async (u, kind) => { if (kind) throw new Error('404'); return PAGES(o)[u.split('/').at(-1)]; }, now = { now: new Date('2026-12-23') };

test('every watched group is in the list, and every watch group has a reader', () => { const l = S.G.filter((g) => g.how === 'watch').map((g) => g.id); assert.deepEqual([...new Set(['us-tax-year', ...WATCH.map((w) => w.g)])].sort(), l.sort()); });
test('finds only values that differ from the site', async () => {
  assert.deepEqual(await look(get(), S, [], now), { found: [], failed: [] });
  const { found } = await look(get({ rate: 4.9 }), S, [], now); assert.deepEqual(found.map((f) => [f.g, f.set]), [['uk-bonds', { 'uk.work.bonds.rate': 4.9 }]]); assert.match(note(S, found), /Prize rate \| .*% \| 4\.9%/);
});
test('a value that cannot be right is reported, not offered', async () => { const r = await look(get({ odds: 2 }), S, [], now); assert.deepEqual(r.found, []); assert.equal(r.failed.length, 1); });
test('a page that cannot be read keeps what was found before', async () => {
  const old = [{ g: 'uk-bonds', d: '2026-12-01', page: 'y', set: { 'uk.work.bonds.rate': 9 } }], r = await look(async () => { throw new Error(); }, S, old, now); assert.deepEqual(r.found, old); assert.ok(r.failed.length >= 6);
});
const table = (i, t) => `TABLE ${i} - Section 1(j)(2) ${t.map((x, j) => `${j ? '' : 'Not over $1 10% of'} Over $${n(x)} ${[12, 22, 24, 32, 35, 37][j]}% of`).join(' ')} `;
const DOC = (y) => { const Y = U.years[2027]; return `Tax Rate Tables. For taxable years beginning in ${y}, the tax rate tables are ${table(1, Y.income.joint.slice(0, 6))}${table(2, Y.income.head.slice(0, 6))}${table(3, Y.income.single.slice(0, 6))}TABLE 4 - Section beginning in ${y}, the maximum zero rate amounts Married Individuals Filing Joint Returns and $${n(Y.gains.joint[0])} $${n(Y.gains.joint[1])} Heads of Household $${n(Y.gains.head[0])} $${n(Y.gains.head[1])} All Other Individuals $${n(Y.gains.single[0])} $${n(Y.gains.single[1])} Estates and Trusts beginning in ${y}, the standard deduction amounts Married Individuals Filing Joint Returns $${n(Y.deduction.joint)} Heads of Household $${n(Y.deduction.head)} Unmarried Individuals (other than) $${n(Y.deduction.single)} Married Individuals Filing Separate`; };
test('reads the yearly IRS tables, and finds the document from October', async () => {
  const r = irs(DOC(2027)); assert.equal(Object.keys(r.set).length, 27); for (const [p, x] of Object.entries(r.set)) assert.equal(x, v(p), p); assert.equal(irs('Another document'), null); assert.throws(() => irs(DOC(2027).replace('22%', '23%')));
  const y = String(+Object.keys(U.years).at(-1) + 1), pdf = async (u, kind) => { if (kind && u.endsWith('-33.pdf')) return DOC(y); return get()(u, kind); }, toText = (d) => d;
  assert.equal((await irsYear(+y, pdf, toText)).g, 'us-tax-year'); const at = (d) => ({ now: new Date(d), toText });
  assert.equal((await look(pdf, S, [], at(`${y - 1}-10-05`))).found[0].g, 'us-tax-year'); assert.deepEqual((await look(pdf, S, [], at(`${y - 1}-09-05`))).found, []);
});
test('words() drops code and tags', () => assert.equal(words("<script>x</script><p>It&#39;s &pound;5</p>").trim(), 'It’s £5'));
