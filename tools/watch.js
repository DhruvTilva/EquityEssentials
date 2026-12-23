/* Reads official pages for values that the owner puts live, and writes big-boss/found.json.
   The admin page then shows the value on the site beside the new one, with one button to put it live.

     node tools/watch.js [note.md]     also writes a short table for the owner's email when something new was found

   To watch another group of big-boss/values.js, set how: 'watch' there, and add its page here with a function
   that turns the page's words into { path: value }. */
const fs = require('node:fs'), path = require('node:path'), { execFileSync } = require('node:child_process');
const V = require('../big-boss/values.js'), { site, ROOT } = require('./site.js'), OUT = path.join(ROOT, 'big-boss/found.json');
const num = (s) => +s.replace(/[,£$]/g, ''), UK = 'https://www.gov.uk/', POST = 'https://www.indiapost.gov.in/banking-services/savings', IRS = 'https://www.irs.gov/';
// Picks one number for each path. All of them must be there, or the page has changed.
const pick = (t, list) => { const out = {}; for (const [p, r] of Object.entries(list)) { const m = t.match(r); if (!m) return null; out[p] = num(m[1]); } return out; };

// The rate that India Post shows after the short name of a scheme.
const post = (name) => new RegExp(`\\(${name}\\) Rate of Interest: ([\\d.]+)% `);
const WATCH = [
  { g: 'in-ppf', page: POST, read: (t) => pick(t, { 'in.ppf.rate': post('PPF') }) },
  { g: 'in-post', page: POST, read: (t) => pick(t, { 'in.post.ssy': post('SSA'), 'in.post.scss': post('SCSS'), 'in.post.nsc': post('NSC'), 'in.post.mis': post('MIS'), 'in.post.kvp': post('KVP') }) },
  { g: 'uk-bonds', page: 'https://www.nsandi.com/products/premium-bonds', read: (t) => pick(t, { 'uk.work.bonds.rate': /annual prize fund rate\?\s*([\d.]+)%/, 'uk.work.bonds.odds': /odds of winning\?\s*([\d,]+) to 1/ }) },
  { g: 'uk-pension', page: UK + 'tax-on-your-private-pension/annual-allowance', read: (t) => pick(t, { 'uk.pension': /This is £([\d,]+) this tax year/ }) },
  { g: 'uk-lisa-home', page: UK + 'lifetime-isa', read: (t, html) => pick(html, { 'uk.lisaHome': /property costs more than £([\d,]+)/ }) },
  { g: 'uk-income-rates', page: UK + 'income-tax-rates', read: (t) => pick(t, { 'uk.income.0': /Basic rate £[\d,]+ to £[\d,]+ (\d+)%/, 'uk.income.1': /Higher rate £[\d,]+ to £[\d,]+ (\d+)%/, 'uk.income.2': /Additional rate over £[\d,]+ (\d+)%/ }) },
  { g: 'uk-loan-share', page: UK + 'repaying-your-student-loan/what-you-pay', read: (t) => pick(t, { 'uk.work.share.main': /(\d+)% of your income over the threshold if you’re on Plan 1/, 'uk.work.share.pg': /(\d+)% of your income over the threshold if you’re on a Postgraduate/ }) },
  { g: 'us-rules', page: IRS + 'taxtopics/tc751', read: (t) => pick(t, { 'us.fica.ss': /tax rate for Social Security is ([\d.]+)%/, 'us.fica.medicare': /rate for Medicare is ([\d.]+)%/, 'us.fica.extra': /withholding the ([\d.]+)% Additional Medicare/ }) },
  { g: 'us-rules', page: IRS + 'taxtopics/tc559', read: (t) => pick(t, { 'us.niit.rate': /NIIT is ([\d.]+) percent/, 'us.niit.joint': /\$([\d,]+) for married filing jointly/, 'us.niit.single': /\$([\d,]+) for single/, 'us.niit.head': /\$([\d,]+) for single or head of household/ }) },
  { g: 'us-rules', page: IRS + 'taxtopics/tc409', read: (t) => pick(t, { 'us.lossLimit': /is the lesser of \$([\d,]+)/ }) },
];
const words = (html) => html.replace(/<(script|style)\b[\s\S]*?<\/\1>/g, ' ').replace(/<!--|-->/g, ' ').replace(/<[^>]+>/g, ' ').replace(/&pound;|&#163;/g, '£').replace(/&#0?39;|&rsquo;|'/g, '’').replace(/&nbsp;| /g, ' ').replace(/\s+/g, ' ');

// Income tax bands, long-term profit limits and standard deduction from the yearly IRS document. Throws if it is another document.
function irs(text) {
  const t = text.replace(/\s+/g, ' '), y = t.match(/Tax Rate Tables\. For taxable years beginning in (20\d\d), the tax rate tables/)?.[1], out = {}, usd = '\\$([\\d,]+)', want = (ok) => { if (!ok) throw new Error('the IRS tables look different from other years'); };
  if (!y) return null;
  for (const [k, n] of [['joint', 1], ['head', 2], ['single', 3]]) {
    const part = t.match(new RegExp(`TABLE ${n} - Section.*?TABLE ${n + 1} - Section`))?.[0]; want(part);
    const tops = [...part.matchAll(/\bOver \$([\d,]+)/g)].map((m) => num(m[1])), rates = [...part.matchAll(/(\d+)% of/g)].map((m) => +m[1]).join();
    want(tops.length === 6 && rates === '10,12,22,24,32,35,37'); tops.forEach((x, i) => { out[`us.years.${y}.income.${k}.${i}`] = x; });
  }
  const gains = t.match(new RegExp(`beginning in ${y}, the maximum zero rate amounts.*?Estates and Trusts`))?.[0], ded = t.match(new RegExp(`beginning in ${y}, the standard deduction amounts.*?Married Individuals Filing Separate`))?.[0]; want(gains && ded);
  for (const [k, n] of [['joint', 'Married Individuals Filing Joint Returns and'], ['head', 'Heads of Household'], ['single', 'All Other Individuals']]) { const m = gains.match(new RegExp(`${n}[^$]*${usd}[^$]*${usd}`)); want(m); out[`us.years.${y}.gains.${k}.0`] = num(m[1]); out[`us.years.${y}.gains.${k}.1`] = num(m[2]); }
  for (const [k, n] of [['joint', 'Married Individuals Filing Joint Returns'], ['head', 'Heads of Household'], ['single', 'Unmarried Individuals \\(other']]) { const m = ded.match(new RegExp(`${n}[^$]*${usd}`)); want(m); out[`us.years.${y}.deduction.${k}`] = num(m[1]); }
  return { year: y, set: out };
}
const pdf = (data) => execFileSync('pdftotext', ['-layout', '-', '-'], { input: data, encoding: 'utf8', maxBuffer: 1 << 26 });
// The document has a new number each year, such as rp-26-35 for 2027. So it is looked for among the numbers of the season.
async function irsYear(y, get, toText = pdf) {
  const url = (n) => `${IRS}pub/irs-drop/rp-${String(y - 1).slice(2)}-${n}.pdf`, all = Array.from({ length: 26 }, (_, i) => 25 + i);
  const docs = await Promise.all(all.map((n) => get(url(n), 'pdf').catch(() => null)));
  for (const [i, d] of docs.entries()) if (d) { const r = irs(toText(d)); if (r?.year === String(y)) return { g: 'us-tax-year', page: url(all[i]), set: r.set }; }
  return null;
}

// Opens each page once, although several groups may read it, and tries again when a site does not answer.
function patient(get, wait = 4000) {
  const had = new Map(), go = async (u) => { for (let i = 0; ; i++) { try { return await get(u); } catch (e) { if (i === 2 || e.message === '404') { console.log(`${u}: ${e.cause?.code || e.message}`); throw e; } await new Promise((r) => setTimeout(r, wait * (i + 1))); } } };
  return (u, kind) => (kind ? get(u, kind) : had.get(u) || had.set(u, go(u)).get(u));
}
async function look(get, S, old, { now = new Date(), toText } = {}) {
  const { P, G } = S, found = new Map(), failed = [], same = new Set(), today = now.toISOString().slice(0, 10);
  const add = (g, page, set) => {
    const group = G.find((x) => x.id === g), news = Object.entries(set).filter(([p, x]) => JSON.stringify(V.get(P, p)) !== JSON.stringify(x)); if (!news.length) return same.add(g);
    for (const [p, x] of news) { const v = group.v.find((o) => o.p === p || V.at(o.p, p.match(/\.(20\d\d)\./)?.[1]) === p); const bad = V.wrong(v, x, V.value(P, v.p, p.match(/\.(20\d\d)\./)?.[1])); if (bad) return failed.push(`${group.n} (${bad})`); }
    const f = found.get(g) || { g, page, d: old.find((o) => o.g === g && news.every(([p, x]) => JSON.stringify(o.set[p]) === JSON.stringify(x)))?.d || today, set: {} }; Object.assign(f.set, Object.fromEntries(news)); found.set(g, f);
  };
  await Promise.all(WATCH.map(async (w) => {
    let r = null; try { const html = await get(w.page); r = w.read(words(html), html); } catch { /* reported below */ }
    if (r) add(w.g, w.page, r); else { failed.push(G.find((x) => x.id === w.g).n); const o = old.find((x) => x.g === w.g); if (o && !found.has(w.g)) found.set(w.g, o); }
  }));
  // From October, until the owner has put it live.
  const y = V.newYear(P, { ...G.find((g) => g.id === 'us-tax-year'), due: [10] }, now), had = old.find((x) => x.g === 'us-tax-year' && y && Object.keys(x.set)[0].includes(y));
  if (had) found.set(had.g, had); else if (y) try { const r = await irsYear(+y, get, toText); if (r) add(r.g, r.page, r.set); } catch (e) { failed.push('US tax tables: ' + e.message); }
  return { found: [...found.values()].sort((a, b) => (a.g < b.g ? -1 : 1)), failed: [...new Set(failed)], same: [...same] };
}
/* Groups whose official page still shows the site's rates, but whose text names an earlier quarter.
   Waits until the 6th, because the page can be a few days late with new rates. */
const late = ({ P, G }, same, now = new Date()) => G.filter((g) => g.label && same.includes(g.id) && now.getUTCDate() > 5 && Object.entries(g.label).some(([p, k]) => V.get(P, `${g.c}.${p}`) !== V.LABEL[k](now))).map((g) => g.id);
const LINK = 'https://dhruvtilva.github.io/EquityEssentials/big-boss/';
// The email table. A long group is shown as one line.
function note(S, list) {
  const line = (g, f, [p, x]) => { const y = p.match(/\.(20\d\d)\b/)?.[1], v = g.v.find((o) => o.p === p || V.at(o.p, y) === p); return `| ${V.COUNTRY[g.c]}: ${v.n} | ${V.text(v, V.value(S.P, v.p, y))} | ${V.text(v, x)} | [Official page](${f.page}) |`; };
  return `| Value | On the site now | New value | Check here |\n|---|---|---|---|\n${list.flatMap((f) => { const g = S.G.find((x) => x.id === f.g), e = Object.entries(f.set); return e.length > 8 ? [`| ${V.COUNTRY[g.c]}: ${g.n} | ${V.yearsOf(S.P, g).at(-1) || ''} | ${e.length} new numbers | [Official page](${f.page}) |`] : e.map((x) => line(g, f, x)); }).join('\n')}\n\n**[Open the admin page](${LINK})** and press “Put it live”. Then close this issue.\n`;
}
module.exports = { WATCH, look, late, patient, words, irs, irsYear, note };

if (require.main === module) (async () => {
  const text = fs.readFileSync(OUT, 'utf8'), old = JSON.parse(text), S = site();
  const get = async (u, kind) => { const r = await fetch(u, { headers: { 'User-Agent': 'Mozilla/5.0 (compatible; rate-check)' }, signal: AbortSignal.timeout(40000) }); if (!r.ok) throw new Error(r.status); return kind ? Buffer.from(await r.arrayBuffer()) : r.text(); };
  const { found, failed, same } = await look(patient(get), S, old), next = JSON.stringify(found, null, 1) + '\n';
  if (next !== text) fs.writeFileSync(OUT, next);
  const ok = late(S, same); if (ok.length) { const { save, write } = require('./save_values.js'); write(save({ ok }, { how: 'Official page' })); console.log('Same rates in the new quarter: ' + ok.join(', ')); }
  console.log(`${WATCH.length} pages looked at, ${found.length} groups with new values`);
  const fresh = found.filter((f) => !old.some((o) => o.g === f.g && JSON.stringify(o.set) === JSON.stringify(f.set)));
  if (process.argv[2] && fresh.length) fs.writeFileSync(process.argv[2], note(S, fresh));
  if (failed.length) { console.log('::warning::Could not read: ' + failed.join(', ')); process.exitCode = 1; }
})();
