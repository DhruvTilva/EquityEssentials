/* Opens every official page that the guides and calculators link to and lists the ones that are gone.

     node tools/links.js --note=links.md     writes the list, for the monthly GitHub Action
     node tools/links.js --count             only says how many there are

   Only a clear “not found” counts, two times in a row. Many official sites refuse robots or are slow, and that says nothing about the page. */
const fs = require('fs'), path = require('path'), { load, read } = require('./pages.js'), { groups, LAND } = require('./learn.js');
function links() {
  const all = new Map();
  for (const c of Object.keys(LAND)) {
    const EE = load(c, read(c + '/index.html')), put = (u, where) => { if (/^https:/.test(u)) all.set(u, [...(all.get(u) || []), where]); };
    for (const g of groups(EE)) for (const t of g.topics) for (const [, u] of t.src || []) put(u, `${LAND[c].at}/${t.id}`);
    for (const [id, s] of Object.entries(EE.SRC || {})) for (const [, u] of [].concat(s)[0]?.length > 2 ? [s] : [].concat(s).filter(Array.isArray)) if (u) put(u, `${c}/${id}`);
  }
  return all;
}
// These two answer “not found” to GitHub’s computers although the pages are there (seen in December 2026), so they say nothing.
const SHY = /^https:\/\/(www\.toronto\.ca|tax\.ohio\.gov)\//;
const gone = (code) => code === 404 || code === 410;
async function look(u, get = fetch) {
  try { const r = await get(u, { redirect: 'follow', signal: AbortSignal.timeout(12000), headers: { 'user-agent': 'Mozilla/5.0 (compatible; link check)' } }); r.body?.cancel?.(); return r.status; } catch { return 0; }
}
async function check(all, get, pause = 4000) {
  const bad = [], list = [...all].filter(([u]) => !SHY.test(u)), seen = {}; let i = 0;
  await Promise.all(Array.from({ length: 30 }, async () => { while (i < list.length) { const [u, where] = list[i++]; let code = await look(u, get); if (gone(code)) { await new Promise((r) => setTimeout(r, pause)); code = await look(u, get); } seen[code] = (seen[code] || 0) + 1; if (gone(code)) bad.push([u, code, where]); } }));
  return { bad: bad.sort((a, b) => (a[0] < b[0] ? -1 : 1)), seen };
}
module.exports = { links, check };
if (require.main === module) (async () => {
  const all = links(); console.log(`${all.size} official pages`); if (process.argv.includes('--count')) return;
  const { bad, seen } = await check(all), file = process.argv.find((a) => a.startsWith('--note='))?.slice(7);
  console.log('Answers:', seen, 'Gone:', bad.length);
  const text = bad.length ? `These official pages were not found today. Open each one, find its new address, and change it in the file for that guide.\n\n${bad.map(([u, code, w]) => `- [ ] ${u} (${code})\n  Used by: ${w.join(', ')}`).join('\n')}\n` : '';
  if (text) console.log(text); if (file) fs.writeFileSync(path.resolve(file), text);
})();
