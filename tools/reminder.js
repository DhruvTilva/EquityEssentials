// Prints the table for the GitHub issue that tells the owner what to check today, or nothing if nothing is due.
//   node tools/reminder.js [YYYY-MM-DD]
const V = require('../big-boss/values.js'), { site } = require('./site.js');
const today = new Date((process.argv[2] || new Date().toISOString().slice(0, 10)) + 'T12:00Z'), { P, G } = site();
// From the 2nd to the 6th, each day is for one country.
const n = today.getUTCDate(), due = G.filter((g) => V.isDue(P, g, today) && (!Object.values(V.DAY).includes(n) || V.DAY[g.c] === n)), y = (g) => V.newYear(P, g, today);
const what = (g) => (g.changed ? 'The words need rewriting' : g.how === 'code' ? 'Needs a code change if it moved. ' + g.ask : y(g) ? `Add ${y(g)}` : g.ask || 'Compare the numbers');
if (due.length) {
  console.log(`| Check | What to do | Where |\n|---|---|---|\n${due.map((g) => `| ${V.COUNTRY[g.c]}: ${g.learn ? 'Learn, ' : ''}${g.n} | ${what(g)} | [Official page](${g.page}) |`).join('\n')}`);
  console.log('\n**[Open the admin page](' + require('../content/site.json').address + 'big-boss/)**. Press “Start” there. It takes you through every check, one at a time. Close this issue when you have finished.');
}
