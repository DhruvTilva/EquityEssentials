/* United Kingdom: tools, holidays, rates page and safety contacts. Rates are in world-calc.js. */
(function () {
  const W = window.World, R = W.WORLD.uk, K = R.work, EE = window.EE, { CO, F, words, add, H } = EE, { money, perc, years, pick, growth, RET } = H;
  const band = (r) => ({ low: `Basic rate (${r[0]}%)`, high: `Higher or additional rate (${r[1]}%)` });
  const later = new Date().toISOString().slice(0, 10) >= K.savings.from, sav = later ? K.savings.after : K.savings.before;
  add([
    {
      id: 'take-home', cat: 'tax', name: 'Take-home pay', d: 'See your pay after tax, National Insurance and more.',
      icon: '<rect x="3" y="6" width="18" height="13" rx="2"/><path d="M3 10h18"/><circle cx="16.500" cy="14.500" r="1.300"/>',
      q: 'How much of my salary will I really get?',
      f: [money('salary', 'Your yearly salary', 35000), perc('pension', 'You pay into a work pension', 5, { zero: true, max: 60 }), pick('loan', 'Student loan', { 0: 'None', 1: 'Plan 1', 2: 'Plan 2', 4: 'Plan 4 (Scotland)', 5: 'Plan 5' }), pick('scot', 'Where you live', { no: 'England, Wales or Northern Ireland', yes: 'Scotland' }), pick('how', 'How your pension is paid', { net: 'Before tax (most common)', sac: 'Salary sacrifice', ras: 'After tax, 20% is added' }), pick('pg', 'Postgraduate loan', { no: 'No', yes: 'Yes' })],
      run(v) {
        const at = (salary) => W.takeHome({ ...v, salary, loan: +v.loan, scot: v.scot === 'yes', pg: v.pg === 'yes' }), t = at(v.salary), more = at(v.salary + 1000).net - t.net;
        return {
          main: ['You get each month', t.net / 12, 'inr2'],
          rows: [['Take-home pay each year', t.net, 'inr'], ['Take-home pay each week', t.net / 52, 'inr2'], ['Income tax, per year', t.tax, 'inr'], ['National Insurance, per year', t.ni, 'inr'], ...(t.pension ? [['Goes into your pension, per year', t.pension, 'inr']] : []), ...(t.loan ? [['Student loan, per year', t.loan, 'inr']] : [])],
          say: `You keep ${F.pct((t.net / v.salary) * 100)} of your salary. If you get a ${F.inr(1000)} pay rise, about ${F.inr(more)} of it reaches you.`,
        };
      },
      about: 'Your employer takes tax and National Insurance from your salary before paying you. This shows what reaches your bank account. Your pension and student loan are taken off too.',
      how: `Rates for ${R.year}. No tax on the first ${F.inr(R.allowance)}. National Insurance is ${K.ni[2]}% between ${F.inr(K.ni[0])} and ${F.inr(K.ni[1])}, and ${K.ni[3]}% above that. Student loans take ${K.share.main}% of pay above the plan’s limit.`,
      watch: 'This is for one job with a normal tax code. Bonuses, a second job, company benefits or being over State Pension age change the result. Many work pensions count only a part of your salary.',
      rel: ['pension', 'student-loan', 'mortgage'],
    },
    {
      id: 'student-loan', cat: 'daily', name: 'Student loan', d: 'Find out if paying extra is worth it.',
      icon: '<path d="M2 9l10-5 10 5-10 5z"/><path d="M6 11.500V16c3 2.500 9 2.500 12 0v-4.500"/>',
      q: 'Will I ever pay it off, and should I pay extra?',
      f: [money('balance', 'You owe now', 45000), pick('plan', 'Your plan', { 2: 'Plan 2', 5: 'Plan 5', 1: 'Plan 1', 4: 'Plan 4 (Scotland)', pg: 'Postgraduate loan' }, { d: '2' }), money('salary', 'Your yearly salary', 35000, { zero: true }), money('extra', 'Extra you could pay every month', 100, { zero: true }), years('left', 'Years until it is cancelled', 27, { max: 40, help: 'Counted from the April after your course: Plan 2, Plan 4 and postgraduate 30 years, Plan 5 40 years, Plan 1 usually 25.' }), perc('raise', 'Salary rises every year by', 3, { zero: true, max: 30 }), perc('lift', 'Repayment limit rises every year by', 2, { zero: true, max: 20 })],
      run(v) {
        const a = W.studentLoan({ ...v, extra: 0 }), b = W.studentLoan(v), save = a.paid - b.paid, end = (r) => (r.cancelled ? `Cancelled after ${EE.months(r.months)}` : `Paid off in ${EE.months(r.months)}`);
        return {
          main: ['You would repay in total', a.paid, 'inr'],
          rows: [['Without paying extra', end(a), 'x'], ...(a.cancelled ? [['Cancelled at the end', a.cancelled, 'inr']] : []), ...(v.extra ? [['Total if you pay extra', b.paid, 'inr'], ['With the extra', end(b), 'x'], [save >= 0 ? 'Paying extra saves you' : 'Paying extra costs you', Math.abs(save), 'inr']] : [])],
          say: `${a.cancelled ? `At this salary you would not clear the loan. The last ${words(a.cancelled)} is cancelled and you never pay it.` : 'At this salary you would clear the whole loan.'}${v.extra ? (save < -1 ? ' Paying extra would only make you pay more in total.' : save > 1 ? ` Paying ${F.inr(v.extra)} extra a month saves ${words(save)}, if you will not need that money for something else.` : '') : ''}`,
          chart: { x: a.points.map((p) => p.year), xl: 'Year', series: [{ n: 'You still owe', d: a.points.map((p) => p.bal) }] },
        };
      },
      about: `A UK student loan works more like a tax than a normal loan. You pay ${K.share.main}% of what you earn above a limit, and anything left after a set number of years is cancelled. So paying extra can be a waste of money.`,
      how: `Repayment limits for ${R.year}: Plan 1 ${F.inr(K.loans[1])}, Plan 2 ${F.inr(K.loans[2])}, Plan 4 ${F.inr(K.loans[4])}, Plan 5 ${F.inr(K.loans[5])}. Postgraduate loans take ${K.share.pg}% above ${F.inr(K.loans.pg)}. Interest stays at today’s rate: ${K.interest[1]}% for most plans, and up to ${K.plan2.top}% for Plan 2 when you earn more.`,
      watch: 'Interest rates and limits change every year, so this is an estimate. Small changes in your future salary can change the answer a lot. Keep some savings before you pay extra, because you cannot get that money back.',
      rel: ['take-home', 'savings-tax', 'goal'],
    },
    {
      id: 'savings-tax', cat: 'invest', name: 'Tax on savings interest', d: 'Check if your savings interest is taxed.',
      icon: '<path d="M4 10l8-6 8 6"/><path d="M6 10v8M10 10v8M14 10v8M18 10v8M4 20h16"/>',
      q: 'Do I have to pay tax on my savings interest?',
      f: [money('amount', 'Your savings, outside an ISA', 30000), perc('rate', 'Interest rate', 4.5, { max: 30 }), money('income', 'Your other income, before tax', 35000, { zero: true })],
      run(v) {
        const interest = (v.amount * v.rate) / 100, t = W.savingsTax(v.income, interest);
        return {
          main: ['Tax to pay', t.tax, 'inr'], rows: [['Interest in a year', interest, 'inr'], ['Tax-free part', t.free, 'inr'], ['Taxed part', t.taxed, 'inr'], ['You keep', interest - t.tax, 'inr'], ['Rate after tax', ((interest - t.tax) / v.amount) * 100, 'pct']],
          say: t.tax < 0.5 ? 'All of your interest fits inside your tax-free amounts, so there is nothing to pay.' : `You keep ${F.inr(interest - t.tax)} of ${F.inr(interest)}. In a cash ISA you would pay no tax on it.`,
        };
      },
      about: `Most people can earn some interest without tax. It is ${F.inr(K.psa[0])} a year if you pay basic rate tax and ${F.inr(K.psa[1])} if you pay higher rate. If your other income is low, you can earn up to ${F.inr(K.starter)} more tax-free.`,
      how: `The taxed part is charged at ${sav[0]}%, ${sav[1]}% or ${sav[2]}%, depending on your income.${later ? '' : ` From 6 April 2027 these rates rise to ${K.savings.after[0]}%, ${K.savings.after[1]}% and ${K.savings.after[2]}%.`}`,
      watch: 'Interest from all your banks counts together. HMRC usually collects the tax by changing your tax code. Interest in an ISA and Premium Bonds prizes do not count.',
      rel: ['isa', 'premium-bonds', 'lumpsum'],
    },
    {
      id: 'premium-bonds', cat: 'invest', name: 'Premium Bonds', d: 'See your real chance of winning a prize.',
      icon: '<path d="M4 8h16v4a2 2 0 0 0 0 4v3H4v-3a2 2 0 0 0 0-4z"/><path d="M12 10.500l1 2 2 .3-1.500 1.500.4 2.200-1.900-1-1.900 1 .4-2.200L9 12.800l2-.3z"/>',
      q: 'Are Premium Bonds better than a savings account?',
      f: [money('amount', 'Your Premium Bonds', 5000, { max: R.rule.bondMost }), perc('rate', 'Savings account rate, to compare', 4.5, { zero: true, max: 30 })],
      run(v) {
        if (v.amount < R.rule.bondLeast) return { err: `The smallest amount you can hold is ${F.inr(R.rule.bondLeast)}.` };
        const b = W.premiumBonds(v.amount), s = (v.amount * v.rate) / 100;
        return {
          main: ['Chance to win at least once in a year', b.year, 'pct'], rows: [['Chance in any one month', b.month, 'pct'], ['Average prizes in a year', b.prizes, 'num'], ['Average winnings in a year', b.average, 'inr'], ['Savings account, in a year', s, 'inr']],
          say: `${b.year < 50 ? 'You are more likely to win nothing this year than to win a prize. ' : ''}The average of ${F.inr(b.average)} includes a few very big prizes, so most people win less. A savings account at ${v.rate}% pays ${F.inr(s)} for sure${s > R.work.psa[1] ? ', before any tax' : ''}.`,
        };
      },
      about: `With Premium Bonds you get no interest. Each £1 is a ticket in a monthly draw for tax-free prizes, from ${F.inr(R.rule.bondLeast)} to £1 million. Your money is safe with the government and you can take it out at any time.`,
      how: `Each £1 bond has a 1 in ${F.num(K.bonds.odds)} chance in each monthly draw. All the prizes together are worth ${K.bonds.rate}% of the bonds a year. NS&I can change both. This site is not connected with NS&I.`,
      watch: 'Prices rise every year, so if you win nothing your money slowly buys less. Prizes are tax-free, which helps most if you already pay tax on your savings.',
      rel: ['savings-tax', 'isa', 'inflation'],
    },
    {
      id: 'isa', cat: 'invest', name: 'Stocks and shares ISA', d: 'See how your ISA grows and the tax it saves.',
      icon: '<path d="M12 3l8 3v6c0 5-3.500 7.500-8 9-4.500-1.500-8-4-8-9V6z"/><path d="M9 12l2 2 4-4"/>',
      q: 'What can my ISA grow to, and how much tax does it save?',
      f: [money('a', 'Every year', 5000, { max: R.isa }), years('n', 'For how long', 20), perc('r', RET, 6, { max: 50 }), pick('band', 'Tax rate on gains outside an ISA', band(R.cgt))],
      run(v) {
        const s = W.shelter(v.a, v.n, v.r, (g) => (Math.max(0, g - R.cgtFree) * R.cgt[v.band === 'low' ? 0 : 1]) / 100);
        return { main: ['Your ISA could be worth', s.value, 'inr'], rows: [['You put in', s.invested, 'inr'], ['Growth, tax-free', s.gain, 'inr'], ['Tax saved, if you sold it all at the end', s.tax, 'inr']], say: `You keep all ${words(s.value)}. In a normal account, selling everything at the end could cost about ${words(s.tax)} in tax. You would also pay tax on dividends there.`, chart: growth(s.points) };
      },
      about: `An ISA is an account where your savings and shares grow without tax. You can put in up to ${F.inr(R.isa)} each tax year, across all your ISAs. You pay no tax on profits or dividends, and you can take money out at any time.`,
      how: `You pay in once a year, at the start. The tax saved compares it with selling everything at once in a normal account, with today’s ${F.inr(R.cgtFree)} tax-free gain.`,
      watch: 'The value can fall as well as rise. The yearly limit does not carry over: if you do not use it by 5 April, it is gone.',
      rel: ['capital-gains', 'pension', 'lisa'],
    },
    {
      id: 'capital-gains', cat: 'stocks', name: 'Capital gains tax', d: 'Check the tax on shares you sold at a profit.',
      icon: '<path d="M6 18L18 6"/><circle cx="7.500" cy="7.500" r="2.500"/><circle cx="16.500" cy="16.500" r="2.500"/>',
      q: 'I sold shares at a profit. How much tax do I pay?',
      f: [money('buy', 'Total buy value', 10000), money('sell', 'Total sell value', 18000), money('income', 'Your yearly income, before tax', 35000, { zero: true }), money('cost', 'Dealing fees and stamp duty', 0, { zero: true }), money('used', 'Tax-free gain already used this year', 0, { zero: true })],
      run(v) {
        const t = W.ukGains(v);
        if (t.gain <= 0) return { main: ['Tax', 0, 'inr'], rows: [['Loss', -t.gain, 'inr']], say: t.gain === 0 ? 'There is no profit, so there is no tax.' : `You made a loss of ${F.inr(-t.gain)}. Tell HMRC about it and you can take it off future gains.` };
        return { main: ['Tax to pay', t.total, 'inr'], rows: [['Profit', t.gain, 'inr'], ['Tax-free part', t.free, 'inr'], ...(t.low ? [[`Taxed at ${R.cgt[0]}%`, t.low, 'inr']] : []), ...(t.high ? [[`Taxed at ${R.cgt[1]}%`, t.high, 'inr']] : []), ['You keep', t.gain - t.total, 'inr']], say: t.total === 0 ? `Your profit fits inside the ${F.inr(R.cgtFree)} yearly tax-free limit, so there is nothing to pay.` : `The first ${F.inr(t.free)} is tax-free. Shares held in an ISA would have no tax at all.` };
      },
      about: `When you sell shares at a profit, you may pay tax on it. The first ${F.inr(R.cgtFree)} of profit each tax year is tax-free. After that you pay ${R.cgt[0]}% or ${R.cgt[1]}%, depending on your income.`,
      how: `Rates for ${R.year}. Your profit is added on top of your income. The part inside the basic band (${F.inr(R.basic)} after your personal allowance) is taxed at ${R.cgt[0]}%, and the rest at ${R.cgt[1]}%.`,
      watch: 'If you buy the same share again within 30 days, a special rule changes your cost. Shares in an ISA or pension are not taxed.',
      rel: ['isa', 'dividend-tax', 'share-costs'],
    },
    {
      id: 'dividend-tax', cat: 'stocks', name: 'Dividend tax', d: 'Work out the tax on your dividends.',
      icon: '<path d="M5 3h10l4 4v14H5z"/><path d="M9 11h6M9 15h6"/>',
      q: 'How much tax will I pay on my dividends?',
      f: [money('dividend', 'Dividends in the tax year', 3000), money('income', 'Your other income, before tax', 35000, { zero: true })],
      run(v) {
        const t = W.ukDividend(v.income, v.dividend);
        return { main: ['Tax to pay', t.tax, 'inr'], rows: [['Dividends', v.dividend, 'inr'], ['Taxed part', t.taxable, 'inr'], ['You keep', t.keep, 'inr']], say: t.tax < 0.5 ? 'These dividends fit inside your tax-free amounts, so there is nothing to pay.' : `You keep ${F.pct((t.keep / v.dividend) * 100)} of your dividends. Inside an ISA you would keep all of it.` };
      },
      about: `A dividend is cash that a company pays you for holding its shares. The first ${F.inr(R.dividendFree)} each tax year is tax-free. After that the rate is ${R.dividend[0]}%, ${R.dividend[1]}% or ${R.dividend[2]}%, depending on your income.`,
      how: `Rates for ${R.year}. Dividends are added on top of your other income. Any unused part of your ${F.inr(R.allowance)} personal allowance is used first, then the ${F.inr(R.dividendFree)}.`,
      watch: 'Dividends from foreign companies may already have tax taken abroad. Dividends inside an ISA or pension do not count.',
      rel: ['isa', 'capital-gains', 'reinvest'],
    },
    {
      id: 'share-costs', cat: 'stocks', name: 'Stamp duty and fees', d: 'Know what you really keep after all costs.',
      icon: '<path d="M6 3h12v18l-3-2-3 2-3-2-3 2z"/><path d="M9 8h6M9 12h6"/>',
      q: 'What will this trade really cost me?',
      f: [money('price', 'Buy price', 5), money('sell', 'Sell price', 5.5), H.whole('qty', 'Shares', 400), money('fee', 'Dealing fee for each order', 6, { zero: true }), pick('stamped', 'What are you buying?', { yes: 'Shares in a UK company', no: 'ETF, AIM or foreign shares' })],
      run(v) {
        const t = W.ukTrade({ ...v, stamped: v.stamped === 'yes' });
        return { main: ['You really keep', t.net, 'inr2'], tone: t.net, rows: [['Profit before costs', (v.sell - v.price) * v.qty, 'inr2'], ['Stamp duty', t.stamp, 'inr2'], ['Dealing fees, both ways', t.fees, 'inr2'], ['Price where you break even', t.breakeven, 'inr2']], say: `The costs take ${F.inr2(t.total)}. The price has to reach ${F.inr2(t.breakeven)} before you make any money.` };
      },
      about: `When you buy shares in a UK company, you pay ${R.stamp}% stamp duty. Your broker may also charge a fee each time you buy or sell. This shows what is left after both.`,
      how: `Stamp duty is ${R.stamp}% of what you buy, and nothing when you sell. A small extra levy on trades above ${F.inr(R.rule.levyFrom)} is not included.`,
      watch: 'Prices are often shown in pence. Type 5 here for a share that costs 500p. Foreign shares usually have a currency fee, which is not included.',
      rel: ['capital-gains', 'average', 'position-size'],
    },
    {
      id: 'pension', cat: 'invest', name: 'Pension tax relief', d: 'See what the government adds to your pension.',
      icon: '<path d="M4 20V10l8-6 8 6v10z"/><path d="M12 9v7M9 12.500h6"/>',
      q: 'If I pay into a pension, how much is added for me?',
      f: [money('a', 'You pay every month', 200), pick('t', 'Your income tax rate', { 20: R.income[0] + '% (basic)', 40: R.income[1] + '% (higher)', 45: R.income[2] + '% (additional)' }), money('boss', 'Your employer pays every month', 150, { zero: true }), years('n', 'For how long', 25), perc('r', RET, 5, { zero: true, max: 50 })],
      run(v) {
        const base = R.income[0], mine = R.income[{ 20: 0, 40: 1, 45: 2 }[v.t]], gross = v.a / (1 - base / 100), more = gross * (mine - base) / 100, inn = gross + v.boss, s = window.Calc.sip(inn, v.r, v.n);
        return { main: ['Your pension could be worth', s.value, 'inr'], rows: [['Goes in every month', inn, 'inr2'], ['Added by the government every month', gross - v.a, 'inr2'], ...(more ? [['Extra you can claim back every month', more, 'inr2']] : []), ['Paid in over the years', s.invested, 'inr']], say: `Your ${F.inr(v.a)} becomes ${F.inr(gross)} in the pension straight away.${more ? ` You can also claim back ${F.inr(more)} a month through your tax return, so it really costs you ${F.inr(v.a - more)}.` : ''}${inn * 12 > R.pension ? ` This is above the usual ${F.inr(R.pension)} yearly limit, so you may have extra tax to pay.` : ''}`, chart: growth(s.points) };
      },
      about: 'When you pay into a personal pension, the government gives back the tax you paid on that money. For example, you pay £80 and £100 goes into your pension. Higher-rate taxpayers can claim back even more.',
      how: 'This is for pensions where ' + R.income[0] + '% is added for you, called relief at source. Some work pensions take the money before tax instead, and the result is similar.',
      watch: 'You cannot take the money out until at least age 55, rising to 57 in 2028. Usually a quarter is tax-free and you pay income tax on the rest. Scottish tax rates are different.',
      rel: ['isa', 'retirement', 'swp'],
    },
    {
      id: 'lisa', cat: 'invest', name: 'Lifetime ISA', d: 'See the ' + R.lisa.bonus + '% bonus on savings for a first home.',
      icon: '<path d="M4 11l8-7 8 7v9H4z"/><path d="M12 11v6M9 14h6"/>',
      q: 'How much bonus will I get towards my first home?',
      f: [money('a', 'Every year', 4000, { max: R.lisa.max }), years('n', 'For how long', 5, { max: 32 }), perc('r', 'Interest or growth, per year', 3, { zero: true, max: 50 })],
      run(v) {
        const b = v.a * R.lisa.bonus / 100, s = W.shelter(v.a + b, v.n, v.r, () => 0), out = s.value * (1 - R.lisa.exit / 100);
        return { main: ['You could have', s.value, 'inr'], rows: [['You put in', v.a * v.n, 'inr'], ['Government bonus', b * v.n, 'inr'], ['Growth', s.gain, 'inr'], ['Same money in a normal ISA', W.shelter(v.a, v.n, v.r, () => 0).value, 'inr'], ['If you take it out for another reason', out, 'inr']], say: `The government adds ${F.inr(b)} a year. But if you use the money for something else before age 60, you pay a ${R.lisa.exit}% charge and get back only ${words(out)}${out < v.a * v.n ? ', less than you put in' : ''}.`, chart: { x: s.points.map((p) => p.year), xl: 'Year', series: [{ n: 'Value', d: s.points.map((p) => p.value) }, { n: 'You put in', d: s.points.map((p) => v.a * p.year) }] } };
      },
      about: `A Lifetime ISA helps you save for your first home or for life after 60. You put in up to ${F.inr(R.lisa.max)} a year and the government adds ${R.lisa.bonus}%. You must open it before you turn 40.`,
      how: 'Your money and the bonus go in once a year and grow together. Amounts you put in count towards your yearly ISA limit.',
      watch: `The first home must cost ${F.inr(R.lisaHome)} or less. For a dearer one, you pay a ${R.lisaOver}% charge. The rules may change, so read the latest ones on GOV.UK before you open one.`,
      rel: ['isa', 'mortgage', 'goal'],
    },
  ], { isa: ['r', 'band'], 'capital-gains': ['cost', 'used'], pension: ['r'], lisa: ['r'], 'take-home': ['how', 'pg'], 'student-loan': ['raise', 'lift'] });

  Object.assign(CO, {
    home: ['take-home', 'stamp-duty', 'mortgage', 'affordability', 'isa', 'student-loan', 'capital-gains', 'savings-tax', 'pension', 'child-benefit', 'inheritance-tax', 'premium-bonds'],
    tries: ['60k salary Scotland plan 2', 'How does an ISA work?'],
    find: 'salary, stamp duty, ISA', terms: { 'child-benefit': 'hicbc high income charge kids family', 'inheritance-tax': 'iht estate death will house parents', isa: 'savings tax free shares', 'capital-gains': 'cgt hmrc', 'share-costs': 'broker commission', pension: 'sipp workplace relief', lisa: 'first home bonus', 'take-home': 'income tax salary after tax wage paye net pay national insurance', 'student-loan': 'university plan 2 plan 5 repay', 'savings-tax': 'personal savings allowance psa bank', 'premium-bonds': 'ns&i nsandi ernie prize', 'stamp-duty': 'sdlt lbtt ltt house property tax first time buyer', mortgage: 'home loan house repayment mortgage overpayment svr fixed', loan: 'car loan car finance personal loan', redundancy: 'severance lost job statutory', vat: 'add remove 20', card: 'debt interest apr minimum payment', budget: '50 30 20 spending monthly', 'pay-rate': 'hourly wage annual salary convert', 'rent-or-buy': 'renting buying house', affordability: 'how much house borrow income loan', sip: 'savings regular invest', lumpsum: 'interest savings growth' },
    clock: { zone: 'Europe/London', open: 480, close: 990, early: 750, name: 'London time', source: 'the London Stock Exchange calendar', check: 'the London Stock Exchange website' },
    holidays: W.comingHolidays('uk'),
    rates: () => ({
      intro: `Rates for the ${R.year} tax year, as of ${R.asOf}.`,
      tables: [
        ['On your investments', ['What you earned', 'Basic rate', 'Higher rate', 'Additional rate', 'Tax-free each year'], [['Profit on shares', R.cgt[0] + '%', R.cgt[1] + '%', R.cgt[1] + '%', F.inr(R.cgtFree)], ['Dividends', ...R.dividend.map((d) => d + '%'), F.inr(R.dividendFree)]]],
        ['Which rate do I pay?', ['Band', 'Income before tax', 'Income tax'], [['Personal allowance', `Up to ${F.inr(R.allowance)}`, '0%'], ['Basic', `Up to ${F.inr(R.allowance + R.basic)}`, R.income[0] + '%'], ['Higher', `Up to ${F.inr(R.additional)}`, R.income[1] + '%'], ['Additional', `Over ${F.inr(R.additional)}`, R.income[2] + '%']]],
        ['Limits and charges', ['What', 'Amount'], [['ISA, each tax year', F.inr(R.isa)], ['Lifetime ISA, each tax year', F.inr(R.lisa.max)], ['Pension, usual yearly limit', F.inr(R.pension)], ['Stamp duty when you buy UK shares', R.stamp + '%']]],
        ['National Insurance from your pay', ['Yearly pay', 'Rate'], [[`Up to ${F.inr(K.ni[0])}`, '0%'], [`Up to ${F.inr(K.ni[1])}`, K.ni[2] + '%'], [`Over ${F.inr(K.ni[1])}`, K.ni[3] + '%']]],
        ['Income tax in Scotland', ['Income, with the normal allowance', 'Rate'], K.scot.map(([top, r], i) => [top === Infinity ? `Over ${F.inr(R.additional)}` : `Up to ${F.inr(i === K.scot.length - 2 ? top : top + R.allowance)}`, r + '%'])],
        ['Student loans', ['Plan', 'You repay above', 'Interest'], [1, 2, 4, 5, 'pg'].map((p) => [p === 'pg' ? 'Postgraduate' : `Plan ${p}`, F.inr(K.loans[p]), p === 2 ? `${K.interest[2]}% to ${K.plan2.top}%` : K.interest[p] + '%'])],
      ],
      after: `Your personal allowance shrinks when you earn more than ${F.inr(R.taper)}. Scotland uses the same rates as the rest of the UK for profit on shares, dividends and savings.`, source: 'Source: GOV.UK. Premium Bonds: NS&I.',
    }),
    scam: { look: 'Look up the firm on the Financial Conduct Authority (FCA) register before paying anything.', help: 'Call your bank straight away. In most of the UK you can dial <strong>159</strong> to reach it safely. Then report it at <strong>reportfraud.police.uk</strong> or on <strong>0300 123 2040</strong>. In Scotland, call the police on <strong>101</strong>.' },
  });
  EE.learnFor({
    account: 'For most people a stocks and shares ISA is a good first account, because you pay no tax on profits or dividends.', regulator: 'Look it up on the Financial Conduct Authority (FCA) register.', noun: 'FCA register',
    extraTerms: [['PAYE', 'Your employer takes the tax from your pay before you get it.', 'take-home'], ['Tax code', 'Letters and numbers, such as 1257L, that tell your employer how much of your pay is tax-free.', 'take-home'], ['P45', 'The paper you get when you leave a job. Give it to your next employer.', ''], ['P60', 'A paper you get every spring. It shows your pay and tax for the whole year.', ''], ['HMRC', 'The government office that collects tax in the UK.', ''], ['Self Assessment', 'The tax return you send yourself, for example when you work for yourself.', ''], ['Council tax', 'A bill from your local council for services such as rubbish and police.', ''], ['Universal Credit', 'A monthly payment for people with a low income or no job.', ''], ['PIP', 'Personal Independence Payment. Money for people whose health makes daily life harder. Savings do not matter.', ''], ['Pension Credit', 'Extra money for people over State Pension age with a low income.', ''], ['Workplace pension', 'A pension from your job. Your employer must add money too.', 'pension'], ['Tax relief', 'Tax that you get back, for example when you pay into a pension.', 'pension'], ['Annuity', 'You give a company your pension money, and it pays you an income for life.', ''], ['Drawdown', 'You leave your pension invested and take money out when you need it.', 'swp'], ['Lifetime ISA', 'Savings for a first home or for after 60. The government adds a bonus.', 'lisa'], ['Premium Bonds', 'Savings with NS&I that give prizes instead of interest.', 'premium-bonds'], ['FSCS', 'Protects your money, up to a limit, if a bank fails.', ''], ['FCA', 'The office that watches banks, lenders and investment firms.', ''], ['Section 75', 'A law that makes your credit card company help when something you bought goes wrong.', ''], ['Chargeback', 'You ask your bank to take a card payment back from a shop.', ''], ['Direct debit', 'You let a company take a bill from your account. The bank must refund mistakes.', ''], ['Standing order', 'You tell your bank to send the same amount on the same day.', ''], ['Overdraft', 'Your bank lets you go below zero. It often costs about 40% a year.', ''], ['CCJ', 'A court decision that you owe money. It stays on your credit record for six years.', ''], ['Leasehold', 'You own the home for a number of years, but not the land under it.', ''], ['Freehold', 'You own the home and the land for as long as you want.', ''], ['Remortgage', 'You change to a new mortgage deal without moving home.', 'mortgage'], ['Excess', 'The first part of an insurance claim that you pay yourself.', ''], ['No-claims bonus', 'Money off car insurance for each year without a claim.', ''], ['Ofgem', 'The office that watches energy companies and sets the price cap.', ''], ['Ombudsman', 'Someone neutral who decides when you and a company cannot agree. It is free for you.', ''], ['Probate', 'The legal right to deal with a person’s money after they die.', ''], ['Power of attorney', 'A paper that lets someone you trust make decisions for you.', ''], ['National Insurance', 'Money taken from your pay that counts towards your State Pension and some benefits.', 'take-home'], ['Personal Savings Allowance', 'Interest you can earn each year without paying tax.', 'savings-tax'], ['ISA', 'An account where your savings and shares grow without tax.', 'isa'], ['Stamp duty', `A ${R.stamp}% tax you pay when you buy shares in a UK company.`, 'share-costs'], ['FTSE 100', 'A scorecard for the market. It follows 100 of the largest companies on the London Stock Exchange.', ''], ['SIPP', 'A pension you manage yourself. You choose the investments.', 'pension'], ['AIM', 'A London market for smaller, younger companies. They are usually riskier.', 'share-costs'], ['Bed and ISA', 'Selling shares and buying them back inside an ISA, so future growth is tax-free.', 'isa']],
  });
})();
