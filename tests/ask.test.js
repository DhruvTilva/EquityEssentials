const test = require('node:test'), assert = require('node:assert'), { load, read } = require('../tools/pages.js'), QUESTIONS = require('./questions.js');
const E = Object.fromEntries(['in', 'us', 'uk', 'ca', 'au'].map((c) => [c, load(c, read(`${c}/index.html`))])), plain = (x) => JSON.parse(JSON.stringify(x));
// Worked out here step by step, without the site's own formulas.
const emi = (loan, rate, months) => { let lo = 0, hi = loan * 2; for (let k = 0; k < 200; k++) { const pay = (lo + hi) / 2; let left = loan; for (let i = 0; i < months; i++) left = left * (1 + rate / 1200) - pay; if (left > 0) lo = pay; else hi = pay; } return hi; };
const clears = (debt, rate, pay) => { let left = debt, n = 0; while (left > 0 && n < 5000) { left = left * (1 + rate / 1200) - pay; n++; } return n; };
const near = (a, b, q) => assert.ok(Math.abs(a - b) <= Math.max(0.01, Math.abs(b) * 1e-6), `${q}: ${a} is not ${b}`);

for (const [c, q, want] of QUESTIONS) test(`${c}: ${q}`, () => {
  const { ask, answer } = E[c].find, a = ask(q); assert.ok(a, 'nothing was read'); const w = answer(a);
  if (want.stop) { assert.ok(a.stop, 'a reason is given'); assert.equal(w.r, undefined, 'no number is shown'); return; }
  assert.equal(a.id, want.id); if (want.put) assert.deepEqual(plain(a.put), want.put); if (want.has) for (const [k, x] of Object.entries(want.has)) assert.equal(a.put[k], x, k);
  assert.deepEqual(plain(a.putB || null), want.putB || null);
  assert.equal(a.stop, undefined);
  if (want.ask) { assert.equal(a.ask?.key, want.ask); assert.equal(w.r, undefined, 'no number before the answer'); for (const [, v] of a.ask.choices) assert.ok(ask(q, { [want.ask]: v }), v); return; }
  assert.equal(a.ask, undefined); if (want.err) { assert.match(w.err, want.err); assert.equal(w.r, undefined); return; }
  assert.equal(w.err, undefined); assert.ok(w.r.main[2] === 'x' || Number.isFinite(w.r.main[1]));
  const row = (n) => w.r.rows.find((x) => x[0] === n)?.[1];
  if (want.main !== undefined) near(w.r.main[1], want.main, q);
  if (want.near) assert.ok(w.r.main[1] >= want.near - 0.01 && w.r.main[1] < want.near * 1.005, `${w.r.main[1]} is not just above ${want.near}`);
  if (want.emi) near(w.r.main[1], emi(...want.emi), q);
  for (const [n, x] of Object.entries(want.rows || {})) near(row(n), Array.isArray(x) ? emi(...x) : x, n);
  if (want.months) assert.equal(row('Number of payments'), clears(...want.months));
  if (want.sip) { const [m, r, n] = want.sip, got = w.r.main[1]; let end = 0, start = 0; for (let i = 0; i < n; i++) { end = end * (1 + r / 1200) + m; start = (start + m) * (1 + r / 1200); } assert.ok(got >= end * 0.97 && got <= start * 1.001, `${got} is outside ${end} to ${start}`); }
  // The link opens the calculator with exactly these numbers and the same answer.
  const { pack, unpack, defaults, solve } = E[c].form, again = { ...defaults(w.t), ...unpack(w.t, pack(w.t, w.state)) }; assert.equal(solve(w.t, again).r.main[1], w.r.main[1]);
});

test('answers after a choice', () => {
  const pay = (c, q, picks) => { const f = E[c].find, w = f.answer(f.ask(q, picks)); return Math.round(w.r.main[1] * 100) / 100; };
  const inside = pay('in', '12 lpa with 2 lakh variable', { bonus: 'yes' }), top = pay('in', '12 lpa with 2 lakh variable', { bonus: 'no' });
  assert.equal(Math.round(inside), Math.round(pay('in', '12 lpa including 2 lakh variable'))); assert.ok(top > inside);
  assert.notEqual(pay('uk', '60k salary Scotland'), pay('uk', '60k salary England')); assert.ok(pay('uk', '60k salary plan 2') < pay('uk', '60k salary'));
  assert.notEqual(pay('ca', '90k salary Quebec'), pay('ca', '90k salary Ontario')); assert.ok(pay('us', '100k salary Texas') > pay('us', '100k salary California'));
  assert.ok(pay('au', '100k plus super') > pay('au', '100k including super')); assert.ok(pay('au', '90000 salary with HELP debt') < pay('au', '90000 salary'));
  assert.ok(E.uk.find.answer(E.uk.find.ask('£60000 Scotland student loan plan 2', { role: 'pay' })).r); assert.equal(E.uk.find.ask('£60000 Scotland student loan plan 2', { role: 'loan' }).id, 'student-loan');
});

test('plain words are left to the normal search', () => { for (const q of ['best mutual fund 2026', 'nifty 50', '80c', '401k', '12', 'sip', '']) assert.equal(E.in.find.ask(q), null, q); });

test('odd text never breaks the search', () => {
  const bits = ['5000', '-3', '20%', '1,2,3', '₹', '$', 'lakh', 'vs', 'plan 2', 'salary', 'loan', '10 years', 'months', 'texas', '@', '#0', '<b>', 'not', '1e9', '٣', '..', 'sip', 'home', 'card', 'super'];
  let seed = 7; const rnd = (n) => (seed = (seed * 16807) % 2147483647) % n;
  for (const c in E) for (let i = 0; i < 400; i++) { const q = Array.from({ length: 1 + rnd(7) }, () => bits[rnd(bits.length)]).join(' '), { ask, answer } = E[c].find, a = ask(q); if (!a) continue; const w = answer(a); if (w.r) assert.ok(w.r.main[2] === 'x' || Number.isFinite(w.r.main[1]), q); if (a.stop || a.ask) assert.equal(w.r, undefined, q); }
});
test('the price of a home is never read as a salary', () => { for (const q of ['what salary do i need to buy a 400k house', 'what income needed for 400k mortgage', 'salary needed for 2000 a month rent']) assert.equal(E.us.find.ask(q), null, q); });
