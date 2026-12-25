const { test } = require('node:test');
const assert = require('node:assert');
const fs = require('fs'), path = require('path');
const { build } = require('../tools/pages.js');
const SITE = require('../content/site.json').address, out = build(), pages = Object.entries(out).filter(([f]) => f.endsWith('.html')), DIR = path.join(__dirname, '..');

test('every page on disk is current (run python3 tools/stamp.py)', () => {
  assert.deepEqual(Object.keys(out).filter((f) => !fs.existsSync(path.join(DIR, f)) || fs.readFileSync(path.join(DIR, f), 'utf8') !== out[f]), []);
});
test('every link and file on every page exists', () => {
  const bad = new Set();
  for (const [f, html] of pages) for (const [, link] of html.matchAll(/\s(?:href|src)="(?!https?:|mailto:|#)([^"?#]*)[^"]*"/g)) {
    const to = path.posix.join(path.posix.dirname(f), link), file = link.endsWith('/') ? path.posix.join(to, 'index.html') : to;
    if (!out[file] && !fs.existsSync(path.join(DIR, file))) bad.add(`${f} -> ${link}`);
  }
  assert.deepEqual([...bad], []);
});
test('titles, addresses and texts are each page’s own', () => {
  const own = pages.filter(([f]) => !['index.html', 'in/learn/index.html', 'us/learn/index.html', 'uk/learn/index.html', 'ca/learn/index.html', 'au/learn/index.html'].includes(f));
  for (const find of [/<title>([^<]*)/, /rel="canonical" href="([^"]*)/]) { const all = own.filter(([f]) => !String(find).includes('title') || !f.endsWith('/about/index.html')).map(([, h]) => h.match(find)[1]); assert.deepEqual(all.filter((x, i) => all.indexOf(x) !== i), []); }
  for (const [f, h] of own) {
    assert.ok(/<h1>[^<]+<\/h1>/.test(h), f); const d = h.match(/name="description" content="([^"]*)/)[1]; assert.ok(d.length > 25, f + d);
    assert.ok(!/undefined|NaN|\[object/.test(h.replace(/<script[\s\S]*?<\/script>/g, '')), f);
    assert.ok(h.includes(`<link rel="canonical" href="${SITE}${path.posix.dirname(f)}/">`), f);
  }
});
test('language links point both ways', () => {
  const by = Object.fromEntries(pages.map(([f, h]) => [f, [...h.replaceAll(SITE, '@').matchAll(/hreflang="(?:en-\w+|x-default)" href="@([^"]*)"/g)].map((m) => m[1] + 'index.html')]));
  for (const [f, l] of Object.entries(by)) if (f !== 'index.html') for (const x of l) assert.ok(by[x]?.includes(f), `${f} ${x}`);
});
test('every US state has its own paycheck page with its own numbers', () => {
  const list = pages.filter(([f]) => /^us\/take-home\/[\w-]+\/index\.html$/.test(f)); assert.equal(list.length, 51);
  for (const [f, h] of list) assert.ok(out['us/take-home/index.html'].includes(`href="../${f.slice(3, -10)}"`) && out['sitemap.xml'].includes(f.slice(0, -10)) && h.includes('of 51 when'), f);
});
test('the Learn section lists every topic of every country, and each topic has its own page', () => {
  for (const at of ['learn/india/', 'learn/us/', 'learn/uk/', 'learn/ca/', 'learn/au/']) {
  const list = pages.filter(([f]) => f.startsWith(at) && f !== at + 'index.html' && !f.startsWith(at + 'plan/')); assert.ok(list.length >= 100);
  for (const [f, h] of pages.filter(([f]) => f.startsWith(at + 'plan/'))) assert.ok(out[at + 'index.html'].includes(`href="${f.slice(at.length, -10)}"`) && out['sitemap.xml'].includes(f.slice(0, -10)) && h.includes('class="steps"'), f);
  for (const [f, h] of list) assert.ok(out[at + 'index.html'].includes(`href="${f.slice(at.length, -10)}"`) && out['sitemap.xml'].includes(f.slice(0, -10)) && h.includes('class="fig') && h.includes('Mistakes to avoid'), f);
  }
  for (const c of ['in', 'us', 'uk', 'ca', 'au']) assert.ok(out[c + '/index.html'].includes('href="../learn/"') && out['learn/index.html'].includes(`flags/${c}.svg`), c);
});
