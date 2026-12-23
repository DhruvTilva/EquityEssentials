// The list in big-boss/values.js and the "used in" map. GitHub runs this before every save.
const { test } = require('node:test'), assert = require('node:assert');
const V = require('../big-boss/values.js'), { site, read } = require('../tools/site.js'), { used } = require('../tools/used.js');
const { P, G } = site(), plain = (x) => JSON.parse(JSON.stringify(x));

test('every value in the list is on the site and passes its own check', () => {
  const ids = G.map((g) => g.id); assert.equal(new Set(ids).size, ids.length);
  for (const g of G) {
    assert.match(g.page, /^https:/, g.id); assert.ok(V.COUNTRY[g.c] && g.s && g.n, g.id); assert.ok(g.how === 'auto' || g.how === 'watch' || g.due.length, g.id + ' has no month');
    for (const v of g.v) for (const y of g.years ? V.yearsOf(P, g) : ['']) { const x = V.value(P, v.p, y); if (v.opt && x === undefined) continue; assert.ok(x !== undefined, v.p + y); assert.ok(!/undefined|NaN|null/.test(V.text(v, x)), v.p); if (v.k !== 'days') assert.equal(V.wrong({ ...v, p: V.at(v.p, y) }, plain(x), x), '', v.p); }
  }
});
test('no calculator holds a number that is missing from the list', () => {
  const have = new Set(G.flatMap((g) => g.v.flatMap((v) => (g.years ? V.yearsOf(P, g).map((y) => V.at(v.p, y)) : [v.p])))), missing = [];
  // Worked out from other values, never charged, or not used (Yukon follows the federal tax-free amount).
  const fine = [/^in\.tdsOn\.dividend\./, /^in\.advance\.3\.0$/, /^in\.seg\.\w+\.sttBuy$/, /^us\.states\.\w+\.before\./, /^us\.states\.\w+\.(off|credit)$/, /^us\.states\.\w+\.\w+\.0\.1$/, /^ca\.premium\.\d\.(0|1)$/, /^uk\.work\.psa\.2$/, /\.prov\.yt\.free$/];
  (function walk(o, pre) { for (const [k, x] of Object.entries(o)) { const p = pre + k; if (have.has(p)) continue; if (x && typeof x === 'object') walk(x, p + '.'); else if (typeof x === 'number' && x !== Infinity && !fine.some((r) => r.test(p))) missing.push(p); } })(Object.fromEntries(Object.keys(V.COUNTRY).map((c) => [c, P[c]])), '');
  assert.deepEqual(missing, [], 'Add these to big-boss/values.js');
});
test('the "used in" map is current and finds the tools', () => {
  const now = used(); assert.deepEqual(plain(now), JSON.parse(read('big-boss/used.json')), 'run python3 tools/stamp.py');
  assert.ok(now.used['in-ppf'].t.includes('ppf') && now.used['in-ppf'].l.includes('what-is-ppf')); assert.ok(now.used['uk-ni'].t.includes('take-home')); assert.deepEqual(now.used['ca-sales'].t, ['gst-hst']);
  for (const g of G) if (g.how !== 'code' && g.v.length) assert.ok(now.used[g.id]?.t.length + now.used[g.id]?.l.length > 0, g.id + ' is used nowhere');
});
