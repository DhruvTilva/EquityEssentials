// Runs the calculators with the values the updater saved, the way the pages load them.
const { test } = require('node:test');
const assert = require('node:assert');
const fs = require('node:fs');
const vm = require('node:vm');
const page = vm.createContext({ console }); page.window = page;
for (const f of ['rates-set.js', 'world-live.js', 'calc.js', 'world-calc.js', 'content.js']) vm.runInContext(fs.readFileSync(`${__dirname}/../assets/${f}`, 'utf8'), page);
const W = page.World, live = page.WORLD_LIVE;

test('saved values reach the calculators and give sensible tax', () => {
  if (live.uk) assert.equal(W.WORLD.uk.isa, live.uk.isa);
  const g = W.ukGains({ buy: 0, sell: 20000, cost: 0, used: 0, income: 35000 }).total; assert.ok(g > 1000 && g < 8000, g);
  const d = W.ukDividend(35000, 3000).tax; assert.ok(d > 50 && d < 1000, d);
  for (const y of Object.keys(W.WORLD.us.years)) { const n = W.k401Limit(y, 30); assert.ok(n >= 20000 && n < 60000, n); }
});
test('UK holidays for this year and the next are complete weekdays', () => {
  const l = W.comingHolidays('uk'); assert.ok(l.length >= 18, String(l.length)); for (const [d, n] of l) assert.ok(n && new Date(d).getUTCDay() % 6, d);
});
test('exchange rates cover the four home currencies and India', () => {
  if (live.fx) for (const c of ['USD', 'GBP', 'CAD', 'AUD', 'INR', 'EUR']) assert.ok(live.fx.rates[c] > 0, c);
});
test('rates entered in the form are possible and complete', () => {
  const R = page.Calc.RATES; assert.ok(R.ppf.rate > 3 && R.stcg > 0 && R.ltcg > 0 && R.seg.delivery.sttBuy >= 0);
  for (const y of Object.keys(W.WORLD.ca.tfsa)) assert.ok(W.WORLD.ca.rrsp[y] && W.WORLD.ca.income[y].length === 5, 'Canada ' + y);
  for (const [y, u] of Object.entries(W.WORLD.us.years)) for (const s of ['single', 'joint', 'head']) { assert.ok(u.income[s].length === 7 && u.gains[s].length === 2 && u.deduction[s] && u.k401 && u.roth.joint, 'US ' + y); assert.ok(W.bandTax(W.usBands(y, s), 2e6) > 5e5); }
  assert.ok(W.bandTax(W.WORLD.au.income, 100000) > 15000);
});
