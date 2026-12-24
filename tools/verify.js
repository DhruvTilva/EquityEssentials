/* Looks for every official number of the site on the official pages, and writes down what was really seen.

     node tools/verify.js [country or group …] [--note=file.md]     writes content/seen.json, and a list of numbers that left the official page

   A group counts as seen only when all its numbers are on the pages. The line “Rates seen on the official website on …” uses that date and no other.
   When a page can't be opened, or a number is not there, the old date stays. Nothing here changes a rate: it only compares. */
const fs = require('node:fs'), path = require('node:path'), { execFileSync } = require('node:child_process');
const V = require('../big-boss/values.js'), PAGES = require('../content/proof.json');
const text = (html) => html.replace(/<(script|style|noscript)\b([^>]*)>([\s\S]*?)<\/\1>/gi, (_, tag, at, body) => (/ld\+json/.test(at) ? ' ' + body.replace(/\\u003c/g, '<').replace(/\\u003e/g, '>') + ' ' : ' ')).replace(/<!--[\s\S]*?-->/g, ' ').replace(/<[^>]+>/g, ' ').replace(/&pound;|&#163;/g, '£').replace(/&#8377;|&#x20b9;/gi, '₹').replace(/&#36;|&dollar;/g, '$').replace(/&nbsp;|&#160;|&#xa0;|[\u00a0\u2009\u202f]/gi, ' ').replace(/&amp;/g, '&').replace(/\s+/g, ' ');
// How a number may be written. Grouping differs by country, so the commas are taken out of the page first.
const flat = (t) => t.replace(/(\d),(?=\d{2,3}(?!\d))/g, '$1');
const esc = (s) => String(s).replace(/[.]/g, '\\.');
function ways(v, kind) {
  const n = esc(+(+v).toFixed(6)), z = `${n}${String(+v).includes('.') ? '0*' : '(?:\\.0+)?'}`;
  if (kind === 'pct') return [`(?<![\\d.])${z} ?(?:%|per ?cent|percent)`, ...(v > 0 && v < 100 ? [`(?<![\\d.])0?\\.${esc((v / 100).toFixed(6).slice(2).replace(/0+$/, ''))}0*(?!\\d)`] : [])];
  const list = [`(?<![\\d.])${z}(?![\\d%]|\\.\\d)`];
  if (v >= 1e5 && v % 1e3 === 0) { list.push(`(?<![\\d.])${esc(v / 1e5)}(?:\\.0+)? ?(?:lakhs?|lacs?)`); if (v >= 1e7) list.push(`(?<![\\d.])${esc(v / 1e7)}(?:\\.0+)? ?crores?`); if (v >= 1e6) list.push(`(?<![\\d.])${esc(v / 1e6)}(?:\\.0+)? ?(?:m\\b|million)`); }
  return list;
}
// A bare small number, such as 3, is on every page. It proves nothing, so it is reported apart.
const weak = (v, kind) => kind !== 'pct' && Math.abs(v) < 100 && Number.isInteger(+v);
const seen = (t, v, kind) => new RegExp(ways(v, kind).join('|'), 'i').test(t);
// Every single number of a group: a plain one, or the parts of a list of bands.
function singles(P, g) {
  const out = [];
  const now = new Date().getUTCFullYear(), ys = V.yearsOf(P, g).filter((y) => +y >= now), years = ys.length ? ys : V.yearsOf(P, g).slice(-1);
  for (const x of g.v) for (const y of x.p.includes('{y}') ? years : ['']) {
    const v = V.value(P, x.p, y), at = x.p.replace('{y}', y), k = x.k === 'num' && x.sign ? 'money' : x.k;
    if (typeof v === 'number' && Number.isFinite(v)) out.push([at, v, k]);
    else if (k === 'bands') v?.forEach(([top, r], n) => { if (Number.isFinite(top)) out.push([`${at}.${n}.0`, top, 'money']); out.push([`${at}.${n}.1`, r, 'pct']); });
    else if (k === 'pay') v?.forEach(([, r, cap], n) => { out.push([`${at}.${n}.1`, r, 'pct']); if (Number.isFinite(cap)) out.push([`${at}.${n}.2`, cap, 'money']); });
  }
  return out;
}
// The numbers in one short word. When a rate changes, its old date no longer counts.
const sign = (P, g) => { let h = 5381; for (const ch of JSON.stringify(singles(P, g))) h = (h * 33 + ch.charCodeAt(0)) >>> 0; return h.toString(36); };
/* The day on which every official number behind a page was seen, or null. A page with one unseen group gets no date.
   `used` is big-boss/used.json, kind is 't' for a calculator and 'l' for a Learn topic. */
function dated({ P, G }, used, book, c, kind, id) {
  const g = G.filter((g) => g.c === c && used[g.id]?.[kind].includes(id)), real = g.filter((x) => singles(P, x).some(([, v, k]) => v && !weak(v, k)));
  if (!real.length || g.some((x) => x.how === 'code')) return null;
  const days = real.map((x) => (book[x.id]?.sign === sign(P, x) ? book[x.id].on : '')); return days.includes('') ? null : days.sort()[0];
}
function compare(P, g, t) { const f = flat(t), all = singles(P, g), hard = all.filter(([, v, k]) => v && !weak(v, k)); return { total: hard.length, small: all.length - hard.length, missing: hard.filter(([, v, k]) => !seen(f, v, k)).map(([p, v]) => [p, v]) }; }
const pdf = (b) => execFileSync('pdftotext', ['-layout', '-', '-'], { input: b, encoding: 'utf8', maxBuffer: 1 << 27 });
async function get(u) {
  for (let i = 0; ; i++) try {
    const b = execFileSync('curl', ['-sSfL', '--compressed', '--http1.1', '-m', '15', '-A', 'Mozilla/5.0', u], { maxBuffer: 1 << 27, stdio: ['ignore', 'pipe', 'pipe'] }); return b.subarray(0, 5).toString() === '%PDF-' ? pdf(b).replace(/\s+/g, ' ') : text(b.toString('utf8'));
  } catch (e) { if (i) throw new Error(String(e.stderr || e.message).trim().split('\n').pop().slice(0, 90)); }
}
module.exports = { compare, sign, dated, singles, seen, flat, text };
if (require.main === module) (async () => {
  const { site, ROOT } = require('./site.js'), { P, G } = site(), OUT = path.join(ROOT, 'content/seen.json'), old = fs.existsSync(OUT) ? JSON.parse(fs.readFileSync(OUT, 'utf8')) : {}, args = process.argv.slice(2), want = args.filter((a) => !a.startsWith('--')), noteFile = args.find((a) => a.startsWith('--note='))?.slice(7), gone = [], today = new Date().toISOString().slice(0, 10), { execFile } = require('node:child_process');
  if (process.env.GET) { try { process.stdout.write(await get(process.env.GET)); } catch (e) { console.error(e.message); process.exit(1); } return; }
  const list = G.filter((g) => singles(P, g).length && (!want.length || want.includes(g.c) || want.includes(g.id))), urls = [...new Set(list.flatMap((g) => PAGES[g.id] || [g.page]))], T = {}, E = {}, shut = {};
  await Promise.all(Array.from({ length: 8 }, async () => { while (urls.length) { const u = urls.pop(), h = new URL(u).host; if (shut[h] > 2) { E[u] = 'skipped, this website did not answer 3 times'; continue; } await new Promise((ok) => execFile(process.execPath, [__filename], { env: { ...process.env, GET: u }, maxBuffer: 1 << 27 }, (e, o, err) => { if (e) { E[u] = err.trim().slice(0, 90); if (/timed out|\(7\)|\(28\)|\(35\)|\(56\)|CONNECT/.test(E[u])) shut[h] = (shut[h] || 0) + 1; } else T[u] = o; ok(); })); } }));
  let done = 0; for (const g of list) {
    const us = PAGES[g.id] || [g.page], r = compare(P, g, us.map((u) => T[u] || '').join(' ')), ok = !r.missing.length && r.total > 0; if (ok) { done++; old[g.id] = { on: today, n: r.total, sign: sign(P, g) }; } else if (us.every((u) => T[u]) && old[g.id]?.sign === sign(P, g)) gone.push([g, r.missing, us[0], old[g.id].on]);
    console.log(`${ok ? 'SEEN' : us.every((u) => !T[u]) ? 'SHUT' : 'MISS'} ${g.id} ${r.total - r.missing.length}/${r.total}${r.small ? ` (+${r.small} small)` : ''} ${ok ? '' : r.missing.slice(0, 14).map(([p, v]) => `${p.split('.').slice(1).join('.')}=${v}`).join(' ')} ${us.filter((u) => E[u]).map((u) => `[${u}: ${E[u]}]`).join(' ')}`);
  }
  for (const id of Object.keys(old)) if (!G.some((g) => g.id === id)) delete old[id];
  fs.writeFileSync(OUT, '{\n' + Object.keys(old).sort().map((k) => ` ${JSON.stringify(k)}: ${JSON.stringify(old[k])}`).join(',\n') + '\n}\n');
  if (noteFile) fs.writeFileSync(noteFile, gone.length ? `These numbers were on the official page before, and are not there now. The rate may have changed.\n\n| Check | Our number | Last seen | Where |\n|---|---|---|---|\n${gone.map(([g, m, u, d]) => `| ${V.COUNTRY[g.c]}: ${g.n} | ${m.slice(0, 5).map(([, v]) => v).join(', ')} | ${d} | [Official page](${u}) |`).join('\n')}\n` : ''); console.log(`${done} of ${list.length} groups seen`);
})();
