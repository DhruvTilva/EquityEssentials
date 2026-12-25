/* The parts of a page that are the same for the browser and for search engines and AI assistants, which do not run the site's scripts:
   when the page last changed, the common questions (content/faq), a worked example and the list of holidays. */
const day = (d, lang) => new Date(d + 'T00:00Z').toLocaleDateString(lang, { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });
// `seen` is the day our official numbers were really found on the official pages (tools/verify.js). Without it, the page does not claim a check.
const by = (d, lang, about, seen) => `<p class="by">Page updated <time datetime="${d}">${day(d, lang)}</time>.${seen ? ` Rates matched with the official website on <time datetime="${seen}">${day(seen, lang)}</time>.` : ''} <a href="${about}">How we check the numbers</a></p>`;

// Every question of a country: page → [[question, answer], …].
function faq(EE) {
  const { TOOLS, F, words, CO } = EE, c = CO.id, none = { main: 0, rows: {} };
  const run = (id, v) => { const t = TOOLS.find((x) => x.id === id); if (!t) return none; const r = t.run({ ...start(t), ...v }); if (r.err) throw new Error(`${c}/${id}: ${r.err}`); return { main: r.main[1], rows: Object.fromEntries(r.rows.map(([k, x]) => [k, x])) }; };
  // The smallest or largest number that makes a wish come true, from the same place as “work backwards” on the page.
  const need = (id, v, goal) => { const t = TOOLS.find((y) => y.id === id), a = EE.next.backwards(t, { ...EE.form.defaults(t), ...Object.fromEntries(Object.entries(v).map(([k, z]) => [k, String(z)])) }, goal); if (!a || a.err || a.none) throw new Error(`${c}/${id}: no answer for ${goal}`); return a.x; };
  const x = { c, run, need, m: F.inr, w: words, P: { in: EE.RATES, ...EE.WORLD }[c], clock: CO.clock, yr: TOOLS.find((t) => t.id === 'take-home')?.f.find((f) => f.k === 'year')?.d };
  return { ...require('../content/faq/all.js')(x), ...require(`../content/faq/${c}.js`)(x) };
}
const questions = (list, esc, near = '') => (list || near ? `<div class="faq">${near}${list ? `<h2>Common questions</h2>${list.map(([q, a]) => `<details><summary><h3>${esc(q)}</h3></summary><p>${esc(a)}</p></details>`).join('')}` : ''}</div>` : '');

// What is different in this country (content/local.js): page → HTML. Links are made for a page one folder deep.
function local(EE, topics, at) {
  const { TOOLS, F, CO, V } = EE, c = CO.id, fact = (k) => { const v = require('../content/checks.json').facts[k]?.value; if (v === undefined) throw new Error('No fact ' + k); return v; };
  const all = require('../content/local.js')({ c, m: F.inr, P: { in: EE.RATES, ...EE.WORLD }[c], fact, yr: TOOLS.find((t) => t.id === 'take-home')?.f.find((f) => f.k === 'year')?.d });
  return Object.fromEntries(Object.entries(all).map(([id, s]) => {
    if (!TOOLS.some((t) => t.id === id) && !V.INFO[id]) throw new Error(`A note for a page that ${c} does not have: ${id}`);
    const html = V.esc(s).replace(/\[\[([\w/-]+)\|([^\]]+)\]\]/g, (_, to, n) => { if (to[0] === '/' ? !topics.has(to.slice(1)) : !TOOLS.some((t) => t.id === to) && !V.INFO[to]) throw new Error(`${c}/${id}: no page ${to}`); return `<a href="../../${to[0] === '/' ? at + to : `${c}/${to}`}/">${n}</a>`; });
    if (/undefined|NaN|\[\[/.test(html)) throw new Error(`${c}/${id}: ${html}`);
    return [id, `<h2>Good to know in ${CO.the}</h2><p>${html}</p>`];
  }));
}

// What a calculator starts with, as numbers.
const start = (t) => Object.fromEntries(t.f.map((f) => [f.k, f.cols ? f.d.map((r) => Object.fromEntries(f.cols.map(([k], i) => [k, k === 'date' ? r[i] : +r[i]]))) : f.opts || f.type === 'date' ? f.d : +f.d || 0]));
function example(EE, t) {
  if (t.sample) return t.sample();
  const { F, V: { esc }, CO } = EE, v = start(t), r = t.run(v); if (r.err || (r.main[2] !== 'x' && !Number.isFinite(r.main[1]))) return '';
  const cur = t.f.find((f) => f.u && F.inr(1).includes(f.u))?.u, one = (f, x) => (f.opts ? f.opts[x] : f.u && f.u === cur ? F.inr(x) : f.u === '%' ? F.pct(x) : f.u ? `${x} ${f.u}` : x);
  const given = t.f.filter((f) => !f.opt || v[f.k]).map((f) => (f.cols ? `${f.l}: ${v[f.k].map((row) => f.cols.map(([k, l]) => `${l.toLowerCase()} ${row[k]}`).join(', ')).join('; ')}` : `${f.lk && t.labelBy ? f.lk[v[t.labelBy]] : f.l}: ${one(f, v[f.k])}`)).join('. ');
  return `<div><span class="soft">${esc(r.main[0])}</span><div class="big">${esc(F[r.main[2]](r.main[1]))}</div><p class="say">${esc(r.say)}</p></div>${EE.pair.body(t, r, v)}<p class="hint">Example. ${esc(given)}.</p>`;
}
function holidays(EE, lang) {
  const { CO, V: { esc }, TEXT } = EE, K = CO.clock, at = (n) => `${Math.floor(n / 60) % 12 || 12}:${String(n % 60).padStart(2, '0')} ${n < 720 ? 'am' : 'pm'}`;
  return `<p style="margin-top:12px;max-width:760px">Shares trade from Monday to Friday, ${at(K.open)} to ${at(K.close)} ${K.name}.</p><table class="stack" style="margin-top:28px"><thead><tr><th>Holiday</th><th>Date</th><th>Day</th></tr></thead><tbody>${(CO.holidays || TEXT.holidays).map(([d, n, x]) => `<tr><td>${esc(n)}${x ? `<br><span class="soft">${esc(x === 'early' ? `Closes early, at ${at(K.early)}` : x)}</span>` : ''}</td><td data-l="Date">${day(d, lang)}</td><td data-l="Day">${new Date(d + 'T00:00Z').toLocaleDateString(lang, { weekday: 'long', timeZone: 'UTC' })}</td></tr>`).join('')}</tbody></table>`;
}
module.exports = { by, faq, local, questions, example, holidays };
