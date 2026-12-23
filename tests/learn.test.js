const test = require('node:test'), assert = require('node:assert');
const { load, read } = require('../tools/pages.js'), { groups } = require('../tools/learn.js'), { facts, checks } = require('../content/in/checks.json');
const G = groups(load('in', read('in/index.html'))), all = G.flatMap((g) => g.topics), ids = new Set(all.map((t) => t.id));

test('every topic has its own id, and every check points to real topics and numbers', () => {
  assert.equal(ids.size, all.length);
  for (const c of checks) { for (const t of c.topics) assert.ok(ids.has(t), `${c.id}: no topic ${t}`); for (const f of c.facts) assert.ok(facts[f], `${c.id}: no number ${f}`); }
  const l = checks.flatMap((c) => c.topics); assert.equal(new Set(l).size, l.length);
});
test('every number is used by a page that its check names', () => {
  for (const f of Object.keys(facts)) {
    const c = checks.filter((o) => o.facts.includes(f)); assert.equal(c.length, 1, f);
    assert.ok(all.some((t) => t.uses.includes(f)), `${f} is on no page`);
    for (const t of all.filter((o) => o.uses.includes(f))) assert.ok(checks.some((o) => o.topics.includes(t.id)), `${t.id} uses ${f} but nobody checks it`);
  }
});
test('no number is left unfilled', () => assert.ok(!JSON.stringify(G).includes('{{')));
