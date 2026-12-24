const { test } = require('node:test');
const assert = require('node:assert');
const { load, read } = require('../tools/pages.js');
const I = require('../assets/in-calc.js');
const start = (t) => Object.fromEntries(t.f.map((f) => [f.k, f.cols ? f.d.map((r) => Object.fromEntries(f.cols.map(([k], i) => [k, k === 'date' ? r[i] : +r[i]]))) : f.opts || f.type === 'date' ? f.d : +f.d || 0]));
const all = ['in', 'us', 'uk', 'ca', 'au'].map((c) => load(c, read(c + '/index.html')));

test('every tool with two choices shows them side by side, and names only lines that it has', () => {
  const seen = new Set();
  for (const E of all) for (const t of E.TOOLS) {
    if (!E.pair.SIDE[t.id]) continue;
    const v = start(t), r = t.run(v), made = E.pair.SIDE[t.id]({ ...r, v }, v), s = E.pair.sides(t, r, v);
    if (t.id === 'self-employed' && E.CO.id !== 'in') { assert.equal(s, null); continue; }
    assert.ok(s, `${E.CO.id}/${t.id}`); assert.equal(s.rows.length, made[3].length, `${E.CO.id}/${t.id}: a line is missing`); seen.add(t.id);
    assert.ok(!/NaN|undefined|Infinity/.test(E.pair.body(t, r, v)), t.id);
  }
  assert.deepEqual(Object.keys(all[0].pair.SIDE).filter((id) => !seen.has(id)), []);
});
test('“Compare two” starts with a different and valid option B', () => {
  // Some questions exist only in some countries, but none may be wrong everywhere.
  for (const [id, [k]] of Object.entries(all[0].pair.TRY)) assert.ok(all.some((E) => E.TOOLS.find((x) => x.id === id)?.f.some((f) => f.k === k)), `${id}: no question ${k}`);
  for (const E of all) {
    for (const t of E.TOOLS) {
      const x = E.pair.start(t, Object.fromEntries(t.f.map((f) => [f.k, f.d]))); assert.ok(x, `${E.CO.id}/${t.id}: option B is the same`);
      const f = t.f.find((q) => q.k === x.k), to = f.cols ? x.x.map((r) => Object.fromEntries(f.cols.map(([k], i) => [k, k === 'date' ? r[i] : +r[i]]))) : f.opts ? x.x : +x.x;
      const a = t.run(start(t)), b = t.run({ ...start(t), [x.k]: to, ...(t.preset?.k === x.k ? Object.fromEntries(Object.entries(t.preset.map[x.x]).map(([k, y]) => [k, t.f.find((q) => q.k === k).opts ? y : +y])) : {}) });
      assert.ok(!b.err, `${E.CO.id}/${t.id}: ${b.err}`); assert.ok(!/NaN|undefined/.test(E.pair.versus(a, b).lead + E.pair.sheet(['A', 'B'], E.pair.versus(a, b).rows)), t.id);
    }
  }
});
test('the income tax working adds up, and each deduction stops at its limit', () => {
  const t = all[0].TOOLS.find((x) => x.id === 'income-tax');
  for (const income of [300000, 700000, 1000000, 1275000, 1290000, 1500000, 5100000, 30000000]) for (const age of ['a', 'b', 'c']) {
    const r = t.run({ ...start(t), income, age, c80: 200000, hra: 60000 }), at = (l, i) => r.side.rows.find((x) => x[0] === l)?.[i][0] || 0;
    for (const i of [1, 2]) {
      assert.ok(Math.abs(at('Tax from the slabs', i) + at('Rebate for lower incomes', i) + at('Surcharge', i) + at('Cess (4%)', i) - at('Tax to pay', i)) < 1.01, `${income} ${age} ${i}`);
      assert.equal(Math.max(0, at('Your income', i) + at('Standard deduction', i) + at('Your deductions', i)), at('Income that is taxed', i));
    }
  }
  const cut = I.oldCuts({ c80: 200000, nps: 80000, health: 40000, home: 300000, hra: 10000 });
  assert.equal(cut.total, 150000 + 50000 + 25000 + 200000 + 10000); assert.equal(cut.over.length, 4);
  assert.equal(I.oldCuts({ health: 40000, age: 'b' }).total, 40000); assert.equal(I.oldCuts({ hra: 10000, salaried: false }).total, 0);
});
