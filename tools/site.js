// The site's own numbers and the list of groups, for the tools that run on GitHub.
//   const { P, G, learn } = site()            as saved in this folder
//   const { P, G, learn } = site((f) => text)  with another version of a file
const fs = require('node:fs'), vm = require('node:vm'), path = require('node:path'), V = require('../big-boss/values.js');
const ROOT = path.join(__dirname, '..'), read = (f) => fs.readFileSync(path.join(ROOT, f), 'utf8');
const LEARN = 'content/in/checks.json', SET = 'assets/rates-set.js', CHECKED = 'big-boss/checked.json';
function site(get = read) {
  const w = vm.createContext({}); w.window = w;
  for (const f of V.FILES) vm.runInContext(get('assets/' + f), w, { filename: f });
  const learn = JSON.parse(get(LEARN)), checked = JSON.parse(get(CHECKED)), P = V.numbers(w, learn), G = V.groups(P, learn);
  for (const g of G) g.last ??= checked[g.id];
  return { P, G, learn, checked };
}
module.exports = { site, read, ROOT, LEARN, SET, CHECKED };
