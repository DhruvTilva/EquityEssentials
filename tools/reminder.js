// Prints the table for the GitHub issue that tells the owner which rates to check today, or nothing if none are due.
//   node tools/reminder.js [YYYY-MM-DD]
const fs = require('node:fs'), vm = require('node:vm'), path = require('node:path');
const today = process.argv[2] || new Date().toISOString().slice(0, 10), month = +today.slice(5, 7);
// The list works out "next year" from the clock, so a test date has to set it too.
const Real = Date; global.Date = class extends Real { constructor(...a) { super(...(a.length ? a : [today + 'T09:00Z'])); } };
const { rows, facts, nextCheck, FILES } = require('../big-boss/rates.js');
const page = vm.createContext({}); page.window = page;
FILES.forEach((f) => vm.runInContext(fs.readFileSync(path.join(__dirname, '../assets', f), 'utf8'), page));
const P = facts(page), due = rows.filter((r) => r.due?.includes(month) && !r.done?.(P));
const learn = JSON.parse(fs.readFileSync(path.join(__dirname, '../content/in/checks.json'), 'utf8')).checks.filter((c) => c.changed || nextCheck(c) <= new Date(today));
const ADMIN = '**[Open the admin page](https://dhruvtilva.github.io/EquityEssentials/big-boss/)**';
if (due.length) {
  console.log(`| Rate | On the site now | Check here |\n|---|---|---|\n${due.map((r) => `| ${r.c}: ${r.n} | ${r.v(P).replace(/\|/g, '/')} | [Official page](${r.page}) |`).join('\n')}\n\n${ADMIN} to change one.`);
  if (month === 2) console.log('\nA Budget change usually starts on 1 April. Enter it on that day, not before.');
  if (today.startsWith('2027-07')) console.log('\nAustralia: the tax rule for profit on shares changed on 1 July 2027. That calculator needs a code change, not a new number.');
}
if (learn.length) console.log(`${due.length ? '\n' : ''}| Learn pages to check | What to look for | Check here |\n|---|---|---|\n${learn.map((c) => `| ${c.name} (${c.topics.length} pages) | ${c.changed ? 'The words need rewriting' : c.ask} | [Official page](${c.page}) |`).join('\n')}\n\n${ADMIN} and press "Learn updates".`);
if (due.length || learn.length) console.log('\nClose this issue when you have finished.');
