const test = require('node:test'), assert = require('node:assert');
const { load, read } = require('../tools/pages.js'), { groups, LAND } = require('../tools/learn.js'), { facts, checks } = require('../content/checks.json');
const ALL = Object.keys(LAND).map((c) => { const EE = load(c, read(`${c}/index.html`)), all = groups(EE).flatMap((g) => g.topics); return { c, all, ids: new Set(all.map((t) => t.id)), tools: new Set(EE.TOOLS.map((t) => t.id)), checks: checks.filter((o) => (o.c || 'in') === c) }; });

test('every topic has its own id, and every check points to real topics and numbers', () => {
  for (const { c, all, ids, checks: own } of ALL) {
    assert.equal(ids.size, all.length, c);
    for (const o of own) { for (const t of o.topics) assert.ok(ids.has(t), `${o.id}: no topic ${t}`); for (const f of o.facts) assert.ok(facts[f], `${o.id}: no number ${f}`); }
    const l = own.flatMap((o) => o.topics); assert.equal(new Set(l).size, l.length, c);
  }
  assert.ok(checks.every((o) => LAND[o.c || 'in']));
});
test('every number is used by a page that its check names', () => {
  for (const f of Object.keys(facts)) { const own = checks.filter((o) => o.facts.includes(f)); assert.equal(own.length, 1, f); const L = ALL.find((l) => l.c === (own[0].c || 'in')); assert.ok(L.all.some((t) => t.uses.includes(f)), `${f} is on no page`); }
  for (const { c, all, checks: own } of ALL) for (const t of all) for (const f of t.uses) assert.ok(own.some((o) => o.topics.includes(t.id)), `${c}: ${t.id} uses ${f} but nobody checks it`);
});
test('every topic leads only to topics and calculators of its own country', () => {
  for (const { c, all, ids, tools } of ALL) for (const t of all) { for (const n of t.next) assert.ok(ids.has(n) && n !== t.id, `${c}: ${t.id} -> ${n}`); for (const n of t.tools || []) assert.ok(tools.has(n), `${c}: ${t.id} -> ${n}`); }
});
test('no number is left unfilled', () => { for (const { all } of ALL) assert.ok(!/\{\{|undefined|NaN/.test(JSON.stringify(all))); });
