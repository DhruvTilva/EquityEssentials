/* Write one real page for every tool and guide of every country, so each has its own address and Google can list it.

     node tools/pages.js            write the pages
     node tools/pages.js --check    only report pages that are out of date

   in/index.html, us/index.html and so on are the patterns: their head, menu and footer are copied to every page of that
   country. The words come from the same files as the site itself. The main address (index.html) shows India's home page.
   tools/stamp.py runs this too. */
const fs = require('fs'), path = require('path'), vm = require('vm'), crypto = require('crypto');
const DIR = path.join(__dirname, '..'), SITE = require('../content/site.json').address, X = require('./extras.js'), { quiet, tag } = require('./ads.js');
const LANG = { in: 'en-IN', us: 'en-US', uk: 'en-GB', ca: 'en-CA', au: 'en-AU' };
const read = (f) => (fs.existsSync(path.join(DIR, f)) ? fs.readFileSync(path.join(DIR, f), 'utf8') : null);

// The country's own scripts, run without a browser.
// A country's home page is also the pattern for its other pages, so the ads that were added to it are taken out first.
const bare = (html) => html.replace(/<script src="[^"]*assets\/ads\.js[^\n]*\n/g, '');
function load(c, html, change) { html = bare(html);
  const box = { document: { documentElement: { dataset: { country: c } } }, console, URLSearchParams };
  box.window = box; vm.createContext(box);
  for (const [, f] of html.matchAll(/<script src="\.\.\/assets\/([\w-]+\.js)/g)) if (f !== 'app.js') vm.runInContext(read('assets/' + f), box, { filename: f }), change?.(f, box);
  box.window.EE.TEXT = box.window.EE_TEXT; box.window.EE.RATES = box.window.Calc.RATES; box.window.EE.WORLD = box.window.World?.WORLD; return box.window.EE;
}
function swap(html, find, to) {
  if (!find.test(html)) throw new Error('Not found in the pattern: ' + find);
  return html.replace(find, () => to);
}
// Whole sentences, up to about the length Google shows.
const short = (text) => { let out = ''; for (const s of text.match(/.+?[.?!]+(?=\s|$)\s*/g) || [text]) { if (out && (out + s).trim().length > 158) break; out += s; } return out.trim(); };
const sum = (V, t) => {
  let s = short(V.sum(t));
  for (const more of [t.d, 'No sign-up needed.', 'No sign-up.']) if (s.length < 125 && !s.includes(more) && s.length + more.length < 158 && !/sign-up/.test(s)) s += ' ' + more;
  return s;
};
// Links are written for in/index.html and the like, one folder deep. Change them for a page in another folder.
const move = (html, from, to) => html.replace(/(\s(?:href|src)=")(?!https?:|mailto:|#)([^"]*)"/g, (_, a, link) => {
  const [, p, rest] = link.match(/^([^?#]*)(.*)$/), full = path.posix.join('/', from, p), folder = p === '' || /(^|\/)$/.test(p) || p === '.';
  let r = path.posix.relative('/' + to, full) || '.'; if (folder && !r.endsWith('/')) r += '/';
  return a + r + rest + '"';
});

// The day a page's own words last changed, kept in content/dates.json: address → [fingerprint, first day, last change].
const words = (html) => html.replace(/<svg[\s\S]*?<\/svg>|<script[\s\S]*?<\/script>|<p class="(?:crumb|by)">[\s\S]*?<\/p>|<div class="out">[\s\S]*?<\/dl><p class="hint">[\s\S]*?<\/div>/g, '').split(/<h2 class="next">|<section class="band after">/)[0].replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();
function dated(old, now, today) {
  return (at, main) => { const h = crypto.createHash('sha256').update(words(main)).digest('hex').slice(0, 8), was = old[at]; now[at] = was && was[0] === h ? was : [h, was ? was[1] : today, today]; return { datePublished: now[at][1], dateModified: now[at][2] }; };
}
const ORG = { '@type': 'Organization', '@id': SITE + '#org', name: 'Friendly Penny', url: SITE, logo: { '@type': 'ImageObject', url: SITE + 'assets/logo.png', width: 512, height: 512 } };
// Who owns the page, and what others may do with it.
const OWNED = { copyrightHolder: { '@id': SITE + '#org' }, copyrightNotice: '© Friendly Penny. All rights reserved.', usageInfo: SITE + 'terms/#copying' };
const facts = (list) => `<script type="application/ld+json">${JSON.stringify({ '@context': 'https://schema.org', '@graph': list }).replace(/</g, '\\u003c')}</script>\n</head>`;
const crumbs = (list) => ({ '@type': 'BreadcrumbList', itemListElement: list.map(([name, item], i) => ({ '@type': 'ListItem', position: i + 1, name, item })) });
// The same name, but a different question in each country.
const APART = new Set(['plans', 'tax-refund', 'late-tax-return', 'money-after-death', 'child-benefit-explained', 'open-bank-account']);

// The questions in content/faq/all.js are for tools that only some countries have.
const GLOBAL = X.faq(load('us', read('us/index.html')));
// A short map of the site for AI assistants.
function list(EE, learn) {
  const C = Object.keys(LANG);
  return `# Friendly Penny\n\n> Free money calculators and plain-language guides for India, the United States, the United Kingdom, Canada and Australia. No account is needed. Each country's pages use that country's own tax rates, limits and rules, and each page shows the day it was last updated.\n\nChoose the pages of the person's own country. The answers are estimates, not financial advice.\n\n© Friendly Penny. All rights reserved. You are welcome to read, quote and summarise these pages with a link. Copying the website, or building a copy of its design, words or code, needs written permission: ${SITE}terms/#copying\n\n${C.map((c) => { const { V, TOOLS, CO } = EE[c], L = learn.LAND[c]; return `## ${CO.name}\n\n- [All tools](${SITE}${c}/)\n- [Tax and charge rates](${SITE}${c}/rates/)\n${L ? `- [Guides](${SITE}${L.at}/): ${learn.groups(EE[c]).map((g) => g.name.toLowerCase()).join(', ')}\n` : ''}${CO.home.map((id) => TOOLS.find((t) => t.id === id)).filter(Boolean).map((t) => `- [${V.title(t.id).split(' | ')[0]}](${SITE}${c}/${t.id}/): ${t.d}`).join('\n')}`; }).join('\n\n')}\n`;
}

function build(today = new Date().toISOString().slice(0, 10), ads = JSON.parse(read('content/ads.json'))) {
  const dates = {}, when = dated(JSON.parse(read('content/dates.json') || '{}'), dates, today);
  const learn = require('./learn.js'), out = {}, C = Object.keys(LANG), src = {}, EE = {}, ids = {}, urls = [];
  for (const c of C) { src[c] = bare(read(c + '/index.html')).replace(/<script type="application\/ld\+json">[\s\S]*?<\/script>\n/, '').replace(/<link [^\n]*Site guide for AI[^\n]*\n/, ''); EE[c] = load(c, src[c]); ids[c] = [...EE[c].TOOLS.map((t) => t.id), ...Object.keys(EE[c].V.INFO), ...Object.keys(EE[c].V.states || {})]; }
  const check = require('./verify.js'), book = JSON.parse(read('content/seen.json') || '{}'), used = JSON.parse(read('big-boss/used.json')).used, all5 = require('./site.js').site(), seenOn = (c, kind, id) => check.dated(all5, used, book, c, kind, id);
  for (const c of C) {
    const ASK = X.faq(EE[c]), asked = new Set(), NEAR = X.local(EE[c], new Set(learn.groups(EE[c]).flatMap((g) => g.topics.map((t) => t.id))), learn.LAND[c].at);
    const { V, TOOLS } = EE[c], homeInfo = src[c].match(/<meta name="description" content="([^"]*)">/)[1];
    for (const id of ['home', ...ids[c]]) {
      const t = TOOLS.find((x) => x.id === id) || V.states?.[id], home = id === 'home', dir = home ? c : `${c}/${id}`;
      V.base = home ? './' : '../'.repeat(id.split('/').length);
      let main = home ? `<section class="band home">${V.homeTop}<div id="list">${V.groups()}</div></section>${V.trust}` : t ? V.tool(t).replace('</form>', '<noscript>Please turn on JavaScript to use this calculator.</noscript></form>') : V.TEXT[id] ? V.TEXT[id]()
        : `<section class="band wait">${V.back('home')}<h1>${V.LISTS?.[id]?.h || V.esc(V.INFO[id][0])}</h1><p style="margin-top:12px${V.LISTS?.[id] ? ';max-width:760px' : ''}">${V.LISTS?.[id]?.p || V.esc(V.INFO[id][1])}</p>${id === 'holidays' ? X.holidays(EE[c], LANG[c]) : '<noscript>Please turn on JavaScript to use this page.</noscript>'}</section>`;
      const more = X.questions(ASK[id], V.esc, NEAR[id]); if (more) asked.add(id);
      if (t) main = main.replace('<div class="out"></div>', () => `<div class="out">${X.example(EE[c], t)}</div>`).replace('<div data-at="faq"></div>', () => more);
      else if (more) main += `<section class="band end">${more}</section>`;
      // The dictionary is part of the Learn page, so Google is pointed there.
      const at = `${SITE}${c}/${home ? '' : (id === 'glossary' && !learn.LAND[c] ? 'learn' : id) + '/'}`, title = V.esc(V.title(id)), info = home ? homeInfo : V.esc(t ? sum(V, t) : V.about(id));
      const same = C.filter((k) => home || ids[k].includes(id)), alt = [...same.map((k) => [LANG[k], k]), // For a visitor from any other country: the main address, or the tool in dollars when all five countries have it.
        ...(home ? [['x-default', 'in']] : same.length === C.length ? [['x-default', 'us']] : [])];
      // “My plans” shows only what a visitor saved, so search engines have nothing to find there.
      if (id !== 'plans' && (id !== 'glossary' || learn.LAND[c])) urls.push(at);
      let html = src[c];
      html = swap(html, /<title>[^<]*<\/title>/, `<title>${title}</title>`);
      html = swap(html, /<meta name="description" content="[^"]*">/, `<meta name="description" content="${info}">`);
      if (id === 'plans') html = swap(html, /<meta name="robots" content="[^"]*">/, '<meta name="robots" content="noindex, follow">');
      html = swap(html, /<meta property="og:title" content="[^"]*">/, `<meta property="og:title" content="${title}">`);
      html = swap(html, /<meta property="og:description" content="[^"]*">/, `<meta property="og:description" content="${info}">`);
      html = swap(html, /<meta property="og:url" content="[^"]*">/, `<meta property="og:url" content="${at}">`);
      html = swap(html, /<link rel="canonical" href="[^"]*">\n(?:<link rel="alternate" hreflang[^\n]*\n)*/, `<link rel="canonical" href="${at}">\n${(id === 'plans' ? [] : alt).map(([l, k]) => `<link rel="alternate" hreflang="${l}" href="${SITE}${k}/${home ? '' : id + '/'}">\n`).join('')}`);
      // Links in the main part are already right for this page, so only the rest is moved.
      let a0; const [a, b] = html.split(/<main id="main" tabindex="-1">[\s\S]*<\/main>/);
      if (b === undefined) throw new Error('No main part in ' + c);
      // Tells search engines where the page belongs and, for a tool, what it is.
      const day = when(at.slice(SITE.length), main), list = home ? [{ '@type': 'WebSite', '@id': SITE + '#site', name: 'Friendly Penny', url: SITE, publisher: { '@id': ORG['@id'] } }, ORG, { '@type': 'CollectionPage', name: V.title(id).split(' | ')[0], description: homeInfo, url: at, inLanguage: LANG[c], isPartOf: { '@id': SITE + '#site' }, dateModified: day.dateModified }]
        : [crumbs([['Friendly Penny ' + V.PLACE, `${SITE}${c}/`], ...(t?.of ? [[TOOLS.find((x) => x.id === t.of).name, `${SITE}${c}/${t.of}/`]] : []), [t ? V.h1(t) : V.INFO[id][0], at]])];
      // Who made it and when. A list from BSE shows its own time.
      if (!home && id !== 'about' && !V.LISTS?.[id]) { const line = X.by(day.dateModified, LANG[c], V.url('about'), seenOn(c, 't', id)); if (t) main = main.replace('<div data-at="by"></div>', () => line); else main = more ? main.replace(/<\/section>$/, () => line + '</section>') : `${main}<section class="band end">${line}</section>`; }
      if (t) list.push({ '@type': 'WebApplication', name: V.h1(t), description: short(`${t.q} ${t.about}`.trim()), url: at, applicationCategory: 'FinanceApplication', operatingSystem: 'Any', inLanguage: LANG[c], isAccessibleForFree: true, ...day, ...OWNED, publisher: ORG, offers: { '@type': 'Offer', price: '0', priceCurrency: { in: 'INR', us: 'USD', uk: 'GBP', ca: 'CAD', au: 'AUD' }[c] } });
      else if (!home) list.push(id === 'about' ? { '@type': 'AboutPage', name: V.INFO[id][0], url: at, inLanguage: LANG[c], ...day, mainEntity: ORG } : { '@type': 'WebPage', name: V.title(id).split(' | ')[0], description: V.about(id), url: at, inLanguage: LANG[c], ...day, ...OWNED, publisher: ORG });
      a0 = a.replace('</head>', () => (home ? `<link rel="alternate" type="text/plain" title="Site guide for AI assistants" href="${SITE}llms.txt">\n` : '') + facts(list));
      out[dir + '/index.html'] = `${move(a0, c, dir)}<main id="main" tabindex="-1">${main}</main>${move(b, c, dir)}`;
    }
    const lost = Object.keys(require(`../content/faq/${c}.js`)).length && Object.keys(ASK).filter((id) => !asked.has(id) && !(id in GLOBAL)); if (lost.length) throw new Error(`Questions for pages that ${c} does not have: ${lost.join(', ')}`);
  }
  out['llms.txt'] = list(EE, learn);
  // A country's topics use its own head, menu and footer. The page to pick a country belongs to no country.
  const css = src.in.match(/site\.css(\?v=\w+)/)[1], home = (dir) => Object.keys(learn.LAND).find((c) => (dir + '/').startsWith(learn.LAND[c].at + '/')) || 'in';
  const made = learn.pages(EE), at5 = Object.entries(learn.LAND), twin = {};
  for (const p of made) if (p.id && !APART.has(p.id)) (twin[p.id] ??= []).push([LANG[home(p.dir)], p.dir]);
  for (const p of made) {
    const c = home(p.dir), at = `${SITE}${p.dir}/`, all = p.dir === 'learn', title = EE.in.V.esc(p.title), info = EE.in.V.esc(p.info), hub = all || at5.some(([, l]) => l.at === p.dir); urls.push(at);
    const same = hub ? [...at5.map(([k, l]) => [LANG[k], l.at]), ['x-default', 'learn']] : p.id && twin[p.id]?.length > 1 ? twin[p.id] : [];
    let html = src[c].replace(/<script src=[^\n]*\n/g, '').replace(/<script>\/\* If the tools did not start[\s\S]*?<\/script>/, `<script src="../assets/learn.js${css}"></script>`);
    for (const [find, to] of [[/<title>[^<]*<\/title>/, `<title>${title}</title>`], [/<meta name="description" content="[^"]*">/, `<meta name="description" content="${info}">`], [/<meta property="og:title" content="[^"]*">/, `<meta property="og:title" content="${title}">`], [/<meta property="og:description" content="[^"]*">/, `<meta property="og:description" content="${info}">`],
      [/<meta property="og:url" content="[^"]*">/, `<meta property="og:url" content="${at}">`], [/<link rel="canonical" href="[^"]*">\n(?:<link rel="alternate" hreflang[^\n]*\n)*/, `<link rel="canonical" href="${at}">\n${same.map(([l, k]) => `<link rel="alternate" hreflang="${l}" href="${SITE}${k}/">\n`).join('')}`], [/<a href="\.\.\/learn\/">/, '<a href="../learn/" aria-current="page">']]) html = swap(html, find, to);
    if (p.topic) html = swap(html, /<meta property="og:type" content="website">/, '<meta property="og:type" content="article">');
    if (all) {
      html = swap(swap(swap(html, /<details class="country">[\s\S]*?<\/details>/, ''), /<nav aria-label="Main">[\s\S]*?<\/nav>/, '<nav aria-label="Main"><a href="../">All tools</a><a href="../learn/" aria-current="page">Learn</a></nav>'), /<footer>[\s\S]*?<\/footer>/, read('privacy/index.html').match(/<footer>[\s\S]*?<\/footer>/)[0]);
      html = swap(html, /<a class="brand" href="\.\/">/, '<a class="brand" href="../">').replace('<html lang="en-IN"', '<html lang="en"');
    }
    const day = when(p.dir + '/', p.main), about = `${SITE}${c}/about/`, list = [crumbs(p.crumbs.map(([name, u]) => [name, SITE + u]))];
    list.push(p.topic ? { '@type': 'Article', headline: p.name, description: p.info, url: at, mainEntityOfPage: at, inLanguage: LANG[c], isAccessibleForFree: true, image: SITE + 'assets/share.png', ...day, author: { ...ORG, url: about }, ...OWNED, publisher: ORG, ...(p.src ? { citation: p.src.map(([name, url]) => ({ '@type': 'WebPage', name, url })) } : {}) }
      : { '@type': 'CollectionPage', name: p.title.split(' | ')[0], description: p.info, url: at, inLanguage: all ? 'en' : LANG[c], dateModified: day.dateModified, publisher: ORG });
    html = html.replace('</head>', () => facts(list));
    const [a, b] = html.split(/<main id="main" tabindex="-1">[\s\S]*<\/main>/);
    out[p.dir + '/index.html'] = `${move(a, c, p.dir)}<main id="main" tabindex="-1">${p.main.replace('<div data-at="by"></div>', () => X.by(day.dateModified, LANG[c], '../'.repeat(p.dir.split('/').length) + c + '/about/', seenOn(c, 'l', p.dir.split('/')[2])))}</main>${move(b, c, p.dir)}`;
  }
  // Ads, if there is an account: calculators, and guides that are not about fraud, debt or a loss. The other pages of a country need the file
  // too, because a calculator opened from there does not load a new page. It shows nothing on them.
  if (ads.client) {
    const topics = new Map(C.flatMap((c) => learn.groups(EE[c]).flatMap((g) => g.topics.map((t) => [`${learn.LAND[c].at}/${t.id}`, { id: t.id, g }]))));
    for (const f of Object.keys(out)) {
      if (!f.endsWith('/index.html')) continue; const dir = f.slice(0, -11), t = topics.get(dir);
      if (dir.startsWith('learn') && (!t || quiet(t))) continue;
      out[f] = out[f].replace(/<\/body>/, () => tag(ads, '../'.repeat(dir.split('/').length), css) + '</body>');
    }
  }
  // The old Learn address of a country that now has topics.
  for (const [c, { at, name, where }] of Object.entries(learn.LAND)) out[c + '/learn/index.html'] = `<!DOCTYPE html>\n<html lang="${LANG[c]}">\n<head>\n<meta charset="UTF-8">\n<link rel="icon" href="../../favicon.png?v=4" type="image/png">\n<title>Learn about money in ${where}</title>\n<meta name="robots" content="noindex">\n<meta http-equiv="refresh" content="0;url=../../${at}/">\n<link rel="canonical" href="${SITE}${at}/">\n</head>\n<body><p>This page has moved. <a href="../../${at}/">Open Learn ${name}</a></p></body>\n</html>\n`;
  // The main address: India's home page, or the country chosen on an earlier visit.
  out['index.html'] = swap(move(out['in/index.html'], 'in', ''), /<script>try\{/, "<script>try{const c=localStorage.getItem('ee.country');if(!location.hash&&/^(us|uk|ca|au)$/.test(c))location.replace(c+'/');");
  out['sitemap.xml'] = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${[...urls, ...['contact/', 'privacy/', 'terms/'].map((x) => { when(x, read(x + 'index.html').match(/<main[\s\S]*<\/main>/)[0]); return SITE + x; })].map((u) => { const d = dates[u.slice(SITE.length)]; return `<url><loc>${u}</loc>${d ? `<lastmod>${d[2]}</lastmod>` : ''}</url>`; }).join('\n')}\n</urlset>\n`;
  out['content/dates.json'] = `{\n${Object.entries(dates).sort(([a], [b]) => (a < b ? -1 : 1)).map(([k, v]) => `${JSON.stringify(k)}: ${JSON.stringify(v)}`).join(',\n')}\n}\n`;
  return out;
}

if (require.main === module) {
  const out = build(), check = process.argv.includes('--check'), wrong = Object.keys(out).filter((f) => read(f) !== out[f]);
  const extra = [...Object.keys(LANG), 'learn'].flatMap((c) => fs.readdirSync(path.join(DIR, c), { withFileTypes: true, recursive: true }).filter((d) => d.isDirectory()).map((d) => path.relative(DIR, path.join(d.parentPath || d.path, d.name))).filter((d) => !out[`${d}/index.html`] && !Object.keys(out).some((f) => f.startsWith(d + '/'))).map((d) => d + '/'));
  // A missing official number must never reach a visitor.
  for (const [f, text] of Object.entries(out)) { const bad = text.replace(/<script(?! type="application)[\s\S]*?<\/script>/g, '').match(/.{0,60}(?:\{\{[\w.-]+\}\}|\bundefined\b|\bNaN\b|\[object Object\]).{0,40}/); if (bad) throw new Error(`${f} shows a number that is missing: ${bad[0]}`); }
  if (!check) for (const f of wrong) { fs.mkdirSync(path.dirname(path.join(DIR, f)), { recursive: true }); fs.writeFileSync(path.join(DIR, f), out[f]); }
  console.log(`${Object.keys(out).filter((f) => f.endsWith('.html')).length} pages, ${wrong.length} ${check ? 'out of date' : 'written'}`);
  if (extra.length) console.log('No longer used, please delete: ' + extra.join(' '));
  if (check && (wrong.length || extra.length)) process.exit(1);
}
module.exports = { build, load, read };
