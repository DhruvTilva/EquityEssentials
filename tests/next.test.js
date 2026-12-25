// “What if?”, working backwards and the next tool, in all five countries.
const test = require('node:test'), assert = require('node:assert'), { load, read } = require('../tools/pages.js');
const C = ['in', 'us', 'uk', 'ca', 'au'], ALL = C.map((c) => [c, load(c, read(c + '/index.html'))]), row = (r, l) => r.rows.find((x) => x[0] === l)?.[1];
const tool = (E, id) => E.TOOLS.find((t) => t.id === id);
const pmt = (p, r, n) => { const i = r / 1200, m = n * 12; return i ? (p * i) / (1 - (1 + i) ** -m) : p / m; };

test('every what-if line gives an answer for the example numbers and changes only real boxes', () => {
  for (const [c, E] of ALL) for (const id of Object.keys(E.next.IF)) {
    const t = tool(E, id); if (!t) continue; const s = E.form.defaults(t), list = E.next.whatIf(t, s); assert.ok(list.length, `${c}/${id}`);
    for (const w of list) { for (const k of Object.keys(w.put)) assert.ok(t.f.some((f) => f.k === k), `${c}/${id} ${k}`); assert.doesNotMatch(`${w.say}${w.main}${w.note}`, /NaN|undefined|null|Infinity/, `${c}/${id}`); assert.equal(w.main.includes(E.F[E.form.solve(t, { ...s, ...w.put }).r.main[2]](E.form.solve(t, { ...s, ...w.put }).r.main[1])), true); }
  }
});
test('working backwards: the found number makes the wish come true, and a smaller step does not', () => {
  let n = 0;
  for (const [c, E] of ALL) for (const id of Object.keys(E.next.BACK)) {
    const t = tool(E, id); if (!t) continue; const s = E.form.defaults(t), B = E.next.BACK[id], goal = E.next.wish(t, s); assert.ok(goal > 0, `${c}/${id} wish`);
    const a = E.next.backwards(t, s, goal); assert.ok(!a.err, `${c}/${id}: ${a.err}`); if (a.none) continue; n++;
    const at = (x) => { const g = E.form.solve(t, { ...s, ...a.put, [B.k]: String(x) }); if (!g.r) return false; if (B.ok) return B.ok(g.r); const v = B.get(g.r, { ...s, ...a.put }), aim = B.months ? -goal : (B.sign || 1) * goal; return B.want === 'min' ? v >= aim - 1e-6 : v <= aim + 1e-6; };
    assert.ok(at(a.x), `${c}/${id}: ${a.x} is not enough for ${goal}`); assert.ok(!at(B.want === 'min' ? a.x * 0.985 : a.x * 1.015), `${c}/${id}: ${a.x} is not the edge`);
  }
  assert.ok(n >= 40, n + ' checked');
});
test('against formulas written here', () => {
  for (const [c, E] of ALL) {
    // Biggest loan for a payment
    const id = c === 'in' ? 'emi' : 'loan', t = tool(E, id), a = E.next.backwards(t, { ...E.form.defaults(t), r: '9', n: '10', mo: '' }, 1000); assert.ok(Math.abs(pmt(a.x, 9, 10) - 1000) < 2, `${c} ${a.x}`);
    // Smallest card payment for a number of months
    const k = tool(E, 'card'), b = E.next.backwards(k, { ...E.form.defaults(k), bal: '5000', rate: '20' }, 24), need = pmt(5000, 20, 2); assert.ok(b.x >= need - 0.01 && b.x < need * 1.01, `${c} card ${b.x} ${need}`);
    const p = tool(E, 'sip'), i = E.next.backwards(p, { ...E.form.defaults(p), r: '0', n: '10', mo: '', step: '0' }, 120000); assert.equal(i.x, 1000);
  }
  const uk = ALL[2][1], t = tool(uk, 'take-home'), a = uk.next.backwards(t, { ...uk.form.defaults(t), pension: '0', loan: '0', scot: 'no' }, 2500);
  // £30,000 a year after 20% tax and 8% insurance above £12,570
  assert.ok(Math.abs(a.x - (30000 - 12570 * 0.28) / 0.72) < 60, a.x);
});
test('wishes that cannot come true say so', () => {
  for (const [, E] of ALL) { const c = tool(E, 'card'), s = E.form.defaults(c); for (const x of ['', '0', '-5', 'abc']) assert.ok(E.next.backwards(c, s, x).err); const f = tool(E, 'fire'); assert.match(E.next.backwards(f, E.form.defaults(f), 20).err, /above your age/); }
});
test('the next tool gets only numbers that it accepts, and they stay the same money', () => {
  let n = 0;
  for (const [c, E] of ALL) for (const t of E.TOOLS.filter((t) => t.run)) {
    const s = E.form.defaults(t), r = E.form.solve(t, s).r; if (!r) continue;
    for (const x of E.next.steps(t, s, r)) { n++; const to = tool(E, x.id); assert.ok(to && x.say, `${c}/${t.id}`); const got = E.form.solve(to, { ...E.form.defaults(to), ...x.put }); assert.ok(x.id === 'payslip' ? /^Type the money that reached your bank/.test(got.err) : got.r, `${c}/${t.id} to ${x.id}`); assert.deepEqual(E.form.unpack(to, 'from=step&' + new URLSearchParams(Object.entries(x.put).map(([k, v]) => [k, Array.isArray(v) ? JSON.stringify(v) : v])).toString()) && Object.keys(x.put).sort(), Object.keys(x.put).sort()); }
  }
  assert.ok(n > 60, n + ' steps');
  const E = ALL[0][1], t = tool(E, 'salary'), s = E.form.defaults(t), r = E.form.solve(t, s).r; assert.equal(E.next.steps(t, s, r)[0].put.pay, String(Math.round(r.main[1])));
});
test('the credit card table compares the two payments the right way round', () => {
  for (const [c, E] of ALL) { const t = tool(E, 'card'), v = E.form.solve(t, E.form.defaults(t)).v, s = E.pair.sides(t, t.run(v), v), b = t.run({ ...v, pay: v.pay + v.more, more: 0 }); assert.equal(s.best, 1, c); assert.ok(Math.abs(s.rows[0][2][0] - row(b, 'Interest you pay')) < 0.01, c); assert.equal(s.rows[1][2][0], b.main[1], c); }
});
test('India: the home you can buy keeps to the bank limit and to your savings', () => {
  const E = ALL[0][1], H = E.RATES.homeLoan, t = tool(E, 'loan-limit'), at = (o) => E.form.solve(t, { ...E.form.defaults(t), ...o }).r;
  // A ₹40 lakh loan with plenty of savings: everything is spent. Price × 1.07 = loan + savings.
  const a = at({ own: '5000000' }), loan = a.main[1]; assert.ok(Math.abs(row(a, 'Home you could buy, about') * 1.07 - loan - 5000000) < 5);
  // Little savings: 90% or 80% of the price is lent, so ₹3.4 lakh buys only what 17% of the price allows.
  const b = at({ own: '340000' }); assert.ok(Math.abs(row(b, 'Home you could buy, about') - 340000 / (1.07 - H.low / 100)) < 5); assert.ok(row(b, 'Loan you would need for that home') < loan);
  assert.equal(row(at({ own: '0' }), 'Home you could buy, about'), undefined);
});
test('a calendar reminder is a valid file without any numbers', () => {
  const vm = require('node:vm'), src = require('fs').readFileSync(__dirname + '/../assets/plans.js', 'utf8'), E = ALL[2][1], w = { EE: { ...E, app: {} } }; vm.runInNewContext(src, { window: w, TextEncoder, Date, Math });
  const a = w.EE.plans.ics('Card; é, plan', 'https://x.test/uk/plans/', '1m', new Date(2027, 0, 31)); assert.match(a, /DTSTART;VALUE=DATE:20270228\r\n/); assert.match(a, /RRULE:FREQ=MONTHLY;BYMONTHDAY=28/); assert.match(a, /Card\\; é\\, plan/); for (const l of a.split('\r\n')) assert.ok(Buffer.byteLength(l) <= 75, l);
  assert.match(w.EE.plans.ics('P', 'https://x.test/', '3m', new Date(2027, 0, 5)), /INTERVAL=3;/); assert.doesNotMatch(w.EE.plans.ics('P', 'https://x.test/', '12', new Date(2027, 0, 5)), /RRULE/);
});
test('every script in the site can be read by a browser', () => {
  const fs = require('fs'), vm = require('node:vm'); for (const d of ['assets', 'big-boss']) for (const f of fs.readdirSync(d).filter((f) => f.endsWith('.js'))) new vm.Script(fs.readFileSync(`${d}/${f}`, 'utf8'), { filename: f });
});

