/* Shows what one new official number would change, before anything is saved. It writes nothing.
     node tools/impact.js uk.work.ni.2=9
     node tools/impact.js us.years.2027.k401=25000
     node tools/impact.js us-report-years=8        (a number from content/checks.json)
   The paths are the ones in big-boss/values.js. The admin panel shows the same places, without the sentences. */
const V = require('../big-boss/values.js'), { site, read } = require('./site.js'), { load } = require('./pages.js'), learn = require('./learn.js'), X = require('./extras.js');
const { facts: FACTS } = require('../content/checks.json');

const strings = (o) => (typeof o === 'string' ? [o] : Array.isArray(o) ? o.flatMap(strings) : o && typeof o === 'object' ? Object.entries(o).flatMap(([k, v]) => (/^(find|icon|src)$/.test(k) ? [] : strings(v))) : []);
const plain = (s) => s.replace(/<(svg|style)[\s\S]*?<\/\1>/g, (g) => ' ' + g.replace(/<[^>]+>/g, ' ')).replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();

// Every page of one country as plain data: the result of each tool with its first example, its words, and each guide.
function pages(E, c) {
  const G = learn.groups(E), faq = X.faq(E), note = X.local(E, new Set(G.flatMap((g) => g.topics.map((t) => t.id))), ''), out = {};
  for (const t of E.TOOLS) { const r = t.run?.(Object.fromEntries((t.f || []).map((f) => [f.k, f.d]))) || {}; out[`${c}/${t.id}`] = { answer: r.main || r.err, words: strings([(t.f || []).map((f) => [f.l, f.h]), t.about, t.how, t.watch, faq[t.id], note[t.id], r.say, r.rows?.map((x) => x.join(' ')), r.table]).map(plain) }; }
  for (const g of G) for (const t of g.topics) out[`learn/${c}/${t.id}`] = { words: strings(t).map(plain) };
  return out;
}
/* The site with some numbers changed, only in memory. `set` is { path: value }; a path is as in big-boss/values.js, or the name of a fact. */
function simulate(c, set, look = pages) {
  const last = c === 'in' ? 'in-calc.js' : 'more-calc.js', old = [], own = [];
  for (const [p, v] of Object.entries(set)) {
    const id = p.replace(/^facts\.|\.value$/g, '');
    if (FACTS[id] && !FACTS[id].from) { old.push([id, FACTS[id].value]); FACTS[id].value = v; } else if (p.startsWith(c + '.')) own.push([p.split('.').slice(1), v]);
  }
  try {
    return look(load(c, read(c + '/index.html'), (f, box) => { if (f === last) for (const [w, v] of own) { const o = w.slice(0, -1).reduce((q, k) => q?.[k], c === 'in' ? box.Calc.RATES : box.World.WORLD[c]); if (o?.[w.at(-1)] === undefined) throw new Error('There is no value called ' + c + '.' + w.join('.')); o[w.at(-1)] = v; } }), c);
  } finally { for (const [id, v] of old) FACTS[id].value = v; }
}
const differ = (a, b) => Object.keys(a).filter((k) => JSON.stringify(a[k]) !== JSON.stringify(b[k]));
module.exports = { pages, simulate, differ };

if (require.main === module) {
  const set = Object.fromEntries(process.argv.slice(2).map((x) => { const [p, v] = x.split('='); let n; try { n = JSON.parse(v); } catch { n = NaN; } if (!p || (typeof n !== 'number' && !Array.isArray(n)) || Number.isNaN(n)) { console.error('Write it like this: node tools/impact.js uk.work.ni.2=9'); process.exit(1); } return [p, n]; }));
  if (!Object.keys(set).length) { console.error('Write it like this: node tools/impact.js uk.work.ni.2=9'); process.exit(1); }
  const { P, G } = site(), key = (p) => (FACTS[p] && !FACTS[p].from ? `facts.${p}.value` : p), known = (p) => G.find((g) => g.v.some((v) => v.p === p || (g.years && V.yearsOf(P, g).some((y) => V.at(v.p, y) === p))));
  let n = 0;
  const seen = new Set(Object.keys(set).map((p) => { const g = known(key(p)); if (!g) { console.error(`“${p}” is not in big-boss/values.js.`); process.exit(1); } console.log(`${V.COUNTRY[g.c]}: ${g.n}\n  now ${JSON.stringify(key(p).split('.').reduce((o, k) => o?.[k], P))}, new ${JSON.stringify(set[p])}\n  check it here: ${g.page}`); return g.c; }));
  for (const c of seen) {
    const a = simulate(c, {}), b = simulate(c, set), hit = differ(a, b); n += hit.length;
    for (const k of hit) { console.log('\n' + k); if (JSON.stringify(a[k].answer) !== JSON.stringify(b[k].answer)) console.log(`  answer: ${JSON.stringify(a[k].answer)} → ${JSON.stringify(b[k].answer)}`); a[k].words.forEach((w, i) => { if (b[k].words[i] !== w) console.log(`  − ${w.slice(0, 220)}\n  + ${(b[k].words[i] || '').slice(0, 220)}`); }); }
  }
  console.log(`\n${n} pages would change. Read the sentences above: a word such as “most” or “half” does not change by itself.`);
}
