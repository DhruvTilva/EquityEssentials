/* Lists the sentences that still hold a typed number, for the "All numbers" tab of the admin page (big-boss/words.json).
   It changes every value of the list for a moment and draws all texts again. A number that did not move is typed in the words.
   So a new calculator or topic is found by itself. python3 tools/stamp.py runs it. */
const fs = require('node:fs'), path = require('node:path');
const V = require('../big-boss/values.js'), { site, read, ROOT } = require('./site.js'), { load } = require('./pages.js'), learn = require('./learn.js'), X = require('./extras.js');
const { facts } = require('../content/checks.json');

const NUM = /(?:US\$|[₹£$])\s?\d[\d,.]*|\d[\d,.]*\s?%|\d[\d,.]* (?:lakh|crore)/g, move = (x) => (Array.isArray(x) ? x.map(move) : typeof x === 'number' && Number.isFinite(x) ? x * 1.0731 : x);
// Zero never moves, so it is left out. These words show that a number is only an example.
const EXAMPLE = /example|\bsay \W?\d|suppose|imagine|if (?:it|you|prices|the (?:fund|market)) (?:borrow|earn|owe|save|put|invest|grow|rise)|becomes|would (?:be|cost|grow)|could (?:become|reach|be worth)/i;
const parts = (s) => s.replace(/<\/(?:li|p|h\d|td|th|div|b|dt|dd|text|tspan)>|<br>/g, '$& | ').replace(/<[^>]+>/g, '').replace(/\[\[[^|\]]*\|([^\]]*)\]\]/g, '$1').split(/(?<=[.?!])\s+|\s\|\s/).map((t) => t.replace(/[\s|]+/g, ' ').trim());
const strings = (o) => (typeof o === 'string' ? [o] : o && typeof o === 'object' ? Object.values(o).flatMap(strings) : []);
const at = (c) => (c === 'in' ? 'india' : c);

// Page → its strings. Pictures in Learn topics mostly show examples, so they are left out.
function texts(E, c) {
  const G = learn.groups(E).flatMap((g) => g.topics), ids = new Set(G.map((t) => t.id)), out = {}, add = (k, l) => { (out[k] ??= []).push(...l); };
  for (const t of E.TOOLS) add(`${c}/${t.id}`, strings([t.about, t.how, t.watch]));
  for (const [k, l] of Object.entries(X.faq(E))) if (E.TOOLS.some((t) => t.id === k) || E.V.INFO[k]) add(`${c}/${k}`, strings(l));
  for (const [k, l] of Object.entries(X.local(E, ids, 'learn/'))) add(`${c}/${k}`, [l]);
  for (const t of G) add(`learn/${at(c)}/${t.id}`, strings([t.t, t.d, t.short, t.body, t.avoid]));
  return out;
}
function words() {
  const { P: S, G } = site(), out = {};
  for (const c of Object.keys(V.COUNTRY)) {
    const html = read(c + '/index.html'), last = c === 'in' ? 'in-calc.js' : 'more-calc.js', base = texts(load(c, html), c), kept = Object.entries(facts).filter(([, f]) => f.value !== undefined && f.kind !== 'num').map(([k, f]) => [k, f.value]);
    let now;
    try {
      for (const [k, v] of kept) facts[k].value = move(v);
      const E = load(c, html, (f, b) => { if (f !== last) return; const Q = { in: b.Calc.RATES, ...b.World?.WORLD }; for (const g of G) if (g.c === c && !g.learn) for (const v of g.v) for (const y of g.years ? V.yearsOf(S, g) : ['']) { const w = V.at(v.p, y).split('.'), k = w.pop(), o = V.get(Q, w.join('.')); if (o?.[k] !== undefined) o[k] = move(o[k]); } });
      now = texts(E, c);
    } finally { for (const [k, v] of kept) facts[k].value = v; }
    out[c] = {};
    for (const [page, l] of Object.entries(base)) {
      const found = l.flatMap((s, i) => { const a = parts(s), b = parts(now[page][i]); return a.filter((t, j) => { const m = t.match(NUM) || [], n = (b[j] || '').match(NUM) || []; return m.some((x, k) => x === n[k] && /[1-9]/.test(x)) && !EXAMPLE.test(t); }); });
      if (found.length) out[c][page] = [...new Set(found)];
    }
  }
  return out;
}
module.exports = { words };
if (require.main === module) {
  const f = path.join(ROOT, 'big-boss/words.json'), text = `{\n${Object.entries(words()).map(([c, o]) => `${JSON.stringify(c)}: {\n${Object.entries(o).map(([k, l]) => `${JSON.stringify(k)}: ${JSON.stringify(l)}`).join(',\n')}\n}`).join(',\n')}\n}\n`;
  if (!fs.existsSync(f) || fs.readFileSync(f, 'utf8') !== text) fs.writeFileSync(f, text);
}
