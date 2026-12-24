const test = require('node:test'), assert = require('node:assert'), { load, read } = require('../tools/pages.js');
const E = Object.fromEntries(['in', 'us', 'uk', 'ca', 'au'].map((c) => [c, load(c, read(`${c}/index.html`))])), top = (c, q) => E[c].find.find(q).list[0]?.id, plain = (x) => JSON.parse(JSON.stringify(x));

test('everyday words and typing mistakes open the right tool', () => {
  for (const [c, q, id] of [['in', 'home loan', 'emi'], ['in', 'take home', 'salary'], ['in', 'stock split', 'bonus-split'], ['in', 'monthly investment', 'sip'], ['in', 'retire early', 'fire'], ['in', 'brokrage', 'brokerage'], ['in', 'inflaton', 'inflation'], ['in', 'pf', 'epf'], ['us', 'morgage', 'mortgage'], ['us', 'take home', 'take-home'], ['us', 'paycheck texas', 'take-home/texas'], ['uk', 'stamp duty', 'stamp-duty'], ['ca', 'credit card', 'card'], ['au', 'super', 'super']]) assert.equal(top(c, q), id, `${c}: ${q}`);
  assert.deepEqual(plain(E.in.find.search('')), []); assert.deepEqual(plain(E.in.find.search('zzqxkv')), []);
});
