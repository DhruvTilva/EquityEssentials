/* United States: tools, holidays, rates page and safety contacts. Rates are in world-calc.js. */
(function () {
  const W = window.World, R = W.WORLD.us, EE = window.EE, { CO, F, words, add, H } = EE, { money, perc, whole, years, pick, growth } = H;
  const Q = W.taxYears(R.years), now = String(Q.now), L = R.years[now];
  const yearPick = pick('year', 'Tax year', Object.fromEntries(Q.show.map((y) => [y, String(y)])), { d: now });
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
      watch: `You pay income tax when you take the money out. Before age 59½ there is usually an extra ${R.rule.early}% tax. Some employers let you keep their match only after a few years.`,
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
          rows: [['Profit', gain, 'inr'], ...(v.term === 'long' ? [['Taxed at 0%', t.at[0], 'inr'], [`Taxed at ${R.gainRates[0]}%`, t.at[1], 'inr'], ...(t.at[2] ? [[`Taxed at ${R.gainRates[1]}%`, t.at[2], 'inr']] : [])] : []), ...(t.niit ? [[`Extra ${R.niit.rate}% tax on investment income`, t.niit, 'inr']] : []), ['You keep', gain - t.total, 'inr']],
          say: v.term === 'short' ? `Because you held them for 1 year or less, the profit is taxed like your salary. ${o.total < t.total - 1 ? `Holding for more than 1 year would have cost ${F.inr(o.total)}, which is ${F.inr(t.total - o.total)} less.` : ''}` : t.total === 0 ? 'Your income is low enough that this long-term profit is taxed at 0%.' : `Holding for more than 1 year helped. Sold earlier, the tax would have been ${F.inr(o.total)}.`,
        };
      },
      about: 'When you sell shares at a profit, you pay a part of it as tax. If you held them for more than 1 year, the rate is 0%, ' + R.gainRates[0] + '% or ' + R.gainRates[1] + '%, depending on your income. If you held them for less, it is taxed like your salary.',
      how: `Long-term profit is stacked on top of your other income, using IRS limits for the year you pick. The extra ${R.niit.rate}% applies above ${F.inr(R.niit.single)} of income (${F.inr(R.niit.joint)} for couples), and is estimated by adding back the standard deduction.`,
      watch: 'State tax is not included, and many states tax gains too. If you sell at a loss and buy the same share within 30 days, you usually cannot use that loss. This is called a wash sale.',
      rel: ['reinvest', '401k', 'average'],
    },
  ], { '401k': ['balance', 'rate', 'raise'], ira: ['r'], 'capital-gains': ['year', 'cost'] });

  const band = (y, s, i) => { const a = R.years[y].income[s]; return i === 6 ? `Over ${F.inr(a[5])}` : `Up to ${F.inr(a[i])}`; };
  Object.assign(CO, {
    home: ['mortgage', 'take-home', 'affordability', 'lumpsum', 'card', '401k', 'social-security', 'rent-or-buy', 'capital-gains', 'ira', 'refinance', 'budget'],
    tries: ['100k salary California vs Texas', 'What is a credit score?'],
    find: 'mortgage, paycheck, 401(k)', terms: { rmd: 'required minimum distribution ira withdrawal penalty', '401k': '401k retirement employer match 403b', ira: 'roth traditional retirement', 'capital-gains': 'irs long short term stocks', 'take-home': 'income tax salary after tax paycheck state net pay fica', mortgage: 'home loan house payment pmi property tax insurance hoa', loan: 'car loan auto loan student loan personal loan debt payoff', 'social-security': 'ssa retirement claim age benefits', refinance: 'refi lower rate mortgage', 'sales-tax': 'checkout price tax', card: 'debt interest apr minimum payment', budget: '50 30 20 spending monthly', 'pay-rate': 'hourly wage annual salary convert', 'rent-or-buy': 'renting buying house', affordability: 'how much house can i afford how much house borrow income loan', sip: 'savings regular invest', lumpsum: 'interest savings growth' },
    clock: { zone: 'America/New_York', open: 570, close: 960, early: 780, name: 'New York time', source: 'the NYSE holiday calendar', check: 'the NYSE website', also: 'Nasdaq normally keeps the same days.' },
    holidays: W.comingHolidays('us'),
    rates: () => ({
      intro: `Federal rates as of ${R.asOf}. State taxes are separate.`,
      tables: [
        ...Q.show.map((y) => [`Shares held more than 1 year, ${y}`, ['You file as', '0% up to', R.gainRates[0] + '% up to', R.gainRates[1] + '%'], Object.entries(R.status).map(([k, n]) => [n, F.inr(R.years[y].gains[k][0]), F.inr(R.years[y].gains[k][1]), 'Above that'])]),
        [`Income tax, ${now}`, ['Rate', 'Single', 'Married, together', 'Head of household'], R.rates.map((r, i) => [r + '%', band(now, 'single', i), band(now, 'joint', i), band(now, 'head', i)])],
        ['Retirement account limits', ['Account', ...Q.show.map(String)], [['401(k)', 'k401'], ['401(k), extra from age 50', 'k401at50'], ['401(k), extra at ages 60 to 63', 'k401at60'], ['IRA', 'ira'], ['IRA, extra from age 50', 'iraAt50']].map(([n, k]) => [n, ...Q.show.map((y) => F.inr(R.years[y][k]))])],
      ],
      after: `The limits above use your taxable income, after the standard deduction. For ${now} that deduction is ${F.inr(L.deduction.single)} if you are single and ${F.inr(L.deduction.joint)} for couples. High earners pay an extra ${R.niit.rate}% on investment income.`, source: 'Source: IRS.',
    }),
    scam: { look: 'Look up the person or firm on FINRA BrokerCheck or the SEC’s adviser search before paying anything.', help: 'Call your bank or card company straight away and ask them to stop the payment. Report it to the FBI at <strong>ic3.gov</strong> and to the FTC at <strong>reportfraud.ftc.gov</strong>. The first few hours matter most.' },
  });
  EE.learnFor({
    account: 'For retirement, start with a 401(k) if your employer adds money, then an IRA. For other goals, open a normal brokerage account.', regulator: 'Look it up free on FINRA BrokerCheck.', noun: 'FINRA or SEC register',
    extraTerms: [['401(k)', 'A retirement account from your job. Many employers add money too.', '401k'], ['Roth IRA', 'A retirement account where you pay tax now and take the money out tax-free later.', 'ira'], ['NYSE and Nasdaq', 'The two main US stock exchanges, the marketplaces where shares are bought and sold.', 'holidays'], ['S&P 500', 'A scorecard for the market. It follows about 500 of the largest US companies.', ''], ['Wash sale', 'Selling at a loss and buying the same share within 30 days. You usually cannot use that loss for tax yet.', 'capital-gains'], ['Short and long term', 'Held for 1 year or less is short term. Longer is long term, and is usually taxed less.', 'capital-gains'], ['APR', 'The yearly cost of a loan or card, with the main fees included. Use it to compare loans.', 'loan'], ['APY', 'What savings really earn in a year, with interest on interest.', 'lumpsum'], ['Deductible', 'What you pay first, before your insurance starts to pay.', ''], ['Copay', 'A fixed amount you pay for a doctor visit or a medicine.', ''], ['Coinsurance', 'Your share of a medical bill after the deductible, such as 20%.', ''], ['Out-of-pocket maximum', 'The most you pay in a year for covered care. After that, the plan pays.', ''], ['Premium', 'What you pay for insurance, usually every month.', ''], ['HSA', 'An account for health costs with no tax on the way in, on growth or on the way out. It needs a plan that allows it.', ''], ['FSA', 'An account from your employer for health costs. You must use most of it within the year.', ''], ['COBRA', 'The right to keep your employer’s health plan for a time after you leave, at full price.', ''], ['W-2', 'The yearly form from your employer that shows your pay and the tax taken out.', 'take-home'], ['W-4', 'The form that tells your employer how much tax to take out of your pay.', 'take-home'], ['1099', 'A form for income that is not a paycheck, such as contract work, interest or share sales.', ''], ['Standard deduction', 'The part of your income that you pay no federal income tax on, without listing anything.', 'take-home'], ['Tax credit', 'An amount taken straight off your tax. It is worth more than a deduction of the same size.', ''], ['FICA', 'Social Security and Medicare tax. It comes out of every paycheck.', 'take-home'], ['Withholding', 'Tax your employer takes from your pay and sends to the IRS for you.', 'take-home'], ['FICO score', 'The credit score most lenders use, from 300 to 850.', ''], ['Credit utilization', 'How much of your card limits you are using. Lower is better for your score.', 'card'], ['Secured card', 'A credit card that you open with a deposit. It helps you build credit.', 'card'], ['Cosigner', 'Someone who promises to pay your loan if you do not.', ''], ['Collection agency', 'A company that collects old debts for others, or buys them.', ''], ['Escrow', 'An account where your lender keeps money for property tax and home insurance.', 'mortgage'], ['PMI', 'Insurance you pay for when you put less than 20% down. It protects the lender, not you.', 'mortgage'], ['Closing costs', 'The fees for finishing a home purchase, often 2% to 5% of the price.', 'mortgage'], ['Preapproval', 'A lender’s letter that says how much you can probably borrow.', 'affordability'], ['HELOC', 'A credit line that uses your home as the guarantee.', ''], ['Equity', 'What your home is worth, minus what you still owe.', 'refinance'], ['FDIC', 'The government insurance that protects your bank money, up to a limit.', ''], ['CD', 'Certificate of deposit. A bank savings product with a fixed rate until a fixed date.', 'lumpsum'], ['Vesting', 'The time you must stay before your employer’s 401(k) money is really yours.', '401k'], ['RMD', 'The amount you must take out of retirement accounts each year from age 73.', 'rmd'], ['Beneficiary', 'The person who gets the money in an account or policy when you die.', ''], ['Probate', 'The court process that settles a person’s money and property after death.', ''], ['SNAP', 'Monthly help to buy food, once called food stamps.', '']],
  });
})();
