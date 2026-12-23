const test = require('node:test'), assert = require('node:assert'), fs = require('node:fs'), { build } = require('../tools/pages.js'), { policy } = require('../tools/ads.js');
const ON = { client: 'ca-pub-1234567890123456', tool: '1111111111', guide: '2222222222', end: '3333333333' }, OFF = { client: '', tool: '', guide: '', end: '' }, has = (s) => s.includes('assets/ads.js'), page = fs.readFileSync(`${__dirname}/../privacy/index.html`, 'utf8');

test('without an account no page has ads', () => { const out = build(undefined, OFF); assert.ok(!Object.entries(out).some(([f, s]) => f.endsWith('.html') && has(s))); });
test('with an account, guides about fraud, debt and loss have no ads', () => {
  const out = build(undefined, ON), no = ['learn/index.html', 'learn/india/index.html', 'learn/india/lost-money-to-fraud/index.html', 'learn/uk/eviction-notice/index.html', 'learn/us/when-someone-dies/index.html', 'learn/au/debt-collectors/index.html'];
  for (const f of ['in/index.html', 'in/sip/index.html', 'us/take-home/texas/index.html', 'learn/india/what-is-sip/index.html']) assert.ok(has(out[f]), f);
  for (const f of no) { assert.ok(out[f], f); assert.ok(!has(out[f]), f); }
  for (const f of Object.keys(out)) if (/^learn\/.*(scam|fraud|fake)/.test(f)) assert.ok(!has(out[f]), f);
  assert.match(out['index.html'], /src="assets\/ads\.js/);
  assert.match(out['us/take-home/texas/index.html'], /src="\.\.\/\.\.\/\.\.\/assets\/ads\.js/);
});
test('the privacy policy changes with the ads, and back', () => {
  const on = policy(page, ON), off = policy(on, OFF); assert.doesNotMatch(on, /shows no ads/); assert.match(on, /id="ad-choices"/); assert.equal(off, policy(page, OFF)); assert.equal(policy(on, ON), on);
});
test('pages with ads can be built again', () => { const { load } = require('../tools/pages.js'), a = build(undefined, ON); assert.ok(has(a['in/index.html'])); assert.ok(load('in', a['in/index.html']).TOOLS.length > 40); });
