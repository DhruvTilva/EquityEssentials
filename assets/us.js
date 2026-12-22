/* United States: tools, holidays, rates page and safety contacts. Rates are in world-calc.js. */
(function () {
  const W = window.World, R = W.WORLD.us, EE = window.EE, { CO, F, words, add, H } = EE, { money, perc, whole, years, pick, growth } = H;
  const now = String(Math.min(2027, Math.max(2026, new Date().getFullYear()))), L = R.years[now];
  const yearPick = pick('year', 'Tax year', { 2026: '2026', 2027: '2027' }, { d: now });
  add([
    {
      id: '401k', cat: 'invest', name: '401(k)', d: 'See what your 401(k) and employer match can become.',
      icon: '<path d="M4 20V10l8-6 8 6v10z"/><path d="M12 9v7M9.500 13.500l2.500 2.500 2.500-2.500"/>',
      q: 'How much will my 401(k) be worth, and am I getting the full match?',
      f: [money('salary', 'Your yearly salary', 70000), perc('give', 'You put in', 6, { zero: true, max: 100 }), perc('match', 'Employer adds, for each $1 you put in', 50, { zero: true, max: 200, help: '50% means your employer adds 50 cents for each $1.' }), perc('upTo', 'Employer matches up to this part of your salary', 6, { zero: true, max: 100 }), whole('age', 'Your age', 30, { max: 99 }), whole('retire', 'Stop working at', 67, { max: 99 }), money('balance', 'Already saved', 10000, { zero: true }), perc('rate', H.RET, 7, { zero: true, max: 50 }), perc('raise', 'Salary rises every year by', 2, { zero: true, max: 30 })],
      run(v) {
        if (v.age >= v.retire) return { err: 'The age you stop working has to be higher than your age.' };
        const r = W.k401({ ...v, year: now });
        return {
          main: [`At ${v.retire} you could have`, r.value, 'inr'], rows: [['You put in', r.mine, 'inr'], ['Your employer puts in', r.boss, 'inr'], ['Growth', r.value - r.mine - r.boss - v.balance, 'inr'], [`Most you can put in for ${now}`, W.k401Limit(now, v.age), 'inr']],
          say: `${r.missed > 1 ? `You are missing about ${F.inr(r.missed)} a year of free employer money. Put in ${v.upTo}% to get all of it. ` : r.boss ? 'You are getting the full employer match. ' : ''}${r.capped ? 'In some years you would reach the yearly limit, so this counts only what is allowed. ' : ''}Prices will rise too, so this will buy less than it does today.`,
          chart: growth(r.points),
        };
      },
      about: 'A 401(k) is a retirement account from your job. Money goes in from your pay before tax, and many employers add extra money, called a match. For example, a 50% match on 6% of a $70,000 salary is $2,100 a year.',
      how: `Limits for ${now}: ${F.inr(L.k401)}, plus ${F.inr(L.k401at50)} from age 50, or plus ${F.inr(L.k401at60)} at ages 60 to 63. The limits stay the same here, though they usually rise over time.`,
      watch: 'You pay income tax when you take the money out. Before age 59½ there is usually an extra 10% tax. Some employers let you keep their match only after a few years.',
      rel: ['ira', 'retirement', 'sip'],
    },
    {
      id: 'ira', cat: 'invest', name: 'Roth or traditional IRA', d: 'Compare what you keep from each after tax.',
      icon: '<path d="M12 4v16M7 20h10M5 7h14"/><path d="M5 7l-2.500 6h5zM19 7l-2.500 6h5z"/>',
      q: 'Should I pay the tax now or later?',
      f: [money('a', 'You can save each year, before tax', 6000, { max: L.ira + L.iraAt50 }), years('n', 'For how long', 30), perc('now', 'Your income tax rate now', 22, { zero: true, max: 60 }), perc('later', 'Your tax rate when you retire', 12, { zero: true, max: 60 }), perc('r', H.RET, 7, { max: 50 })],
      run(v) {
        const x = W.nowOrLater(v.a, v.n, v.r, v.now, v.later), diff = x.later - x.now, same = Math.abs(diff) < 1;
        return {
          main: [same ? 'Both leave you with the same' : diff > 0 ? 'Traditional leaves you with more' : 'Roth leaves you with more', same ? x.now : Math.abs(diff), 'inr'], rows: [['Roth, after tax', x.now, 'inr'], ['Traditional, after tax', x.later, 'inr'], ['You save before tax, in total', v.a * v.n, 'inr']],
          say: same ? 'When your tax rate is the same now and later, there is no difference. Roth then has one advantage: you know the tax is already paid.' : diff > 0 ? `You expect a lower tax rate later (${v.later}% instead of ${v.now}%), so paying the tax later is better.` : `You expect a higher tax rate later (${v.later}% instead of ${v.now}%), so paying the tax now is better.`,
          chart: { x: x.points.map((p) => p.year), xl: 'Year', series: [{ n: 'Roth', d: x.points.map((p) => p.now) }, { n: 'Traditional', d: x.points.map((p) => p.later) }] },
        };
      },
      about: 'Both are retirement accounts you open yourself. With a Roth IRA you pay tax now and nothing when you take the money out later. With a traditional IRA you save tax now and pay it later.',
      how: `The same money before tax goes into both. Roth loses today’s tax at the start, traditional loses the later tax at the end. The limit for ${now} is ${F.inr(L.ira)}, or ${F.inr(L.ira + L.iraAt50)} from age 50.`,
      watch: `High earners cannot put money directly in a Roth IRA. For ${now} the limit starts to shrink at ${F.inr(L.roth.single[0])} of income if you are single and ${F.inr(L.roth.joint[0])} for couples. The tax saving on a traditional IRA can also shrink if you have a plan at work.`,
      rel: ['401k', 'retirement', 'lumpsum'],
    },
    {
      id: 'capital-gains', cat: 'stocks', name: 'Capital gains tax', d: 'Check the tax on shares you sold at a profit.',
      icon: '<path d="M6 18L18 6"/><circle cx="7.500" cy="7.500" r="2.500"/><circle cx="16.500" cy="16.500" r="2.500"/>',
      q: 'I sold shares at a profit. How much federal tax do I pay?',
      f: [pick('term', 'You held them for', { long: 'More than 1 year', short: '1 year or less' }), money('buy', 'Total buy value', 10000), money('sell', 'Total sell value', 15000), pick('status', 'You file taxes as', R.status), money('income', 'Your other taxable income', 60000, { zero: true, help: 'After the standard deduction.' }), yearPick, money('cost', 'Fees', 0, { zero: true })],
      run(v) {
        const t = W.usGains(v), gain = t.gain;
        if (gain <= 0) return { main: ['Tax', 0, 'inr'], rows: [['Loss', -gain, 'inr']], say: gain === 0 ? 'There is no profit, so there is no tax.' : `You made a loss of ${F.inr(-gain)}. You can take it off other gains, then up to ${F.inr(R.lossLimit)} a year off other income, and carry the rest forward.` };
        const o = W.usGains({ ...v, term: v.term === 'long' ? 'short' : 'long' });
        return {
          main: ['Federal tax to pay', t.total, 'inr'],
          rows: [['Profit', gain, 'inr'], ...(v.term === 'long' ? [['Taxed at 0%', t.at[0], 'inr'], ['Taxed at 15%', t.at[1], 'inr'], ...(t.at[2] ? [['Taxed at 20%', t.at[2], 'inr']] : [])] : []), ...(t.niit ? [[`Extra ${R.niit.rate}% tax on investment income`, t.niit, 'inr']] : []), ['You keep', gain - t.total, 'inr']],
          say: v.term === 'short' ? `Because you held them for 1 year or less, the profit is taxed like your salary. ${o.total < t.total - 1 ? `Holding for more than 1 year would have cost ${F.inr(o.total)}, which is ${F.inr(t.total - o.total)} less.` : ''}` : t.total === 0 ? 'Your income is low enough that this long-term profit is taxed at 0%.' : `Holding for more than 1 year helped. Sold earlier, the tax would have been ${F.inr(o.total)}.`,
        };
      },
      about: 'When you sell shares at a profit, you pay a part of it as tax. If you held them for more than 1 year, the rate is 0%, 15% or 20%, depending on your income. If you held them for less, it is taxed like your salary.',
      how: `Long-term profit is stacked on top of your other income, using IRS limits for the year you pick. The extra ${R.niit.rate}% applies above ${F.inr(R.niit.single)} of income (${F.inr(R.niit.joint)} for couples), and is estimated by adding back the standard deduction.`,
      watch: 'State tax is not included, and many states tax gains too. If you sell at a loss and buy the same share within 30 days, you usually cannot use that loss. This is called a wash sale.',
      rel: ['reinvest', '401k', 'average'],
    },
  ], { '401k': ['balance', 'rate', 'raise'], ira: ['r'], 'capital-gains': ['year', 'cost'] });

  const band = (y, s, i) => { const a = R.years[y].income[s]; return i === 6 ? `Over ${F.inr(a[5])}` : `Up to ${F.inr(a[i])}`; };
  Object.assign(CO, {
    home: ['401k', 'ira', 'capital-gains', 'reinvest', 'average', 'lumpsum', 'mortgage', 'holidays'],
    find: '401(k), tax, compound interest', terms: { '401k': 'retirement employer match 403b', ira: 'roth traditional retirement', 'capital-gains': 'irs long short term stocks' },
    clock: { zone: 'America/New_York', open: 570, close: 960, early: 780, name: 'New York time', source: 'the NYSE holiday calendar', check: 'the NYSE website', also: 'Nasdaq normally keeps the same days.' },
    holidays: [['2026-12-24', 'Christmas Eve', 'early'], ['2026-12-25', 'Christmas Day'], ['2027-01-01', 'New Year’s Day'], ['2027-01-18', 'Martin Luther King, Jr. Day'], ['2027-02-15', 'Washington’s Birthday'], ['2027-03-26', 'Good Friday'], ['2027-05-31', 'Memorial Day'], ['2027-06-18', 'Juneteenth, observed'], ['2027-07-05', 'Independence Day, observed'], ['2027-09-06', 'Labor Day'], ['2027-11-25', 'Thanksgiving Day'], ['2027-11-26', 'Day after Thanksgiving', 'early'], ['2027-12-24', 'Christmas Day, observed'],
      ['2028-01-17', 'Martin Luther King, Jr. Day'], ['2028-02-21', 'Washington’s Birthday'], ['2028-04-14', 'Good Friday'], ['2028-05-29', 'Memorial Day'], ['2028-06-19', 'Juneteenth'], ['2028-07-03', 'Day before Independence Day', 'early'], ['2028-07-04', 'Independence Day'], ['2028-09-04', 'Labor Day'], ['2028-11-23', 'Thanksgiving Day'], ['2028-11-24', 'Day after Thanksgiving', 'early'], ['2028-12-25', 'Christmas Day']],
    rates: () => ({
      intro: `Federal rates as of ${R.asOf}. State taxes are separate.`,
      tables: [
        ...['2026', '2027'].map((y) => [`Shares held more than 1 year, ${y}`, ['You file as', '0% up to', '15% up to', '20%'], Object.entries(R.status).map(([k, n]) => [n, F.inr(R.years[y].gains[k][0]), F.inr(R.years[y].gains[k][1]), 'Above that'])]),
        [`Income tax, ${now}`, ['Rate', 'Single', 'Married, together', 'Head of household'], R.rates.map((r, i) => [r + '%', band(now, 'single', i), band(now, 'joint', i), band(now, 'head', i)])],
        ['Retirement account limits', ['Account', '2026', '2027'], [['401(k)', 'k401'], ['401(k), extra from age 50', 'k401at50'], ['401(k), extra at ages 60 to 63', 'k401at60'], ['IRA', 'ira'], ['IRA, extra from age 50', 'iraAt50']].map(([n, k]) => [n, F.inr(R.years[2026][k]), F.inr(R.years[2027][k])])],
      ],
      after: `The limits above use your taxable income, after the standard deduction. For ${now} that deduction is ${F.inr(L.deduction.single)} if you are single and ${F.inr(L.deduction.joint)} for couples. High earners pay an extra ${R.niit.rate}% on investment income.`, source: 'Source: IRS.',
    }),
    scam: { look: 'Look up the person or firm on FINRA BrokerCheck or the SEC’s adviser search before paying anything.', help: 'Call your bank or card company straight away and ask them to stop the payment. Report it to the FBI at <strong>ic3.gov</strong> and to the FTC at <strong>reportfraud.ftc.gov</strong>. The first few hours matter most.' },
  });
  EE.learnFor({
    account: 'For retirement, start with a 401(k) if your employer adds money, then an IRA. For other goals, open a normal brokerage account.', regulator: 'Look it up free on FINRA BrokerCheck.', noun: 'FINRA or SEC register',
    extraTerms: [['401(k)', 'A retirement account from your job. Many employers add money too.', '401k'], ['Roth IRA', 'A retirement account where you pay tax now and take the money out tax-free later.', 'ira'], ['NYSE and Nasdaq', 'The two main US stock exchanges, the marketplaces where shares are bought and sold.', 'holidays'], ['S&P 500', 'A scorecard for the market. It follows about 500 of the largest US companies.', ''], ['Wash sale', 'Selling at a loss and buying the same share within 30 days. You usually cannot use that loss for tax yet.', 'capital-gains'], ['Short and long term', 'Held for 1 year or less is short term. Longer is long term, and is usually taxed less.', 'capital-gains']],
  });
})();
