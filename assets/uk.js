/* United Kingdom: tools, holidays, rates page and safety contacts. Rates are in world-calc.js. */
(function () {
  const W = window.World, R = W.WORLD.uk, EE = window.EE, { CO, F, words, add, H } = EE, { money, perc, years, pick, growth, RET } = H;
  const band = (r) => ({ low: `Basic rate (${r[0]}%)`, high: `Higher or additional rate (${r[1]}%)` });
  add([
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
      how: `Stamp duty is ${R.stamp}% of what you buy, and nothing when you sell. A small extra levy on trades above £10,000 is not included.`,
      watch: 'Prices are often shown in pence. Type 5 here for a share that costs 500p. Foreign shares usually have a currency fee, which is not included.',
      rel: ['capital-gains', 'average', 'position-size'],
    },
    {
      id: 'pension', cat: 'invest', name: 'Pension tax relief', d: 'See what the government adds to your pension.',
      icon: '<path d="M4 20V10l8-6 8 6v10z"/><path d="M12 9v7M9 12.500h6"/>',
      q: 'If I pay into a pension, how much is added for me?',
      f: [money('a', 'You pay every month', 200), pick('t', 'Your income tax rate', { 20: '20% (basic)', 40: '40% (higher)', 45: '45% (additional)' }), money('boss', 'Your employer pays every month', 150, { zero: true }), years('n', 'For how long', 25), perc('r', RET, 5, { zero: true, max: 50 })],
      run(v) {
        const gross = v.a / 0.8, more = gross * (v.t - 20) / 100, inn = gross + v.boss, s = window.Calc.sip(inn, v.r, v.n);
        return { main: ['Your pension could be worth', s.value, 'inr'], rows: [['Goes in every month', inn, 'inr2'], ['Added by the government every month', gross - v.a, 'inr2'], ...(more ? [['Extra you can claim back every month', more, 'inr2']] : []), ['Paid in over the years', s.invested, 'inr']], say: `Your ${F.inr(v.a)} becomes ${F.inr(gross)} in the pension straight away.${more ? ` You can also claim back ${F.inr(more)} a month through your tax return, so it really costs you ${F.inr(v.a - more)}.` : ''}${inn * 12 > R.pension ? ` This is above the usual ${F.inr(R.pension)} yearly limit, so you may have extra tax to pay.` : ''}`, chart: growth(s.points) };
      },
      about: 'When you pay into a personal pension, the government gives back the tax you paid on that money. For example, you pay £80 and £100 goes into your pension. Higher-rate taxpayers can claim back even more.',
      how: 'This is for pensions where 20% is added for you, called relief at source. Some work pensions take the money before tax instead, and the result is similar.',
      watch: 'You cannot take the money out until at least age 55, rising to 57 in 2028. Usually a quarter is tax-free and you pay income tax on the rest. Scottish tax rates are different.',
      rel: ['isa', 'retirement', 'swp'],
    },
    {
      id: 'lisa', cat: 'invest', name: 'Lifetime ISA', d: 'See the 25% bonus on savings for a first home.',
      icon: '<path d="M4 11l8-7 8 7v9H4z"/><path d="M12 11v6M9 14h6"/>',
      q: 'How much bonus will I get towards my first home?',
      f: [money('a', 'Every year', 4000, { max: R.lisa.max }), years('n', 'For how long', 5, { max: 32 }), perc('r', 'Interest or growth, per year', 3, { zero: true, max: 50 })],
      run(v) {
        const b = v.a * R.lisa.bonus / 100, s = W.shelter(v.a + b, v.n, v.r, () => 0), out = s.value * (1 - R.lisa.exit / 100);
        return { main: ['You could have', s.value, 'inr'], rows: [['You put in', v.a * v.n, 'inr'], ['Government bonus', b * v.n, 'inr'], ['Growth', s.gain, 'inr'], ['If you take it out for another reason', out, 'inr']], say: `The government adds ${F.inr(b)} a year. But if you use the money for something else before age 60, you pay a ${R.lisa.exit}% charge and get back only ${words(out)}${out < v.a * v.n ? ', less than you put in' : ''}.`, chart: { x: s.points.map((p) => p.year), xl: 'Year', series: [{ n: 'Value', d: s.points.map((p) => p.value) }, { n: 'You put in', d: s.points.map((p) => v.a * p.year) }] } };
      },
      about: `A Lifetime ISA helps you save for your first home or for life after 60. You put in up to ${F.inr(R.lisa.max)} a year and the government adds ${R.lisa.bonus}%. You must open it before you turn 40.`,
      how: 'Your money and the bonus go in once a year and grow together. Amounts you put in count towards your yearly ISA limit.',
      watch: 'It works only for a first home that costs £450,000 or less. The rules may change, so read the latest ones on GOV.UK before you open one.',
      rel: ['isa', 'mortgage', 'goal'],
    },
  ], { isa: ['r', 'band'], 'capital-gains': ['cost', 'used'], pension: ['r'], lisa: ['r'] });

  Object.assign(CO, {
    home: ['isa', 'capital-gains', 'dividend-tax', 'share-costs', 'pension', 'lisa', 'mortgage', 'holidays'],
    find: 'ISA, tax, stamp duty, pension', terms: { isa: 'savings tax free shares', 'capital-gains': 'cgt hmrc', 'share-costs': 'broker commission', pension: 'sipp workplace relief', lisa: 'first home bonus' },
    clock: { zone: 'Europe/London', open: 480, close: 990, early: 750, name: 'London time', source: 'the London Stock Exchange calendar', check: 'the London Stock Exchange website' },
    holidays: [['2026-12-24', 'Christmas Eve', 'early'], ['2026-12-25', 'Christmas Day'], ['2026-12-28', 'Boxing Day, moved'], ['2026-12-31', 'New Year’s Eve', 'early'], ['2027-01-01', 'New Year’s Day'], ['2027-03-26', 'Good Friday'], ['2027-03-29', 'Easter Monday'], ['2027-05-03', 'Early May bank holiday'], ['2027-05-31', 'Spring bank holiday'], ['2027-08-30', 'Summer bank holiday'], ['2027-12-24', 'Christmas Eve', 'early'], ['2027-12-27', 'Christmas Day, moved'], ['2027-12-28', 'Boxing Day, moved'], ['2027-12-31', 'New Year’s Eve', 'early']],
    rates: () => ({
      intro: `Rates for the ${R.year} tax year, as of ${R.asOf}.`,
      tables: [
        ['On your investments', ['What you earned', 'Basic rate', 'Higher rate', 'Additional rate', 'Tax-free each year'], [['Profit on shares', R.cgt[0] + '%', R.cgt[1] + '%', R.cgt[1] + '%', F.inr(R.cgtFree)], ['Dividends', ...R.dividend.map((d) => d + '%'), F.inr(R.dividendFree)]]],
        ['Which rate do I pay?', ['Band', 'Income before tax', 'Income tax'], [['Personal allowance', `Up to ${F.inr(R.allowance)}`, '0%'], ['Basic', `Up to ${F.inr(R.allowance + R.basic)}`, '20%'], ['Higher', `Up to ${F.inr(R.additional)}`, '40%'], ['Additional', `Over ${F.inr(R.additional)}`, '45%']]],
        ['Limits and charges', ['What', 'Amount'], [['ISA, each tax year', F.inr(R.isa)], ['Lifetime ISA, each tax year', F.inr(R.lisa.max)], ['Pension, usual yearly limit', F.inr(R.pension)], ['Stamp duty when you buy UK shares', R.stamp + '%']]],
      ],
      after: `Your personal allowance shrinks when you earn more than ${F.inr(R.taper)}. Scotland has different income tax rates, but the same rates for profit on shares and dividends.`, source: 'Source: GOV.UK.',
    }),
    scam: { look: 'Look up the firm on the Financial Conduct Authority (FCA) register before paying anything.', help: 'Call your bank straight away. In most of the UK you can dial <strong>159</strong> to reach it safely. Then report it at <strong>reportfraud.police.uk</strong> or on <strong>0300 123 2040</strong>. In Scotland, call the police on <strong>101</strong>.' },
  });
  EE.learnFor({
    account: 'For most people a stocks and shares ISA is a good first account, because you pay no tax on profits or dividends.', regulator: 'Look it up on the Financial Conduct Authority (FCA) register.', noun: 'FCA register',
    extraTerms: [['ISA', 'An account where your savings and shares grow without tax.', 'isa'], ['Stamp duty', `A ${R.stamp}% tax you pay when you buy shares in a UK company.`, 'share-costs'], ['FTSE 100', 'A scorecard for the market. It follows 100 of the largest companies on the London Stock Exchange.', ''], ['SIPP', 'A pension you manage yourself. You choose the investments.', 'pension'], ['AIM', 'A London market for smaller, younger companies. They are usually riskier.', 'share-costs'], ['Bed and ISA', 'Selling shares and buying them back inside an ISA, so future growth is tax-free.', 'isa']],
  });
})();
