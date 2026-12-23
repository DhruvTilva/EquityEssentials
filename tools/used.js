/* Finds which calculators and Learn topics use each value in big-boss/values.js, and writes big-boss/used.json for the admin page.
   It runs every calculator with many different answers and notes which values are read. Then it changes a whole group and
   sees which starting values, words and topics change. So a new tool is found by itself.
   python3 tools/stamp.py runs it. */
const fs = require('node:fs'), path = require('node:path');
const V = require('../big-boss/values.js'), { site, read, ROOT, LEARN } = require('./site.js'), { load } = require('./pages.js'), learn = require('./learn.js'), X = require('./extras.js');

const near = (x) => (Array.isArray(x) ? x.map(near) : typeof x === 'number' && Number.isFinite(x) ? (x || 1) * 1.07 : x);
const many = (t) => {
  const d = Object.fromEntries((t.f || []).map((f) => [f.k, f.d])), out = [d], lists = (t.f || []).filter((f) => f.opts), money = (t.f || []).filter((f) => typeof f.d === 'number' && f.d >= 1000);
  const big = [1, 0.3, 4, 30].map((m) => ({ ...d, ...Object.fromEntries(money.map((f) => [f.k, f.d * m])) })), most = money[0];
  out.push(...big.slice(1)); for (const m of [1.6, 2.5]) if (most) out.push({ ...d, [most.k]: most.d * m });
  for (const f of lists) for (const k of Object.keys(f.opts)) for (const b of f.k === 'state' || f.k === 'prov' || f.k === 'st' ? [d, big[2], big[3]] : big) out.push({ ...b, [f.k]: k });
  for (const a of lists) for (const b of lists) if (a !== b && Object.keys(a.opts).length * Object.keys(b.opts).length < 80) for (const j of Object.keys(a.opts)) for (const k of Object.keys(b.opts)) out.push({ ...d, [a.k]: j, [b.k]: k });
  return out;
};
// Notes every number that is read, wherever the code keeps it.
function listen(o, pre, on) {
  for (const k of Object.keys(o)) { const v = o[k]; if (v && typeof v === 'object') listen(v, pre + k + '.', on); else Object.defineProperty(o, k, { get: () => (on(pre + k), v), enumerable: true, configurable: true }); }
}
// All texts of every calculator, with its questions and its note.
// Guides such as “Buy your first share” have a note too, so they count as pages.
const pagesOf = (E) => [...E.TOOLS, ...E.V.PAGES.filter(([id]) => !E.TOOLS.some((t) => t.id === id)).map(([id, name]) => ({ id, name }))];
const wordsOf = (E, topics) => { const faq = X.faq(E), note = X.local(E, topics, ''); return pagesOf(E).map((t) => JSON.stringify([t.f, t.about, t.how, t.watch, t.d, faq[t.id], note[t.id]])); };

function used() {
  const { P: S, G, learn: L } = site(), out = {}, names = {}, topicCount = {}, add = (p, k, ids) => { const o = (out[p] ??= {}); if (ids.size) o[k] = [...new Set([...(o[k] || []), ...ids])]; };
  for (const c of Object.keys(V.COUNTRY)) {
    const html = read(c + '/index.html'), open = (change) => { let box; const E = load(c, html, (f, b) => { box = b; change?.(f, b); }); return { E, P: { in: box.Calc.RATES, ...box.World?.WORLD } }; };
    const { E, P } = open(), tools = E.TOOLS.filter((t) => t.run), topics = (E) => (learn.LAND[c] ? learn.groups(E).flatMap((g) => g.topics.map((x) => [x.id, x.t, JSON.stringify(x)])) : []), base = topics(E), ids = new Set(base.map(([id]) => id)), text = wordsOf(E, ids), read1 = {};
    topicCount[c] = base.length;
    names[c] = Object.fromEntries(pagesOf(E).map((t) => [t.id, t.name])); if (base.length) names['learn-' + c] = Object.fromEntries(base.map(([id, t]) => [id, t]));
    let now; listen(P[c], c + '.', (p) => (read1[p] ??= new Set()).add(now));
    for (const t of tools) { now = t.id; for (const v of many(t)) try { t.run(v); } catch { /* a wrong mix of answers */ } }
    const reads = Object.entries(read1);
    for (const g of G) if (g.c === c && !g.learn && g.v.length && !g.v[0].p.startsWith('holidays')) {
      for (const v of g.v) { const r = new RegExp('^' + v.p.replace(/\./g, '\\.').replace('{y}', '\\d{4}') + '(\\.|$)'); add(v.p, 't', new Set(reads.filter(([p]) => r.test(p)).flatMap(([, s]) => [...s]).filter(Boolean))); }
      const last = c === 'in' ? 'in-calc.js' : 'more-calc.js';
      const { E: N } = open((f, b) => { if (f !== last) return; const Q = { in: b.Calc.RATES, ...b.World?.WORLD }; for (const v of g.v) for (const y of g.years ? V.yearsOf(S, g).slice(-2) : ['']) { const w = V.at(v.p, y).split('.'), k = w.pop(), o = V.get(Q, w.join('.')); if (o?.[k] !== undefined) o[k] = v.k === 'pay' ? o[k].map(([n, r, m]) => [n, r * 1.07, m]) : near(o[k]); } });
      const after = wordsOf(N, ids), t = new Set(pagesOf(N).filter((x, i) => after[i] !== text[i]).map((x) => x.id)), l = new Set(topics(N).filter((x, i) => x[2] !== base[i][2]).map((x) => x[0]));
      for (const v of g.v) { if (!out[v.p].t) add(v.p, 't', t); }
      out[g.id] = { t: [...new Set([...g.v.flatMap((v) => out[v.p].t || []), ...t])], l: [...l] };
      for (const v of g.v) delete out[v.p];
    }
  }
  for (const g of G) if (g.learn) out[g.id] = { t: [], l: g.topics };
  out['in-holidays'] = { t: ['holidays'], l: [] };
  return { names, count: topicCount, used: out };
}
module.exports = { used };
if (require.main === module) { const r = used(), f = path.join(ROOT, 'big-boss/used.json'), text = `{"names":${JSON.stringify(r.names)},\n"count":${JSON.stringify(r.count)},\n"used":{\n${Object.entries(r.used).map(([k, v]) => `${JSON.stringify(k)}:${JSON.stringify(v)}`).join(',\n')}}}\n`; if (!fs.existsSync(f) || fs.readFileSync(f, 'utf8') !== text) { fs.writeFileSync(f, text); console.log('updated big-boss/used.json'); } }
