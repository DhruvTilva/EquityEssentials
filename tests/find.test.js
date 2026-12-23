const test = require('node:test'), assert = require('node:assert'), { load, read } = require('../tools/pages.js');
const E = Object.fromEntries(['in', 'us', 'uk', 'ca', 'au'].map((c) => [c, load(c, read(`${c}/index.html`))])), top = (c, q) => E[c].find.find(q).list[0]?.id, plain = (x) => JSON.parse(JSON.stringify(x));

test('everyday words and typing mistakes open the right tool', () => {
  for (const [c, q, id] of [['in', 'home loan', 'emi'], ['in', 'take home', 'salary'], ['in', 'stock split', 'bonus-split'], ['in', 'monthly investment', 'sip'], ['in', 'retire early', 'fire'], ['in', 'brokrage', 'brokerage'], ['in', 'inflaton', 'inflation'], ['in', 'pf', 'epf'], ['us', 'morgage', 'mortgage'], ['us', 'take home', 'take-home'], ['us', 'paycheck texas', 'take-home/texas'], ['uk', 'stamp duty', 'stamp-duty'], ['ca', 'credit card', 'card'], ['au', 'super', 'super']]) assert.equal(top(c, q), id, `${c}: ${q}`);
  assert.deepEqual(plain(E.in.find.search('')), []); assert.deepEqual(plain(E.in.find.search('zzqxkv')), []);
});

test('numbers in a question are filled in, in the right place', () => {
  for (const [c, q, id, put] of [
    ['in', '15 lakh salary in hand', 'salary', { ctc: '1500000' }], ['in', '5000 SIP for 10 years', 'sip', { m: '5000', n: '10' }], ['in', '50 lakh home loan for 20 years', 'emi', { p: '5000000', n: '20' }],
    ['in', '10000 monthly SIP at 12%', 'sip', { m: '10000', r: '12' }], ['in', '60000 per month income tax', 'income-tax', { income: '720000' }], ['in', 'how much sip for 1 crore in 15 years', 'goal', { goal: '10000000', n: '15', inf: '0' }],
    ['us', '80k salary texas', 'take-home/texas', { salary: '80000' }], ['us', '25 an hour salary', 'pay-rate', { amount: '25', per: 'hour' }], ['us', '15% of 80', 'percentage', { mode: 'of', a: '15', b: '80' }], ['uk', '200k mortgage 25 years', 'mortgage', { price: '250000', down: '50000', n: '25' }],
  ]) assert.deepEqual(plain(E[c].find.ask(q)), { id, put }, q);
  for (const q of ['best mutual fund 2026', 'nifty 50', '80c', '401k']) assert.equal(E.in.find.ask(q), null, q);
});
