/* The Learn section: learn/ (pick a country), learn/india/, learn/us/, learn/uk/, learn/ca/ and learn/au/ (search and all topics) and one page for every topic.

     node tools/learn.js     writes assets/learn-in.js, learn-us.js, learn-uk.js and learn-ca.js, the short lists that each country's tools and search use

   The words are in content/in/*.js and content/us/*.js, one file for each group. To add a country, add it to LAND here and
   in assets/view.js. Every example is worked out by the site's own calculators.
   tools/stamp.py runs this, and tools/pages.js uses it to write the pages. */
const fs = require('fs'), path = require('path');
const DIR = path.join(__dirname, '..'), read = (f) => fs.readFileSync(path.join(DIR, f), 'utf8');
// The countries with topics of their own. The others show their guides.
const LAND = {
  in: { at: 'learn/india', name: 'India', where: 'India', lead: 'Money in India, explained in plain words.', hint: 'Search: SIP, credit score, UPI…', info: 'Plain answers to common money questions in India: SIP, shares, loans, credit score, insurance and scams.', look: ['rates', 'books'], lookText: 'Rates, words and good books.', jump: 'Rates, dictionary and books' },
  us: { at: 'learn/us', name: 'US', where: 'the US', lead: 'Money in the United States, explained in plain words.', hint: 'Search: credit score, tax refund, 401(k)…', info: 'Plain answers to common money questions in the US: credit scores, taxes, debt, student loans, homes, health costs and scams.', look: ['rates'], lookText: 'This year’s limits, and money words in plain language.', jump: 'Tax rates and dictionary' },
  uk: { at: 'learn/uk', name: 'UK', where: 'the UK', lead: 'Money in the UK, explained in plain words.', hint: 'Search: tax code, ISA, Universal Credit…', info: 'Plain answers to common money questions in the UK: bills, benefits, debt, tax, renting, mortgages, pensions and scams.', look: ['rates'], lookText: 'This year’s rates, and money words in plain language.', jump: 'Tax rates and dictionary' },
  ca: { at: 'learn/ca', name: 'Canada', where: 'Canada', lead: 'Money in Canada, explained in plain words.', hint: 'Search: TFSA, EI, tax refund…', info: 'Plain answers to common money questions in Canada: benefits, tax, debt, EI, renting, mortgages, pensions and scams.', look: ['rates'], lookText: 'This year’s rates, and money words in plain language.', jump: 'Tax rates and dictionary' },
  au: { at: 'learn/au', name: 'Australia', where: 'Australia', lead: 'Money in Australia, explained in plain words.', hint: 'Search: super, tax return, Centrelink…', info: 'Plain answers to common money questions in Australia: super, tax, Centrelink, debt, renting, home loans, bills and scams.', look: ['rates'], lookText: 'This year’s rates, and money words in plain language.', jump: 'Tax rates and dictionary' },
};
// Numbers to change inside a topic, the plans, and the scripts that a Learn page loads when a reader first needs them.
const TRY = require('../content/try.js'), PLANS = require('../content/plans.js');
const tryOf = Object.fromEntries(Object.entries(TRY.IN).map(([c, l]) => [c, Object.fromEntries(Object.entries(l).flatMap(([id, ts]) => ts.split(' ').map((t) => [t, id])))]));
const kit = (html) => [...html.matchAll(/<script src="\.\.\/assets\/([\w-]+\.js)/g)].map((m) => m[1]).filter((f) => !['app.js', 'ask.js', 'compare.js', 'next.js'].includes(f));
const plansOf = (c) => PLANS.filter((p) => !p.only || p.only.split(' ').includes(c)).map((p) => ({ ...p, head: p.head.replace('{where}', LAND[c].where), steps: p.steps.map(([a, b, to]) => [a, b, typeof to === 'string' ? to : to[c]]).filter((s) => s[2]) }));
const esc = (s) => String(s).replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);
const plain = (s) => s.replace(/<[^>]+>/g, '');

/* What search engines show. The titles are in content/titles/*.txt, one line for each topic: id | title. They use the
   words that people type, so they differ from the question on the page. Keep them under about 60 characters. */
const TITLES = Object.fromEntries(Object.keys(LAND).map((c) => [c, Object.fromEntries(read(`content/titles/${c}.txt`).trim().split('\n').map((l) => l.split(' | ')))]));
const NAMED = { in: /India|NRI|₹|PAN|Aadhaar|GST|UPI|RBI|PM-|EPF|\bPF\b/, us: /\bUS\b|U\.S\.|IRS|Medica|401\(k\)|Social Security|FDIC/, uk: /\bUK\b|HMRC|England|NHS|ISA\b|£/, ca: /Canad|CRA\b|RRSP|TFSA|CPP/, au: /Australia|ATO\b|Centrelink|myGov|AFCA/ };
// The country and the site's name are added where there is room.
const heading = (c, t) => { const s = TITLES[c][t.id] || t.t, name = LAND[c].name; for (const end of NAMED[c].test(s) ? [' | Friendly Penny'] : [` | Friendly Penny ${name}`, ` | ${name}`]) if ((s + end).length <= 60) return s + end; return s; };
// The answer itself, in whole sentences, with the short line first when there is room.
const EVERY_ID = new Set(Object.keys(LAND).flatMap((c) => require('../content/every.js')({ inr: String, run: () => ({}), bars: () => '', flow: () => '', vs: () => '', split: () => '' }, c).map((t) => t.id)));
// The same question has a page in more than one country, so its text for search engines names the country.
const local = (s, name) => { const end = ` For ${/^United/.test(name) ? 'the ' : ''}${name}.`, l = s.split(/(?<=[.!?]) /); while (l.length > 1 && l.join(' ').length + end.length > 165) l.pop(); return l.join(' ') + end; };
const summary = (t) => {
  const s = plain(t.short), all = s.match(/.+?[.?!]+[”"]?(?=\s|$)\s*/g) || [s]; let out = '';
  for (const x of all) { if (out && (out + x).trim().length > 158) break; out += x; }
  out = out.trim(); if (out.length > 160) out = t.d.length >= 60 ? t.d : `${out.slice(0, out.lastIndexOf(' ', 156)).replace(/[,;:–-]+$/, '')}…`;
  // The short line under a question is left out when it says the same as the answer.
  const big = (x) => x.toLowerCase().match(/[a-z$£₹\d]{4,}/g) || [], had = new Set(big(out)), line = big(t.d), same = line.filter((w) => had.has(w)).length / (line.length || 1);
  const both = `${t.d.replace(/([^.?!”])$/, '$1.')} ${out}`; if (out !== t.d && same < 0.34 && both.length <= 160) out = both;
  if (out.length < 120 && !out.endsWith('…')) {
    // Fill up with the next sentences that are not there yet, first from the answer, then from the page.
    const body = plain(t.body.map((b) => [].concat(b[1])).flat()[0] || '').replace(/\[\[[^|]+\|([^\]]+)\]\]/g, '$1');
    const next = [...all, ...(body.match(/.+?[.?!]+[”"]?(?=\s|$)\s*/g) || [body])].map((x) => x.trim()).filter((x) => x && !out.includes(x)).join(' ');
    const full = `${out} ${next}`.trim(); out = full.length <= 158 ? full : `${full.slice(0, full.lastIndexOf(' ', 154)).replace(/[,;:–-]+$/, '')}…`;
  }
  return out.trim();
};
// Some topics are chosen by few others. Such a topic takes the place of a much used one, on a page of its own group about nearly the same thing.
function share(all) {
  const count = Object.fromEntries(all.map((t) => [t.id, 0])), bag = (t) => new Set(`${t.t} ${t.d} ${t.find}`.toLowerCase().match(/[a-z]{4,}/g)), B = Object.fromEntries(all.map((t) => [t.id, bag(t)]));
  for (const t of all) for (const n of t.next) count[n]++;
  for (const o of all) while (count[o.id] < 2) {
    let best = null;
    for (const p of all) if (p !== o && p.g === o.g && !p.next.includes(o.id)) for (let i = 1; i < p.next.length; i++) { const n = p.next[i]; if (count[n] < 4) continue; const same = [...B[o.id]].filter((w) => B[p.id].has(w)).length, out = [...B[n]].filter((w) => B[p.id].has(w)).length, score = same - out + count[n] / 4; if (!best || score > best[0]) best = [score, p, i, n]; }
    if (!best) break; const [, p, i, n] = best; p.next = p.next.with(i, o.id); count[n]--; count[o.id]++;
  }
}

const cap = (text, html) => `<figure class="fig"><figcaption>${esc(text)}</figcaption>${html}</figure>`;
const pic = {
  flow: (l, text) => cap(text, `<ol class="flow">${l.map(([a, b]) => `<li><b>${esc(a)}</b><span>${esc(b)}</span></li>`).join('')}</ol>`),
  vs: (a, x, b, y) => `<figure class="fig vs">${[[a, x], [b, y]].map(([h, l]) => `<div><p class="h">${esc(h)}</p><ul>${l.map((s) => `<li>${esc(s)}</li>`).join('')}</ul></div>`).join('')}</figure>`,
  split: (l, text) => cap(text, `<div class="split">${l.map(([n, v]) => `<div style="flex:${v}"><b>${v}%</b><span>${esc(n)}</span></div>`).join('')}</div>`),
  bars: (l, text) => { const top = Math.max(...l.map((r) => Math.abs(r[1]))); return cap(text, `<div class="hbars">${l.map(([n, v, s]) => `<div><span>${esc(n)}</span><b>${esc(s)}</b><i${v < 0 ? ' class="less"' : ''} style="width:${Math.max(0.6, (Math.abs(v) / top) * 100).toFixed(1)}%"></i></div>`).join('')}</div>`); },
  scale: (l, text) => cap(text, `<div class="scale">${l.map(([n, h, d]) => `<div><i></i><small>${n}</small><b>${esc(h)}</b><span>${esc(d)}</span></div>`).join('')}</div>`),
};
// Two lines over the years, named at their ends, with the numbers in a table below.
pic.line = (inr, short) => (names, rows, text) => {
  const W = 640, H = 250, L = 8, R = 150, B = 28, T = 14, top = Math.max(...rows.flatMap((r) => r.slice(1))), last = rows.at(-1)[0];
  const X = (n) => L + (n / last) * (W - L - R), Y = (v) => T + (1 - v / top) * (H - T - B);
  const one = (k) => { const pts = rows.map((r) => `${X(r[0]).toFixed(1)},${Y(r[k]).toFixed(1)}`), end = rows.at(-1); return `<polyline class="s${k}" points="${pts.join(' ')}"/>${rows.map((r) => `<circle class="s${k}" cx="${X(r[0]).toFixed(1)}" cy="${Y(r[k]).toFixed(1)}" r="4"><title>${r[0]} years: ${inr(r[k])}</title></circle>`).join('')}<text class="nm" x="${X(last) + 12}" y="${(Y(end[k]) - 2).toFixed(1)}">${esc(names[k - 1])}</text><text class="nm v" x="${X(last) + 12}" y="${(Y(end[k]) + 16).toFixed(1)}">${short(end[k])}</text>`; };
  return cap(text, `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="${esc(`${names[0]} reaches ${inr(rows.at(-1)[1])} after ${last} years. ${names[1]} reaches ${inr(rows.at(-1)[2])}.`)}"><path class="ax" d="M${L} ${H - B}H${X(last)}"/>${rows.map((r) => `<text class="yr" x="${X(r[0]).toFixed(1)}" y="${H - 8}" text-anchor="${r[0] ? 'middle' : 'start'}">${r[0] ? r[0] : 'Start'}${r[0] === last ? ' years' : ''}</text>`).join('')}${one(2)}${one(1)}</svg><details><summary>See the numbers</summary><table><thead><tr><th>Years</th>${names.map((n) => `<th class="n">${esc(n)}</th>`).join('')}</tr></thead><tbody>${rows.map((r) => `<tr><td>${r[0]}</td><td class="n">${inr(r[1])}</td><td class="n">${inr(r[2])}</td></tr>`).join('')}</tbody></table></details>`);
};

// Numbers in the words of a topic, such as {{gst-goods}}, come from content/checks.json. The admin page changes them there.
const { facts: FACTS, checks: CHECKS } = require('../content/checks.json');
// What kind of number each path in big-boss/values.js is.
let kinds; const KIND = () => (kinds ??= Object.fromEntries(require('./site.js').site().G.flatMap((g) => g.v.map((v) => [v.p, v.k]))));
const cash = (v, c) => (c === 'in' ? '₹' : c === 'uk' ? '£' : '$') + v.toLocaleString({ in: 'en-IN', uk: 'en-GB' }[c] || 'en-US', { minimumFractionDigits: v % 1 ? 2 : 0 });
const KINDS = { pct: (v) => v + '%', num: (v) => String(v), money: cash };
const changed = (c) => new Set(CHECKS.filter((k) => k.changed && (k.c || 'in') === c).flatMap((k) => k.topics));

const ICON = {
  cars: ['invest', '<path d="M4 16v-3l2-6h12l2 6v3zM4 13h16M6.500 16v2.500M17.500 16v2.500"/>'], later: ['value', '<path d="M7 3h7l4 4v14H7zM14 3v4h4M10 12h5M10 16h5"/>'], tax: ['tax', '<path d="M6 4h12v16H6zM9 8h6M9 12h.01M12 12h.01M15 12h.01M9 16h.01M12 16h.01M15 16h.01"/>'],
  job: ['tax', '<path d="M4 8h16v11H4zM9 8V5h6v3M4 13h16"/>'], students: ['learn', '<path d="M2 9l10-5 10 5-10 5zM6 11.500V16c3 2.500 9 2.500 12 0v-4.500"/>'],
  filing: ['tax', '<path d="M6 3h9l4 4v14H6zM15 3v4h4M9 12h7M9 16h5"/>'], taxes: ['invest', '<path d="M4 12a8 8 0 1 0 16 0 8 8 0 0 0-16 0M12 7v10M9 9.500h6M9 12.500h6"/>'],
  business: ['daily', '<path d="M4 9l2-5h12l2 5M4 9v11h16V9zM9 20v-6h6v6"/>'], abroad: ['learn', '<path d="M12 3a9 9 0 1 0 .01 0M3 12h18M12 3c-5 5-5 13 0 18M12 3c5 5 5 13 0 18"/>'],
  funds: ['learn', '<path d="M12 3v9h9a9 9 0 1 1-9-9zM16 3.5A9 9 0 0 1 20.5 8H16z"/>'], cards: ['value', '<path d="M3 6h18v12H3zM3 10h18M7 15h4"/>'],
  papers: ['tax', '<path d="M4 5h16v14H4zM8.5 10a1.8 1.8 0 1 0 .01 0M6 16c.4-2 4.6-2 5 0M14 10h4M14 14h4"/>'], vehicle: ['save', '<path d="M4 16v-4l2-5h12l2 5v4zM4 12h16M7 16v2M17 16v2"/>'],
  start: ['invest', '<path d="M5 21V4M5 5h13l-3 4 3 4H5"/>'], invest: ['stocks', '<path d="M4 20h16M5 15l5-5 4 3 6-8"/>'],
  save: ['save', '<path d="M5 10h14v10H5z"/><path d="M8 10V7a4 4 0 0 1 8 0v3M12 14v2"/>'], salary: ['tax', '<rect x="3" y="6" width="18" height="12" rx="1"/><path d="M12 9.5a2.5 2.5 0 1 0 .01 0M6.5 9.5v5M17.5 9.5v5"/>'],
  demat: ['learn', '<path d="M4 8h13l-4-4M20 16H7l4 4"/>'], bank: ['home', '<path d="M4 10l8-5 8 5zM6 10v7M10 10v7M14 10v7M18 10v7M4 19h16"/>'],
  loans: ['daily', '<path d="M18 5L6 19M7.5 5.500a2.300 2.300 0 1 0 .01 0M16.500 14a2.300 2.300 0 1 0 .01 0"/>'], protect: ['home', '<path d="M12 3l8 3v6c0 5-3.5 7.500-8 9-4.500-1.500-8-4-8-9V6z"/><path d="M9 12l2.200 2.200L15.200 10"/>'],
  home: ['home', '<path d="M4 11l8-7 8 7M6 10v10h12V10M10 20v-6h4v6"/>'], family: ['invest', '<path d="M9 5a3 3 0 1 0 .01 0M17 8a2.3 2.3 0 1 0 .01 0M3 20v-3a4 4 0 0 1 4-4h4a4 4 0 0 1 4 4v3M17 15a4 4 0 0 1 4 4v1"/>'],
  help: ['save', '<path d="M4 9l8-5 8 5zM4 20h16M6 9v8M18 9v8M12 12v5M9.5 14.5h5"/>'],
  credit: ['invest', '<path d="M4 18a8 8 0 1 1 16 0M12 18l4-6"/>'], debt: ['daily', '<path d="M5 3h14v18l-3-2-2 2-2-2-2 2-2-2-3 2zM9 8h6M9 12h6"/>'], student: ['learn', '<path d="M2 9l10-5 10 5-10 5zM6 11.500V16c3 2.500 9 2.500 12 0v-4.500"/>'],
  work: ['tax', '<path d="M4 8h16v11H4zM9 8V5h6v3M4 13h16"/>'], rent: ['save', '<path d="M8 8.500a3.500 3.500 0 1 0 .01 0M11.500 12H21v4M17 12v3"/>'], health: ['options', '<path d="M9 4h6v5h5v6h-5v5H9v-5H4V9h5z"/>'],
  bills: ['daily', '<path d="M13 3L5 14h6l-1 7 8-11h-6z"/>'], benefits: ['save', '<path d="M4 9l8-5 8 5zM4 20h16M6 9v8M18 9v8M12 12v5M9.5 14.5h5"/>'], rights: ['learn', '<path d="M12 4v16M7 20h10M5 7h14M5 7l-3 6h6zM19 7l-3 6h6z"/>'],
  retire: ['save', '<path d="M12 4a8 8 0 1 0 .01 0M12 8v4l3 2"/>'],
  safe: ['options', '<path d="M12 4l9 16H3z"/><path d="M12 10v4M12 17h.01"/>'], look: ['value', '<path d="M12 6c-2-2-5-2-8-2v14c3 0 6 0 8 2 2-2 5-2 8-2V4c-3 0-6 0-8 2zM12 6v14"/>'],
};

// Every group with its topics. `EE` is a country's own scripts, loaded by tools/pages.js.
const SOURCES = require('../content/sources.js'), NAMES = require('../content/names.js');
// Gives each topic the official websites listed for it in content/sources.js.
function sourced(c, G) {
  const all = Object.fromEntries(G.flatMap((g) => g.topics.map((t) => [t.id, t]))), own = new Set(Object.values(all).filter((t) => t.src).map((t) => t.id));
  for (const [n, u, ids] of SOURCES[c] || []) for (const id of ids.split(' ')) {
    if (!all[id] || own.has(id)) throw new Error(`content/sources.js: ${c} ${id} ${all[id] ? 'already names its source' : 'does not exist'}`);
    (all[id].src ||= []).push([n, u]);
  }
  return G;
}
function groups(EE) {
  const { TOOLS, F, words } = EE, c = EE.CO.id, P = { in: EE.RATES, ...EE.WORLD };
  const run = (id, v) => { const t = TOOLS.find((x) => x.id === id), r = t.run({ ...Object.fromEntries(t.f.map((f) => [f.k, f.d])), ...v }); return { main: r.main[1], rows: Object.fromEntries(r.rows.map(([k, x]) => [k, x])) }; };
  const now = (id, k) => TOOLS.find((t) => t.id === id).f.find((f) => f.k === k).d; // today's rate, as the calculator has it
  // A number that a calculator also uses is kept only there. `from` is its path in big-boss/values.js.
  const fact = (id) => { const f = FACTS[id]; if (!f) throw new Error('No number ' + id); return f.from ? f.from.split('.').reduce((o, k) => o[k], P) : f.value; };
  const shown = (id) => { const v = fact(id), k = FACTS[id].kind; return k === 'pct' ? v + '%' : k === 'usd' ? (c === 'us' ? '$' : 'US$') + v.toLocaleString('en-US', { minimumFractionDigits: v % 1 ? 2 : 0 }) : k === 'cad' ? '$' + v.toLocaleString('en-CA', { minimumFractionDigits: v % 1 ? 2 : 0 }) : k === 'gbp' ? '£' + v.toLocaleString('en-GB', { minimumFractionDigits: v % 1 ? 2 : 0 }) : k === 'aud' ? '$' + v.toLocaleString('en-AU', { minimumFractionDigits: v % 1 ? 2 : 0 }) : k === 'num' ? String(v) : v >= 1e5 && !FACTS[id].full ? words(v) : F.inr(v); };
  // {{uk.isa}} shows any value of the list in big-boss/values.js, by its path. tools/used.js then finds this page by itself.
  const listed = (p) => { const kind = KIND()[p], v = p.split('.').reduce((o, k) => o?.[k], P); if (!kind || typeof v !== 'number') throw new Error('No official value called ' + p); return kind === 'money' && p.startsWith('in.') && v >= 1e5 ? words(v) : KINDS[kind](v, p.slice(0, 2)); };
  const fill = (o, uses) => (typeof o === 'string' ? o.replace(/\{\{([\w.-]+)\}\}/g, (_, id) => { if (id.includes('.')) return listed(id); uses.add(id); return shown(id); }) : Array.isArray(o) ? o.map((v) => fill(v, uses)) : o && typeof o === 'object' ? Object.fromEntries(Object.entries(o).map(([k, v]) => [k, fill(v, uses)])) : o);
  const topic = (t) => { if (/\{\{/.test(t.t + t.find)) throw new Error('No numbers from the list in the title of ' + t.id); const uses = new Set(); return { ...fill(t, uses), uses: [...uses] }; };
  const x = { ...pic, fact, now, words, inr: F.inr, num: F.num, run, P: P[c], line: pic.line(F.inr, (v) => words(v)) };
  const dir = path.join(DIR, 'content', c);
  const every = require('../content/every.js')(x, c), G = fs.readdirSync(dir).filter((f) => f.endsWith('.js')).sort().map((f) => require(path.join(dir, f))(x));
  for (const t of every) { const g = G.find((o) => o.id === t.g); if (!g) throw new Error(`${c}: no group ${t.g} for ${t.id}`); g.topics.push(t); delete t.g; }
  return sourced(c, G.map((g) => ({ ...g, topics: g.topics.map(topic) })));
}

function pages(ALL) {
  const out = [];
  for (const c of Object.keys(LAND)) { out.push(...land(ALL[c], c)); }

  /* Pick a country. The number of topics is in the corner. The line below the name says what people find there. */
  const FINDS = { in: 'SIP, PF, income tax, loans, insurance and more', us: 'Credit score, 401(k), taxes, debt, health costs and more', uk: 'Benefits, tax codes, ISAs, renting, pensions and more', ca: 'TFSA, EI, tax refunds, mortgages, benefits and more', au: 'Super, tax returns, Centrelink, first home, bills and more' };
  const list = Object.keys(ALL).map((c) => [c, ALL[c].CO.name, LAND[c] ? `../${LAND[c].at}/` : `../${c}/learn/`, FINDS[c], LAND[c] ? groups(ALL[c]).reduce((n, g) => n + g.topics.length, 0) : 0]);
  out.unshift({ dir: 'learn', name: 'Learn', title: 'Learn about money in simple English | Friendly Penny', info: 'Free money guides in simple English for India, the US, the UK, Canada and Australia: saving, tax, loans, benefits, investing and scams.', crumbs: [['Learn', 'learn/']],
    main: `<section class="band home"><h1>Learn about money</h1><p>Money rules are different in every country. Pick yours to begin.</p><ul class="lands">${list.map(([c, n, u, d, k]) => `<li><a href="${u}">${k ? `<i>${k}<em> topics</em></i>` : ''}<img src="../assets/flags/${c}.svg" width="160" height="120" alt=""><b>${esc(n)}</b><span>${esc(d)}</span></a></li>`).join('')}</ul></section>` });

  return out;
}

function land(EE, c) {
  const { V, TOOLS } = EE, L = LAND[c], HOME = L.at, CHANGED = changed(c), G = groups(EE), all = G.flatMap((g) => g.topics.map((t) => ({ ...t, g })));
  share(all);
  // A guide can open a calculator at its own example: open: { salary: [{ ctc: 1000000 }] }. Two sets open side by side.
  const at = (t, o) => { const l = t.open?.[o.id]; if (!l) return ''; const s = l.map((x) => ({ ...EE.form.defaults(o), ...Object.fromEntries(Object.entries(x).map(([k, v]) => [k, String(v)])) })); for (const [n, x] of l.entries()) for (const [k, v] of Object.entries(x)) { const f = o.f.find((f) => f.k === k); if (!f || (f.opts && !Object.hasOwn(f.opts, v))) throw new Error(`${t.id}: ${o.id} has no ${k}=${v} (${n})`); } return `#from=guide&amp;${esc(EE.form.pack(o, s[0], s[1]))}`; };
  const tool = (id) => TOOLS.find((t) => t.id === id), topic = (id) => { const t = all.find((o) => o.id === id); if (!t) throw new Error('No topic ' + id); return t; };
  for (const id of Object.keys(NAMES[c] || {})) topic(id); // stops the build if a topic was renamed
  const page = (id) => V.PAGES.find((p) => p[0] === id);
  const arrow = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M19 12H5m6-6-6 6 6 6"/></svg>';
  const icon = (id) => V.icon(ICON[id][1], ICON[id][0]);
  const out = [], WORDS = EE.TEXT.glossary;
  const item = (href, n, d, find = '') => `<li><a href="${href}"${find ? ` data-find="${esc(find)}"` : ''}><b>${esc(n)}</b><span>${esc(d)}</span></a></li>`;
  const guide = (id) => { const [, n, d] = page(id); return item(`../../${c}/${id}/`, n, d); };

  const PL = plansOf(c), slot = (x) => `<li><a href="plan/${x.id}/" data-find="${esc(x.find)}"><b>${esc(x.want)}</b><span>${esc(x.d)}</span></a></li>`;
  // A word of the dictionary that a page uses is explained where it stands. No script is needed. At most three on a page.
  const COMMON = new Set(['Share', 'Term', 'Default', 'Excess', 'Premium', 'Equity', 'Net income', 'Delivery', 'Award', 'Bond', 'Super', 'Default', 'Capital gains', 'Beneficiary', 'Probate', 'Deductible', 'Pension Credit', 'Council tax', 'Universal Credit', 'Social Security', 'Stamp duty', 'State Pension', 'Mutual fund', 'Centrelink', 'Medicare', 'EMI', 'ISA', 'TFSA', 'RRSP', 'GST']);
  const TERMS = WORDS.filter(([n]) => !COMMON.has(n) && !/ and | or |,/.test(n)).sort((a, b) => b[0].length - a[0].length), used = (n) => new RegExp(`(?<![\\w-])${n.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}(?![\\w-])`);
  const explain = (html, t) => {
    let left = 3; const said = `${t.t} ${t.short}`, boxes = [];
    for (const [n, d] of TERMS) {
      if (!left) break; const re = used(/^[A-Z][a-z]/.test(n) ? n[0].toLowerCase() + n.slice(1) : n); if (re.test(said) || used(n).test(said)) continue;
      let done = false, off = 0; // only in the text itself, never inside a link or a heading
      html = html.replace(/<[^>]+>|[^<]+/g, (x) => { if (x[0] === '<') { if (/^<(a|h2|button)\b/.test(x)) off++; else if (/^<\/(a|h2|button)>/.test(x)) off--; return x; } if (done || off || !re.test(x)) return x; done = true; return x.replace(re, (w) => `<button type="button" class="word" popovertarget="w${left}">${w}</button>`); });
      if (done) { boxes.push(`<div id="w${left}" class="pop" popover><b>${esc(n)}</b><p>${esc(d)}</p></div>`); left--; }
    }
    return html + boxes.join('');
  };
  // Boxes with numbers inside a topic, and the answer for them. The rest of the form keeps its usual numbers.
  const asks = (t) => {
    const o = tool(tryOf[c]?.[t.id]); if (!o) { if (tryOf[c]?.[t.id]) throw new Error('No tool for ' + t.id); return ''; }
    const st = { ...EE.form.defaults(o), ...Object.fromEntries(Object.entries({ ...t.open?.[o.id]?.[0], ...TRY.WITH[c]?.[t.id] }).map(([k, v]) => [k, String(v)])) }, show = (TRY.SHOW[t.id] || TRY.ASK[o.id] || '').split(' '), own = o.f.filter((f) => show.includes(f.k) && EE.form.open(f, st)).slice(0, 4), r = EE.form.brief(o, st);
    if (!own.length || r.k !== undefined || /class="err"/.test(r.html)) throw new Error(`${c}: nothing to try in ${t.id}`);
    const pre = Object.fromEntries(Object.entries(st).filter(([k, v]) => JSON.stringify(v) !== JSON.stringify(EE.form.defaults(o)[k])));
    return `<section class="try" data-tool="${o.id}"${Object.keys(pre).length ? ` data-with="${esc(JSON.stringify(pre))}"` : ''}><h2>Try it with your numbers</h2><div class="boxes">${own.map((f) => { const id = 'try-' + f.k, l = f.lk && o.labelBy ? f.lk[st[o.labelBy]] : f.l; return `<div><label for="${id}">${esc(l)}</label>${f.opts ? `<select id="${id}" data-k="${f.k}">${Object.entries(f.opts).map(([k, n]) => `<option value="${esc(k)}"${String(st[f.k]) === k ? ' selected' : ''}>${esc(n)}</option>`).join('')}</select>` : `<div class="in${f.u === EE.CO.sym ? ' pre' : ''}"><input id="${id}" data-k="${f.k}" type="number" step="any" inputmode="decimal" value="${esc(st[f.k])}">${f.u ? `<i>${esc(f.u)}</i>` : ''}</div>`}</div>`; }).join('')}</div><div class="res" role="status">${r.html}</div><p class="to"><a href="../../../${c}/${o.id}/">Open the full calculator</a><span>The numbers you do not see here are common ones. You can change them there.</span></p></section>`;
  };
  const minutes = (html) => Math.max(1, Math.round(plain(html).split(/\s+/).length / 200));

  /* The country: one search, then everything in groups */
  const look = { id: 'look', name: 'Look something up', text: L.lookText, guides: L.look, topics: [] };
  const more = JSON.stringify([...WORDS.map(([n, d, id]) => [n, d, id && (tool(id) || page(id)) ? id : 'glossary', 'Word']), ...TOOLS.map((t) => [t.name + ' calculator', t.d, t.id, 'Tool'])]).replace(/</g, '\\u003c');
  out.push({ dir: HOME, name: 'Learn ' + L.name, title: `Money guides for ${L.where} in simple English | Friendly Penny`, info: L.info, crumbs: [['Learn', 'learn/'], [L.name, HOME + '/']],
    main: `<section class="band home"><p class="crumb"><a href="../">${arrow}All countries</a></p><h1>Money in ${L.where}, explained simply</h1><p>What do you want to know? Search, or pick a topic.</p>
      <div class="find"><input id="lq" type="search" autocomplete="off" aria-label="Search topics, words and calculators" placeholder="${L.hint}"><div class="hits" id="lh" role="region" aria-label="Search results" aria-live="polite"></div></div>
      <div id="mine" hidden></div>
      <nav class="goals" aria-labelledby="goals"><h2 id="goals">I want to…</h2><ul>${PL.map(slot).join('')}</ul></nav>
      <nav aria-label="Topics"><h2>All topics</h2><ul class="areas">${G.map((g) => `<li><a href="#${g.id}">${icon(g.id)}<b>${esc(g.name)}</b><span>${g.topics.length + (g.guides || []).length} topics</span></a></li>`).join('')}</ul><p class="jump"><a href="#look">${L.jump}</a></p></nav></section>
      <div id="topics">${[...G, look].map((g) => `<section class="band topic" id="${g.id}"><div class="side">${icon(g.id)}<h2>${esc(g.name)}</h2><p>${esc(g.text)}</p></div><ul class="qs">${g.topics.map((t) => item(t.id + '/', t.t, t.d, t.find)).join('')}${(g.guides || []).map(guide).join('')}${g === look ? item(`../../${c}/glossary/`, 'Dictionary', `${WORDS.length} ${c === 'in' ? 'market' : 'money'} words in plain language.`) : ''}</ul></section>`).join('')}</div><script type="application/json" id="more">${more}</script>` });

  /* One page for every topic */
  for (const t of all) {
    const link = (s) => s.replace(/\[\[([\w/-]+)\|([^\]]+)\]\]/g, (_, id, n) => { if (id[0] === '/') return `<a href="../${topic(id.slice(1)).id}/">${esc(n)}</a>`; if (!tool(id) && !V.INFO[id]) throw new Error('No tool ' + id); return `<a href="../../../${c}/${id}/">${esc(n)}</a>`; });
    const at0 = tryOf[c]?.[t.id] ? asks(t) : '';
    const part = ([h, b]) => `<h2>${esc(h)}</h2>${Array.isArray(b) ? `<ul>${b.map((s) => `<li>${link(s)}</li>`).join('')}</ul>` : `<p>${link(b)}</p>`}`;
    out.push({ dir: `${HOME}/${t.id}`, name: t.t, topic: true, title: heading(c, t), info: EVERY_ID.has(t.id) ? local(summary(t), L.name) : summary(t), id: t.id, src: t.src, crumbs: [['Learn', 'learn/'], [L.name, HOME + '/'], [t.t, `${HOME}/${t.id}/`]],
      main: `<article class="band read"><p class="crumb"><a href="../#${t.g.id}">${arrow}${esc(t.g.name)}</a></p><h1>${esc(t.t)}</h1><p class="short">${esc(t.short)}</p>${NAMES[c]?.[t.id] ? `<p class="hint">Also called: ${esc(NAMES[c][t.id])}.</p>` : ''}<div data-at="by"></div>${CHANGED.has(t.id) ? '<p class="changed"><b>These rules have just changed.</b> We are updating this page. Until then, please use the official website.</p>' : ''}${t.fig}${explain(t.body.map(part).join('\u0000') + (t.body.length < 2 ? '\u0000' : ''), t).replace('\u0000', () => at0).replaceAll('\u0000', '')}<div class="avoid"><h2>Mistakes to avoid</h2><ul>${t.avoid.map((s) => `<li>${esc(s)}</li>`).join('')}</ul></div>${t.more ? `<p class="soft" style="margin-top:24px">${esc(t.more)}</p>` : ''}${t.src ? `<div class="src"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3l7 3v5c0 4.6-2.9 8.2-7 10-4.1-1.8-7-5.4-7-10V6z"/><path d="M9 12l2.2 2.2L15.2 10"/></svg><p><b>Official website${t.src.length > 1 ? 's' : ''}</b>${t.src.map(([n, u]) => `<a href="${u}" target="_blank" rel="noopener">${esc(n)}</a>`).join('')}</p></div>` : ''}<div class="acts" data-id="${t.id}" hidden></div></article>
      <section class="band after">${t.tools.length ? `<h2>Work it out with your numbers</h2><ul class="cards three-up">${t.tools.map((id) => { const o = tool(id); if (!o) throw new Error(`No tool ${id} in ${t.id}`); return `<li><a href="../../../${c}/${id}/${at(t, o)}">${V.icon(o.icon, o.cat)}<b>${esc(o.name)}</b><span>${esc(o.d)}</span></a></li>`; }).join('')}</ul>` : ''}<h2>Read next</h2><ul class="qs three-up">${t.next.map(topic).map((o) => item(`../${o.id}/`, o.t, o.d)).join('')}</ul></section>` });
  }

  /* One page for every plan */
  const text = Object.fromEntries(out.filter((p) => p.topic).map((p) => [p.id, p.main]));
  for (const p of PL) {
    const steps = p.steps.map(([a, b, to]) => { if (to[0] === '=') { const o = tool(to.slice(1)); return { a, b, u: `../../../../${c}/${o.id}/`, n: V.h1(o), k: 'Calculator' }; } const o = topic(to); return { a, b, u: `../../${o.id}/`, n: o.t, k: `${minutes(text[o.id])} min read` }; });
    const others = PL.filter((o) => o !== p), i = PL.indexOf(p), near = [1, 2, 3].map((n) => PL[(i + n) % PL.length]);
    out.push({ dir: `${HOME}/plan/${p.id}`, name: p.t, topic: true, plan: true, id: 'plan/' + p.id, title: heading(c, { id: 'plan/' + p.id, t: p.head }), info: local(summary({ short: p.lead, d: p.d, body: [['', p.steps.map((s) => `${s[0]}.`).join(' ')]] }), L.name), crumbs: [['Learn', 'learn/'], [L.name, HOME + '/'], [p.t, `${HOME}/plan/${p.id}/`]],
      main: `<article class="band read plan" data-plan="${p.id}"><p class="crumb"><a href="../../">${arrow}Learn ${esc(L.name)}</a></p><h1>${esc(p.t)}</h1><p class="short">${esc(p.lead)}</p><p class="far" role="status" hidden></p><ol class="steps">${steps.map((s, n) => `<li><input type="checkbox" id="s${n}" hidden><label for="s${n}"><b>${esc(s.a)}</b></label><p>${esc(s.b)}</p><a href="${s.u}">${esc(s.n)}</a> <small>${s.k}</small></li>`).join('')}</ol><p class="hint tick" hidden>Your ticks are kept on this device only.</p><div data-at="by"></div></article>
      <section class="band after"><h2>Other plans</h2><ul class="qs three-up">${near.map((o) => item(`../${o.id}/`, o.want, o.d)).join('')}</ul></section>` });
  }
  return out;
}

// The short list for a country's home search and tool pages: [address, question, text, search words, tools].
const index = (EE) => `/* Written by tools/learn.js. Do not edit. */\nwindow.EE_LEARN = ${JSON.stringify(groups(EE).flatMap((g) => g.topics.map((t) => [t.id, t.t, t.d, t.find, t.tools.join(' ')])).concat(plansOf(EE.CO.id).map((p) => ['plan/' + p.id, p.t, p.d, p.find, ''])))};\n`;

module.exports = { pages, index, groups, LAND, TITLES, plansOf, tryOf };
if (require.main === module) {
  const { load } = require('./pages.js');
  for (const c of Object.keys(LAND)) {
    const f = path.join(DIR, `assets/learn-${c}.js`);
    if (!fs.existsSync(f)) fs.writeFileSync(f, 'window.EE_LEARN = [];\n');
    const now = index(load(c, read(c + '/index.html')));
    if (now !== fs.readFileSync(f, 'utf8')) { fs.writeFileSync(f, now); console.log(`updated assets/learn-${c}.js`); }
  }
  const k = path.join(DIR, 'assets/kit.js'), list = `/* Written by tools/learn.js. The scripts that a Learn page of each country loads when a reader searches or changes a number. */\nwindow.EE_KIT = ${JSON.stringify(Object.fromEntries(Object.keys(LAND).map((c) => [c, kit(read(c + '/index.html'))])))};\n`;
  if (!fs.existsSync(k) || fs.readFileSync(k, 'utf8') !== list) { fs.writeFileSync(k, list); console.log('updated assets/kit.js'); }
}
