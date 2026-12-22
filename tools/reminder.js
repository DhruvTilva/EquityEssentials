// Prints the text of the GitHub issue that tells the owner which rates to check today, or nothing if none are due.
//   node tools/reminder.js [YYYY-MM-DD] [owner/repo]
const fs = require('node:fs'), vm = require('node:vm'), path = require('node:path');
const page = vm.createContext({}); page.window = page;
const read = (f) => vm.runInContext(fs.readFileSync(path.join(__dirname, '../assets', f), 'utf8'), page);
['rates-set.js', 'world-live.js', 'calc.js', 'world-calc.js', 'content.js'].forEach(read);
const R = page.Calc.RATES, W = page.World.WORLD, today = process.argv[2] || new Date().toISOString().slice(0, 10), repo = process.argv[3] || 'owner/repo';
const [year, month] = today.split('-').map(Number), n = (x) => x.toLocaleString('en-US');
const have = page.RATES_SET.holidays?.[year + 1] || page.EE_TEXT.holidays.some((h) => h[0].startsWith(String(year + 1)));
const L = { ppf: 'https://www.nsiindia.gov.in/', tax: 'https://www.incometax.gov.in/', bse: 'https://www.bseindia.com/static/markets/marketinfo/listholi.aspx', irs: 'https://www.irs.gov/newsroom', cra: 'https://www.canada.ca/en/revenue-agency.html', ato: 'https://www.ato.gov.au/' };
const rows = [], add = (name, now, where, how) => rows.push(`- [ ] **${name}**\n  - On the site now: ${now}\n  - Official page: ${where}\n  - In the form: ${how}`);
const next = month >= 11 ? year + 1 : year;

if (month !== 12 && month !== 2) add('India: PPF interest rate', `${R.ppf.rate}% (${R.ppf.quarter})`, L.ppf, 'choose “India: PPF interest rate” and type the rate. Do this even if it is the same, so the page shows the new quarter.');
if (month !== 12 && month !== 2) add('UK: Premium Bonds', `prize rate ${W.uk.work.bonds.rate}%, odds ${n(W.uk.work.bonds.odds)} to 1`, 'https://www.nsandi.com/products/premium-bonds', 'only if it changed: choose “UK: Premium Bonds (prize rate; odds)” and type both numbers, like `4.35; 21000`.');
if (month === 2 || month === 4) add('India: tax on shares', `${R.stcg}% up to 12 months, ${R.ltcg}% after that, first ₹${n(R.ltcgExempt)} free. STT on delivery ${R.seg.delivery.sttBuy}%, on futures ${R.seg.futures.sttSell}%, on options ${R.seg.options.sttSell}%`, L.tax, `change only the ones that are different.${month === 2 ? ' A Budget change usually starts on 1 April, so enter it on that day and not before.' : ''}`);
if (month === 12 && !have) add(`India: market holidays for ${year + 1}`, 'not added yet', L.bse, `choose “India: market holidays for a year”, type the year ${year + 1}, and list the weekday holidays like this: \`${year + 1}-01-26 Republic Day; YYYY-MM-DD Name; …\``);
if ((month === 12 || month === 1) && !W.us.years[next]) add(`US: tax bands for ${next}`, 'not added yet', L.irs, `search the web for “IRS Rev. Proc. ${next} inflation adjusted items”, copy the link of the PDF on irs.gov, choose “US: new tax year” and paste it. The numbers are read for you. The Roth IRA income limits have their own choice.`);
if ((month === 12 || month === 1) && !W.ca.tfsa[next]) add(`Canada: limits and tax bands for ${next}`, 'not added yet', L.cra, `choose “Canada: new tax year”, type the year ${next}, and type 6 numbers: \`TFSA; RRSP; top of tax band 1; band 2; band 3; band 4\``);
if (month === 7) {
  add('Australia: super and tax', `super limit A$${n(W.au.cap)}, after-tax limit A$${n(W.au.afterTaxCap)}, employer super ${W.au.sg}%, lowest tax rate ${W.au.income[1][1]}%`, L.ato, 'change only the ones that are different.');
  if (year === 2027) rows.push('- [ ] **Australia: capital gains calculator**\n  - The tax rule itself changed on 1 July 2027, so a new number is not enough. This calculator needs a code change. Until then it says that its rules have ended.');
}
if (rows.length) console.log(`These rates change on fixed dates and cannot be read automatically. Please compare them with the official page.\n\n${rows.join('\n')}\n\n### How to change one\n1. Open the [Change a rate form](https://github.com/${repo}/actions/workflows/change-rate.yml) and press **Run workflow**.\n2. Pick the rate, type the new value and press the green button.\n3. The site is tested and updated in a few minutes. A value that cannot be right is refused.\n\nClose this issue when you are done.`);
