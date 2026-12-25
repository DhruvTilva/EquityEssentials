/* Finds official numbers that somebody typed into a sentence instead of taking them from the list in big-boss/values.js.
     node tools/typed.js          shows the ones nobody has looked at yet
     node tools/typed.js --keep   writes today's findings to content/typed.json, after you have read them
   How it works: it reads all words of every tool and guide, changes every official value a little, and reads them again.
   A sentence that still shows the old value, and is about the same thing, was typed by hand.
   An example (“if you earn £50,000”) can look the same. Those are kept in content/typed.json, and the test stays quiet about them. */
const fs = require('node:fs'), path = require('node:path');
const V = require('../big-boss/values.js'), { site, read, ROOT } = require('./site.js'), { load } = require('./pages.js'), learn = require('./learn.js'), X = require('./extras.js');
const BOOK = 'content/typed.json', { facts: FACTS } = require('../content/checks.json');

const near = (x) => (Array.isArray(x) ? x.map(near) : x && typeof x === 'object' ? Object.fromEntries(Object.entries(x).map(([k, v]) => [k, near(v)])) : typeof x === 'number' && Number.isFinite(x) ? x * 1.07 : x);
const strings = (o) => (typeof o === 'string' ? [o] : Array.isArray(o) ? o.flatMap(strings) : o && typeof o === 'object' ? Object.entries(o).flatMap(([k, v]) => (/^(find|id|icon|next|src|tools|uses|k|rel|cat)$/.test(k) ? [] : strings(v))) : []);
const split = (s) => s.replace(/<(svg|style)[\s\S]*?<\/\1>/g, ' ').replace(/<[^>]+>/g, '|').replace(/&nbsp;/g, ' ').split(/\||\n|(?<=[.!?”]) (?=[A-Z“₹£$])/).map((x) => x.trim()).filter((x) => /\d/.test(x));

function words(E, c) {
  const G = learn.groups(E), faq = X.faq(E), note = X.local(E, new Set(G.flatMap((g) => g.topics.map((t) => t.id))), ''), out = {};
  for (const t of E.TOOLS) out[`${c}/${t.id}`] = { title: `${t.name} ${t.d}`, s: strings([t.f, t.about, t.how, t.watch, t.d, t.q, faq[t.id], note[t.id]]).flatMap(split) };
  for (const g of G) for (const t of g.topics) out[`learn/${c}/${t.id}`] = { title: t.t, s: strings(t).flatMap(split) };
  return out;
}
const cash = (c) => (n) => (c === 'in' ? '₹' : c === 'uk' ? '£' : '$') + n.toLocaleString({ in: 'en-IN', uk: 'en-GB' }[c] || 'en-US', { minimumFractionDigits: n % 1 ? 2 : 0 });
const lakh = (n) => (n >= 1e7 && n % 1e5 === 0 ? [`₹${n / 1e7} crore`] : n >= 1e5 && n % 1e3 === 0 ? [`₹${n / 1e5} lakh`] : []);
// Words that say nothing about the subject.
const DULL = new Set('rate rates limit limits year years month from above part more most first second third each with than that this your they also into other after before over under have money amount single married couple household head tax band income number lowest highest without pays paid people person start starts ends allowed days weeks many when much what price value total home'.split(' '));
const key = (s) => new Set((s.toLowerCase().match(/[a-z]{4,}|\b(?:pf|ei|isa|sip|vat|gst|hst|pst|cpp|qpp|oas|gis|nps|ppf|hra|tds|ltv|pmi|fha|ira|sdlt|duty|lisa|resp|fhsa|rrsp|tfsa|help|hecs)\b/g) || []).filter((w) => !DULL.has(w)).map((w) => w.replace(/s$/, '')));

function typed() {
  const { P, G } = site(), list = [];
  for (const c of Object.keys(V.COUNTRY)) {
    const html = read(c + '/index.html'), last = c === 'in' ? 'in-calc.js' : 'more-calc.js', a = words(load(c, html), c), old = new Map(), values = [];
    for (const g of G) if (g.c === c) for (const v of g.v) for (const y of g.years ? V.yearsOf(P, g) : ['']) {
      const x = V.value(P, v.p, y), about = key(`${v.n} ${g.n}`), one = (n, k) => { if (typeof n !== 'number' || !Number.isFinite(n) || n <= 0) return; const forms = k === 'pct' ? [n + '%', n + ' per cent'] : k === 'money' && n >= 20 ? [cash(c)(n), ...(c === 'in' ? lakh(n) : [])] : []; const plain = k === 'pct' ? n % 1 === 0 : +String(n).replace(/0+$/, '') < 100; for (const f of forms) values.push({ f, p: V.at(v.p, y), about, plain }); };
      if (v.k === 'bands') for (const [t, r] of x || []) { one(t, 'money'); one(r, 'pct'); } else one(x, v.k);
    }
    for (const [id, f] of Object.entries(FACTS)) if (!f.from && f.kind !== 'num' && typeof f.value === 'number') { old.set(id, f.value); f.value *= 1.07; }
    let b; try { b = words(load(c, html, (f, box) => { if (f !== last) return; const W = c === 'in' ? box.Calc.RATES : box.World.WORLD[c]; for (const g of G) if (g.c === c) for (const v of g.v) if (!/^(facts|holidays)/.test(v.p)) for (const y of g.years ? V.yearsOf(P, g) : ['']) { const w = V.at(v.p, y).split('.').slice(1), k = w.pop(), o = w.reduce((q, i) => q?.[i], W); if (o?.[k] !== undefined) o[k] = v.k === 'pay' ? o[k].map(([n, r, m]) => [n, r * 1.07, m]) : near(o[k]); } }), c); } finally { for (const [id, x] of old) FACTS[id].value = x; }
    const holds = (s, f) => { const i = s.indexOf(f); return i >= 0 && !/[\d.,]/.test(s[i - 1] || '') && !/^(\d|[.,]\d)/.test(s.slice(i + f.length)) && !/^ (lakh|crore|million)/.test(s.slice(i + f.length)); };
    for (const [at, { title, s }] of Object.entries(a)) {
      const B = b[at], still = new Set(B.s), topic = key(title), seen = new Set();
      s.forEach((x, i) => {
        const own = key(x), same = B.s.length === s.length ? B.s[i] : still.has(x) ? x : '';
        for (const v of values) { if (seen.has(x + v.f) || !holds(x, v.f) || !holds(same, v.f)) continue; const n = [...v.about].filter((w) => own.has(w)).length, m = [...v.about].filter((w) => topic.has(w)).length; if (v.plain && !(n || (m && !/for example|example|suppose|invest/i.test(x)))) continue; seen.add(x + v.f); list.push({ at, f: v.f, s: x, p: v.p }); }
      });
    }
  }
  return list;
}
const id = (x) => `${x.at} | ${x.f} | ${x.s}`;
const fresh = (list = typed()) => { const book = new Set(JSON.parse(read(BOOK))); return list.filter((x) => !book.has(id(x))); };
module.exports = { typed, fresh, id };
if (require.main === module) {
  if (process.argv[2] === '--keep') { const l = [...new Set(typed().map(id))].sort(); fs.writeFileSync(path.join(ROOT, BOOK), JSON.stringify(l, null, 1) + '\n'); console.log(l.length, 'kept'); }
  else { const l = fresh(); for (const x of l) console.log(`${x.at}: “${x.s}”\n    ${x.f} looks like ${x.p}`); console.log(l.length, 'to look at'); }
}
