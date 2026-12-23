// What search engines read on every page: title, text under it, facts and the list of pages.
const test = require('node:test'), assert = require('node:assert');
const { build, load, read } = require('../tools/pages.js'), { groups, LAND, TITLES } = require('../tools/learn.js');
const out = build(), SITE = 'https://dhruvtilva.github.io/EquityEssentials/', un = (s) => s.replace(/&#(\d+);/g, (_, n) => String.fromCharCode(n)).replace(/&amp;/g, '&');
const urls = [...out['sitemap.xml'].matchAll(/<loc>([^<]*)<\/loc>(?:<lastmod>([^<]*))?/g)].map((m) => [m[1].slice(SITE.length), m[2]]), html = (u) => out[u + 'index.html'] || read(u + 'index.html');
const get = (u, re) => un(html(u).match(re)?.[1] || '');

test('every topic has its own search title, and no title is left over', () => {
  for (const c of Object.keys(LAND)) { const ids = groups(load(c, read(`${c}/index.html`))).flatMap((g) => g.topics.map((t) => t.id)); assert.deepEqual(Object.keys(TITLES[c]).sort(), ids.sort(), `content/titles/${c}.txt`); }
});
test('titles and texts have a good length and are used once', () => {
  const T = new Set(), D = new Set();
  for (const [u] of urls) {
    const t = get(u, /<title>([^<]*)/), d = get(u, /name="description" content="([^"]*)/);
    assert.ok(t.length >= 20 && t.length <= 70, `${u}: title of ${t.length}: ${t}`); assert.ok(d.length >= 65 && d.length <= 180, `${u}: text of ${d.length}: ${d}`);
    assert.ok(!T.has(t), 'twice: ' + t); assert.ok(!D.has(d), 'twice: ' + d); T.add(t); D.add(d); assert.ok(!/\[\[|\{\{|<|undefined|NaN/.test(t + d), u);
  }
});
test('the facts for search engines can be read, and match the page', () => {
  for (const [u] of urls.filter(([x]) => !/^(contact|privacy|terms)\//.test(x))) {
    const all = [...html(u).matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)]; assert.equal(all.length, 1, u);
    for (const f of JSON.parse(all[0][1])['@graph']) { if (f['@type'] === 'Article') { assert.equal(f.headline, get(u, /<h1>([^<]*)/), u); assert.ok(f.datePublished <= f.dateModified, u); } assert.ok(!f.aggregateRating && !f.review, u); }
  }
});
test('every page in the list has the day its words last changed, and nothing else is listed', () => {
  assert.equal(new Set(urls.map(([u]) => u)).size, urls.length);
  for (const [u, day] of urls) { assert.match(day || '', /^20\d\d-\d\d-\d\d$/, u); assert.ok(!/noindex/.test(html(u)), u); }
  assert.ok(!urls.some(([u]) => u.startsWith('big-boss'))); assert.match(read('big-boss/index.html'), /noindex/);
});
test('a day changes only when the words change', () => {
  const later = build('2099-01-01'); assert.equal(later['sitemap.xml'], out['sitemap.xml']); assert.equal(later['content/dates.json'], out['content/dates.json']);
});
