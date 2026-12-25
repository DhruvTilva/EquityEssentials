/* The one list of every number that can change: which country and section it belongs to, where to check it, and when.
   The admin page, the reminders, the save action, the watcher and the history all use it.
   tests/values.test.js fails when a calculator holds a number that is missing here, so a new tool cannot be forgotten.

   A group is checked together on one official page:  add(country, section, id, name, page, months, values, more)
   A value is [path, name, kind, more].  A path starts at the country, and {y} stands for a tax year.
   kinds: pct, money, num (one number), bands ([limit, rate] rows), pay (what for, rate and limit), days (market holidays)
   how:   auto (a GitHub Action reads and saves it), watch (an Action finds it, the owner puts it live), hand (checked by the owner),
          code (part of a formula, so the words or the maths must be rewritten) */
(function (root) {
  const COUNTRY = { in: 'India', us: 'United States', uk: 'United Kingdom', ca: 'Canada', au: 'Australia' };
  const ZONE = { in: 'Asia/Kolkata', us: 'America/New_York', uk: 'Europe/London', ca: 'America/Toronto', au: 'Australia/Sydney' };
  const SIGN = { in: '₹', us: '$', uk: '£', ca: '$', au: '$' };
  const FILES = ['rates-set.js', 'world-live.js', 'calc.js', 'in-calc.js', 'world-calc.js', 'more-calc.js', 'content.js'];
  const G = 'https://www.gov.uk/', TAX = 'https://www.incometax.gov.in/', POST = 'https://www.indiapost.gov.in/banking-services/savings', PF = 'https://www.epfindia.gov.in/', NSE = 'https://www.nseindia.com/';
  const ATO = 'https://www.ato.gov.au/', CRA = 'https://www.canada.ca/en/revenue-agency', T4127 = CRA + '/services/forms-publications/payroll/t4127-payroll-deductions-formulas.html', IRS = 'https://www.irs.gov/', EMP = G + 'government/collections/rates-and-thresholds-for-employers';
  const Q = [1, 4, 7, 10], WHO = { single: 'single', joint: 'married couple', head: 'head of household' };
  const STATES = { nsw: 'New South Wales', vic: 'Victoria', vicHome: 'Victoria, own home', qld: 'Queensland', qldHome: 'Queensland, own home', wa: 'Western Australia', sa: 'South Australia', tas: 'Tasmania', act: 'ACT', actHome: 'ACT, own home' };
  const PLACE = { toronto: 'Toronto', montreal: 'Montreal' };

  // The site's own numbers, from a window or a sandbox that has loaded FILES. `learn` is content/checks.json.
  function numbers(w, learn) {
    const set = w.RATES_SET.holidays || {}, days = {};
    for (const h of [...w.EE_TEXT.holidays.filter((d) => !set[d[0].slice(0, 4)]), ...Object.values(set).flat()].sort((a, b) => (a[0] < b[0] ? -1 : 1))) (days[h[0].slice(0, 4)] ??= []).push(h);
    return { in: w.Calc.RATES, ...w.World.WORLD, holidays: days, facts: learn ? learn.facts : {}, live: w.WORLD_LIVE || {} };
  }
  const get = (P, path) => path.split('.').reduce((o, k) => (o == null ? o : o[k]), P);

  function groups(P, learn) {
    const out = [];
    const add = (c, s, id, n, page, due, v, more = {}) => out.push({ c, s, id: `${c}-${id}`, n, page, due, how: 'hand', ...more, v: v.map(([p, name, k, o]) => ({ p: /^(facts|holidays)\./.test(p) ? p : `${c}.${p}`, n: name, k, ...o })) });
    const tops = (path, names) => names.map((n, i) => [`${path}.${i}`, n, 'money']);

    /* ---------- India ---------- */
    add('in', 'Savings', 'ppf', 'PPF', POST, Q, [['ppf.rate', 'PPF interest rate', 'pct'], ['ppf.min', 'Lowest yearly payment', 'money'], ['ppf.max', 'Highest yearly payment', 'money']], { how: 'watch', label: { 'ppf.quarter': 'quarter' } });
    add('in', 'Savings', 'post', 'Post office schemes', POST, Q, [['post.ssy', 'Sukanya Samriddhi (SSY)', 'pct'], ['post.scss', 'Senior Citizens Savings (SCSS)', 'pct'], ['post.nsc', 'National Savings Certificate (NSC)', 'pct'], ['post.mis', 'Monthly Income Scheme (MIS)', 'pct'], ['post.kvp', 'Kisan Vikas Patra (KVP)', 'pct']], { how: 'watch', label: { 'post.quarter': 'quarter' } });
    add('in', 'Savings', 'epf-rate', 'EPF interest', PF, [4, 7], [['epf.rate', 'EPF interest rate', 'pct']], { label: { 'epf.year': 'pfyear' } });
    add('in', 'Savings', 'epf-rules', 'EPF rules', PF, [4], [['epf.limit', 'Monthly pay limit', 'money'], ['epf.share', 'Part of pay that you put in', 'pct'], ['epf.eps', 'Part of pay that goes to the pension', 'pct']]);
    add('in', 'Loans', 'home-loan-limits', 'Home loans: the most a bank may lend', 'https://www.rbi.org.in/', [4], [['homeLoan.small', 'Small loan, up to', 'money'], ['homeLoan.middle', 'Middle loan, up to', 'money'], ['homeLoan.low', 'Small loan: part of the home’s value', 'pct'], ['homeLoan.mid', 'Middle loan: part of the home’s value', 'pct'], ['homeLoan.high', 'Bigger loan: part of the home’s value', 'pct']]);
    add('in', 'Tax', 'new-tax', 'Income tax, new regime', TAX, [2, 4], [...P.in.tax.tops.map((_, i) => [`tax.tops.${i}`, `Band ${i + 1}: income up to`, 'money']), ...P.in.tax.rates.map((_, i) => [`tax.rates.${i}`, `Band ${i + 1}: tax rate`, 'pct', { max: 45 }]), ['tax.free', 'No tax if income is up to', 'money'], ['tax.std', 'Standard deduction from salary', 'money'], ['cess', 'Cess on tax', 'pct']]);
    add('in', 'Tax', 'old-tax', 'Income tax, old regime', TAX, [2, 4], [['old.nil.a', 'No tax up to, under 60', 'money'], ['old.nil.b', 'No tax up to, age 60 to 79', 'money'], ['old.nil.c', 'No tax up to, age 80 or over', 'money'], ['old.tops.0', 'Band 1: income up to', 'money'], ['old.tops.1', 'Band 2: income up to', 'money'], ...[0, 1, 2].map((i) => [`old.rates.${i}`, `Band ${i + 1}: tax rate`, 'pct']), ['old.free', 'Full rebate if income is up to', 'money'], ['old.std', 'Standard deduction from salary', 'money'], ['old.c80', 'Yearly limit for PF, PPF, ELSS and similar (80C)', 'money'], ['old.health', 'Health insurance limit, under 60 (80D)', 'money'], ['old.healthOld', 'Health insurance limit, age 60 or over (80D)', 'money'], ['old.home', 'Home loan interest limit', 'money'], ['old.nps', 'Extra NPS limit', 'money']]);
    add('in', 'Tax', 'surcharge', 'Surcharge on high income', TAX, [2, 4], P.in.surcharge.flatMap((_, i) => [[`surcharge.${i}.0`, `Step ${i + 1}: income above`, 'money'], [`surcharge.${i}.1`, `Step ${i + 1}: surcharge`, 'pct']]));
    add('in', 'Tax', 'gains', 'Tax on shares and funds', TAX, [2, 4], [['stcg', 'Held up to 12 months', 'pct'], ['ltcg', 'Held over 12 months', 'pct'], ['ltcgExempt', 'Tax-free profit each year', 'money'], ['tds.rate', 'TDS on dividends', 'pct'], ['tds.above', 'TDS on dividends starts above', 'money']]);
    add('in', 'Tax', 'tds', 'TDS rates and limits', TAX, [2, 4], [...Object.entries(P.in.tdsOn).filter(([k]) => k !== 'dividend').flatMap(([k, x]) => [[`tdsOn.${k}.1`, `${x[0]}: TDS`, 'pct'], [`tdsOn.${k}.2`, `${x[0]}: starts above`, 'money']]), ['noPan', 'Rate without a PAN', 'pct'], ['oneBill', 'Contractor: limit for one bill', 'money']]);
    add('in', 'Tax', 'job-end', 'Gratuity, leave pay and advance tax', TAX, [2, 4], [['gratuity', 'Tax-free gratuity, at most', 'money'], ['leave', 'Tax-free leave pay, at most', 'money'], ['advanceMin', 'Advance tax starts at', 'money'], ...P.in.advance.slice(0, 3).map(([, m], i) => [`advance.${i}.0`, `Advance tax to pay by 15 ${m}`, 'pct'])]);
    add('in', 'Tax', 'simple', 'Simple tax method (freelancers, small business)', TAX, [2, 4], [['presume.pro', 'Professionals: part that is profit', 'pct'], ['presume.online', 'Business, paid by bank: part that is profit', 'pct'], ['presume.cash', 'Business, paid in cash: part that is profit', 'pct'], ['presume.proTop', 'Professionals: receipts up to', 'money'], ['presume.bizTop', 'Business: receipts up to', 'money']], { ask: 'The professionals’ limit is also in the Learn pages. Change it there too.' });
    add('in', 'Tax', 'property', 'Tax on selling property', TAX, [2, 4], [['land.flat', 'Rate without price rise', 'pct'], ['land.indexed', 'Rate with price rise, bought before 23 July 2024', 'pct']]);
    add('in', 'Tax', 'cii', 'Cost inflation index', 'https://www.incometaxindia.gov.in/w/cost-inflation-index-3', [6, 7], Object.keys(P.in.cii).map((y) => [`cii.${y}`, `Year from April ${y}`, 'num']), { ask: 'The number for a new year is announced in June or July. A new year needs a new line, so send Claude the number.' });
    add('in', 'Trading charges', 'stt', 'Securities transaction tax (STT)', TAX, [2, 4], [['seg.delivery.sttBuy', 'Delivery, buying', 'pct'], ['seg.delivery.sttSell', 'Delivery, selling', 'pct'], ['seg.intraday.sttSell', 'Intraday, selling', 'pct'], ['seg.futures.sttSell', 'Futures, selling', 'pct'], ['seg.options.sttSell', 'Options, selling', 'pct'], ['sttExercise', 'Options that end in profit', 'pct']]);
    add('in', 'Trading charges', 'nse', 'Exchange and SEBI charges', NSE, [4, 10], [...Object.entries({ delivery: 'Delivery', intraday: 'Intraday', futures: 'Futures', options: 'Options' }).map(([k, n]) => [`seg.${k}.txn`, `${n}: NSE charge`, 'pct']), ['sebi', 'SEBI fee', 'pct'], ['gst', 'GST on brokerage and charges', 'pct']]);
    add('in', 'Trading charges', 'stamp', 'Stamp duty on buying', 'https://www.sebi.gov.in/', [4], Object.entries({ delivery: 'Delivery', intraday: 'Intraday', futures: 'Futures', options: 'Options' }).map(([k, n]) => [`seg.${k}.stamp`, n, 'pct']));
    add('in', 'Market', 'holidays', 'Market holidays', 'https://www.bseindia.com/static/markets/marketinfo/listholi.aspx', [12], [['holidays.{y}', 'Weekday holidays', 'days']], { years: 'holidays', ask: 'BSE publishes the list for the new year in December.' });

    /* ---------- United Kingdom ---------- */
    const auto = { how: 'auto' };
    add('uk', 'Tax on pay', 'income', 'Income tax', G + 'income-tax-rates', [], [['allowance', 'Tax-free income', 'money'], ['basic', 'Size of the basic rate band', 'money'], ['additional', 'Highest rate starts above', 'money'], ['taper', 'Tax-free income shrinks above', 'money']], auto);
    add('uk', 'Tax on pay', 'income-rates', 'Income tax rates', G + 'income-tax-rates', [4, 12], [['income.0', 'Basic rate', 'pct'], ['income.1', 'Higher rate', 'pct'], ['income.2', 'Additional rate', 'pct']], { how: 'watch' });
    add('uk', 'Tax on pay', 'scot', 'Scottish income tax', G + 'scottish-income-tax', [], [['work.scot', 'Tax bands', 'bands', { max: 60 }]], auto);
    add('uk', 'Tax on pay', 'ni', 'National Insurance', EMP, [], [['work.ni.0', 'Starts above', 'money'], ['work.ni.1', 'Full rate up to', 'money'], ['work.ni.2', 'Full rate', 'pct'], ['work.ni.3', 'Rate above that', 'pct']], auto);
    add('uk', 'Tax on pay', 'loans', 'Student loan limits and interest', G + 'repaying-your-student-loan', [], [...['1', '2', '4', '5', 'pg'].flatMap((p) => { const n = p === 'pg' ? 'Postgraduate' : 'Plan ' + p; return [[`work.loans.${p}`, `${n}: pay back above`, 'money'], [`work.interest.${p}`, `${n}: interest`, 'pct']]; }), ['work.plan2.top', 'Plan 2: highest interest', 'pct'], ['work.plan2.from', 'Plan 2: highest interest from pay of', 'money']], auto);
    add('uk', 'Tax on pay', 'loan-share', 'Student loan, part of pay', G + 'repaying-your-student-loan', [4], [['work.share.main', 'Plans 1 to 5', 'pct'], ['work.share.pg', 'Postgraduate', 'pct']], { how: 'watch' });
    add('uk', 'Investing and saving', 'gains', 'Tax on profit and dividends', G + 'capital-gains-tax', [], [['cgt.0', 'Profit, basic rate', 'pct'], ['cgt.1', 'Profit, higher rate', 'pct'], ['cgtFree', 'Tax-free profit', 'money'], ['dividend.0', 'Dividends, basic rate', 'pct'], ['dividend.1', 'Dividends, higher rate', 'pct'], ['dividend.2', 'Dividends, additional rate', 'pct'], ['dividendFree', 'Tax-free dividends', 'money'], ['stamp', 'Stamp duty on shares', 'pct']], auto);
    add('uk', 'Investing and saving', 'isa', 'ISA and Lifetime ISA', G + 'individual-savings-accounts', [], [['isa', 'ISA yearly limit', 'money'], ['lisa.max', 'Lifetime ISA yearly limit', 'money'], ['lisa.bonus', 'Lifetime ISA bonus', 'pct'], ['lisa.exit', 'Lifetime ISA exit charge', 'pct']], auto);
    add('uk', 'Investing and saving', 'lisa-over', 'Lifetime ISA, a first home above the limit', G + 'lifetime-isa', [4], [['lisaOver', 'Exit charge for a home above the price limit', 'pct']]);
    add('uk', 'Investing and saving', 'lisa-home', 'Lifetime ISA home price', G + 'lifetime-isa', [4], [['lisaHome', 'Highest price of a first home', 'money']], { how: 'watch' });
    add('uk', 'Investing and saving', 'savings', 'Tax-free savings interest', G + 'apply-tax-free-interest-on-savings', [], [['work.psa.0', 'Basic rate payers', 'money'], ['work.psa.1', 'Higher rate payers', 'money'], ['work.starter', 'Starting rate for savings', 'money']], auto);
    add('uk', 'Investing and saving', 'savings-tax', 'Tax on savings interest', G + 'apply-tax-free-interest-on-savings', [4, 12], [...[0, 1, 2].map((i) => [`work.savings.before.${i}`, `Until 5 April 2027: ${['basic', 'higher', 'additional'][i]} rate`, 'pct']), ...[0, 1, 2].map((i) => [`work.savings.after.${i}`, `From 6 April 2027: ${['basic', 'higher', 'additional'][i]} rate`, 'pct'])]);
    add('uk', 'Investing and saving', 'bonds', 'Premium Bonds', 'https://www.nsandi.com/products/premium-bonds', Q, [['work.bonds.rate', 'Prize rate', 'pct'], ['work.bonds.odds', 'Odds: one in', 'num']], { how: 'watch' });
    add('uk', 'Investing and saving', 'pension', 'Pension', G + 'tax-on-your-private-pension/annual-allowance', [4], [['pension', 'Yearly limit', 'money']], { how: 'watch' });
    add('uk', 'Home', 'home', 'Stamp Duty in England', G + 'stamp-duty-land-tax', [], [['home.england', 'Tax bands', 'bands'], ['home.first', 'First home', 'bands', { open: 1 }], ['home.more', 'Extra home, added to each rate', 'pct']], auto);
    add('uk', 'Home', 'scotland', 'Home tax in Scotland', 'https://revenue.scot/taxes/land-buildings-transaction-tax', [4, 12], [['home.scotland', 'Tax bands', 'bands'], ['home.scotFirst', 'First home: no tax up to', 'money'], ['home.scotMore', 'Extra home, on the whole price', 'pct']]);
    add('uk', 'Home', 'wales', 'Home tax in Wales', 'https://www.gov.wales/land-transaction-tax-rates-and-bands', [4, 12], [['home.wales', 'Tax bands', 'bands'], ['home.walesMore', 'Tax bands, extra home', 'bands']]);
    add('uk', 'Family and work', 'family', 'Child Benefit and Inheritance Tax', G + 'child-benefit', [], [['child.first', 'First child, per week', 'money'], ['child.next', 'Each other child, per week', 'money'], ['child.from', 'Paid back from income of', 'money'], ['child.to', 'All paid back at', 'money'], ['estate.free', 'Inheritance Tax starts above', 'money'], ['estate.home', 'Extra for a home', 'money'], ['estate.rate', 'Inheritance Tax', 'pct'], ['estate.taper', 'Extra for a home shrinks above', 'money']], auto);
    add('uk', 'Family and work', 'leave', 'Redundancy pay and VAT', G + 'redundancy-your-rights/statutory-redundancy-pay', [], [['leave.week', 'Weekly pay that counts', 'money'], ['leave.years', 'Years that count', 'num'], ['vat.main', 'VAT', 'pct'], ['vat.low', 'VAT, reduced', 'pct']], auto);
    add('uk', 'Family and work', 'baby', 'Maternity pay', G + 'maternity-pay-leave/pay', [4], [['baby.week', 'Highest weekly amount after 6 weeks', 'money'], ['baby.least', 'Weekly pay you need', 'money'], ['baby.share', 'Part of weekly pay', 'pct'], ['baby.allowance', 'Maternity Allowance, weekly pay you need', 'money']], { ask: 'The weekly amount is also in the Learn pages. Change it there too.' });
    add('uk', 'Family and work', 'state-pension', 'State Pension', G + 'new-state-pension', [4], [['statePension.week', 'Full amount, per week', 'money'], ['statePension.years', 'Years for the full amount', 'num'], ['statePension.least', 'Years to get anything', 'num'], ['statePension.buy', 'Class 3, per week', 'money']], { ask: 'The weekly amount is also in the Learn pages. Change it there too.' });
    add('uk', 'Tax on pay', 'self', 'National Insurance for the self-employed', G + 'self-employed-national-insurance-rates', [4, 12], [['self.0', 'Class 4, main rate', 'pct'], ['self.1', 'Class 4, rate above the limit', 'pct']]);

    /* ---------- United States ---------- */
    const seven = P.us.rates.slice(0, 6).map((r) => `${r}% band up to`);
    add('us', 'Tax', 'tax-year', 'Federal tax, for each year', IRS + 'newsroom', [11, 12, 1], [...Object.entries(WHO).flatMap(([k, n]) => [...tops(`years.{y}.income.${k}`, seven.map((b) => `${n}: ${b}`)), [`years.{y}.deduction.${k}`, `${n}: standard deduction`, 'money'], [`years.{y}.gains.${k}.0`, `${n}: 0% on long-term profit up to`, 'money'], [`years.{y}.gains.${k}.1`, `${n}: 15% on long-term profit up to`, 'money']])], { how: 'watch', years: 'us.years', whole: 1, ask: 'The IRS publishes these in one document each autumn. From October we look for it every working day.' });
    add('us', 'Tax', 'rates', 'Federal tax rates', IRS + 'filing/federal-income-tax-rates-and-brackets', [11], [...P.us.rates.map((_, i) => [`rates.${i}`, `Band ${i + 1}: tax rate`, 'pct']), ['gainRates.0', 'Long-term profit: middle rate', 'pct'], ['gainRates.1', 'Long-term profit: high rate', 'pct']]);
    add('us', 'Tax', 'rules', 'Investment tax, Social Security and Medicare', IRS + 'taxtopics/tc751', [1], [['niit.rate', 'Extra tax on investments', 'pct'], ...Object.entries(WHO).map(([k, n]) => [`niit.${k}`, `Extra tax starts above, ${n}`, 'money']), ['lossLimit', 'Loss that reduces other income', 'money'], ['fica.ss', 'Social Security', 'pct'], ['fica.medicare', 'Medicare', 'pct'], ['fica.extra', 'Medicare, high pay', 'pct']], { how: 'watch' });
    add('us', 'Tax', 'business', 'Business income deduction', IRS + 'newsroom/qualified-business-income-deduction', [1], [['qbi', 'Part of the profit', 'pct']]);
    add('us', 'Pay and retirement', 'wage', 'Social Security wage limit', IRS + 'taxtopics/tc751', [], [['wageBase.{y}', 'Pay that counts', 'money']], { how: 'auto', years: 'us.wageBase' });
    add('us', 'Pay and retirement', 'limits', '401(k) and IRA limits', IRS + 'retirement-plans', [], [['years.{y}.k401', '401(k)', 'money'], ['years.{y}.k401at50', '401(k), extra from age 50', 'money'], ['years.{y}.k401at60', '401(k), extra at 60 to 63', 'money'], ['years.{y}.total', '401(k) with the employer’s part', 'money'], ['years.{y}.ira', 'IRA', 'money'], ['years.{y}.iraAt50', 'IRA, extra from age 50', 'money']], { how: 'auto', years: 'us.years' });
    add('us', 'Pay and retirement', 'roth', 'Roth IRA income limits', IRS + 'retirement-plans/amount-of-roth-ira-contributions-that-you-can-make-for-' + new Date().getFullYear(), [11], ['single', 'joint'].flatMap((k) => [[`years.{y}.roth.${k}.0`, `${WHO[k]}: limit starts to shrink at`, 'money'], [`years.{y}.roth.${k}.1`, `${WHO[k]}: nothing allowed from`, 'money']]), { years: 'us.years', after: 1 });
    const S = Object.entries(P.us.states);
    add('us', 'States', 'state-tax', 'State income tax', 'https://taxfoundation.org/data/all/state/state-income-tax-rates/', [1, 7], S.filter(([, s]) => s.single.length > 1 || s.single[0][1]).flatMap(([k, s]) => Object.entries(WHO).flatMap(([f, n], i) => [[`states.${k}.${f}`, `${s.n}, ${n}`, 'bands', { max: 15 }], ...(Array.isArray(s.off) && !/^(ct|sc|ut|wi)$/.test(s.rule) ? [[`states.${k}.off.${i}`, `${s.n}, ${n}: deduction`, 'money']] : []), ...(Array.isArray(s.credit) ? [[`states.${k}.credit.${i}`, `${s.n}, ${n}: credit`, 'money']] : [])])), { whole: 1, ask: 'Enter a new rate on the day it starts, or pick its start date when you save.' });
    add('us', 'States', 'state-pay', 'State insurance taken from pay', 'https://edd.ca.gov/en/payroll_taxes/rates_and_withholding/', [1, 12], Object.keys(P.us.insure).map((k) => [`insure.${k}.{y}`, P.us.states[k].n, 'pay', { opt: 1 }]), { years: 'us.years', after: 1, whole: 1, ask: 'The official page is California’s. For another state, search its name with “employee paid leave rate”.' });

    /* ---------- Canada ---------- */
    const prov = P.ca.names, lastCa = Object.keys(P.ca.pay).at(-1);
    add('ca', 'Tax and savings', 'tax-year', 'Federal tax, TFSA and RRSP, for each year', CRA + '.html', [11], [...[0, 1, 2, 3].map((i) => [`income.{y}.${i}.0`, `Tax band ${i + 1}: income up to`, 'money']), ...[0, 1, 2, 3, 4].map((i) => [`income.{y}.${i}.1`, `Tax band ${i + 1}: rate`, 'pct']), ['tfsa.{y}', 'TFSA yearly limit', 'money'], ['rrsp.{y}', 'RRSP yearly limit', 'money']], { years: 'ca.tfsa', whole: 1 });
    add('ca', 'Tax and savings', 'rules', 'Savings and profit rules', CRA + '.html', [1], [['rrspShare', 'RRSP, part of income', 'pct'], ['fhsa.year', 'FHSA yearly limit', 'money'], ['fhsa.life', 'FHSA lifetime limit', 'money'], ['fhsa.years', 'FHSA years', 'num'], ['inclusion', 'Taxed part of a profit', 'pct']]);
    add('ca', 'Pay', 'pay-year', 'CPP, EI and tax-free amount, for each year', T4127, [12], [['pay.{y}.free.0', 'Tax-free amount', 'money'], ['pay.{y}.free.1', 'Tax-free amount, high income', 'money'], ['pay.{y}.job', 'Employment amount', 'money'], ['pay.{y}.cpp.0', 'CPP rate', 'pct'], ['pay.{y}.cpp.1', 'CPP first limit', 'money'], ['pay.{y}.cpp.2', 'CPP second limit', 'money'], ['pay.{y}.ei.0', 'EI rate', 'pct'], ['pay.{y}.ei.1', 'EI limit', 'money'], ['pay.{y}.qpp', 'Quebec: QPP rate', 'pct'], ['pay.{y}.eiQc', 'Quebec: EI rate', 'pct'], ['pay.{y}.qpip.0', 'Quebec: parental insurance rate', 'pct'], ['pay.{y}.qpip.1', 'Quebec: parental insurance limit', 'money'], ['pay.{y}.surtax.0', 'Ontario surtax, first limit', 'money'], ['pay.{y}.surtax.1', 'Ontario surtax, second limit', 'money'], ['pay.{y}.cut', 'Ontario tax reduction', 'money']], { years: 'ca.pay' });
    add('ca', 'Pay', 'provinces', 'Income tax in each province, for each year', T4127, [7, 12], Object.keys(P.ca.pay[lastCa].prov).flatMap((k) => [...(k === 'yt' ? [] : [[`pay.{y}.prov.${k}.free`, `${prov[k]}: tax-free amount`, 'money']]), [`pay.{y}.prov.${k}.bands`, `${prov[k]}: tax bands`, 'bands', { max: 30 }]]), { years: 'ca.pay', whole: 1 });
    add('ca', 'Pay', 'cpp-rule', 'CPP rules', CRA + '.html', [1], [['cppRule.free', 'Pay without CPP', 'money'], ['cppRule.second', 'Rate on the second part', 'pct']]);
    add('ca', 'Pay', 'ei-pay', 'EI payments', 'https://www.canada.ca/en/services/benefits/ei/ei-regular-benefit/benefit-amount.html', [1], [['eiPay.share', 'Part of pay', 'pct'], ['eiPay.long', 'Part of pay, longer parental leave', 'pct']]);
    add('ca', 'Tax and savings', 'resp', 'RESP grant', 'https://www.canada.ca/en/services/benefits/education/education-savings/estimating-amounts.html', [1], [['resp.share', 'Grant, part of what you put in', 'pct'], ['resp.year', 'Grant for a year', 'money'], ['resp.life', 'Grant in total', 'money'], ['resp.most', 'You can put in, in total', 'money'], ['resp.low', 'Extra 20%: family income up to', 'money'], ['resp.high', 'Extra 10%: family income up to', 'money']]);
    add('ca', 'Home', 'land', 'Land transfer tax', 'https://www.ontario.ca/document/land-transfer-tax', [1, 4], [...Object.keys(P.ca.land).map((k) => [`land.${k}`, PLACE[k] || prov[k], 'bands']), ['first.on', 'First home saving, Ontario', 'money'], ['first.toronto', 'First home saving, Toronto', 'money'], ['first.bc', 'First home saving, British Columbia', 'money'], ['first.bcFrom', 'British Columbia: first home saving shrinks above', 'money'], ['first.bcTo', 'British Columbia: first home saving ends at', 'money'], ['first.newFrom', 'British Columbia: new home saving shrinks above', 'money'], ['first.newTo', 'British Columbia: new home saving ends at', 'money']], { whole: 1 });
    add('ca', 'Home', 'mortgage', 'Mortgage rules', 'https://www.cmhc-schl.gc.ca/', [1, 7], [['stress.floor', 'Test rate, at least', 'pct'], ['stress.add', 'Test rate, added to yours', 'pct'], ['down.first', 'Least down payment, first part of the price', 'pct'], ['down.low', 'First part of the price, up to', 'money'], ['down.next', 'Least down payment, part above that', 'pct'], ['down.high', 'Full down payment from this price', 'money'], ['down.full', 'Full down payment, no insurance', 'pct'], ['down.years', 'Longest insured mortgage, years', 'num'], ['down.long', 'Extra insurance for more than 25 years', 'pct'], ...P.ca.premium.flatMap(([t], i) => (i ? [[`premium.${i}.1`, `Insurance for a loan up to ${t}% of the price`, 'pct']] : []))]);
    add('ca', 'Shopping and family', 'sales', 'GST, HST and PST', CRA + '/services/tax/businesses/topics/gst-hst-businesses/charge-collect-which-rate.html', [1, 4, 7], Object.keys(P.ca.sales).map((k) => [`sales.${k}`, prov[k], 'pct']), { whole: 1 });
    add('ca', 'Shopping and family', 'child', 'Canada Child Benefit', CRA + '/services/child-family-benefits/canada-child-benefit/how-much.html', [7], [['child.under', 'Child under 6, per year', 'money'], ['child.over', 'Child 6 to 17, per year', 'money'], ['child.from', 'First income limit', 'money'], ['child.to', 'Second income limit', 'money']]);

    /* ---------- Australia ---------- */
    add('au', 'Tax', 'income', 'Income tax', ATO + 'tax-rates-and-codes/tax-rates-australian-residents', [5, 7], [...P.au.income.slice(0, -1).map((_, i) => [`income.${i}.0`, `Band ${i + 1}: income up to`, 'money']), ...P.au.income.map((_, i) => [`income.${i}.1`, `Band ${i + 1}: rate`, 'pct', { max: 60 }]), ['medicare', 'Medicare levy', 'pct'], ['medicareFrom', 'Medicare levy starts above', 'money'], ['medicareStep', 'Medicare levy, part of income above that', 'pct'], ['offset.max', 'Low income offset', 'money'], ['offset.from', 'Offset shrinks above', 'money'], ['offset.mid', 'Offset, second step', 'money'], ['nextLow', 'Lowest rate from 1 July 2027', 'pct']], { label: { year: 'auyear' } });
    add('au', 'Tax', 'gains', 'Profit and company tax', ATO + 'individuals-and-families/investments-and-assets/capital-gains-tax', [5, 7], [['discount', 'Part of a long-term profit without tax', 'pct'], ['minTax', 'Lowest tax on profit from July 2027', 'pct'], ['company.30', 'Company tax, large companies', 'pct'], ['company.25', 'Company tax, small companies', 'pct'], ['gst', 'GST', 'pct']]);
    add('au', 'Super and pay', 'super', 'Super', ATO + 'tax-rates-and-codes/key-superannuation-rates-and-thresholds', [2, 7], [['sg', 'Employer super', 'pct'], ['cap', 'Yearly limit before tax', 'money'], ['afterTaxCap', 'Yearly limit after tax', 'money'], ['superTax', 'Tax when money goes in', 'pct']], { label: { year: 'auyear' } });
    add('au', 'Super and pay', 'help', 'Study loans (HELP)', ATO + 'tax-rates-and-codes/study-and-training-support-loans-rates-and-repayment-thresholds', [6, 7], [['help.from', 'Pay back above', 'money'], ['help.mid', 'Second limit', 'money'], ['help.top', 'Third limit', 'money'], ['helpRate.0', 'Rate, first part', 'pct'], ['helpRate.1', 'Rate, second part', 'pct'], ['helpRate.2', 'Most of your pay', 'pct']]);
    add('au', 'Super and pay', 'help-grow', 'Study loan indexation', ATO + 'tax-rates-and-codes/study-and-training-loan-indexation-rates', [6], [['helpGrow', 'Added on 1 June', 'pct']]);
    add('au', 'Tax', 'small', 'Small business tax offset', ATO + 'individuals-and-families/income-deductions-offsets-and-records/tax-offsets/small-business-income-tax-offset', [7], [['small.share', 'Part of the tax', 'pct'], ['small.max', 'Highest', 'money']]);
    add('au', 'Super and pay', 'leave', 'Redundancy tax-free limit', ATO + 'tax-rates-and-codes/key-superannuation-rates-and-thresholds/employment-termination-payments', [7], [['leave.base', 'Base amount', 'money'], ['leave.year', 'For each year', 'money']]);
    add('au', 'Home', 'duty', 'Stamp duty', 'https://www.revenue.nsw.gov.au/taxes-duties-levies-royalties/transfer-duty', [7], [...Object.keys(P.au.duty).map((k) => [`duty.${k}`, STATES[k], 'bands']), ...['nsw', 'vic', 'qld', 'wa'].flatMap((k) => [[`first.${k}.0`, `${STATES[k]}: first home, full saving up to`, 'money'], [`first.${k}.1`, `${STATES[k]}: first home, saving ends at`, 'money']]), ['first.qldOff', 'Queensland: most a first home buyer saves', 'money'], ['first.waRate', 'Western Australia: rate between the two limits', 'pct']], { whole: 1, ask: 'The official page is for New South Wales, which changes its limits every July. Search the other states by name.' });
    add('au', 'Home', 'buffer', 'Home loan test', 'https://www.apra.gov.au/', [7], [['buffer', 'Added to your rate', 'pct']]);

    /* ---------- limits that calculators, questions and notes name in their words ---------- */
    add('in', 'Savings', 'nps', 'NPS, taking the money out', 'https://www.pfrda.org.in/', [4], [['rule.npsKeep', 'Part that must buy a pension', 'pct'], ['rule.npsAll', 'All as cash up to', 'money'], ['rule.npsMid', 'The rule starts above', 'money'], ['rule.npsGov', 'Government employees, part for a pension', 'pct']]);
    add('in', 'Savings', 'ssy-limits', 'Sukanya Samriddhi limits', 'https://www.nsiindia.gov.in/', [1, 4], [['rule.ssyLow', 'Least for a year', 'money'], ['rule.ssyHigh', 'Most for a year', 'money']]);
    add('in', 'Savings', 'apy', 'Atal Pension Yojana', 'https://www.pfrda.org.in/', [4], [['rule.apyLow', 'Lowest pension, each month', 'money'], ['rule.apyHigh', 'Highest pension, each month', 'money']]);
    add('in', 'Trading charges', 'margin', 'Margin on shares', 'https://www.sebi.gov.in/', [4], [['rule.margin', 'Least part you must pay', 'pct']]);
    add('in', 'Savings', 'insured', 'Bank deposit insurance', 'https://www.dicgc.org.in/', [4], [['rule.insured', 'For each person in each bank', 'money']]);
    add('in', 'Tax', 'limits', 'Other tax limits', TAX, [2, 4], [['rule.rentPan', 'Owner’s PAN needed for yearly rent above', 'money'], ['rule.bond', '54EC bonds after a property sale', 'money'], ['rule.late', 'Interest on late tax, each month', 'pct']]);
    add('in', 'Tax', 'gst-start', 'When GST registration starts', 'https://www.gst.gov.in/', [4, 10], [['rule.gstFrom', 'Services, sales above', 'money'], ['rule.gstLow', 'Services in some states, above', 'money']]);
    add('us', 'Pay and retirement', 'self', 'Working for yourself', IRS + 'businesses/small-businesses-self-employed/self-employment-tax-social-security-and-medicare-taxes', [1], [['selfFrom', 'Tax starts at a profit of', 'money'], ['qbiWidth.one', 'Business deduction ends after another, one person', 'money'], ['qbiWidth.joint', 'Business deduction ends after another, married', 'money'], ['rule.seBase', 'Part of the profit that is taxed', 'pct'], ['rule.estimated', 'Pay every quarter if you will owe', 'money']]);
    add('us', 'Pay and retirement', 'early', 'Taking retirement and college money', IRS + 'taxtopics/tc558', [1], [['rule.early', 'Extra tax if you take it early', 'pct'], ['rule.ssTax', 'Social Security that can be taxed', 'pct'], ['rule.aid529', '529 plan counted for college aid', 'pct', { max: 20 }]], { ask: 'The part of a 529 plan is on studentaid.gov, and the taxed part of Social Security on ssa.gov.' });
    add('us', 'Tax', 'home-profit', 'Profit on your home', IRS + 'taxtopics/tc701', [1], [['rule.homeOne', 'Without tax, one person', 'money'], ['rule.homeTwo', 'Without tax, a couple', 'money']]);
    add('us', 'Tax', 'remit', 'Tax on cash sent abroad', IRS + 'newsroom', [1], [['rule.remit', 'Part of the amount', 'pct']]);
    add('us', 'Home', 'pmi', 'When mortgage insurance ends', 'https://www.consumerfinance.gov/ask-cfpb/when-can-i-remove-private-mortgage-insurance-pmi-from-my-loan-en-202/', [1], [['rule.pmiAsk', 'You can ask when you owe', 'pct'], ['rule.pmiEnd', 'It must end when you owe', 'pct']]);
    add('us', 'Pay and retirement', 'missed', 'Missed required withdrawal', IRS + 'retirement-plans/plan-participant-employee/retirement-topics-required-minimum-distributions-rmds', [1], [['rule.missed', 'Penalty', 'pct']]);
    add('us', 'Investing', 'sipc', 'Cover if a broker fails', 'https://www.sipc.org/for-investors/what-sipc-protects', [1], [['rule.sipc', 'For each customer', 'money']]);
    add('uk', 'Tax on pay', 'side', 'Side income and payments on account', G + 'guidance/tax-free-allowances-on-property-and-trading-income', [4], [['rule.trade', 'Trading allowance', 'money'], ['rule.onAccount', 'Pay in advance if the bill is above', 'money']]);
    add('uk', 'Home', 'abroad', 'Home buyers who live abroad', G + 'guidance/rates-for-non-uk-residents-stamp-duty-land-tax', [4, 12], [['home.moreFrom', 'Second home: extra tax from a price of', 'money'], ['rule.abroad', 'Added to each rate', 'pct']]);
    add('uk', 'Family', 'charity', 'Inheritance Tax with a gift to charity', G + 'inheritance-tax/giving-to-charity-in-your-will', [4], [['rule.charity', 'Lower rate', 'pct']]);
    add('uk', 'Investing and saving', 'levy', 'Extra levy on large share trades', 'https://www.thetakeoverpanel.org.uk/', [4], [['rule.levyFrom', 'Trades above', 'money']]);
    add('uk', 'Investing and saving', 'bond-limits', 'Premium Bonds limits', 'https://www.nsandi.com/products/premium-bonds', [4], [['rule.bondLeast', 'Least', 'money'], ['rule.bondMost', 'Most', 'money']]);
    add('ca', 'Tax and savings', 'gst-start', 'When GST/HST registration starts', CRA + '/services/tax/businesses/topics/gst-hst-businesses/when-register-charge.html', [1], [['rule.gstFrom', 'Sales above', 'money']]);
    add('ca', 'Tax and savings', 'over', 'Too much in a TFSA or RRSP', CRA + '/services/tax/individuals/topics/tax-free-savings-account.html', [1], [['rule.over', 'Tax for each month', 'pct']]);
    add('ca', 'Tax and savings', 'rrif', 'RRIF, the least you must take out', CRA + '/services/tax/businesses/topics/completing-slips-summaries/t4rsp-t4rif-information-returns/payments/chart-prescribed-factors.html', [1], P.ca.rrif.map((_, i) => [`rrif.${i}`, `Age ${71 + i}${i === 24 ? ' and over' : ''}`, 'pct']));
    add('ca', 'Shopping and family', 'loan-limits', 'Highest loan rate and large transfers', 'https://www.canada.ca/en/financial-consumer-agency.html', [1], [['rule.apr', 'Highest yearly rate on a loan', 'pct'], ['rule.report', 'Transfers are reported from', 'money']], { ask: 'Large transfers are explained on fintrac-canafe.canada.ca.' });
    add('ca', 'Home', 'income-part', 'How much a bank lends', 'https://www.canada.ca/en/financial-consumer-agency/services/mortgages/preapproval-qualify-mortgage.html', [1], [['rule.house', 'Home costs, highest part of income', 'pct'], ['rule.debts', 'All debts, highest part of income', 'pct']]);
    add('ca', 'Pay', 'cpp-age', 'CPP before or after 65', 'https://www.canada.ca/en/services/benefits/publicpensions/cpp.html', [1], [['rule.cppEarly', 'At 60, less by', 'pct'], ['rule.cppLate', 'At 70, more by', 'pct']]);
    add('ca', 'Pay', 'vacation', 'Vacation pay', 'https://www.canada.ca/en/services/jobs/workplace/federal-labour-standards/vacations-holidays.html', [1], [['rule.vacation', 'Least, part of pay', 'pct']]);
    add('au', 'Tax', 'gst-start', 'When GST registration starts', ATO + 'businesses-and-organisations/gst-excise-and-indirect-taxes/gst/registering-for-gst', [7], [['rule.gstFrom', 'Sales from', 'money']]);
    add('au', 'Super and pay', 'super-words', 'Super, tax and smallest yearly pension', ATO + 'tax-rates-and-codes/key-superannuation-rates-and-thresholds', [7], [['rule.superIn', 'Tax on money going in', 'pct'], ['rule.superHigh', 'Taxed more when income is above', 'money'], ['rule.drawYoung', 'Least to take out, under 65', 'pct'], ['rule.draw65', 'Least to take out, 65 to 74', 'pct']]);
    add('au', 'Super and pay', 'casual', 'Casual workers', 'https://www.fairwork.gov.au/pay-and-wages/minimum-wages', [7], [['rule.casual', 'Extra pay', 'pct']]);
    add('au', 'Investing', 'first-buy', 'First purchase of a company on the ASX', 'https://www.asx.com.au/', [7], [['rule.firstBuy', 'At least', 'money']]);
    add('au', 'Investing', 'listed', 'Debt on a credit report', 'https://moneysmart.gov.au/managing-debt/credit-scores-and-credit-reports', [7], [['rule.listed', 'Can be listed from', 'money']]);

    /* ---------- lists that update by themselves ---------- */
    const L = P.live, days = (L.ukHolidays || []).at(-1);
    add('uk', 'Family and work', 'bank-holidays', 'Bank holidays', G + 'bank-holidays', [], [], { how: 'auto', shown: days ? 'Listed up to ' + days[0] : 'none', t: ['holidays'] });
    add('us', 'Tax', 'fx', 'Exchange rates for every country', 'https://www.ecb.europa.eu/stats/eurofxref/', [], [], { how: 'auto', shown: L.fx ? 'From ' + L.fx.day : 'none', t: ['transfer'] });

    /* ---------- parts of formulas ---------- */
    const code = (c, s, id, n, page, due, ask) => add(c, s, id, n, page, due, [], { how: 'code', ask });
    add('in', 'Tax', 'formulas', 'HRA, gratuity and leave rules', TAX, [2, 4], [['hra.less', 'HRA: part of basic pay taken off the rent', 'pct'], ['hra.big', 'HRA: part of basic pay, big cities', 'pct'], ['hra.other', 'HRA: part of basic pay, other cities', 'pct'], ['grat.days', 'Gratuity: days of pay for each year', 'num'], ['grat.month', 'Gratuity: working days in a month', 'num'], ['grat.plain', 'Gratuity outside the Act: days in a month', 'num'], ['leaveRule.months', 'Leave pay: most months without tax', 'num'], ['leaveRule.days', 'Leave pay: most days for each year', 'num']], { ask: 'Did a labour code or the Budget change these rules? The list of big cities for HRA is in the words of the calculator.' });
    code('in', 'Savings', 'apy-table', 'Atal Pension payments by age', 'https://www.npscra.nsdl.co.in/scheme-details.php', [4], 'The monthly payment for each age from 18 to 40 and each pension from ₹1,000 to ₹5,000. It has not changed since the scheme began.');
    add('in', 'Tax', 'gst-list', 'GST rates to choose from', 'https://www.cbic.gov.in/', [4, 10], [['gstRates.list.0', 'Lower rate', 'pct'], ['gstRates.list.1', 'Standard rate', 'pct'], ['gstRates.list.2', 'Highest rate', 'pct'], ['gstRates.gold', 'Gold and silver', 'pct']]);
    add('uk', 'Family and work', 'formulas', 'Redundancy and maternity weeks', G + 'redundancy-your-rights/statutory-redundancy-pay', [4], [['leave.old', 'Redundancy: older rate from age', 'num'], ['leave.mid', 'Redundancy: middle rate from age', 'num'], ['leave.weeks.0', 'Weeks of pay for each year, older', 'num'], ['leave.weeks.1', 'Weeks of pay for each year, middle', 'num'], ['leave.weeks.2', 'Weeks of pay for each year, younger', 'num'], ['baby.high', 'Maternity: weeks at the higher rate', 'num'], ['baby.weeks', 'Maternity: weeks in total', 'num']]);
    const three = (k, n, l, t = 'money', o) => ['single', 'joint', 'head'].map((w, i) => [`special.${k}.${i}`, `${n}, ${WHO[w]}: ${l}`, t, o]);
    add('us', 'States', 'state-rules', 'Special rules in some states', 'https://taxfoundation.org/data/all/state/state-income-tax-rates/', [1, 7], [
      ...three('al.most', 'Alabama', 'most taken off'), ['special.al.from', 'Alabama: shrinks above', 'money'], ['special.al.each', 'Alabama: for every', 'money'], ...three('al.step', 'Alabama', 'shrinks by'),
      ['special.ar.from', 'Arkansas: other bands above', 'money'], ['special.ar.low', 'Arkansas: first band of those, up to', 'money'], ['special.ar.rate', 'Arkansas: first rate of those', 'pct'], ['special.ca.from', 'California: extra tax above', 'money'], ['special.ca.rate', 'California: extra tax', 'pct'], ...three('ct.most', 'Connecticut', 'exemption'),
      ['special.mo.most', 'Missouri: most federal tax taken off, one person', 'money'], ['special.mo.share', 'Missouri: part of the federal tax, by income', 'bands', { max: 100 }],
      ...[0, 1, 2].flatMap((i) => [[`special.oh.to.${i}`, `Ohio: exemption ${i + 1}, income up to`, 'money'], [`special.oh.off.${i}`, `Ohio: exemption ${i + 1}`, 'money']]), ['special.oh.free', 'Ohio: no tax up to', 'money'], ['special.oh.base', 'Ohio: fixed part of the tax', 'money'],
      ['special.or.most', 'Oregon: most federal tax taken off', 'money'], ['special.or.from', 'Oregon: shrinks above', 'money'], ['special.or.width', 'Oregon: gone after another', 'money'], ['special.or.credit', 'Oregon: credit for a person', 'money'], ['special.or.creditTo', 'Oregon: credit up to an income of', 'money'],
      ['special.ri.from', 'Rhode Island: deduction shrinks above', 'money'], ['special.ri.width', 'Rhode Island: gone after another', 'money'], ...three('sc.most', 'South Carolina', 'deduction'), ...three('sc.from', 'South Carolina', 'shrinks above'), ...three('sc.width', 'South Carolina', 'gone after another'),
      ['special.ut.share', 'Utah: credit, part of the deduction', 'pct'], ...three('ut.from', 'Utah', 'credit shrinks above'), ['special.ut.fall', 'Utah: credit shrinks by', 'pct'],
      ...three('wi.most', 'Wisconsin', 'deduction'), ...three('wi.from', 'Wisconsin', 'shrinks above'), ...three('wi.fall', 'Wisconsin', 'shrinks by', 'pct'), ['special.wi.person', 'Wisconsin: for each person', 'money']], { ask: 'Search the name of a state with “income tax” to find its own page.' });
    code('us', 'States', 'state-notes', 'Facts on the state paycheck pages', 'https://taxfoundation.org/data/all/state/sales-tax-rates/', [1, 7], 'Tax agreements between states, the sales tax in South Dakota (4.2%, then 4.5% from 1 July 2027), Florida (6%), Tennessee (7%) and Wyoming (4%), and which states have no income tax.');
    code('us', 'Pay and retirement', 'ages', 'Social Security ages and yearly withdrawals', 'https://www.ssa.gov/', [1], 'What each starting age pays, and the IRS life table for people over 72.');
    const kids = ['1 child', '2 children', '3 children', '4 or more children'];
    add('ca', 'Pay', 'formulas', 'Ontario, Quebec, British Columbia and Manitoba extras', T4127, [1, 7], [['extra.on.surtax.0', 'Ontario surtax, first part', 'pct'], ['extra.on.surtax.1', 'Ontario surtax, second part', 'pct'], ...[0, 1, 2, 3, 4].flatMap((i) => [[`extra.on.health.from.${i}`, `Ontario health premium ${i + 1}: income above`, 'money'], [`extra.on.health.rate.${i}`, `Ontario health premium ${i + 1}: rate`, 'pct'], [`extra.on.health.most.${i}`, `Ontario health premium ${i + 1}: at most`, 'money']]),
      ['extra.qc.cut', 'Quebec: taken off the federal tax', 'pct'], ['extra.qc.work', 'Quebec: deduction for workers, at most', 'money'], ['extra.qc.workShare', 'Quebec: deduction for workers, part of pay', 'pct'], ['extra.qc.own', 'Quebec: parental insurance when self-employed, times', 'num'], ['extra.bc.cut', 'British Columbia: tax reduction', 'money'], ['extra.bc.from', 'British Columbia: reduction shrinks above', 'money'], ['extra.bc.fall', 'British Columbia: reduction shrinks by', 'pct'], ['extra.mb.from', 'Manitoba: tax-free amount shrinks above', 'money'], ['extra.mb.width', 'Manitoba: gone after another', 'money'], ['cppRule.more', 'CPP: part that is taken off income', 'pct']]);
    add('ca', 'Shopping and family', 'child-fall', 'How the Canada Child Benefit falls', CRA + '/services/child-family-benefits/canada-child-benefit/how-much.html', [7], kids.flatMap((k, i) => [[`child.low.${i}`, `${k}: after the first limit`, 'pct'], [`child.high.${i}`, `${k}: after the second limit`, 'pct']]));
    add('ca', 'Home', 'deed', 'Fixed fees when a home is registered', 'https://www.alberta.ca/land-titles', [1], [['deed.ab', 'Alberta', 'money'], ['deed.nl', 'Newfoundland and Labrador', 'money']]);
    add('au', 'Home', 'formulas', 'Small duty rules', 'https://treasury.nt.gov.au/', [7], [['dutyRule.nt.formula', 'Northern Territory: formula up to', 'money'], ['dutyRule.nt.a', 'Northern Territory: formula, first number', 'num'], ['dutyRule.nt.b', 'Northern Territory: formula, second number', 'num'], ['dutyRule.nt.rates', 'Northern Territory: rate on the whole price', 'bands'], ['dutyRule.vic.from', 'Victoria: one rate above', 'money'], ['dutyRule.vic.to', 'Victoria: one rate up to', 'money'], ['dutyRule.vic.rate', 'Victoria: that rate', 'pct'], ['dutyRule.vic.base', 'Victoria: fixed part above that', 'money'], ['dutyRule.vic.home', 'Victoria: own home rates up to', 'money'], ['dutyRule.tas.least', 'Tasmania: least duty', 'money'], ['dutyRule.tas.less', 'Tasmania: taken off', 'money'], ['dutyRule.act.from', 'ACT: one rate above', 'money'], ['dutyRule.act.rate', 'ACT: that rate', 'pct']]);
    add('au', 'Tax', 'offset', 'Small tax cut for low incomes', ATO + 'individuals-and-families/income-deductions-offsets-and-records/tax-offsets/low-income-tax-offset', [7], [['offset.fall.0', 'Shrinks by, first part', 'pct'], ['offset.fall.1', 'Shrinks by, second part', 'pct']]);
    add('au', 'Super and pay', 'redundancy', 'Redundancy pay, weeks', 'https://www.fairwork.gov.au/ending-employment/redundancy', [7], P.au.leave.weeks.map((_, i) => [`leave.weeks.${i}`, i < 9 ? `After ${i + 1} ${i ? 'years' : 'year'}` : 'After 10 years or more', 'num']));
    code('au', 'Tax', 'reform', 'New tax on profit from 1 July 2027', ATO, [6, 7], 'The rule for profit on shares changes on 1 July 2027. That calculator needs new maths.');

    // The "Good to know" notes under shared calculators, in content/local.js.
    code('us', 'Investing', 'notes', 'Notes under shared calculators', 'https://www.irs.gov/', [1], 'Wash sale rule (30 days).');
    code('uk', 'Investing', 'notes', 'Notes under shared calculators', G + 'capital-gains-tax', [4], 'The 30-day rule when you buy the same share again.');
    code('ca', 'Investing', 'notes', 'Notes under shared calculators', 'https://www.canada.ca/en/financial-consumer-agency/services/loans.html', [1], 'Superficial loss rule (30 days).');

    /* ---------- the Learn pages ---------- */
    for (const k of learn ? learn.checks : []) out.push({ c: k.c || 'in', s: k.name, id: 'learn-' + k.id, learn: k.id, n: k.name, page: k.page, due: k.months, how: 'hand', ask: k.ask, topics: k.topics, changed: k.changed, last: k.last, v: k.facts.filter((f) => !learn.facts[f].from).map((f) => { const x = learn.facts[f]; return { p: `facts.${f}.value`, n: x.name, k: ['inr', 'usd', 'gbp', 'cad', 'aud'].includes(x.kind) ? 'money' : x.kind, sign: x.kind === 'gbp' ? '£' : ['cad', 'aud'].includes(x.kind) ? '$' : x.kind !== 'usd' ? '₹' : k.c === 'us' ? '$' : 'US$', min: x.min, max: x.max }; }) });
    return out;
  }

  /* ---------- years ---------- */
  const yearsOf = (P, g) => (g.years ? Object.keys(get(P, g.years)).filter((y) => /^\d{4}$/.test(y)) : []);
  const at = (path, y) => path.replace('{y}', y);
  // The next tax year that has no numbers yet, once the first of its autumn check months has come.
  function newYear(P, g, today = new Date()) {
    if (!g.years || g.how === 'auto' || g.after) return null;
    const y = today.getUTCFullYear() + (today.getUTCMonth() + 1 >= Math.min(...g.due.filter((m) => m > 9), 13) ? 1 : 0);
    return +yearsOf(P, g).at(-1) < y ? String(y) : null;
  }
  // The value for a year. Some lists keep an older year's rule until a new one is entered.
  const value = (P, path, y) => { const v = get(P, y ? at(path, y) : path); if (v !== undefined || !y) return v; const l = Object.keys(get(P, path.split('.{y}')[0]) || {}).filter((k) => k < y).sort(); return l.length ? get(P, at(path, l.at(-1))) : undefined; };

  /* ---------- checking and showing ---------- */
  const num = (n, c) => n.toLocaleString(c === 'in' ? 'en-IN' : 'en-US', { maximumFractionDigits: 6 });
  const signOf = (v) => v.sign || SIGN[v.p.slice(0, 2)] || '₹';
  function text(v, x) {
    const c = v.p.startsWith('facts') ? (v.sign === '₹' ? 'in' : '') : v.p.slice(0, 2), m = (n) => signOf(v) + num(n, c);
    if (x == null) return 'none';
    if (v.k === 'pct') return num(x) + '%';
    if (v.k === 'money') return m(x);
    if (v.k === 'bands') return x.length === 1 ? x[0][1] + '% on everything' : x.map(([t, r]) => (t == null || t === Infinity ? `then ${r}%` : `${r}% to ${m(t)}`)).join(', ');
    if (v.k === 'pay') return x.map(([n, r, cap]) => `${n} ${r}%${cap === 'ss' ? ' to the Social Security limit' : cap ? ' to ' + m(cap) : ''}`).join(', ');
    if (v.k === 'days') return `${x.length} ${x.length === 1 ? 'day' : 'days'}`;
    return /-year$/.test(v.p.replace(/\.value$/, '')) && x > 2000 && x < 2101 ? String(x) : num(x, c);
  }
  // Returns why a new value cannot be right, or ''. The admin page and the save action both use it.
  function wrong(v, x, now) {
    const one = (n, k, old, lo, hi) => {
      if (typeof n !== 'number' || !Number.isFinite(n) || n < 0) return 'Type a plain number';
      if (lo != null && (n < lo || n > hi)) return `It must be from ${num(lo)} to ${num(hi)}`;
      if (hi != null && n > hi) return `It cannot be more than ${num(hi)}`;
      if (k === 'pct' && n > 100) return 'A percent cannot be more than 100';
      if (lo == null && old && k !== 'pct' && (n < old * 0.4 || n > old * 2.5)) return `This is very different from ${num(old)}. Look for a missing or an extra zero`;
      if (lo == null && old && k === 'pct' && (n > old * 5 + 1)) return `This is very different from ${num(old)}%. Look for a missing dot`;
      return '';
    };
    if (v.k === 'bands') {
      if (!Array.isArray(x) || !x.length || x.length > 15 || !x.every((r) => Array.isArray(r) && r.length === 2)) return 'Give each band a limit and a rate';
      if (!v.open && x.at(-1)[0] != null) return 'The last band has no limit';
      const t = x.filter((r) => r[0] != null).map((r) => r[0]);
      if (t.length !== (v.open ? x.length : x.length - 1) || t.some((n, i) => typeof n !== 'number' || !Number.isFinite(n) || n <= 0 || (i && n <= t[i - 1]))) return 'The limits must go from low to high';
      return x.map((r) => one(r[1], 'pct', null, 0, v.max || 25)).find(Boolean) || '';
    }
    if (v.k === 'pay') {
      if (!Array.isArray(x) || !x.length || x.length > 5) return 'Add what it is for, the percent and the limit';
      for (const r of x) if (!Array.isArray(r) || r.length !== 3 || !/^[a-z][a-z -]{2,50}$/.test(r[0]) || typeof r[1] !== 'number' || !(r[1] > 0 && r[1] < 3) || !(r[2] === 'ss' || (Number.isFinite(r[2]) && r[2] >= 0))) return 'Each line needs plain words, a percent below 3 and a limit';
      return '';
    }
    if (v.k === 'days') {
      const y = v.p.split('.')[1];
      if (!Array.isArray(x) || x.length < 8 || x.length > 25 || new Set(x.map((d) => d[0])).size !== x.length) return 'Give the whole list for the year, each date once';
      for (const [d, n] of x) { if (!/^\d{4}-\d\d-\d\d$/.test(d) || !d.startsWith(y) || Number.isNaN(+new Date(d)) || !/^\w[\w .,'’()/&-]{1,60}$/.test(n || '')) return `Each line must look like ${y}-01-26 Republic Day`; if (!(new Date(d).getUTCDay() % 6)) return `${d} is a Saturday or Sunday. List weekday holidays only`; }
      return '';
    }
    return one(x, v.k, typeof now === 'number' ? now : null, v.min, v.max ?? (v.k === 'pct' ? 100 : undefined));
  }

  /* ---------- dates ---------- */
  const today = (c) => new Date().toLocaleDateString('en-CA', { timeZone: ZONE[c] || 'Asia/Kolkata' });
  // When a group must be checked again: early in its next month after the last check. Each country has its own day, so the work is spread. The reminder comes on the same day.
  const DAY = { in: 2, us: 3, uk: 4, ca: 5, au: 6 };
  function nextCheck(g) {
    if (!g.due.length) return null;
    const last = g.last || '2026-12-23', [y, m] = last.split('-').map(Number);
    for (let i = 0; ; i++) { const d = new Date(Date.UTC(y, m - 1 + i, DAY[g.c] || 2)); if (g.due.includes(d.getUTCMonth() + 1) && d > new Date(last)) return d; }
  }
  // A watched page is read every day, so the owner is asked only if a tax year has begun and nothing was found.
  const isDue = (P, g, now = new Date()) => { const y = newYear(P, g, now); return g.how === 'watch' ? !!y && +y <= now.getUTCFullYear() : g.how !== 'auto' && (!!g.changed || !!y || (!!g.due.length && nextCheck(g) <= now)); };
  const LABEL = {
    quarter: (d) => `${['January to March', 'April to June', 'July to September', 'October to December'][Math.floor(d.getUTCMonth() / 3)]} ${d.getUTCFullYear()}`,
    pfyear: (d) => { const y = d.getUTCFullYear() - (d.getUTCMonth() ? 1 : 2); return `${y}-${String((y + 1) % 100).padStart(2, '0')}`; },
    auyear: (d) => { const y = d.getUTCFullYear() - (d.getUTCMonth() < 6 ? 1 : 0); return `${y}-${String((y + 1) % 100).padStart(2, '0')}`; },
  };

  // A bare small number, such as 3, is on every page. It proves nothing, so it is reported apart.
  const weak = (v, kind) => kind !== 'pct' && Math.abs(v) < 100 && Number.isInteger(+v);
  // Every single number of a group: a plain one, or the parts of a list of bands.
  function singles(P, g) {
    const out = [];
    const now = new Date().getUTCFullYear(), ys = yearsOf(P, g).filter((y) => +y >= now), years = ys.length ? ys : yearsOf(P, g).slice(-1);
    for (const x of g.v) for (const y of x.p.includes('{y}') ? years : ['']) {
      const v = value(P, x.p, y), at = x.p.replace('{y}', y), k = x.k === 'num' && x.sign ? 'money' : x.k;
      if (typeof v === 'number' && Number.isFinite(v)) out.push([at, v, k]);
      else if (k === 'bands') v?.forEach(([top, r], n) => { if (Number.isFinite(top)) out.push([`${at}.${n}.0`, top, 'money']); out.push([`${at}.${n}.1`, r, 'pct']); });
      else if (k === 'pay') v?.forEach(([, r, cap], n) => { out.push([`${at}.${n}.1`, r, 'pct']); if (Number.isFinite(cap)) out.push([`${at}.${n}.2`, cap, 'money']); });
    }
    return out;
  }
  // The numbers in one short word. When a rate changes, its old date no longer counts.
  const sign = (P, g) => { let h = 5381; for (const ch of JSON.stringify(singles(P, g))) h = (h * 33 + ch.charCodeAt(0)) >>> 0; return h.toString(36); };
  // The day GitHub last found every number of a group on the official page, or ''. `book` is content/seen.json.
  const found = (P, g, book) => (g.v.length && book?.[g.id]?.sign === sign(P, g) ? book[g.id].on : '');

  const api = { weak, singles, sign, found, COUNTRY, FILES, LABEL, numbers, groups, get, at, value, yearsOf, newYear, text, wrong, DAY, nextCheck, isDue, today };
  if (typeof module !== 'undefined') module.exports = api; else root.Values = api;
})(this);
