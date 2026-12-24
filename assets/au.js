/* Australia: tools, holidays, rates page and safety contacts. Rates are in world-calc.js. */
(function () {
  const W = window.World, R = W.WORLD.au, EE = window.EE, { CO, F, words, add, H } = EE, { money, perc, whole, pick, growth, RET } = H;
  const income = (d = 85000) => money('income', 'Your other taxable income', d, { zero: true });
  // The rules in this file end on 30 June 2027. After that the pages say so until the rates are updated.
  const old = new Date().toISOString().slice(0, 10) >= R.reform ? 'These are the rules up to 30 June 2027, which have now changed. ' : '';
  add([
    {
      id: 'super', cat: 'invest', name: 'Super', d: 'See what your super could be worth when you stop working.',
      icon: '<path d="M4 20V10l8-6 8 6v10z"/><path d="M12 9v7M9.500 13.500l2.500 2.500 2.500-2.500"/>',
      q: 'How much super will I have?',
      f: [money('salary', 'Your yearly salary, without super', 85000), whole('age', 'Your age', 35, { max: 99 }), whole('retire', 'Stop working at', 67, { max: 99 }), money('balance', 'Super you have now', 60000, { zero: true }), money('extra', 'Extra you add each year, before tax', 0, { zero: true }), perc('rate', 'Return per year, after fees and tax', 6, { zero: true, max: 50 }), perc('raise', 'Salary rises every year by', 2.5, { zero: true, max: 30 })],
      run(v) {
        if (v.age >= v.retire) return { err: 'The age you stop working has to be higher than your age.' };
        const s = W.superannuation(v), more = W.superannuation({ ...v, extra: v.extra + 1000 }).value - s.value;
        return { main: [`At ${v.retire} you could have`, s.value, 'inr'], rows: [['Your employer pays this year', Math.min(v.salary * R.sg / 100, R.cap), 'inr'], ['Goes in over the years, after tax', s.paid, 'inr'], ['Growth', s.value - s.paid - v.balance, 'inr']], say: `${more > 1 ? `Adding ${F.inr(1000)} more each year could give you about ${words(more)} extra. ` : ''}${s.capped ? `In some years you would go over the ${F.inr(R.cap)} yearly limit, so this counts only what fits. ` : ''}Prices will rise too, so this will buy less than it does today.`, chart: growth(s.points) };
      },
      about: `Super, short for superannuation, is money your employer puts away for your retirement, on top of your salary. Your employer must pay ${R.sg}%. For example, on an ${F.inr(80000)} salary that is ${F.inr(80000 * R.sg / 100)} a year.`,
      how: `Money going in is taxed at ${R.superTax}%. Employer money and your extra before-tax money together are limited to ${F.inr(R.cap)} for ${R.year}. The limit stays the same here, though it usually rises over time.`,
      watch: 'You usually cannot take super out until you are 60 and have stopped working. High fees can cost you a lot over the years, so compare your fund.',
      rel: ['salary-sacrifice', 'retirement', 'swp'],
    },
    {
      id: 'salary-sacrifice', cat: 'invest', name: 'Salary sacrifice', d: 'See the tax you save by adding to super.',
      icon: '<path d="M12 4v16M7 20h10M5 7h14"/><path d="M5 7l-2.500 6h5zM19 7l-2.500 6h5z"/>',
      q: 'If I put part of my pay into super, how much tax do I save?',
      f: [money('salary', 'Your yearly salary, without super', 85000), money('a', 'Put into super each year', 5000)],
      run(v) {
        if (v.a >= v.salary) return { err: 'The amount has to be smaller than your salary.' };
        const saved = W.auTax(v.salary) - W.auTax(v.salary - v.a), inn = v.a * R.superTax / 100, gain = saved - inn, room = Math.max(0, R.cap - Math.min(R.cap, v.salary * R.sg / 100));
        return { main: [gain >= 0 ? 'You are better off by' : 'You are worse off by', Math.abs(gain), 'inr'], tone: gain, rows: [['Income tax you save', saved, 'inr'], ['Tax when it goes into super', inn, 'inr'], ['Your take-home pay falls by', v.a - saved, 'inr'], ['Added to your super', v.a - inn, 'inr'], ['Room left this year', room, 'inr']], say: `${v.a > room ? `This is more than the ${F.inr(room)} you have left under the yearly limit. Going over it costs extra tax. ` : ''}Your pay falls by ${F.inr(v.a - saved)} a year, and ${F.inr(v.a - inn)} goes into your super.` };
      },
      about: `You can ask your employer to put part of your salary into super before tax. That money is taxed at ${R.superTax}% instead of your normal rate, which is ${R.income[2][1]}% for many people.`,
      how: `Income tax for ${R.year}, with the ${R.medicare}% Medicare levy. The yearly limit is ${F.inr(R.cap)}, and what your employer already pays counts towards it.`,
      watch: 'The money stays in super until you retire. If you earn more than about ' + F.inr(R.rule.superHigh) + ', super money is taxed more. Tax offsets for low incomes are not included.',
      rel: ['super', 'retirement', 'capital-gains'],
    },
    {
      id: 'capital-gains', cat: 'stocks', name: 'Capital gains tax', d: 'Check the tax on shares you sold at a profit.',
      icon: '<path d="M6 18L18 6"/><circle cx="7.500" cy="7.500" r="2.500"/><circle cx="16.500" cy="16.500" r="2.500"/>',
      q: 'I sold shares at a profit. How much tax do I pay?',
      f: [pick('term', 'You held them for', { long: 'More than 12 months', short: '12 months or less' }), money('buy', 'Total buy value', 10000), money('sell', 'Total sell value', 15000), income(), money('cost', 'Brokerage', 0, { zero: true })],
      run(v) {
        const t = W.auGains({ ...v, long: v.term === 'long' });
        if (t.gain <= 0) return { main: ['Tax', 0, 'inr'], rows: [['Loss', -t.gain, 'inr']], say: t.gain === 0 ? 'There is no profit, so there is no tax.' : `You made a loss of ${F.inr(-t.gain)}. You can take it off other gains now or in later years, but not off your salary.` };
        const o = W.auGains({ ...v, long: v.term !== 'long' }).total;
        return { main: ['Tax to pay', t.total, 'inr'], rows: [['Profit', t.gain, 'inr'], ...(t.off ? [['Left out, because you held over 12 months', t.off, 'inr']] : []), ['Taxed part', t.taxable, 'inr'], ['You keep', t.gain - t.total, 'inr']], say: old + (v.term === 'long' ? `Only half of your profit is taxed. Sold within 12 months, the tax would have been ${F.inr(o)}.` : `Held for more than 12 months, the tax would have been ${F.inr(o)}, which is ${F.inr(t.total - o)} less.`) };
      },
      about: 'When you sell shares at a profit, the profit is added to your income and taxed. If you held them for more than 12 months, only half of it is taxed. This is for sales up to 30 June 2027.',
      how: `The taxed part is added on top of your other income, with ${R.year} tax rates and the ${R.medicare}% Medicare levy. Tax offsets for low incomes are not included.`,
      watch: `The rules change on 1 July 2027. For growth after that date, the half-off rule is replaced by a discount for inflation, with a minimum tax of ${R.minTax}%. Growth before that date keeps the old rule, even if you sell later.`,
      rel: ['franking', 'reinvest', 'super'],
    },
    {
      id: 'franking', cat: 'stocks', name: 'Franking credits', d: 'See the tax already paid on your dividends.',
      icon: '<path d="M5 3h10l4 4v14H5z"/><path d="M9 14l2 2 4-5"/>',
      q: 'What is my dividend really worth with franking credits?',
      f: [money('dividend', 'Dividends you received', 1400), perc('franked', 'Franked part', 100, { zero: true, max: 100 }), income(), pick('company', 'Company’s tax rate', { 30: R.company[30] + '% (large companies)', 25: R.company[25] + '% (smaller companies)' })],
      run(v) {
        const t = W.franking({ ...v, company: +v.company });
        return { main: ['You keep, after tax', t.keep, 'inr'], rows: [['Franking credit', t.credit, 'inr2'], ['Counted as your income', t.taxable, 'inr2'], ['Tax on it', t.tax, 'inr2'], [t.due >= 0 ? 'Still to pay' : 'You get back', Math.abs(t.due), 'inr2']], say: t.due >= 0 ? `The company already paid ${F.inr(t.credit)} of tax for you, so you only owe ${F.inr(t.due)} more.` : `The company paid more tax than you owe, so you get ${F.inr(-t.due)} back.` };
      },
      about: 'Many Australian companies pay tax before they pay your dividend. A franking credit is the tax they already paid for you, so you are not taxed twice. For example, a fully franked $70 dividend comes with a $30 credit.',
      how: `Credit = dividend × franked part × company rate ÷ (100 − company rate). Your tax uses ${R.year} rates and the ${R.medicare}% Medicare levy.`,
      watch: 'You usually need to hold the shares for at least 45 days to use the credit, unless your credits for the year are small. The dividend statement shows the exact credit.',
      rel: ['reinvest', 'capital-gains', 'super'],
    },
  ], { super: ['extra', 'rate', 'raise'], 'capital-gains': ['cost'], franking: ['company'] });

  Object.assign(CO, {
    home: ['take-home', 'mortgage', 'affordability', 'stamp-duty', 'super', 'capital-gains', 'salary-sacrifice', 'franking', 'rent-or-buy', 'budget', 'card', 'pay-rate'],
    tries: ['100k including super', 'How do I find lost super?'],
    find: 'pay, stamp duty, home loan', terms: { redundancy: 'severance lost job fair work laid off', super: 'superannuation retirement employer', 'capital-gains': 'cgt ato discount', franking: 'imputation dividend tax', 'salary-sacrifice': 'concessional contribution', mortgage: 'home loan house repayment extra offset fortnightly', loan: 'car loan personal loan', 'take-home': 'income tax salary after tax net hecs help paye', 'stamp-duty': 'transfer duty property first home', gst: 'add remove 10', affordability: 'how much house can i afford how much can i borrow borrowing power house income', card: 'debt interest apr minimum payment', budget: '50 30 20 spending monthly', 'pay-rate': 'hourly wage annual salary convert', 'rent-or-buy': 'renting buying house', sip: 'savings regular invest', lumpsum: 'interest savings growth' },
    clock: { zone: 'Australia/Sydney', open: 600, close: 960, early: 850, name: 'Sydney time', source: 'the ASX trading calendar', check: 'the ASX website', also: 'The ASX stays open on some public holidays.' },
    holidays: W.comingHolidays('au'),
    rates: () => ({
      intro: `Rates for people who live in Australia, for the ${R.year} tax year. As of ${R.asOf}. ${old}`,
      tables: [
        ['Income tax', ['Income', 'Rate'], R.income.map(([top, r], i, a) => [top === Infinity ? `Over ${F.inr(a[i - 1][0])}` : `Up to ${F.inr(top)}`, r ? r + '%' : 'No tax'])],
        ['On your investments', ['What you earned', 'How it is taxed'], [['Shares held more than 12 months', `Half the profit is added to your income`], ['Shares held 12 months or less', 'The whole profit is added to your income'], ['Dividends', 'Added to your income, less franking credits']]],
        ['Super', ['What', 'Amount'], [['Employer must pay', R.sg + '% of your salary'], ['Yearly limit, before tax', F.inr(R.cap)], ['Yearly limit, after tax', F.inr(R.afterTaxCap)], ['Tax when money goes in', R.superTax + '%']]],
      ],
      after: `Most people also pay the ${R.medicare}% Medicare levy. ${Date.now() < new Date(R.reform) ? `From 1 July 2027 the rules for profit on shares change, and the lowest tax rate falls from ${R.income[1][1]}% to ${R.nextLow}%.` : ''}`, source: 'Based on figures published by the Australian Taxation Office (ATO).',
    }),
    scam: { look: 'Look up the person or firm on ASIC’s professional registers at moneysmart.gov.au before paying anything.', help: 'Call your bank straight away and ask it to stop the payment. Then report it at <strong>scamwatch.gov.au</strong> and <strong>cyber.gov.au</strong>. If they have your ID, call IDCARE on <strong>1800 595 160</strong>. The first few hours matter most.' },
  });
  EE.learnFor({
    account: 'You need a broker account to buy shares. Remember that your super is already invested for you, so check that first.', regulator: 'Look it up on ASIC’s registers at moneysmart.gov.au.', noun: 'ASIC register',
    extraTerms: [['Super', 'Money your employer puts away for your retirement, on top of your salary.', 'super'], ['Franking credit', 'Tax a company already paid on your dividend. You can take it off your own tax.', 'franking'], ['ASX', 'The Australian Securities Exchange, the main marketplace for shares in Australia.', 'holidays'], ['S&P/ASX 200', 'A scorecard for the market. It follows 200 of the largest companies on the ASX.', ''], ['Salary sacrifice', 'Putting part of your pay into super before income tax.', 'salary-sacrifice'], ['CHESS and HIN', 'The system that records who owns ASX shares. Your HIN is your personal owner number in it.', ''], ['Age Pension', 'Money from the government from age 67, if your income and savings are below a limit.', ''], ['APRA', 'The office that watches over banks, insurers and super funds.', ''], ['ASIC', 'The office that watches over companies and money advice. It has a list of people with a licence.', ''], ['AFCA', 'A free service that decides fights with banks, insurers and super funds.', ''], ['ATO', 'The Australian Taxation Office. It collects tax and looks after super rules.', ''], ['Award', 'The lowest pay and rules for your kind of job.', ''], ['Balance transfer', 'Moving card debt to a new card with a low rate for some months.', ''], ['Bond', 'Money you leave with a state office when you rent. You get it back if all is fine.', ''], ['BSB', 'Six numbers that show the bank and branch of an account.', ''], ['Bulk billing', 'The doctor sends the bill to Medicare, and you pay nothing.', ''], ['Cash rate', 'The rate of the Reserve Bank. Home loan rates often follow it.', ''], ['Census date', 'The last day to leave a university subject without paying for it.', ''], ['Centrelink', 'The part of Services Australia that pays pensions and other help.', ''], ['Comparison rate', 'A loan rate that includes most fees, so you can compare.', ''], ['CTP', 'Compulsory car insurance that pays for injured people, not for cars.', ''], ['Default', 'A debt of ' + F.inr(R.rule.listed) + ' or more that is over 60 days late and on your credit report.', ''], ['Division 293', 'Extra tax on super contributions for people with a very high income.', ''], ['Excess', 'The part of an insurance claim that you pay yourself.', ''], ['Family Tax Benefit', 'Money from the government for families with children.', ''], ['Financial counsellor', 'A free helper for people with money problems. Call 1800 007 007.', ''], ['HECS or HELP', 'A loan from the government for study. You pay it back through tax.', ''], ['LMI', 'Insurance you pay for when your deposit is small. It protects the bank.', ''], ['Medicare', 'The public health system that pays for hospitals and a part of doctor visits.', ''], ['Medicare levy surcharge', 'Extra tax for people with a higher income and no private hospital cover.', ''], ['myGov', 'The website where you reach the ATO, Medicare and Centrelink.', ''], ['NBN', 'The national network for home internet.', ''], ['Offset account', 'A bank account that lowers the interest on your home loan.', ''], ['PayID', 'A phone number or email used in place of a bank account number.', ''], ['PBS', 'The government list that makes medicine cheaper.', ''], ['PPSR', 'A register that shows if money is still owed on a car.', ''], ['Preservation age', 'The age from which you can use your super if you stop work. It is now 60 for everyone.', ''], ['Probate', 'A court paper that proves that a will is valid.', ''], ['RAD', 'A large deposit for a room in an aged care home. Most of it is paid back.', ''], ['Redraw', 'Taking back extra money that you paid into your loan.', ''], ['Rent Assistance', 'Extra help with rent for people who get a Centrelink payment.', ''], ['Salary packaging', 'Paying for some things from your pay before tax.', ''], ['Stamp duty', 'A state tax when you buy a home.', ''], ['Strata', 'The way owners share the cost of a building with flats.', ''], ['TFN', 'Your tax file number. It is free and yours for life.', ''], ['TPD', 'Insurance that pays if you can never work again.', '']],
  });
})();
