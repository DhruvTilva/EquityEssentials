// Every public page, every link and file it uses, under the address of today and at the root of a domain of its own.
const test = require('node:test'), assert = require('node:assert'), fs = require('fs'), path = require('path'), DIR = path.join(__dirname, '..');
const HOME = JSON.parse(fs.readFileSync(path.join(DIR, 'content/site.json'), 'utf8')).address, PRIVATE = /^(big-boss|tests|tools|content|node_modules|\.)/;
const files = new Set(), walk = (d) => { for (const e of fs.readdirSync(path.join(DIR, d), { withFileTypes: true })) { const f = d + e.name; if (e.name.startsWith('.git') || e.name === 'node_modules') continue; if (e.isDirectory()) walk(f + '/'); else files.add(f); } }; walk('');
const html = [...files].filter((f) => f.endsWith('.html') && !PRIVATE.test(f)), text = Object.fromEntries(html.map((f) => [f, fs.readFileSync(path.join(DIR, f), 'utf8')]));
const url = (f) => f.replace(/index\.html$/, ''), file = (p) => (p === '' || p.endsWith('/') ? p + 'index.html' : p), all = (s, re) => [...s.matchAll(re)].map((m) => m[1]);
const one = (s, re) => s.match(re)?.[1], isMove = (s) => /http-equiv="refresh"/i.test(s), hidden = (s) => /name="robots" content="[^"]*noindex/.test(s);
const listed = all(fs.readFileSync(path.join(DIR, 'sitemap.xml'), 'utf8'), /<loc>([^<]+)</g);
const pages = html.filter((f) => !isMove(text[f]) && f !== '404.html' && f !== 'index.html'), links = {};

for (const base of [new URL(HOME).pathname, '/']) test(`every link and file works under ${base}`, () => {
  const origin = 'https://site.test', bad = [];
  for (const f of html) { const at = origin + base + url(f), out = new Set();
    for (const raw of all(text[f].replace(/<script(?![^>]*\ssrc=)[^>]*>[\s\S]*?<\/script>/g, ''), /\s(?:href|src)="([^"]*)"/g)) {
      const x = raw.replace(/&amp;/g, '&'); if (/^(mailto:|tel:|data:|javascript:)/.test(x)) continue;
      const own = x.startsWith(HOME) ? origin + base + x.slice(HOME.length) : x; if (/^https?:/.test(own) && !own.startsWith(origin)) continue;
      if (/^\//.test(own)) { bad.push(`${f}: ${x} starts at the root`); continue; }
      const u = new URL(own, at), p = decodeURIComponent(u.pathname); if (!p.startsWith(base)) { bad.push(`${f}: ${x} leaves the site`); continue; }
      const to = file(p.slice(base.length)); if (!files.has(to)) { bad.push(`${f}: ${x} is missing`); continue; }
      if (/^big-boss/.test(to)) bad.push(`${f}: links to the admin page`);
      if (u.hash.length > 1 && to.endsWith('.html') && text[to] && !u.hash.includes('=') && !text[to].includes(`id="${u.hash.slice(1)}"`) && !(to.split('/')[1] === 'learn' || /^\w\w\/(learn|glossary)\//.test(to))) bad.push(`${f}: ${x} has no such place`);
      out.add(to);
    }
    links[f] = out; }
  assert.deepEqual(bad.slice(0, 20), [], `${bad.length} bad links`);
});

test('every page can be reached, and the sitemap lists exactly the pages for search engines', () => {
  const seen = new Set(['in/index.html']), todo = [...seen]; while (todo.length) for (const x of links[todo.pop()] || []) if (x.endsWith('.html') && !seen.has(x)) { seen.add(x); todo.push(x); }
  assert.deepEqual(pages.filter((f) => !seen.has(f)), [], 'orphan pages');
  const want = pages.filter((f) => !hidden(text[f]) && one(text[f], /rel="canonical" href="([^"]+)"/) === HOME + url(f)).map((f) => HOME + url(f));
  assert.equal(new Set(listed).size, listed.length, 'listed twice'); assert.deepEqual(listed.filter((u) => !want.includes(u)), []); assert.deepEqual(want.filter((u) => !listed.includes(u)), []);
  console.log(`inventory: ${html.length} public files, ${pages.length} pages, ${listed.length} in the sitemap, ${html.filter((f) => isMove(text[f])).length} moved addresses`);
});

test('titles, headings, languages and canonical addresses', () => {
  const titles = {}, bad = [];
  for (const f of pages) { const s = text[f], t = one(s, /<title>([^<]*)</), c = one(s, /rel="canonical" href="([^"]+)"/), land = /^(?:learn\/)?(india|in|us|uk|ca|au)\//.exec(f)?.[1], lang = one(s, /<html[^>]*lang="([^"]+)"/);
    if (!t) bad.push(f + ': no title'); if (titles[t]) bad.push(`${f}: same title as ${titles[t]}`); titles[t] = f; if (all(s, /(<h1[\s>])/g).length !== 1) bad.push(f + ': needs one h1');
    if (c && !files.has(file(c.replace(HOME, '')))) bad.push(f + ': canonical does not exist'); if (land && lang !== { india: 'en-IN', in: 'en-IN', us: 'en-US', uk: 'en-GB', ca: 'en-CA', au: 'en-AU' }[land]) bad.push(`${f}: language ${lang}`);
    const alt = all(s, /hreflang="[^"]*" href="([^"]+)"/g); if (alt.length) { if (!alt.includes(HOME + url(f))) bad.push(f + ': hreflang leaves itself out'); for (const a of new Set(alt)) { const o = text[file(a.replace(HOME, ''))]; if (!o || !o.includes(`href="${HOME + url(f)}"`)) bad.push(`${f}: ${a} does not point back`); } }
    for (const j of all(s, /<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)) try { JSON.parse(j); } catch { bad.push(f + ': broken structured data'); } }
  assert.deepEqual(bad.slice(0, 20), [], `${bad.length} problems`);
});
