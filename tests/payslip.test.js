// “Why is my payslip different?”: the lines must add up to the estimate of the pay tool, and the reason must be the line that was changed.
const { test } = require('node:test'), assert = require('node:assert'), { load, read } = require('../tools/pages.js');
for (const c of ['in', 'us', 'uk', 'ca', 'au']) {
  const E = load(c, read(c + '/index.html')), T = E.TOOLS.find((t) => t.id === 'payslip'), P = E.TOOLS.find((t) => t.id === (c === 'in' ? 'salary' : 'take-home')), d = E.form.defaults(P), vals = (s) => { const v = E.form.parse(P, s); return v.v || v; };
  test(`${c}: the lines add up to the pay before tax, for every choice of the pay tool`, () => {
    let n = 0;
    for (const f of P.f) for (const o of f.opts ? (Array.isArray(f.opts) ? f.opts.map((x) => x[0]) : Object.keys(f.opts)) : [f.d, 0, 5]) {
      const st = { ...d, [f.k]: o }, p = E.form.solve(P, st); if (!p.r || p.r.err) continue; n++;
      const v = vals(st), e = E.payslip.est(v), own = c === 'in' ? p.r.rows.filter((x) => /^Employer|^Gratuity/.test(x[0])).reduce((a, x) => a + x[1], 0) + (v.bonus || 0) : 0, whole = (p.r.rows.find((x) => /without super/.test(x[0])) || [0, v[P.f[0].k]])[1] - own;
      assert.ok(Math.abs(e.gross - whole / +(v.per || 12)) < 0.02, `${f.k}=${o}: ${e.gross} and ${whole / +(v.per || 12)}`);
    }
    assert.ok(n > 5);
  });
  test(`${c}: it names the line that differs, shows what is not explained, and stays quiet when all is equal`, () => {
    const v = { ...vals(d), sgross: '', sother: '' }, e = E.payslip.est(v); for (const k of Object.keys(e.lines)) v['s' + k] = e.lines[k]; v.sgross = e.gross; v.snet = e.net;
    const same = T.run(v); assert.equal(same.main[2], 'x'); assert.ok(!same.rows.length);
    const tax = T.run({ ...v, stax: e.lines.tax + e.net * 0.05, snet: e.net * 0.95 }); assert.ok(Math.abs(tax.gap + e.net * 0.05) < 0.01 && Math.abs(tax.rest) < 0.01); assert.match(tax.say, /biggest reason is “(TDS|Federal|Income T|Income t|Tax)/);
    const other = T.run({ ...v, snet: e.net * 0.95 }); assert.ok(Math.abs(other.rest + e.net * 0.05) < 0.01); assert.equal(other.rows.length, 1); assert.doesNotMatch(other.say, /biggest reason/);
    const more = T.run({ ...v, sgross: e.gross * 1.1, snet: e.net + e.gross * 0.1 }); assert.match(more.say, /Pay before tax/);
    assert.ok(T.run({ ...v, snet: 0 }).err);
  });
}
