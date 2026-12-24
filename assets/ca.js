/* Canada: tools, holidays, rates page and safety contacts. Rates are in world-calc.js. */
(function () {
  const W = window.World, R = W.WORLD.ca, EE = window.EE, { CO, F, words, add, H } = EE, { money, perc, years, pick, growth, RET } = H;
  const Q = W.taxYears(R.tfsa), now = Q.now, two = (o) => Q.show.map((y) => F.inr(o[y])), tfsa = R.tfsa[now], rrsp = R.rrsp[now];
  const rate = (k = 't', l = 'Your top tax rate', d = 30) => perc(k, l, d, { zero: true, max: 60, help: 'Federal and provincial together. Usually between 20% and 54%.' });
  const half = (g, t) => g * (R.inclusion / 100) * (t / 100);
  add([
    {
      id: 'tfsa', cat: 'invest', name: 'TFSA', d: 'See how your TFSA grows and the tax it saves.',
      icon: '<path d="M12 3l8 3v6c0 5-3.500 7.500-8 9-4.500-1.500-8-4-8-9V6z"/><path d="M9 12l2 2 4-4"/>',
      q: 'What can my TFSA grow to?',
      f: [money('a', 'Every year', tfsa, { help: `The new room for ${now} is ${F.inr(tfsa)}. You can use unused room from earlier years too.` }), years('n', 'For how long', 20), perc('r', RET, 6, { max: 50 }), rate()],
      run(v) {
        const s = W.shelter(v.a, v.n, v.r, (g) => half(g, v.t));
        return { main: ['Your TFSA could be worth', s.value, 'inr'], rows: [['You put in', s.invested, 'inr'], ['Growth, tax-free', s.gain, 'inr'], ['Tax saved, if you sold it all at the end', s.tax, 'inr']], say: `You keep all ${words(s.value)}. In a normal account, selling everything at the end could cost about ${words(s.tax)} in tax.`, chart: growth(s.points) };
      },
      about: `TFSA means Tax-Free Savings Account. You put in money you already paid tax on, and it grows without any more tax. For ${now} you get ${F.inr(tfsa)} of new room. You can take money out at any time.`,
      how: `You pay in once a year, at the start. The tax saved compares it with a normal account where ${R.inclusion}% of the profit is taxed.`,
      watch: 'Putting in more than your room costs ' + R.rule.over + '% a month. If you take money out, you get that room back only next year.',
      rel: ['tfsa-or-rrsp', 'rrsp', 'fhsa'],
    },
    {
      id: 'rrsp', cat: 'invest', name: 'RRSP', d: 'Find your limit and your tax refund.',
      icon: '<path d="M4 20V10l8-6 8 6v10z"/><path d="M12 9v7M9.500 13.500l2.500 2.500 2.500-2.500"/>',
      q: 'How much can I put in my RRSP, and what do I get back?',
      f: [money('income', 'Your earned income last year', 80000), money('a', 'You want to put in', 8000), rate(), years('n', 'Leave it for', 25), perc('r', RET, 6, { zero: true, max: 50 })],
      run(v) {
        const lim = Math.min(v.income * R.rrspShare / 100, rrsp), back = v.a * v.t / 100, end = v.a * (1 + v.r / 100) ** v.n;
        return { main: ['Tax you save now', back, 'inr'], rows: [[`New room for ${now}`, lim, 'inr'], ['It really costs you', v.a - back, 'inr'], [`Worth after ${v.n} years, before tax`, end, 'inr']], say: `${v.a > lim ? `This is more than the ${F.inr(lim)} of new room you get this year. Check your notice of assessment for unused room from earlier years. ` : `This fits inside your new room of ${F.inr(lim)}. `}You pay income tax on the money when you take it out later.` };
      },
      about: `RRSP means Registered Retirement Savings Plan. Money you put in lowers your taxable income today, and you pay tax only when you take it out. For example, $5,000 at a 30% tax rate saves you $1,500 now.`,
      how: `New room is ${R.rrspShare}% of last year’s earned income, up to ${F.inr(rrsp)} for ${now}. The tax saved is your deposit × your top tax rate.`,
      watch: 'A workplace pension lowers your room. A large deposit can push part of your saving into a lower tax rate, so the real refund may be a little smaller.',
      rel: ['tfsa-or-rrsp', 'tfsa', 'retirement'],
    },
    {
      id: 'tfsa-or-rrsp', cat: 'invest', name: 'TFSA or RRSP', d: 'Compare what you keep from each after tax.',
      icon: '<path d="M12 4v16M7 20h10M5 7h14"/><path d="M5 7l-2.500 6h5zM19 7l-2.500 6h5z"/>',
      q: 'Which one should I fill first?',
      f: [money('a', 'You can save each year, before tax', 8000), years('n', 'For how long', 25), rate('now', 'Your top tax rate now', 30), rate('later', 'Your tax rate when you retire', 22), perc('r', RET, 6, { max: 50 })],
      run(v) {
        const x = W.nowOrLater(v.a, v.n, v.r, v.now, v.later), diff = x.later - x.now, same = Math.abs(diff) < 1;
        return {
          main: [same ? 'Both leave you with the same' : diff > 0 ? 'RRSP leaves you with more' : 'TFSA leaves you with more', same ? x.now : Math.abs(diff), 'inr'], rows: [['TFSA', x.now, 'inr'], ['RRSP, after tax', x.later, 'inr']],
          say: same ? 'When your tax rate is the same now and later, there is no difference. A TFSA is then more flexible, because you can take money out at any time.' : diff > 0 ? `You expect a lower tax rate later (${v.later}% instead of ${v.now}%), so the RRSP wins. This works only if you invest the tax refund too.` : `You expect a higher tax rate later (${v.later}% instead of ${v.now}%), so the TFSA wins.`,
          chart: { x: x.points.map((p) => p.year), xl: 'Year', series: [{ n: 'TFSA', d: x.points.map((p) => p.now) }, { n: 'RRSP', d: x.points.map((p) => p.later) }] },
        };
      },
      about: 'With a TFSA you pay tax now and nothing later. With an RRSP you save tax now and pay it when you take the money out. The better one depends on whether your tax rate will be lower or higher when you retire.',
      how: 'The same money before tax goes into both. The TFSA loses today’s tax at the start, the RRSP loses the later tax at the end.',
      watch: 'Money from an RRSP counts as income when you are older and can lower some government benefits, such as OAS. Money from a TFSA does not.',
      rel: ['tfsa', 'rrsp', 'retirement'],
    },
    {
      id: 'capital-gains', cat: 'stocks', name: 'Capital gains tax', d: 'Check the tax on shares you sold at a profit.',
      icon: '<path d="M6 18L18 6"/><circle cx="7.500" cy="7.500" r="2.500"/><circle cx="16.500" cy="16.500" r="2.500"/>',
      q: 'I sold shares at a profit. How much tax do I pay?',
      f: [money('buy', 'Total buy value', 10000), money('sell', 'Total sell value', 15000), rate(), money('cost', 'Fees', 0, { zero: true })],
      run(v) {
        const g = v.sell - v.buy - v.cost, tax = half(Math.max(0, g), v.t);
        if (g <= 0) return { main: ['Tax', 0, 'inr'], rows: [['Loss', -g, 'inr']], say: g === 0 ? 'There is no profit, so there is no tax.' : `You made a loss of ${F.inr(-g)}. You can take it off gains from this year, the last 3 years or any future year.` };
        return { main: ['Tax to pay', tax, 'inr'], rows: [['Profit', g, 'inr'], ['Taxed part', g * R.inclusion / 100, 'inr'], ['You keep', g - tax, 'inr']], say: `Only ${R.inclusion}% of your profit is taxed, so you really pay ${F.pct((tax / g) * 100)} of it. Inside a TFSA there would be no tax at all.` };
      },
      about: `When you sell shares at a profit, ${R.inclusion}% of the profit is added to your income and taxed. For example, on a $1,000 profit you pay tax on $500. How long you held the shares does not matter.`,
      how: `Tax = profit × ${R.inclusion}% × your top tax rate. A planned increase of the ${R.inclusion}% was cancelled in 2025.`,
      watch: 'If you buy the same share within 30 days before or after selling at a loss, you usually cannot use that loss. A very large profit can also push you into a higher tax rate.',
      rel: ['tfsa', 'reinvest', 'average'],
    },
    {
      id: 'fhsa', cat: 'invest', name: 'First home savings (FHSA)', d: 'See your savings and tax refund for a first home.',
      icon: '<path d="M4 11l8-7 8 7v9H4z"/><path d="M12 11v6M9 14h6"/>',
      q: 'How fast can I save for my first home?',
      f: [money('a', 'Every year', R.fhsa.year, { max: R.fhsa.year }), years('n', 'For how long', 5, { max: R.fhsa.years }), rate(), perc('r', RET, 4, { zero: true, max: 50 })],
      run(v) {
        let pot = 0, put = 0; const points = [{ year: 0, invested: 0, value: 0 }];
        for (let y = 1; y <= v.n; y++) { const x = Math.min(v.a, R.fhsa.life - put); pot = (pot + x) * (1 + v.r / 100); put += x; points.push({ year: y, invested: put, value: pot }); }
        const back = put * v.t / 100;
        return { main: ['For your first home', pot, 'inr'], rows: [['You put in', put, 'inr'], ['Tax you save along the way', back, 'inr'], ['Growth, tax-free', pot - put, 'inr']], say: `You also save about ${words(back)} in income tax. Put that towards the home too and you would have ${words(pot + back)}.${put >= R.fhsa.life ? ` You reach the ${F.inr(R.fhsa.life)} lifetime limit.` : ''}`, chart: growth(points) };
      },
      about: `FHSA means First Home Savings Account. What you put in lowers your taxable income, like an RRSP, and you pay no tax when you use it for your first home. You can put in ${F.inr(R.fhsa.year)} a year, up to ${F.inr(R.fhsa.life)} in total.`,
      how: 'You pay in once a year, at the start. The tax saved is what you put in × your top tax rate.',
      watch: `The account can stay open for ${R.fhsa.years} years at most. If you do not buy a home, you can move the money to an RRSP without tax. Taking it out in cash is taxed.`,
      rel: ['mortgage', 'tfsa', 'goal'],
    },
  ], { tfsa: ['r', 't'], rrsp: ['n', 'r'], 'tfsa-or-rrsp': ['r'], 'capital-gains': ['cost'], fhsa: ['r'] });

  Object.assign(CO, {
    home: ['mortgage', 'take-home', 'affordability', 'land-transfer-tax', 'tfsa', 'rrsp', 'fhsa', 'gst-hst', 'tfsa-or-rrsp', 'capital-gains', 'child-benefit', 'budget'],
    tries: ['90k salary Quebec', 'TFSA or RRSP?'],
    find: 'mortgage, take-home pay, TFSA', terms: { 'child-benefit': 'ccb kids family baby cra', tfsa: 'tax free savings account', rrsp: 'registered retirement refund', fhsa: 'first home', 'capital-gains': 'cra inclusion', 'take-home': 'income tax salary after tax paycheck net pay province', 'land-transfer-tax': 'ltt ptt welcome tax toronto closing', mortgage: 'home loan house payment prepayment cmhc biweekly amortization', loan: 'car loan auto loan student loan personal loan', cpp: 'pension retirement oas age', 'gst-hst': 'sales tax pst qst', card: 'debt interest apr minimum payment', budget: '50 30 20 spending monthly', 'pay-rate': 'hourly wage annual salary convert', 'rent-or-buy': 'renting buying house', affordability: 'how much house borrow income loan', sip: 'savings regular invest', lumpsum: 'interest savings growth' },
    clock: { zone: 'America/Toronto', open: 570, close: 960, early: 780, name: 'Toronto time', source: 'the Toronto Stock Exchange calendar', check: 'the TSX website' },
    holidays: W.comingHolidays('ca'),
    rates: () => ({
      intro: `As of ${R.asOf}. Your province adds its own income tax on top of the federal rates.`,
      tables: [
        ['Federal income tax', ['Rate', ...Q.show.map(String)], R.income[now].map(([top, r], i, a) => [r + '%', ...Q.show.map((y) => (top === Infinity ? `Over ${F.inr(R.income[y][i - 1][0])}` : `Up to ${F.inr(R.income[y][i][0])}`))])],
        ['Account limits', ['Account', ...Q.show.map(String)], [['TFSA, new room', ...two(R.tfsa)], [`RRSP, ${R.rrspShare}% of last year’s income up to`, ...two(R.rrsp)], ['FHSA, each year', F.inr(R.fhsa.year), F.inr(R.fhsa.year)]]],
        ['On your investments', ['What you earned', 'How it is taxed'], [['Profit on shares', `${R.inclusion}% of it is added to your income`], ['Dividends from Canadian companies', 'Added to your income, with a tax credit that lowers the tax'], ['Dividends from foreign companies', 'Fully added to your income'], ['Interest', 'Fully added to your income'], ['Anything inside a TFSA', 'No tax']]],
      ],
      after: 'There is no Canadian tax on each share trade. You pay only your broker’s fee, if it has one.', source: 'Based on figures published by the Canada Revenue Agency (CRA).',
    }),
    scam: { look: 'Look up the person or firm at aretheyregistered.ca before paying anything.', help: 'Call your bank straight away and ask it to stop the payment. Then call the Canadian Anti-Fraud Centre on <strong>1-888-495-8501</strong> and tell your local police. The first few hours matter most.' },
  });
  EE.learnFor({
    account: 'For most people a TFSA is a good first account, because you pay no tax on growth and can take money out at any time.', regulator: 'Look it up at aretheyregistered.ca.', noun: 'Canadian securities register',
    extraTerms: [['TFSA', 'An account where your money grows without tax, and you can take it out at any time.', 'tfsa'], ['RRSP', 'A retirement account that lowers your tax today. You pay tax when you take the money out.', 'rrsp'], ['FHSA', 'An account for saving for your first home, with a tax saving on the way in and no tax on the way out.', 'fhsa'], ['TSX', 'The Toronto Stock Exchange, Canada’s main marketplace for shares.', 'holidays'], ['Contribution room', 'The most you can still put into a TFSA, RRSP or FHSA. You can see yours in your CRA account.', 'tfsa'], ['Superficial loss', 'A loss you usually cannot use for tax, because you bought the same share again within 30 days.', 'capital-gains'], ['CRA', 'The Canada Revenue Agency. It collects income tax and pays many benefits.', ''], ['SIN', 'Your Social Insurance Number. You need it to work and for tax. Share it with very few people.', ''], ['T4', 'The slip from your employer that shows what you earned and what was taken off.', 'take-home'], ['Notice of assessment', 'The CRA’s answer to your tax return. It shows your refund or debt, and your RRSP room.', 'rrsp'], ['Net income', 'Your income after some deductions, such as RRSP. Many benefits depend on it.', 'child-benefit'], ['Marginal tax rate', 'The tax on your next dollar of income.', 'rrsp'], ['CPP', 'The Canada Pension Plan. You pay in from your wages and get a pension later.', 'cpp'], ['QPP', 'Quebec’s own version of the CPP.', 'cpp'], ['EI', 'Employment Insurance. Money when you lose your job, are ill or have a baby.', 'take-home'], ['OAS', 'Old Age Security. A monthly pension from 65, based on your years in Canada.', 'retirement'], ['GIS', 'The Guaranteed Income Supplement. Extra money for older people with a low income.', ''], ['Clawback', 'When you must give back a part of a benefit because your income is high.', ''], ['CCB', 'The Canada Child Benefit. A tax-free payment each month for families.', 'child-benefit'], ['CGEB', 'The Canada Groceries and Essentials Benefit. It replaced the GST credit in July 2026.', ''], ['RESP', 'An account for a child’s studies. The government adds 20% to a part of what you save.', 'sip'], ['RRIF', 'What an RRSP becomes by the end of the year you turn 71. You must take money out each year.', 'swp'], ['LIRA', 'A locked account for pension money from an old job.', 'retirement'], ['GIC', 'A deposit with a fixed rate for a fixed time.', 'lumpsum'], ['CDIC', 'The insurance that protects your deposits if a bank fails.', ''], ['MER', 'The yearly fee of a fund, as a percentage of your money.', 'percentage'], ['HELOC', 'A line of credit with your home as the guarantee.', 'loan'], ['Amortization', 'How long it takes to pay off the whole mortgage.', 'mortgage'], ['Term', 'How long your present mortgage deal lasts, often five years.', 'mortgage'], ['Stress test', 'The bank checks if you could still pay your mortgage at a higher rate.', 'affordability'], ['Mortgage insurance', 'Protects the bank when you put down less than 20%. You pay for it.', 'mortgage'], ['Consumer proposal', 'A legal deal to pay a part of your debts over up to five years.', 'loan'], ['Licensed Insolvency Trustee', 'The only person who can file a consumer proposal or a bankruptcy for you.', ''], ['NSF', 'Not enough money in the account, so a payment fails. The bank may charge a fee.', ''], ['Interac e-Transfer', 'A way to send money by email or phone number between Canadian banks.', ''], ['Overdraft', 'When the bank lets your account go below zero, for a price.', ''], ['Probate', 'The court’s proof that a will is valid.', ''], ['Power of attorney', 'A paper that lets someone you trust act for you.', ''], ['OBSI', 'A free service that looks at complaints about banks and investment firms.', ''], ['T2202', 'The slip that shows the tuition you paid.', ''], ['Instalments', 'Tax that you pay in parts during the year, often if you work for yourself.', 'take-home']],
  });
})();
