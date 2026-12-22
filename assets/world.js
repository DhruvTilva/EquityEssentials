/* Loaded only by the pages for countries other than India. It gives the shared tools local numbers and wording,
   adds tools that work in any country, and rewrites the Learn texts without India-only rules. */
(function () {
  const C = window.Calc, W = window.World, EE = window.EE, T = window.EE_TEXT, { TOOLS, CO, F, words, months, add, H } = EE, { money, perc, count, whole, years, pick, growth, balance, RET } = H, Y = CO.sym, m = (n) => Y + n.toLocaleString(CO.loc);

  /* ---------- shared tools: local wording and starting numbers ---------- */
  const DROP = ['emi', 'step-up-sip', 'bonus-split'];
  for (let i = TOOLS.length - 1; i >= 0; i--) if (DROP.includes(TOOLS[i].id)) TOOLS.splice(i, 1);
  // id: [new texts, new starting numbers]
  const LOCAL = {
    average: [{ about: `Did you buy the same share at different prices? This gives you one average price. For example, 10 shares at ${m(100)} and 10 shares at ${m(80)} make your average ${m(90)}.` }, { rows: [[10, 120], [6, 105], [8, 94]], now: 110 }],
    'target-average': [{ about: `When a share you own falls, buying more brings your average price down. For example, you hold 100 shares at ${m(50)} and the price is now ${m(40)}. Buying 100 more makes your average ${m(45)}.` }, { avg: 50, price: 40, target: 45 }],
    'position-size': [{ about: `This tells you how many shares to buy, so that one wrong trade costs you only a small part of your money. For example, with ${m(10000)} and a 1% limit, a wrong trade costs you about ${m(100)}.` }, { capital: 10000, entry: 50, stop: 48, target: 55 }],
    recovery: [{ about: `After a fall, a share has to rise by more than it fell. For example, ${m(100)} that falls 50% becomes ${m(50)}, and that ${m(50)} must double to become ${m(100)} again.` }, { put: 10000, now: 6500, rate: 8 }],
    pivot: [{}, { h: 125, l: 120, c: 123.5 }],
    ratios: [{ about: `These numbers help you judge a share’s price. P/E is what you pay for ${Y}1 of yearly profit. P/B compares the price with what the company owns after its debts. ROE shows how much profit it makes on shareholders’ money.` }, { price: 150, eps: 6, bv: 40, g: 12, fd: 4 }, { fd: 'Savings account rate, to compare' }],
    graham: [{}, { eps: 6, bv: 40, price: 90 }],
    dcf: [{}, { fcf: 500, g: 8, tg: 2.5, r: 9, debt: 300, sh: 100, price: 95 }],
    sip: [{ name: 'Monthly investing', about: `Put in a fixed amount every month and let it grow. For example, ${m(200)} a month for 10 years is ${m(24000)}. At 7% a year it becomes about ${F.inr(C.sip(200, 7, 10).value)}.`, how: 'Each payment is invested at the start of the month and grows at one-twelfth of the yearly return per month.', watch: 'Real returns jump around. Shares can be down for years and no fund can promise 7%. Try 4% too, and see if your plan still works.' }, { m: 300, r: 7, n: 20, step: 3, inf: 3 }],
    goal: [{ about: 'Are you saving for a house, a wedding or your child’s studies? Enter what it costs today and when you need the money. This adds the rise in prices and tells you how much to invest every month.' }, { goal: 40000, n: 10, inf: 3, r: 6, saved: 5000, step: 3 }],
    lumpsum: [{ name: 'Compound interest', d: 'See what your money becomes when growth earns growth.', about: `Compound interest means you earn on your money and on the growth it has already made. For example, ${m(10000)} at 7% a year becomes about ${F.inr(C.lumpsum(10000, 7, 10).value)} in 10 years.`, watch: 'Interest from a savings account is usually taxed every year, so what you keep can be lower than shown.' }, { p: 10000, r: 7, n: 20 }],
    swp: [{ name: 'Monthly income', about: 'Your savings stay invested and a fixed amount comes to you every month, like a salary. This shows how long your money will last.', watch: 'Taking money out can create tax to pay, unless it comes from a tax-free account.' }, { c: 400000, w: 1500, r: 5, n: 30, step: 3 }],
    retirement: [{ watch: 'This does not count a state pension or money from your employer. If you will get those, you need less than this.' }, { expense: 2500, age: 35, retire: 67, life: 90, saved: 20000, inflation: 3, pre: 7, post: 4 }],
    cagr: [{ about: `CAGR means Compound Annual Growth Rate. It turns your total growth into one yearly number, so you can compare it with a savings account. For example, ${m(10000)} that became ${m(20000)} in 10 years grew about 7.2% a year.` }, { from: 10000, to: 18000, n: 8, fd: 4 }],
    xirr: [{ about: `XIRR shows your real yearly return when you invested on different dates. For example, you put in ${m(1000)}, then ${m(1000)} more a year later. If it is worth ${m(2300)} after two years, you earned about 9.7% a year.` }, { rows: [['2023-01-10', 5000], ['2023-09-15', 3000], ['2024-06-20', 4000]], now: 15500 }],
    inflation: [{ about: `Inflation means prices go up every year, so the same money buys less. For example, at 3% a year, something that costs ${m(100)} today will cost about ${m(134)} in 10 years.` }, { p: 10000, inf: 3, r: 4 }],
    'option-payoff': [{ watch: 'Most option buyers lose money when the price does not move enough in time. Broker fees and taxes are not included here.' }, { k: 100, p: 2.5, lot: CO.id === 'uk' ? 1000 : 100, lots: 1, spot: 106 }, { lot: 'Shares in one contract', lots: 'Contracts' }],
    'option-price': [{ how: 'Black-Scholes model for European options, without dividends. Many share options can be used early, so their real price can be a little higher.' }, { s: 100, k: 102, days: 30, vol: 24, r: 4 }],
    percentage: [{ about: `Percent means “out of every 100”. For example, if a price goes from ${m(200)} to ${m(250)}, it is up 25%.` }, {}],
  };
  for (const [id, [text, start, labels]] of Object.entries(LOCAL)) {
    const t = TOOLS.find((x) => x.id === id); Object.assign(t, text);
    for (const f of t.f) { if (start[f.k] !== undefined) f.d = start[f.k]; if (labels?.[f.k]) f.l = labels[f.k]; }
  }
  const freq = TOOLS.find((t) => t.id === 'lumpsum').f.find((f) => f.k === 'f'); freq.opts = { 1: 'Once a year (funds, shares)', 4: 'Every 3 months', 12: 'Every month (many savings accounts)' };
  EE.CATS.options = 'Options';

  /* ---------- tools for any country ---------- */
  const canada = CO.id === 'ca';
  // Daily rates from the European Central Bank. Without them the visitor types the market rate.
  const MINE = { us: 'USD', uk: 'GBP', ca: 'CAD', au: 'AUD' }[CO.id], fx = W.live.fx, NAMES = { INR: 'Indian rupee', USD: 'US dollar', EUR: 'Euro', GBP: 'British pound', PHP: 'Philippine peso', MXN: 'Mexican peso', CAD: 'Canadian dollar', AUD: 'Australian dollar', NZD: 'New Zealand dollar', CNY: 'Chinese yuan', JPY: 'Japanese yen', SGD: 'Singapore dollar', HKD: 'Hong Kong dollar', MYR: 'Malaysian ringgit', IDR: 'Indonesian rupiah', THB: 'Thai baht', KRW: 'South Korean won', BRL: 'Brazilian real', ZAR: 'South African rand', TRY: 'Turkish lira', PLN: 'Polish zloty', RON: 'Romanian leu', HUF: 'Hungarian forint', CZK: 'Czech koruna', CHF: 'Swiss franc', SEK: 'Swedish krona', NOK: 'Norwegian krone', DKK: 'Danish krone', ILS: 'Israeli shekel' };
  const market = (to) => fx.rates[to] / fx.rates[MINE], tidy = (n) => +n.toPrecision(5);
  const targets = fx && Object.fromEntries(Object.entries(NAMES).filter(([c]) => c !== MINE && fx.rates[c]).map(([c, n]) => [c, `${n} (${c})`]));
  const fxDay = fx && new Date(fx.day + 'T00:00Z').toLocaleDateString(CO.loc, { day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC' });
  add([
    {
      id: 'reinvest', cat: 'invest', name: 'Dividend reinvestment', d: 'See what reinvested dividends add over time.',
      icon: '<path d="M5 12a7 7 0 0 1 12-5l2 2M19 12a7 7 0 0 1-12 5l-2-2"/><path d="M19 4v5h-5M5 20v-5h5"/>',
      q: 'What if I use my dividends to buy more shares?',
      f: [money('p', 'Amount in shares', 10000), perc('y', 'Dividend yield', 3, { max: 30 }), years('n', 'For how long', 20), perc('pg', 'Share price growth, per year', 5, { neg: true, zero: true, max: 50 }), perc('dg', 'Dividend growth, per year', 4, { neg: true, zero: true, max: 50 })],
      run(v) {
        const r = W.reinvest(v.p, v.y, v.dg, v.pg, v.n), extra = r.value - r.spent;
        return {
          main: ['With reinvesting', r.value, 'inr'], rows: [['If you spend the dividends', r.spent, 'inr'], ['Extra from reinvesting', extra, 'inr'], ['Dividends spent along the way', r.cash, 'inr'], ['Yearly dividend at the end', r.income, 'inr']],
          say: `Buying more shares with each dividend adds ${words(extra)} over ${v.n} years. By then your shares would pay about ${words(r.income)} a year.`,
          chart: { x: r.points.map((p) => p.year), xl: 'Year', series: [{ n: 'Reinvested', d: r.points.map((p) => p.value) }, { n: 'Dividends spent', d: r.points.map((p) => p.invested) }] },
        };
      },
      about: `A dividend is cash that a company pays you for holding its shares. You can spend it, or use it to buy more shares that pay dividends too. For example, a 3% yield on ${m(10000)} is ${m(300)} in the first year.`,
      how: 'Dividends are paid once a year and buy shares at that year’s price. “Dividends spent” adds the cash you received to the value of your shares.',
      watch: 'Companies can cut or stop dividends. Tax on dividends is not taken off here, and you may owe it even when you reinvest.',
      rel: ['lumpsum', 'sip', 'capital-gains'],
    },
    {
      id: 'mortgage', cat: 'daily', name: 'Mortgage or loan', d: 'Find your monthly payment and total interest.',
      icon: '<path d="M4 11l8-7 8 7v9H4z"/><path d="M9 13h6M9 16h6"/>',
      q: 'What will I pay every month, and what does the loan really cost?',
      f: [money('p', 'Amount you borrow', 300000), perc('r', 'Interest rate', CO.id === 'us' ? 6.5 : CO.id === 'au' ? 6 : 4.75, { zero: true, max: 60 }), years('n', 'For how long', CO.id === 'us' || CO.id === 'au' ? 30 : 25, { max: 40 }), money('x', 'Extra you pay every month', 100, { zero: true })],
      run(v) {
        const rate = canada ? W.canadaRate(v.r) : v.r, e = C.emi(v.p, rate, v.n * 12), i = rate / 1200, pay = e.pay + v.x;
        let bal = v.p, k = 0, cost = 0; while (bal > 0.005 && k < v.n * 12) { const add = bal * i; cost += add; bal = bal + add - Math.min(pay, bal + add); k++; }
        const sooner = v.n * 12 - k;
        return {
          main: ['Monthly payment', e.pay, 'inr2'], rows: [['Total interest', e.interest, 'inr'], ['Total you repay', e.total, 'inr'], ...(v.x ? [['Interest with the extra payment', cost, 'inr'], ['Loan finishes sooner by', months(sooner) || 'less than a month', 'x']] : [])],
          say: `You borrow ${words(v.p)} and pay back ${words(e.total)}.${v.x && sooner ? ` Paying ${F.inr(v.x)} extra every month saves ${words(e.interest - cost)} in interest.` : ''}`,
          chart: balance(e.points, 'Loan left'),
        };
      },
      about: `Enter what you borrow, the interest rate and the years. You get your monthly payment and the real cost of the loan. For example, ${m(200000)} at 5% for 25 years costs about ${F.inr(C.emi(200000, canada ? W.canadaRate(5) : 5, 300).pay)} a month.`,
      how: canada ? 'Canadian fixed-rate mortgages add interest twice a year, so the monthly rate is worked out from that. Variable rates and personal loans often add it monthly and cost slightly more.' : 'Each month you pay that month’s interest and a part of the loan. The payment stays the same, so more of it goes to the loan over time.',
      watch: { us: 'Property tax, home insurance and mortgage insurance are not included. The interest rate shown is only a starting example.', uk: 'Most deals fix the rate for only 2 to 5 years, and it can change after that. Fees and insurance are not included.', ca: 'Most mortgages have a 5-year term, and the rate can change when you renew. Mortgage insurance and property tax are not included.', au: 'Most home loans have a variable rate, so the payment can change. Fees, stamp duty and mortgage insurance are not included.' }[CO.id],
      rel: ['inflation', 'goal', 'percentage'],
    },
    {
      id: 'transfer', cat: 'daily', name: 'Send money abroad', d: 'See the hidden cost in a transfer’s exchange rate.',
      icon: '<path d="M4 8h14l-4-4M20 16H6l4 4"/>',
      q: 'How much will really arrive, and what does the transfer cost?',
      f: [money('a', 'Amount you send', 1000), money('fee', 'Fee', 5, { zero: true }), ...(fx ? [pick('to', 'They receive', targets), count('o', `Rate the service gives you, for ${Y}1`, tidy(market('INR') * 0.98))] : [count('o', `Rate the service gives you, for ${Y}1`, 0.9), count('mk', `Normal market rate, for ${Y}1`, 0.93, { help: 'Search the web for today’s rate between the two currencies.' })])],
      run(v) {
        if (v.fee >= v.a) return { err: 'The fee has to be smaller than the amount you send.' };
        const mk = fx ? market(v.to) : v.mk, num = (n) => tidy(n).toLocaleString(CO.loc, { maximumFractionDigits: 6 });
        if (fx && !(v.o / mk > 0.7 && v.o / mk < 1.3)) return { err: `Type the rate the service gives you. The market rate is about ${num(mk)} ${v.to} for ${Y}1.` };
        const t = W.transfer(v.a, v.fee, v.o, mk);
        return {
          main: [fx ? `They receive, in ${v.to}` : 'They receive, in their currency', t.got, 'num'], rows: [...(fx ? [[`Market rate, ${fxDay}`, `${num(mk)} ${v.to}`, 'x']] : []), ['Fee', v.fee, 'inr2'], ['Hidden in the exchange rate', t.hidden, 'inr2'], ['Real total cost', t.cost, 'inr2'], ['Cost as a part of what you send', (t.cost / v.a) * 100, 'pct']],
          say: t.hidden > 0.005 ? `The fee is ${F.inr2(v.fee)}, but the weaker exchange rate costs you ${F.inr2(t.hidden)} more. In total you lose ${F.inr2(t.cost)}.` : 'The exchange rate is as good as the market rate, so the fee is the only cost.',
        };
      },
      about: `Many services say “low fee” and then give you a weaker exchange rate. ${fx ? 'Enter their rate' : 'Enter both rates'} to see the real cost and how much will arrive. Compare two services by looking at what the other person receives.`,
      how: `(Amount − fee) × the rate you are given. The hidden cost is the gap between that rate and the market rate.${fx ? ' Market rates come from the European Central Bank and are updated on working days.' : ''}`,
      watch: 'Rates change all day. The first numbers are only examples, so type in what the service offers you. The bank that receives the money may take a fee too.',
      rel: ['percentage', 'mortgage', 'inflation'],
    },
    {
      id: 'stock-split', cat: 'stocks', name: 'Stock split', d: 'See your shares and price after a split.',
      icon: '<rect x="4" y="4" width="7" height="7" rx="1.5"/><rect x="13" y="4" width="7" height="7" rx="1.5"/><rect x="4" y="13" width="7" height="7" rx="1.5"/><path d="M16.5 13.500v6M13.5 16.500h6"/>',
      q: 'The company announced a split. What happens to my shares?',
      f: [whole('qty', 'Shares you hold', 10), money('avg', 'Your average price', 400), whole('x', 'New shares', 4), whole('y', 'For every … old shares', 1)],
      run(v) {
        const b = C.bonusSplit('split', v.qty, v.avg, v.x, v.y), n = Math.floor(b.newQty + 1e-9), part = b.newQty - n > 1e-6;
        return { main: ['Shares you will have', n, 'num'], rows: [['New average price', b.newAvg, 'inr2'], ['Total cost, unchanged', v.qty * v.avg, 'inr'], ['Price becomes', (v.y / v.x) * 100, 'pct']], say: `Your ${F.num(v.qty)} shares become ${F.num(n)}, and the price moves to about ${F.pct((v.y / v.x) * 100)} of what it was. Your total value stays the same, so this is not a profit.${part ? ' The leftover fraction is often paid in cash.' : ''}` };
      },
      about: 'In a split, each share is cut into smaller ones. In a 4-for-1 split, 1 share becomes 4 and each costs a quarter of the old price. Your total value does not change.',
      how: 'New shares = old shares × new ÷ old. The average price is divided by the same number.',
      watch: 'A reverse split is the opposite: many shares become one. Companies often do it when their price has fallen very low, so check why.',
      rel: ['average', 'ratios', 'capital-gains'],
    },
  ], { reinvest: ['pg', 'dg'], mortgage: ['x'] });

  /* ---------- Learn pages ---------- */
  const cut = ['Demat account', 'NSE and BSE', 'Nifty 50 and Sensex', 'Delivery', 'T+1 settlement', 'STT', 'DP charge', 'Large, mid and small cap', 'Promoter holding', 'Pledged shares', 'SIP', 'SWP', 'Buyback', 'Upper and lower circuit', 'Bonus issue', 'Record date', 'Ex-date', 'Market cap', 'P/E ratio', 'ROE', 'Debt to equity', 'Index fund', 'Intraday', 'IPO', 'Stock split', 'Dividend yield', 'Dividend'];
  const relink = { 'dividend-yield': 'reinvest', 'mutual-funds': '', actions: '' };
  T.glossary = [
    ...T.glossary.filter((g) => !cut.includes(g[0])).map(([n, d, id]) => [n, d, id in relink ? relink[id] : id]),
    ['Market cap', `The price of the whole company: share price × number of shares. A ${Y}10 share is not cheaper than a ${m(1000)} share. Market cap tells you the size.`, 'ratios'],
    ['P/E ratio', `How much you pay for ${Y}1 of yearly profit. A P/E of 25 means ${Y}25 for each ${Y}1.`, 'ratios'],
    ['ROE', `Return on equity. Profit the company makes on each ${m(100)} of shareholders’ money.`, 'ratios'],
    ['Debt to equity', `How much the company has borrowed for every ${Y}1 of its owners’ money. High debt makes bad years dangerous.`, ''],
    ['Index fund', 'A low-cost fund that simply copies a list of companies, such as the biggest ones in a country.', 'sip'],
    ['ETF', 'A fund you can buy and sell on the stock exchange like a single share. Many ETFs are index funds.', 'sip'],
    ['Dividend', 'Part of the profit paid to shareholders in cash.', 'reinvest'], ['Dividend yield', 'Yearly dividend as a percent of the share price.', 'reinvest'],
    ['Ex-dividend date', 'To get a dividend, you must have bought the share before this date.', ''],
    ['Stock split', 'One share is cut into several cheaper ones. Total value does not change.', 'stock-split'],
    ['Buyback', 'The company buys its own shares, so each remaining share owns a little more of it.', ''],
    ['Day trading', 'Buying and selling the same share on the same day. Most people who try it lose money.', 'position-size'],
    ['IPO', 'The first time a company sells its shares to the public.', 'scam-check'],
    ['Compound interest', 'Earning growth on your money and on the growth it has already made.', 'lumpsum'],
    ['Exchange rate markup', 'The gap between the normal exchange rate and the weaker one you are given. It is a hidden fee.', 'transfer'],
  ];
  EE.learnFor = ({ account, extraTerms, regulator, noun }) => {
    T.glossary.push(...extraTerms);
    T.firstShare = [
      ['Build a cushion first', 'Keep a few months of expenses in a savings account, and clear credit card debt. Shares are for money you will not need for at least five years.', 'goal'],
      ['Pick the right account', account, CO.home[0]],
      [`Choose a broker you can check`, `Make sure the broker is registered. ${regulator} Compare yearly fees, trading fees and currency fees.`, 'scam-check'],
      ['Decide the amount before the company', 'Start small enough that losing half would not upset you. Many beginners do better starting with a low-cost index fund.', 'sip'],
      ['Study one company you understand', 'Read how it makes money. Check that sales and profit have grown for five years and that debt is manageable.', 'ratios'],
      ['Place a limit order', 'Enter the most you want to pay. Market orders can fill at a worse price than you saw.', 'average'],
      ['Write down why you bought it', 'One or two sentences. Sell if that reason stops being true, not because the price moved.', 'portfolio'],
      ['Look every three months, not every hour', 'Read the company’s results. Checking the price all day leads to more trades, more fees and more mistakes.', ''],
    ];
    T.scam = [
      ['It promises a fixed or guaranteed return from shares or trading', 3], ['You were added to a WhatsApp or Telegram group you did not ask to join', 2], ['You must pay by crypto, gift card, or a transfer to a person’s own account', 3],
      ['The app came from a link and not from the official app store, or the broker’s own website does not mention it', 3], [`They are not on the official ${noun}, or the details there do not match`, 3], ['They want your passcode, password, or remote access to your phone or computer', 3],
      ['You see profits in the app but must pay a tax or fee before you can withdraw', 3], ['You are told to hurry, or to keep it secret', 2], ['A famous person seems to recommend it in an advert or video', 2], ['It is a tiny company you had never heard of, and suddenly everyone is recommending it', 2],
    ];
  };
})();
