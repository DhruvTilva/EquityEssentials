/* Looks at official pages for rates that the owner puts live by hand, and writes big-boss/found.json.
   The admin page then shows the value on the site beside the new one, with one button to put it live.

     node tools/watch.js [note.md]     also writes a short table for the owner's email when something new was found

   To watch another rate, add its form name, its page and a function that reads the value from the page's words. */
const fs = require('node:fs'), vm = require('node:vm'), path = require('node:path');
const { rows, facts, FILES } = require('../big-boss/rates.js'), OUT = path.join(__dirname, '../big-boss/found.json');
const num = (s) => +s.replace(/,/g, ''), n = (x) => x.toLocaleString('en-US');

const WATCH = [
  { form: 'UK: Premium Bonds (prize rate; odds)', page: 'https://www.nsandi.com/products/premium-bonds', read: (t) => { const a = t.match(/annual prize fund rate\?\s*([\d.]+)%/), b = t.match(/odds of winning\?\s*([\d,]+) to 1/); return a && b && { value: `${+a[1]}; ${num(b[1])}`, shown: `${+a[1]}%, ${n(num(b[1]))} to 1` }; } },
  { form: 'UK: pension yearly limit', page: 'https://www.gov.uk/tax-on-your-private-pension/annual-allowance', read: (t) => { const a = t.match(/This is £([\d,]+) this tax year/); return a && { value: String(num(a[1])), shown: '£' + n(num(a[1])) }; } },
];
const words = (html) => html.replace(/<(script|style)[\s\S]*?<\/\1>/g, ' ').replace(/<!--|-->/g, ' ').replace(/<[^>]+>/g, ' ').replace(/&pound;|&#163;/g, '£').replace(/&#0?39;|&rsquo;/g, '’').replace(/&nbsp;/g, ' ').replace(/\s+/g, ' ');
const site = () => { const page = vm.createContext({}); page.window = page; FILES.forEach((f) => vm.runInContext(fs.readFileSync(path.join(__dirname, '../assets', f), 'utf8'), page)); return facts(page); };

async function look(get, P, old) {
  const found = [], failed = [];
  for (const w of WATCH) {
    let v = null;
    try { v = w.read(words(await get(w.page))); } catch { /* reported below */ }
    if (!v) { failed.push(w.form); const o = old.find((x) => x.form === w.form); if (o) found.push(o); continue; }
    if (rows.find((r) => r.form === w.form).v(P) !== v.shown) found.push({ form: w.form, ...v, page: w.page });
  }
  return { found, failed };
}
module.exports = { WATCH, look, words, site };

if (require.main === module) (async () => {
  const text = fs.readFileSync(OUT, 'utf8'), old = JSON.parse(text).found, P = site();
  const get = async (u) => { const r = await fetch(u, { headers: { 'User-Agent': 'Mozilla/5.0 (compatible; rate-check)' }, signal: AbortSignal.timeout(30000) }); if (!r.ok) throw new Error(r.status); return r.text(); };
  const { found, failed } = await look(get, P, old), next = JSON.stringify({ found }, null, 1) + '\n';
  if (next !== text) fs.writeFileSync(OUT, next);
  console.log(`${WATCH.length - failed.length} of ${WATCH.length} pages read, ${found.length} new`);
  const fresh = found.filter((f) => !old.some((o) => o.form === f.form && o.shown === f.shown));
  if (process.argv[2] && fresh.length) fs.writeFileSync(process.argv[2], `| Rate | On the site now | New value | Check here |\n|---|---|---|---|\n${fresh.map((f) => `| ${f.form.split(' (')[0]} | ${rows.find((r) => r.form === f.form).v(P)} | ${f.shown} | [Official page](${f.page}) |`).join('\n')}\n\n**[Open the admin page](https://dhruvtilva.github.io/EquityEssentials/big-boss/)** and press “Put it live”. Then close this issue.\n`);
  if (failed.length) { console.log('::warning::Could not read: ' + failed.join(', ')); process.exitCode = 1; }
})();
