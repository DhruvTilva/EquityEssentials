// The parts of Learn that go beyond a page of text: numbers to try, plans, explained words, search in ordinary words, and the rules that keep new topics good.
const test = require('node:test'), assert = require('node:assert'), fs = require('fs');
const { load, read } = require('../tools/pages.js'), { groups, pages, LAND, TITLES, plansOf, tryOf } = require('../tools/learn.js'), B = require('../assets/backup.js');
const C5 = Object.keys(LAND), E = Object.fromEntries(C5.map((c) => [c, load(c, read(`${c}/index.html`))])), T = Object.fromEntries(C5.map((c) => [c, groups(E[c]).flatMap((g) => g.topics)])), P = pages(E);
const run = (c, id, v = {}) => { const t = E[c].TOOLS.find((x) => x.id === id), d = E[c].form.defaults(t); return E[c].form.solve(t, { ...d, ...Object.fromEntries(Object.entries(v).map(([k, x]) => [k, String(x)])) }); };
const plain = (s) => s.replace(/<[^>]+>/g, ' ');

test('months without pay: whole months only, and never a promise it cannot keep', () => {
  for (const c of C5) {
    const go = (v) => run(c, 'runway', { last: 0, once: 0, come: 0, n: 6, ...v }).r;
    assert.equal(go({ saved: 5999, need: 1000 }).main[1], '5 months', c); assert.equal(go({ saved: 6000, need: 1000 }).main[1], '6 months'); assert.equal(go({ saved: 500, need: 1000 }).main[1], 'Less than a month');
    assert.equal(go({ saved: 6000, need: 1000, once: 1000, last: 2000 }).main[1], '7 months'); assert.match(go({ saved: 0, need: 1000, come: 1000 }).main[1], /As long as/); assert.match(go({ saved: 100, need: 1000, once: 500 }).say, /more than the money you have/);
    const short = go({ saved: 4000, need: 1000 }).rows.find((r) => r[0] === 'Still to save'); assert.equal(short[1], 2000);
    // Against a count month by month.
    for (const [s, n, i] of [[12345, 987, 0], [80000, 4100, 1500], [70, 7, 0]]) { let left = s, m = 0; while (left >= n - i) { left -= n - i; m++; } const x = go({ saved: s, need: n, come: i }).main[1]; assert.equal(x, E[c].months(m), `${c} ${s}`); }
  }
});
test('what to do first: the order holds, and finished steps are left out', () => {
  for (const c of C5) {
    const first = (v) => run(c, 'next-step', { pay: 5000, need: 3000, saved: 20000, debt: 0, dep: 'no', ...v }).r;
    assert.equal(first({}).main[1], 'Invest for the future', c); assert.equal(first({ need: 5000 }).main[1], 'Close the monthly gap'); assert.equal(first({ need: 6000 }).tone, -1); assert.equal(first({ saved: 100, debt: 900 }).main[1], 'Save one month of costs');
    assert.equal(first({ saved: 4000, debt: 900 }).main[1], 'Clear the costly debt'); assert.equal(first({ saved: 4000 }).main[1], 'Save three months of costs'); assert.equal(first({ dep: 'yes' }).main[1], 'Get plain life cover');
    if (['us', 'uk', 'ca'].includes(c)) assert.equal(first({ saved: 4000, debt: 900, match: 'miss' }).main[1], 'Take all of your employer’s money');
  }
});
test('small costs: a year is twelve months plus the yearly ones', () => {
  for (const c of C5) { const r = run(c, 'small-costs', { tv: 10, net: 20, gym: 0, food: 30, app: 0, year: 120, cut: 50, r: 0 }).r; assert.equal(r.main[1], 840, c); assert.equal(r.rows.find((x) => /^You could/.test(x[0]))[1], 420); assert.equal(r.rows.at(-1)[1], 4200); assert.ok(run(c, 'small-costs', { tv: 0, net: 0, gym: 0, food: 0, app: 0, year: 0 }).err); }
});
test('every topic that lets a reader change numbers has a real calculator, boxes and a first answer', () => {
  let n = 0;
  for (const p of P) {
    const m = p.main.match(/<section class="try" data-tool="([\w-]+)"(?: data-with="([^"]*)")?>([\s\S]*?)<\/section>/); if (!m) continue; n++;
    const c = C5.find((k) => p.dir.startsWith(LAND[k].at + '/')), t = E[c].TOOLS.find((x) => x.id === m[1]), keys = [...m[3].matchAll(/data-k="(\w+)"/g)].map((x) => x[1]);
    assert.ok(keys.length >= 1 && keys.length <= 4, p.dir); for (const k of keys) assert.ok(t.f.some((f) => f.k === k), `${p.dir} ${k}`); assert.doesNotMatch(m[3], /NaN|undefined|Infinity|class="err"/, p.dir);
    // The answer on the page is what the calculator gives for the numbers on the page.
    const st = { ...E[c].form.defaults(t), ...JSON.parse((m[2] || '{}').replace(/&#34;/g, '"')), ...Object.fromEntries([...m[3].matchAll(/data-k="(\w+)" type="number"[^>]*value="([^"]*)"/g)].map((x) => [x[1], x[2]])) }; assert.ok(m[3].includes(E[c].form.brief(t, st).html), p.dir);
  }
  assert.equal(n, C5.reduce((s, c) => s + Object.keys(tryOf[c]).length, 0));
});
test('every plan leads only to pages that exist, has at least six steps and never sends a reader to one page twice', () => {
  for (const c of C5) {
    const ids = new Set(T[c].map((t) => t.id)), tools = new Set(E[c].TOOLS.map((t) => t.id));
    for (const p of plansOf(c)) { assert.ok(p.steps.length >= 6, `${c} ${p.id}`); const to = p.steps.map((s) => s[2]); assert.equal(new Set(to).size, to.length, `${c} ${p.id}`); for (const x of to) assert.ok(x[0] === '=' ? tools.has(x.slice(1)) : ids.has(x), `${c} ${p.id} ${x}`); assert.doesNotMatch(p.head, /[{}]/); }
  }
});
test('explained words: at most three on a page, each with its own box, never inside a link', () => {
  for (const p of P) { const a = [...p.main.matchAll(/popovertarget="(w\d)"/g)].map((x) => x[1]), b = [...p.main.matchAll(/<div id="(w\d)" class="pop" popover>/g)].map((x) => x[1]); assert.ok(a.length <= 3, p.dir); assert.deepEqual([...a].sort(), [...b].sort(), p.dir); assert.doesNotMatch(p.main, /<a [^>]*>[^<]*<button/, p.dir); }
});
test('questions in ordinary words find a page that helps', () => {
  const Q = [
    ['Money deducted from salary', /payslip|in-hand|paycheck|pay-stub/], ['My loan is taking too long', /prepay|loan|overpay|pay-/], ['Credit card interest is too high', /^card$|card-interest|minimum/], ['How do I save more?', /small-costs|budget|save|creeps/], ['I lost my job', /lost-job|lost-your-job|lost-my-job|redundant/], ['I want to buy a car', /car/],
    ['I cannot understand my payslip', /payslip|pay-stub|in-hand/], ['My monthly expenses are increasing', /creeps|small-costs|budget/], ['My investment is losing money', /market|recovery|loss/], ['credt scor', /credit-score/], ['can i afford to leave my job', /quit-without/], ['missed credit card payment', /missed-card/], ['moving to a new city', /moving|job-offer/], ['how much rent can i afford', /how-much-rent/],
    ['how can I survive three months without work', /runway|quit-without|lost/], ['how much should I save before marriage', /wedding|married/], ['cost of raising a child', /child|baby/], ['should i repay a loan or invest', /invest/], ['netflix', /small-costs|subscription/], ['new to money where do i start', /money-basics|next-step|where-to-start/], ['i am pregnant', /baby/],
  ];
  for (const c of C5) for (const [q, want] of Q) { const r = E[c].find.search(q); assert.ok(r.slice(0, 2).some((x) => want.test(x.id)), `${c}: ${q} → ${r.slice(0, 3).map((x) => x.id)}`); }
  for (const c of C5) assert.equal(E[c].find.search('xyzzy qqqq').length, 0);
});
test('the search of the Learn page loads files that exist, in the order of the country’s page', () => {
  const box = {}; new Function('window', read('assets/kit.js'))(box);
  for (const c of C5) { const page = [...read(`${c}/index.html`).matchAll(/assets\/([\w-]+\.js)/g)].map((m) => m[1]); let at = -1; for (const f of box.EE_KIT[c]) { assert.ok(fs.existsSync(`assets/${f}`), f); const i = page.indexOf(f); assert.ok(i > at, `${c} ${f}`); at = i; } for (const f of ['tools.js', 'form.js', 'find.js']) assert.ok(box.EE_KIT[c].includes(f)); }
});
test('a backup keeps saved guides, and drops anything that is not an id', () => {
  const v = { last: ['what-is-sip'], saved: ['plan/lost-job'], done: [], ticks: { 'lost-job': [0, 2] } };
  assert.deepEqual(JSON.parse(B.check('ee.uk.learn', JSON.stringify(v))), v); assert.deepEqual(JSON.parse(B.check('ee.learn', JSON.stringify({ last: ['<b>x</b>', 5, 'ok'], ticks: { a: ['x'], b: [1] } }))), { last: ['ok'], saved: [], done: [], ticks: { b: [1] } }); assert.equal(B.check('ee.learn', '[]'), undefined);
});
/* These keep new topics good without anybody reading them all. */
test('no two topics of a country ask the same thing', () => {
  const words = (s) => new Set(s.toLowerCase().match(/[a-z0-9£$₹]{4,}/g) || []), same = (a, b) => { const i = [...a].filter((w) => b.has(w)).length; return i / (a.size + b.size - i || 1); };
  for (const c of C5) {
    const l = T[c].map((t) => ({ id: t.id, q: t.t.toLowerCase(), w: words(`${t.short} ${plain(JSON.stringify(t.body))}`) }));
    assert.equal(new Set(l.map((x) => x.q)).size, l.length, c); assert.equal(new Set(Object.values(TITLES[c])).size, Object.keys(TITLES[c]).length, `${c} titles`);
    for (let i = 0; i < l.length; i++) for (let j = i + 1; j < l.length; j++) assert.ok(same(l[i].w, l[j].w) < 0.5, `${c}: ${l[i].id} and ${l[j].id} are nearly the same`);
  }
});
test('every new topic has an answer, a body, a warning, a next step and, for the shared ones, an official source', () => {
  for (const c of C5) for (const t of T[c]) { assert.ok(t.short.length > 60, `${c} ${t.id}`); assert.ok(t.body.length >= 1 && t.avoid.length >= 1 && t.next.length >= 2, `${c} ${t.id}`); assert.ok(t.d.length <= 90, `${c} ${t.id}`); }
  for (const c of C5) for (const t of require('../content/every.js')({ inr: String, run: () => ({}), bars: () => '', flow: () => '', vs: () => '', split: () => '' }, c)) assert.ok(t.src?.length, `${c} ${t.id} has no source`);
});
test('the check of official links names a page only after two clear “not found” answers', async () => {
  const { check, links } = require('../tools/links.js'); assert.ok(links().size > 500);
  const tries = {}, get = async (u) => { tries[u] = (tries[u] || 0) + 1; if (u === 'down') throw new Error('x'); return { status: { ok: 200, robot: 403, gone: 404, once: tries[u] > 1 ? 200 : 404 }[u] }; };
  const { bad } = await check(new Map(['ok', 'robot', 'gone', 'once', 'down'].map((u) => [u, ['x']])), get, 1); assert.deepEqual(bad.map((b) => b[0]), ['gone']); assert.equal(tries.gone, 2);
});