test('a guide opens the calculator at its own example', () => {
  const read2 = (p) => require('node:fs').readFileSync(require('node:path').join(__dirname, '..', p), 'utf8'); let n = 0;
  for (const [c, topic, id, two] of [['in', 'ctc-and-in-hand', 'salary'], ['us', 'smaller-paycheck', 'take-home'], ['uk', 'payslip', 'take-home'], ['uk', 'repay-student-loan', 'take-home', 1], ['ca', 'read-pay-stub', 'take-home'], ['au', 'study-loan-tax', 'take-home', 1]]) {
    const at = { in: 'india', us: 'united-states', uk: 'united-kingdom', ca: 'canada', au: 'australia' }[c], dir = require('node:fs').readdirSync(require('node:path').join(__dirname, '../learn')).find((d) => d === at || d === c), page = read2(`learn/${dir}/${topic}/index.html`);
    const m = page.match(new RegExp(`/${id}/#from=guide([^"]*)"`)); assert.ok(m, `${c}/${topic}`);
    const E = ALL.find((x) => x[0] === c)[1], t = tool(E, id), h = 'from=guide' + m[1].replace(/&amp;|&#38;/g, '&'), a = E.form.unpack(t, h), b = E.form.unpack(t, h, 'b.');
    assert.ok(E.form.solve(t, { ...E.form.defaults(t), ...a }).r); assert.equal(Boolean(b), Boolean(two), `${c}/${topic}`); n++;
  }
  assert.equal(n, 6);
});

test('no calculator says NaN, undefined or Infinity in its words, whatever is chosen or typed', () => {
  for (const [c, E] of ALL) for (const t of E.TOOLS) {
    if (!t.run) continue; const s = E.form.defaults(t), sets = [{}, ...t.f.filter((f) => f.opts).flatMap((f) => Object.keys(f.opts).map((k) => ({ [f.k]: k })))];
    for (const p of sets) for (const f of t.f) {
      if (f.opts || f.cols || f.type === 'date') continue;
      for (const x of ['0', '15', '40000', '90000000']) {
        const g = E.form.solve(t, { ...s, ...p, [f.k]: x }); assert.doesNotMatch(JSON.stringify([g.err, g.r?.say, g.r?.rows.map((r) => [r[0], E.F[r[2]](r[1])]), g.r?.table]) || '', /NaN|Infinity|undefined/, `${c}/${t.id} ${f.k}=${x} ${JSON.stringify(p)}`);
      }
    }
  }
});
test('a pay rise leads to the old and the new pay side by side, after tax', () => {
  for (const [c, E] of ALL) { const t = tool(E, 'pay-rise'), s = E.form.defaults(t), r = E.form.solve(t, s).r, x = E.next.steps(t, s, r)[0], to = tool(E, x.id), k = c === 'in' ? 'ctc' : 'salary'; assert.equal(+x.put[k], +s.pay, c); assert.equal(+x.putB[k], Math.round(r.main[1]), c);
    const d = E.form.defaults(to), a = E.form.solve(to, { ...d, ...x.put }).r.main[1], b = E.form.solve(to, { ...d, ...x.putB }).r.main[1]; assert.ok(b > a, c); }
});
