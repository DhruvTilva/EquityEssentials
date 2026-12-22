/* Pay, home, budget and pension tools for the countries other than India. The maths and rates are in more-calc.js. */
(function () {
  const M = window.More, W = window.World.WORLD, EE = window.EE, { TOOLS, CO, CATS, F, words, months, add, H } = EE, { money, perc, count, whole, years, pick } = H;
  const c = CO.id, R = W[c], Y = CO.sym, m = (n) => Y + n.toLocaleString(CO.loc), only = (x) => x[c], NO = { no: 'No', yes: 'Yes' };
  const span = (n) => months(n) || 'less than a month';
  // Two new groups. The mortgage and take-home tools move into them.
  const { stocks, value, invest, options } = CATS; for (const k in CATS) delete CATS[k];
  Object.assign(CATS, { home: 'Home', tax: 'Pay and tax', stocks, value, invest, options, daily: 'Debt and more' });
  TOOLS.find((t) => t.id === 'mortgage').cat = 'home';
  const RATE = { us: 6.5, uk: 4.75, ca: 4.75, au: 6 }[c], TERM = { us: 30, uk: 25, ca: 25, au: 30 }[c], DOWN = { us: 'Down payment', uk: 'Deposit', ca: 'Down payment', au: 'Deposit' }[c], HOME = { us: 400000, uk: 280000, ca: 600000, au: 800000 }[c];
  const ICON = {
    card: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 10h18M7 15h4"/>', afford: '<path d="M3 12l9-8 9 8"/><path d="M6 10v10h12V10"/><path d="M9 15l2 2 4-4"/>', choose: '<path d="M2 12l5-5 5 5"/><path d="M4 11v8h6v-8"/><circle cx="17" cy="9" r="3"/><path d="M17 12v8M17 17h3"/>',
    budget: '<circle cx="12" cy="12" r="9"/><path d="M12 3v9l6.500 6.200"/>', clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>', receipt: '<path d="M6 3h12v18l-3-2-3 2-3-2-3 2z"/><path d="M9.500 13.500l5-5"/><circle cx="9.500" cy="8.500" r=".8"/><circle cx="14.500" cy="13.500" r=".8"/>',
    pay: '<rect x="3" y="6" width="18" height="13" rx="2"/><path d="M3 10h18"/><circle cx="16.500" cy="14.500" r="1.300"/>', swap: '<path d="M4 8h14l-4-4M20 16H6l4 4"/>', key: '<path d="M3 11l9-7 9 7"/><path d="M6 9v11h12V9"/><path d="M10 14h4M12 12v4"/>', age: '<path d="M4 19V9M10 19V5M16 19v-7M22 19H2"/>', door: '<path d="M5 21V4h9v17M3 21h18"/><path d="M17 12h5M19.500 9.500L22 12l-2.500 2.500"/>',
  };

  /* ---------- pay ---------- */
  const paid = (net, gross, more) => `You keep ${F.pct((net / gross) * 100)} of your pay. If you earn ${F.inr(1000)} more, about ${F.inr(more)} of it reaches you.`;
  const YEARS = (known) => { const q = window.World.taxYears(known); return pick('year', 'Tax year', Object.fromEntries(q.show.map((y) => [y, String(y)])), { d: String(q.now) }); };
  const PAY = {
    us: () => {
      const names = Object.fromEntries(Object.entries(R.states).map(([k, s]) => [k, s.n]).sort((a, b) => (a[1] < b[1] ? -1 : 1)));
      return {
        name: 'Paycheck', d: 'See your take-home pay after federal and state tax.', q: 'How much of my pay will I really get?',
        f: [money('salary', 'Your yearly pay', 70000), pick('state', 'State where you live and work', names, { d: 'CA' }), pick('status', 'You file taxes as', R.status), pick('per', 'You are paid', { 26: 'Every 2 weeks', 24: 'Twice a month', 12: 'Every month', 52: 'Every week' }, { d: '26' }), perc('give', 'You put in a 401(k)', 5, { zero: true, max: 100 }), money('health', 'Health insurance taken from pay, per month', 0, { zero: true }), perc('local', 'City or county income tax', 0, { zero: true, max: 6, help: 'For example, about 3 to 4% in New York City and 2 to 3% in Maryland counties.' }), YEARS(R.years)],
        run(v) {
          const at = (salary) => M.usPay({ ...v, salary }), t = at(v.salary), s = R.states[v.state], many = +v.per;
          return {
            main: [`You get ${{ 26: 'every 2 weeks', 24: 'twice a month', 12: 'each month', 52: 'each week' }[many]}`, t.net / many, 'inr2'],
            rows: [['Take-home pay each year', t.net, 'inr'], ['Federal income tax', t.fed, 'inr'], ['Social Security', t.ss, 'inr'], ['Medicare', t.medicare, 'inr'], [`${s.n} income tax`, t.state, 'inr'], ...(t.city ? [['City or county tax', t.city, 'inr']] : []), ...(t.put401 ? [['Goes into your 401(k)', t.put401, 'inr']] : []), ...(t.care ? [['Health insurance', t.care, 'inr']] : [])],
            say: `${paid(t.net, v.salary, at(v.salary + 1000).net - t.net)}${s.single[0][1] === 0 && s.single.length === 1 ? ` ${s.n} has no tax on wages.` : ''}${s.rule === 'local' && !v.local ? ` Many places in ${s.n} also have a city or county income tax. Add yours under “More options”.` : s.rule === 'city' && !v.local ? ' If you live in New York City, add its tax under “More options”.' : ''}`,
          };
        },
        about: 'Your employer takes federal tax, state tax, Social Security and Medicare from your pay. This shows what reaches your bank account. All 50 states and Washington, D.C. are included.',
        how: `Federal bands and the standard deduction for the year you pick. Social Security is ${R.fica.ss}% up to ${F.inr(R.wageBase[2027] || Math.max(...Object.values(R.wageBase)))} of pay in 2027 (${F.inr(R.wageBase[2026])} in 2026), and Medicare is ${R.fica.medicare}%. State tax uses 2026 rules for a person with no children.`,
        watch: 'This is an estimate for one job. For a couple it counts only this pay. Child credits, state disability or leave insurance, bonuses and what you wrote on your W-4 change the real amount.', rel: ['pay-rate', 'budget', '401k'], more: ['give', 'health', 'local', 'year'],
      };
    },
    ca: () => ({
      name: 'Take-home pay', d: 'See your pay after tax, CPP and EI in any province.', q: 'How much of my salary will I really get?',
      f: [money('salary', 'Your yearly salary', 65000), pick('prov', 'Where you live', Object.fromEntries(Object.entries(R.names).sort((a, b) => (a[1] < b[1] ? -1 : 1))), { d: 'on' }), pick('per', 'You are paid', { 26: 'Every 2 weeks', 24: 'Twice a month', 12: 'Every month', 52: 'Every week' }, { d: '26' }), perc('give', 'You put in an RRSP at work', 0, { zero: true, max: 18 }), YEARS(R.pay)],
      run(v) {
        const at = (salary) => M.caPay({ ...v, salary }), t = at(v.salary), many = +v.per, Q = v.prov === 'qc';
        return {
          main: [`You get ${{ 26: 'every 2 weeks', 24: 'twice a month', 12: 'each month', 52: 'each week' }[many]}`, t.net / many, 'inr2'],
          rows: [['Take-home pay each year', t.net, 'inr'], ['Federal tax', t.fed, 'inr'], [`${R.names[v.prov]} tax`, t.prov, 'inr'], [Q ? 'Quebec Pension Plan (QPP)' : 'Canada Pension Plan (CPP)', t.cpp, 'inr'], [Q ? 'EI and parental insurance' : 'Employment Insurance (EI)', t.ei, 'inr'], ...(t.rrsp ? [['Goes into your RRSP', t.rrsp, 'inr']] : [])],
          say: paid(t.net, v.salary, at(v.salary + 1000).net - t.net),
        };
      },
      about: 'Your employer takes federal and provincial tax, CPP and EI from your salary. This shows what reaches your bank account in the province where you live.',
      how: `Tax bands from the Canada Revenue Agency for the year you pick, with the basic personal amounts. CPP is ${R.pay[2027].cpp[0]}% in 2027 and ${R.pay[2026].cpp[0]}% in 2026, with a second part on higher pay. The Ontario surtax and health premium are counted. For Quebec, both years use its 2026 tax bands.`,
      watch: 'This is an estimate for one job with only the basic credits. Work benefits, union dues, children and low-income credits change the real amount.', rel: ['pay-rate', 'budget', 'rrsp'], more: ['give', 'year'],
    }),
    au: () => ({
      name: 'Pay calculator', d: 'See your pay after tax, Medicare and HELP.', q: 'How much of my salary will I really get?',
      f: [money('salary', 'Your yearly salary', 90000), pick('inside', 'Is super included in that?', { no: 'No, super is paid on top', yes: 'Yes, it is a total package' }), pick('debt', 'HELP or HECS debt', NO), pick('per', 'You are paid', { 26: 'Every 2 weeks', 12: 'Every month', 52: 'Every week' }, { d: '26' })],
      run(v) {
        const at = (salary) => M.auPay({ salary, inside: v.inside === 'yes', debt: v.debt === 'yes' }), t = at(v.salary), many = +v.per;
        return {
          main: [`You get ${{ 26: 'every 2 weeks', 12: 'each month', 52: 'each week' }[many]}`, t.net / many, 'inr2'],
          rows: [['Take-home pay each year', t.net, 'inr'], ['Income tax', t.tax, 'inr'], ['Medicare levy', t.medicare, 'inr'], ...(v.debt === 'yes' ? [['Study loan repayment', t.loan, 'inr']] : []), ['Your employer pays into super', t.super, 'inr']], say: paid(t.net, t.pay, at(v.salary + 1000).net - t.net),
        };
      },
      about: 'Your employer takes income tax and the Medicare levy from your pay, and your study loan if you have one. This shows what reaches your bank account. Super is paid on top.',
      how: `Rates for ${R.year}, with the low income tax offset. The Medicare levy is ${R.medicare}%. Study loans take 15% of pay above ${F.inr(R.help.from)}, 17% above ${F.inr(R.help.mid)}, and never more than 10% of your pay. Employer super is ${R.sg}%.`,
      watch: 'This is for one job as an Australian resident who claims the tax-free threshold. The Medicare levy surcharge, salary packaging and other income are not counted. Your payslip can be slightly different and is settled at tax time.', rel: ['super', 'pay-rate', 'budget'], more: ['per'],
    }),
  };
  if (PAY[c]) { const { more, ...t } = PAY[c](); add([{ id: 'take-home', cat: 'tax', icon: ICON.pay, ...t }], { 'take-home': more }); }

  /* ---------- buying a home ---------- */
  const TAX_NAME = { uk: 'Stamp duty', ca: 'Land transfer tax', au: 'Stamp duty' }[c], costly = (tax, price) => `That is ${F.pct((tax / price) * 100)} of the price.`;
  const HOMETAX = {
    uk: () => {
      const A = R.home, band = (b) => b.map(([t, r]) => (t === Infinity ? `${r}% above that` : `${r}% up to ${F.inr(t)}`)).join(', '), buyers = { next: 'I am moving home', first: 'My first home', more: 'An extra home or a rental' };
      return {
        id: 'stamp-duty', name: 'Stamp duty on a home', d: 'Find the tax you pay when you buy a home.', q: 'How much tax will I pay when I buy this home?',
        f: [money('price', 'Price of the home', 300000), pick('buyer', 'You are buying', buyers), pick('place', 'Where the home is', { england: 'England or Northern Ireland', scotland: 'Scotland', wales: 'Wales' })],
        run(v) {
          const t = M.homeTax(v), o = M.homeTax({ ...v, buyer: 'next' });
          return {
            main: ['Tax to pay', t, 'inr'], rows: [['Price and tax together', v.price + t, 'inr'], ['Tax as a part of the price', (t / v.price) * 100, 'pct'], ...(v.buyer !== 'next' ? [['If you were moving home', o, 'inr']] : [])],
            say: t === 0 ? 'There is no tax to pay on this home.' : v.buyer === 'first' && t < o ? `Because it is your first home, you save ${F.inr(o - t)}.` : v.buyer === 'more' && t > o ? `Because you already own a home, you pay ${F.inr(t - o)} more.` : v.buyer === 'first' ? (v.place === 'wales' ? 'Wales has no special rate for first-time buyers.' : 'There is no first-time buyer saving at this price.') : `${costly(t, v.price)} You normally pay it within days of moving in.`,
          };
        },
        about: 'When you buy a home, you pay a tax on the price. It is called Stamp Duty in England and Northern Ireland, LBTT in Scotland and LTT in Wales. First-time buyers often pay less, and people who already own a home pay more.',
        how: `Each part of the price has its own rate. England: ${band(A.england)}. Scotland: ${band(A.scotland)}. Wales: ${band(A.wales)}. An extra home adds ${A.more}% in England and ${A.scotMore}% in Scotland.`,
        watch: `In England, first-time buyers pay nothing up to ${F.inr(A.first[0][0])}, but lose the whole saving above ${F.inr(A.first[1][0])}. People who live abroad pay 2% more there. A solicitor usually works out and pays the tax for you.`, rel: ['mortgage', 'affordability', 'lisa'],
      };
    },
    ca: () => ({
      id: 'land-transfer-tax', name: TAX_NAME, d: 'Find the tax you pay when you buy a home.', q: 'How much tax will I pay when I buy this home?',
      f: [money('price', 'Price of the home', 650000), pick('place', 'Where the home is', { toronto: 'Toronto', on: 'Ontario, outside Toronto', bc: 'British Columbia', montreal: 'Montreal', qc: 'Quebec, outside Montreal', mb: 'Manitoba', nb: 'New Brunswick', ns: 'Halifax, Nova Scotia', pe: 'Prince Edward Island', nl: 'Newfoundland and Labrador', ab: 'Alberta', sk: 'Saskatchewan' }), pick('first', 'Is it your first home?', NO), pick('fresh', 'Is it a newly built home?', NO)],
      run(v) {
        if (v.place === 'toronto' && v.price > 3e6) return { err: 'Toronto has extra rates for homes above $3 million. Please use the City of Toronto’s own calculator for this price.' };
        const first = v.first === 'yes', fresh = v.fresh === 'yes', t = M.landTax({ ...v, first, fresh }), fee = ['ab', 'sk', 'nl'].includes(v.place);
        return {
          main: [fee ? 'Fee to pay' : 'Tax to pay', t.total, 'inr'], rows: [...(t.city ? [['Ontario tax', t.tax, 'inr'], ['Toronto tax', t.city, 'inr']] : []), ...(t.off ? [['Taken off for you', t.off, 'inr']] : []), ['Price and tax together', v.price + t.total, 'inr'], ['Tax as a part of the price', (t.total / v.price) * 100, 'pct']],
          say: `${fee ? `${{ ab: 'Alberta', sk: 'Saskatchewan', nl: 'Newfoundland and Labrador' }[v.place]} has no land transfer tax, only a registration fee.` : t.total < 1 ? 'You do not have to pay this tax.' : costly(t.total, v.price)}${t.off > 1 ? ` You save ${F.inr(t.off)}.` : first && !fee && !['pe'].includes(v.place) ? ' There is no first-time buyer saving here at this price.' : ''}`,
        };
      },
      about: 'Most provinces charge a tax when a home gets a new owner. You pay it in cash when you take over the home, so you need it on top of your down payment. Toronto charges its own tax too.',
      how: 'Each part of the price has its own rate, for example 0.5% to 2.5% in Ontario and 1% to 3% in British Columbia. First-time buyers can save up to $4,000 in Ontario, $4,475 more in Toronto and $8,000 in British Columbia.',
      watch: 'First-time savings have conditions, such as living in the home and being a citizen or permanent resident. Buyers from abroad can pay much more. Many other cities in Quebec and Nova Scotia have their own rates.', rel: ['mortgage', 'affordability', 'fhsa'], more: ['fresh'],
    }),
    au: () => {
      const states = { nsw: 'New South Wales', vic: 'Victoria', qld: 'Queensland', wa: 'Western Australia', sa: 'South Australia', tas: 'Tasmania', act: 'ACT', nt: 'Northern Territory' };
      return {
        id: 'stamp-duty', name: 'Stamp duty', d: 'Find the duty on a home in any state.', q: 'How much stamp duty will I pay on this home?',
        f: [money('price', 'Price of the home', 750000), pick('state', 'State or territory', states), pick('buyer', 'You are buying', { next: 'A home to live in', first: 'My first home', invest: 'An investment property' }), pick('fresh', 'Is it a newly built home?', NO)],
        run(v) {
          const t = M.auDuty({ ...v, fresh: v.fresh === 'yes' });
          return {
            main: ['Stamp duty', t.tax, 'inr'], rows: [...(t.saved > 1 ? [['Normal duty', t.full, 'inr'], ['You save', t.saved, 'inr']] : []), ['Price and duty together', v.price + t.tax, 'inr'], ['Duty as a part of the price', (t.tax / v.price) * 100, 'pct']],
            say: `${t.tax < 1 ? 'You pay no duty on this home.' : costly(t.tax, v.price)}${v.buyer === 'first' ? (t.saved > 1 ? ` ${v.state === 'act' ? 'This is for people who have not owned a home in the last 5 years.' : 'Check the conditions, such as how soon you must move in.'}` : v.state === 'sa' ? ' South Australia gives first home buyers a saving only on a new home.' : ` ${states[v.state]} has no first home saving at this price.`) : ''}`,
          };
        },
        about: 'Stamp duty is a state tax you pay when you buy a home. It is often the biggest cost after the deposit. Every state has its own rates, and most help first home buyers.',
        how: `Rates and first home rules of each state for ${R.year}. For example, New South Wales has no duty for a first home up to $800,000, Victoria up to $600,000 and Queensland up to $700,000.`,
        watch: 'Small registration fees are not included. Buyers from abroad pay extra. States also give grants and off-the-plan savings that are not counted here, so check your state revenue office before you sign.', rel: ['mortgage', 'affordability', 'rent-or-buy'], more: ['fresh'],
      };
    },
  };
  if (HOMETAX[c]) { const { more = [], ...t } = HOMETAX[c](); add([{ cat: 'home', icon: ICON.key, ...t }], { [t.id]: more }); }

  const income = money('income', only({ us: 'Income of everyone buying, per year', uk: 'Income of everyone buying, per year', ca: 'Income of everyone buying, per year', au: 'Income of everyone buying, per year' }), { us: 100000, uk: 55000, ca: 120000, au: 130000 }[c]), debts = money('debts', 'Other loan payments, per month', c === 'uk' ? 0 : 300, { zero: true }), down = money('down', `Your ${DOWN.toLowerCase()}`, { us: 40000, uk: 30000, ca: 50000, au: 120000 }[c], { zero: true }), rate = perc('rate', 'Mortgage interest rate', RATE, { zero: true, max: 30 }), term = years('years', 'Years of the mortgage', TERM, { max: 40 });
  const payRow = (r) => ['Monthly payment', r.pay, 'inr'];
  const AFFORD = {
    us: () => ({
      f: [income, debts, down, rate, term, perc('extra', 'Property tax and insurance, per year', 1.5, { zero: true, max: 8, help: 'As a part of the home’s price. It is about 0.5% to 3%, depending on the state.' })], more: ['years', 'extra'],
      run(v) {
        const r = M.usAfford(v); if (r.price <= v.down) return { err: 'Your other loan payments leave no room for a mortgage. Try a smaller amount there, or a bigger income.' };
        return { main: ['Home you can afford, about', r.price, 'inr'], rows: [['You would borrow', r.loan, 'inr'], payRow(r), ['Property tax and insurance, per month', r.side, 'inr']], say: `At this price, your home costs ${F.inr(r.pay + r.side)} a month, which is ${F.pct(((r.pay + r.side) * 1200) / v.income)} of your income before tax.${r.byDebt ? ' Your other debts are holding the number down.' : ''}${v.down < r.price * 0.2 ? ' With less than 20% down you usually pay mortgage insurance too.' : ''}` };
      },
      how: 'It uses the 28/36 rule that many lenders start from. Your home should cost at most 28% of your income before tax, and all your debts together at most 36%.', watch: 'Lenders may offer you more than this. That does not mean you can live comfortably with it. Keep money for repairs, moving and closing costs, which are often 2 to 5% of the loan.',
    }),
    ca: () => ({
      f: [income, debts, down, rate, term, money('home', 'Property tax, heating and half of condo fees, per month', 450, { zero: true })], more: ['years', 'home'],
      run(v) {
        const r = M.caAfford(v); if (r.price < 1000) return { err: 'With these numbers there is no room for a mortgage. Try a bigger down payment or smaller loan payments.' };
        return { main: ['Home you can afford, about', r.price, 'inr'], rows: [['Your mortgage', r.loan, 'inr'], payRow(r), ...(r.fee > 1 ? [['Mortgage insurance, added to the loan', r.fee, 'inr']] : []), ['Rate used for the stress test', r.test, 'pct']], say: r.held ? 'Your down payment is what holds the number down. Saving more would let you buy at a higher price.' : `Lenders check that you could still pay if the rate were ${F.pct(r.test)}. That is why this is lower than you may expect.` };
      },
      how: `Housing costs can be up to 39% of your income before tax, and all debts up to 44%. The payment is tested at your rate plus ${R.stress.add}%, or ${R.stress.floor}% if that is higher. With less than 20% down, mortgage insurance of 2.8% to 4% of the loan is added.`, watch: 'Each lender has its own limits. You also need cash for land transfer tax and legal costs. The smallest down payment is 5% up to $500,000, 10% on the part above that, and 20% from $1.5 million.',
    }),
    uk: () => ({
      f: [income, down, rate, term, count('times', 'Lender allows this many times your income', 4.5, { min: 1, max: 7, help: 'Most lenders stay near 4 to 4.5 times. Some go higher.' })], more: ['years', 'times'],
      run(v) {
        const loan = v.income * v.times, pay = M.monthly(loan, v.rate, v.years * 12), up = M.monthly(loan, v.rate + 2, v.years * 12), price = loan + v.down;
        return { main: ['Home you can afford, about', price, 'inr'], rows: [['You would borrow', loan, 'inr'], ['Monthly payment', pay, 'inr'], ['Payment if rates rise by 2%', up, 'inr'], ['Your deposit, as a part of the price', (v.down / price) * 100, 'pct']], say: `The payment would take ${F.pct((pay * 1200) / v.income)} of your income before tax.${v.down < price * 0.1 ? ' With a deposit under 10% there are fewer deals, and their rates are higher.' : ''}` };
      },
      how: 'The loan is your yearly income × the number a lender allows, and your deposit is added. The payment is worked out for a normal repayment mortgage.', watch: 'Lenders also look at your bills, loans, children and credit record, so you may be offered less. Keep money for stamp duty, a solicitor and a survey.',
    }),
    au: () => ({
      f: [income, money('spend', 'Living costs of your home, per month', 3500, { zero: true }), debts, down, rate, term], more: ['years', 'debts'],
      run(v) {
        const r = M.auAfford(v); if (r.loan < 1000) return { err: 'With these living costs and loans there is no room for a home loan.' };
        return { main: ['Home you can afford, about', r.price, 'inr'], rows: [['You could borrow', r.loan, 'inr'], payRow(r), ['Rate used for the bank’s test', r.test, 'pct']], say: r.capped ? 'The number is held at 6 times your income, because banks limit loans above that.' : `Banks check that you could still pay if the rate were ${F.pct(r.test)}. That is why this is lower than you may expect.` };
      },
      how: `Your pay after tax, less living costs and other loans, has to cover the payment at your rate plus ${R.buffer}%, which is the test banks must use. The loan is held at 6 times your income. Tax is worked out as if one person earns it all.`, watch: 'Two people who both earn pay less tax, so they can often borrow more. You also need cash for stamp duty and legal costs, and mortgage insurance if your deposit is under 20%.',
    }),
  }[c]();

  const OWN = { us: [2.5, 3, 7], uk: [1, 2, 2], ca: [2, 2.5, 5], au: [1.2, 5, 2.5] }[c];
  add([
    {
      id: 'affordability', cat: 'home', name: only({ us: 'Home affordability', uk: 'How much can I borrow?', ca: 'Mortgage affordability', au: 'Borrowing power' }), d: 'Find the home price that fits your income.', icon: ICON.afford, q: 'How expensive a home can I afford?',
      f: AFFORD.f, run: AFFORD.run, about: `Before you look at homes, know your number. Enter what you earn and what you have saved. You get a home price that lenders are likely to accept, and the payment that comes with it.`, how: AFFORD.how, watch: AFFORD.watch, rel: ['mortgage', c === 'us' ? 'rent-or-buy' : HOMETAX[c]().id, 'budget'],
    },
    {
      id: 'rent-or-buy', cat: 'home', name: 'Rent or buy', d: 'See which one leaves you with more money.', icon: ICON.choose, q: 'Should I rent or buy a home?',
      f: [money('price', 'Price of the home', HOME), money('rent', 'Rent for a similar home, per month', { us: 2000, uk: 1300, ca: 2400, au: 2800 }[c]), years('years', 'How long you will stay', 7, { max: 40 }), money('down', `Your ${DOWN.toLowerCase()}`, HOME / 5, { zero: true }), perc('rate', 'Mortgage interest rate', RATE, { zero: true, max: 30 }), perc('grow', 'Home price growth, per year', 3, { neg: true, zero: true, max: 20 }), perc('rentUp', 'Rent rises every year by', 3, { zero: true, max: 20 }), perc('earn', 'Return if you invest the money instead', 5, { zero: true, max: 20 }), perc('keep', 'Owner’s yearly costs', OWN[0], { zero: true, max: 10, help: 'Repairs, insurance and property tax, as a part of the home’s price.' }), perc('buyCost', 'Cost of buying', OWN[1], { zero: true, max: 15 }), perc('sellCost', 'Cost of selling', OWN[2], { zero: true, max: 15 })],
      run(v) {
        if (v.down > v.price) return { err: `Your ${DOWN.toLowerCase()} cannot be more than the price.` };
        const r = M.rentOrBuy({ ...v, term: TERM, canada: c === 'ca' }), gap = r.buy - r.rent, buy = gap > 0;
        return {
          main: [Math.abs(gap) < 500 ? 'Both cost about the same' : `${buy ? 'Buying' : 'Renting'} leaves you ahead by`, Math.abs(gap), 'inr'], rows: [['If you buy, you would have', r.buy, 'inr'], ['If you rent and invest, you would have', r.rent, 'inr'], ['Monthly mortgage payment', r.pay, 'inr'], ['Buying is better from', r.from ? `year ${r.from}` : `not within ${EE.H.plural(v.years, 'year')}`, 'x']],
          say: buy ? `After ${EE.H.plural(v.years, 'year')}, buying is better with these numbers. If you may move sooner, check a shorter time too.` : `After ${EE.H.plural(v.years, 'year')}, renting is better, but only if you really invest the money you save.`,
          chart: { x: r.points.map((p) => p.year), xl: 'Year', series: [{ n: 'Buy', d: r.points.map((p) => p.buy) }, { n: 'Rent and invest', d: r.points.map((p) => p.rent) }] },
        };
      },
      about: 'Rent is not always wasted money, and a home is not always a good deal. This compares both fairly. It counts the costs of owning, and what your deposit could earn if you invested it.',
      how: `Both people spend the same each month. Whoever pays less for housing invests the difference. The mortgage lasts ${TERM} years. At the end the home is sold, the loan is repaid and the cost of selling is taken off.`,
      watch: 'Nobody knows how home prices will move, so try 0% growth too. Tax savings and tax on investments are not counted. Feeling settled also has a value that no calculator can show.', rel: ['affordability', 'mortgage', 'lumpsum'],
    },
    {
      id: 'card', cat: 'daily', name: 'Credit card payoff', d: 'See when your card is clear and what it costs.', icon: ICON.card, q: 'How long until my credit card is paid off?',
      f: [money('bal', 'You owe now', 3000), perc('rate', 'Card interest rate, per year', { us: 22, uk: 24, ca: 21, au: 20 }[c], { zero: true, max: 100, help: 'Look for “APR” or “interest rate” on your statement.' }), money('pay', 'You pay every month', 100), money('more', 'And if you paid this much more', 50, { zero: true })],
      run(v) {
        const a = M.cardPayoff(v.bal, v.rate, v.pay); if (!a) return { err: `This never clears the card. The interest alone is about ${F.inr2((v.bal * v.rate) / 1200)} a month, so you have to pay more than that.` };
        const b = v.more ? M.cardPayoff(v.bal, v.rate, v.pay + v.more) : null, step = Math.ceil(a.months / 60) || 1, pts = a.points.filter((p, i) => i % step === 0 || i === a.points.length - 1);
        return {
          main: ['Your card is clear in', span(a.months), 'x'], rows: [['Interest you pay', a.interest, 'inr'], ['Total you pay', a.total, 'inr'], ...(b ? [[`Paying ${F.inr(v.pay + v.more)} a month`, span(b.months), 'x'], ['Interest you save', a.interest - b.interest, 'inr']] : [])],
          say: b ? `Paying ${F.inr(v.more)} more each month clears the card ${span(a.months - b.months)} sooner and saves you ${F.inr(a.interest - b.interest)}.` : `For every ${F.inr(100)} you owe now, you pay back ${F.inr((a.total / v.bal) * 100)}.`,
          chart: { x: pts.map((p) => p.month), xl: 'Month', xf: 'num', series: [{ n: 'You still owe', d: pts.map((p) => p.bal) }] },
        };
      },
      about: 'Card interest is very high, and small payments mostly cover the interest. Enter what you owe and what you pay each month. You see when the debt ends, and how much a little extra helps.',
      how: 'Every month, one-twelfth of the yearly rate is added to what you owe, and then your payment is taken off.', watch: `This works only if you stop using the card for new spending. ${{ us: 'A balance transfer card can lower the interest for a while, but check its fee.', uk: 'A 0% balance transfer card can help, but check its fee. If debt worries you, StepChange gives free help.', ca: 'If debt worries you, a non-profit credit counsellor can help for free or at low cost.', au: 'If debt worries you, call the free National Debt Helpline on 1800 007 007.' }[c]}`, rel: ['budget', 'mortgage', 'goal'],
    },
    {
      id: 'budget', cat: 'daily', name: 'Budget planner', d: 'See where your money goes and what is left.', icon: ICON.budget, q: 'Where does my money go each month?',
      f: [money('pay', 'Money you get each month, after tax', { us: 4500, uk: 2400, ca: 4200, au: 5600 }[c]), money('home', 'Rent or mortgage', { us: 1500, uk: 850, ca: 1500, au: 2000 }[c], { zero: true }), money('bills', 'Power, water, phone and internet', { us: 350, uk: 280, ca: 300, au: 350 }[c], { zero: true }), money('food', 'Food at home', { us: 500, uk: 300, ca: 500, au: 650 }[c], { zero: true }), money('move', 'Car, fuel and transport', { us: 550, uk: 250, ca: 450, au: 450 }[c], { zero: true }), money('must', 'Insurance, health, childcare and loans', { us: 400, uk: 150, ca: 250, au: 400 }[c], { zero: true }), money('fun', 'Eating out, shopping and fun', { us: 600, uk: 300, ca: 500, au: 700 }[c], { zero: true })],
      run(v) {
        const needs = v.home + v.bills + v.food + v.move + v.must, left = v.pay - needs - v.fun, part = (n) => F.pct((n / v.pay) * 100);
        return {
          main: [left >= 0 ? 'Left over each month' : 'You spend too much by', Math.abs(left), 'inr'], ...(left < 0 ? { tone: -1 } : {}), rows: [['Left over in a year', left * 12, 'inr']],
          table: { head: ['Part', 'You', 'Share', 'Guide'], rows: [['Needs', F.inr(needs), part(needs), `50% (${F.inr(v.pay * 0.5)})`], ['Fun', F.inr(v.fun), part(v.fun), `30% (${F.inr(v.pay * 0.3)})`], ['Saved', F.inr(left), left < 0 ? '−' + part(-left) : part(left), `20% (${F.inr(v.pay * 0.2)})`]] },
          say: left < 0 ? 'More goes out than comes in. Start with the biggest amount you can change, not the smallest.' : left >= v.pay * 0.2 ? 'You keep 20% or more, which is a strong position. Move it to savings on the day you are paid.' : `To save 20%, you would need ${F.inr(v.pay * 0.2 - left)} more each month.${needs > v.pay * 0.5 ? ` Your needs take ${part(needs)}, so that is the first place to look.` : ''}`,
        };
      },
      about: 'Enter what comes in and what goes out each month. You see what is left, next to the simple 50/30/20 guide: half for needs, 30% for fun and 20% for saving.',
      how: 'Left over = money in − all spending. Needs are your home, bills, food, transport and other costs you cannot skip.', watch: 'The guide is only a starting point. In an expensive city, needs often take more than half. Add yearly costs, such as holidays and repairs, as one-twelfth each month.', rel: ['card', 'goal', 'take-home'],
    },
    {
      id: 'pay-rate', cat: 'tax', name: 'Hourly pay to salary', d: 'Turn hourly pay into yearly pay, or the other way.', icon: ICON.clock, q: 'What is my pay per hour, month and year?',
      f: [money('amount', 'Your pay', { us: 25, uk: 15, ca: 25, au: 35 }[c]), pick('per', 'That is for one', { hour: 'Hour', day: 'Day', week: 'Week', month: 'Month', year: 'Year' }), count('hours', 'Hours you work each week', { us: 40, uk: 37.5, ca: 40, au: 38 }[c], { min: 1, max: 100 }), count('weeks', 'Paid weeks in a year', 52, { min: 1, max: 52, help: 'Use fewer if some of your time off is not paid.' })],
      run(v) {
        const r = M.payRate(v.amount, v.per, v.hours, v.weeks), all = [['Per hour', r.hour, 'inr2', 'hour'], ['Per day, 5 days a week', r.day, 'inr2', 'day'], ['Per week', r.week, 'inr', 'week'], ['Per month', r.month, 'inr', 'month'], ['Per year', r.year, 'inr', 'year']];
        return { main: v.per === 'year' ? ['Your pay per hour', r.hour, 'inr2'] : ['Your pay per year', r.year, 'inr'], rows: all.filter((x) => x[3] !== v.per && x[3] !== (v.per === 'year' ? 'hour' : 'year')).map((x) => x.slice(0, 3)), say: `${F.inr(1)} more per hour is ${F.inr(v.hours * v.weeks)} more in a year, before tax.` };
      },
      about: `Compare jobs that show pay in different ways. For example, ${m(20)} an hour for 40 hours a week is about ${m(41600)} a year. All amounts are before tax.`, how: 'Pay per year = pay per hour × hours a week × paid weeks. A month is one-twelfth of a year.',
      watch: `${{ us: 'Overtime is often paid at 1.5 times your hourly pay and is not added here.', uk: 'Overtime is not added. Paid holiday is part of the 52 weeks.', ca: 'Overtime is not added. Vacation pay may be added to hourly pay instead of paid time off.', au: 'Casual jobs pay about 25% more per hour, because they have no paid leave or sick days.' }[c]} When you compare two jobs, look at the benefits as well.`, rel: ['take-home', 'budget', 'percentage'],
    },
  ], { affordability: AFFORD.more, 'rent-or-buy': ['rentUp', 'earn', 'keep', 'buyCost', 'sellCost'], card: [], 'pay-rate': [] });

  /* ---------- sales tax ---------- */
  const way = pick('how', 'You want to', { add: 'Add the tax to a price', take: 'Find the tax inside a price' });
  const SALES = {
    us: { id: 'sales-tax', name: 'Sales tax', what: 'sales tax', f: [money('a', 'Price', 100), perc('r', 'Sales tax rate where you shop', 8, { zero: true, max: 15, help: 'State and local rates together. It is on any receipt.' }), way], rate: (v) => v.r, about: 'Price tags in the US usually do not include sales tax. This shows what you will really pay at the checkout, or how much tax is inside a total you already paid.', watch: 'Rates differ by state, county and city, up to about 11%. Oregon, Montana, New Hampshire and Delaware have no sales tax. Food and medicine often have a lower rate or none.' },
    uk: { id: 'vat', name: 'VAT', what: 'VAT', f: [money('a', 'Price', 100), way, pick('r', 'VAT rate', { main: `Standard, ${R.vat?.main}%`, low: `Reduced, ${R.vat?.low}%` })], rate: (v) => R.vat[v.r], about: 'VAT is a tax that is already inside most prices in shops. Use this to add VAT to a price, or to find the price before VAT.', watch: 'Most food, children’s clothes and books have no VAT. Home energy has the reduced rate. A common mistake is to take 20% off the full price. That gives the wrong answer.' },
    ca: { id: 'gst-hst', name: 'GST, HST and PST', what: 'sales tax', f: [money('a', 'Price', 100), pick('p', 'Where you buy', R.sales ? Object.fromEntries(Object.entries(R.names).sort((a, b) => (a[1] < b[1] ? -1 : 1)).map(([k, n]) => [k, `${n}, ${R.sales[k]}%`])) : { on: '' }, { d: 'on' }), way], rate: (v) => R.sales[v.p], about: 'Prices in Canada usually do not include tax. Pick your province to see what you will pay at the checkout, or how much tax is inside a total.', watch: 'Basic food and medicine from a pharmacy have no GST. Some things, such as children’s clothes, have a lower provincial tax in some provinces.' },
    au: { id: 'gst', name: 'GST', what: 'GST', f: [money('a', 'Price', 100), way], rate: () => R.gst, about: `GST is a ${R.gst}% tax that is already inside most prices in Australia. Use this to add GST to a price, or to find the price before GST.`, watch: 'Basic food, most health care and most education have no GST. A business must register for GST once its sales reach $75,000 a year.' },
  }[c];
  add([{
    id: SALES.id, cat: 'daily', name: SALES.name, d: `Add ${SALES.what} to a price, or take it out.`, icon: ICON.receipt, q: `What is the price with and without ${SALES.what}?`, f: SALES.f,
    run(v) { const r = SALES.rate(v), t = M.salesTax(v.a, r, v.how); return { main: v.how === 'add' ? ['Price with tax', t.after, 'inr2'] : ['Price before tax', t.before, 'inr2'], rows: [[`Tax at ${+r.toFixed(3)}%`, t.tax, 'inr2'], [v.how === 'add' ? 'Price before tax' : 'Price with tax', v.how === 'add' ? t.before : t.after, 'inr2']], say: v.how === 'add' ? `You pay ${F.inr2(t.tax)} in tax.` : `Of the ${F.inr2(v.a)} you paid, ${F.inr2(t.tax)} is tax.` }; },
    about: SALES.about, how: 'To add tax: price × (1 + rate). To find the price before tax: total ÷ (1 + rate).', watch: SALES.watch, rel: ['percentage', 'budget', 'transfer'],
  }]);

  /* ---------- one country only ---------- */
  // When to start a state pension: the same tool with each country's ages and rates.
  const START = {
    us: { id: 'social-security', name: 'Social Security', d: 'Compare starting at 62, 67 or 70.', q: 'When should I start Social Security?', full: 67, from: 62, to: 70, share: M.ssShare, d0: 2000, label: 'Your monthly amount at 67', help: 'Find it on your statement at ssa.gov.', about: 'You can start Social Security at any age from 62 to 70. Starting early means more payments, but each one is smaller for life. This shows which age gives you the most in total.', how: 'For people born in 1960 or later. Starting at 62 pays 70% of the amount at 67, and waiting until 70 pays 124%. Amounts are in today’s money, because payments rise with prices.', watch: 'If you work before 67 while taking it, a part of your payments can be held back. A husband or wife may also get money based on your record, and waiting can leave them more. Tax is not counted.', rel: ['401k', 'retirement', 'swp'] },
    ca: { id: 'cpp', name: 'When to start CPP', d: 'Compare starting at 60, 65 or 70.', q: 'When should I start my CPP pension?', full: 65, from: 60, to: 70, share: M.cppShare, d0: 850, label: 'Your monthly amount at 65', help: 'Find it in your My Service Canada Account.', about: 'You can start your CPP pension at any age from 60 to 70. Starting early means more payments, but each one is smaller for life. This shows which age gives you the most in total.', how: 'Each month before 65 takes off 0.6%, up to 36%. Each month after 65 adds 0.7%, up to 42%. Amounts are in today’s money, because payments rise with prices.', watch: 'Working years with little pay can change your amount if you wait. Old Age Security is separate and can start from 65. Tax is not counted. Quebec’s plan has similar rules and can start as late as 72.', rel: ['rrsp', 'retirement', 'swp'] },
  }[c];
  if (START) add([{
    ...Object.fromEntries(['id', 'name', 'd', 'q', 'about', 'how', 'watch', 'rel'].map((k) => [k, START[k]])), cat: 'invest', icon: ICON.age,
    f: [money('full', START.label, START.d0, { help: START.help }), whole('start', 'Age you want to start', START.full, { min: START.from, max: START.to }), whole('live', 'You may live until', 88, { min: START.to, max: 115 })],
    run(v) {
      const r = M.claim(v.full, START.share, START.from, START.to, v.live), at = (a) => r.list.find((x) => x.age === a), me = at(v.start), first = r.list[0], last = r.list.at(-1), even = M.evenAge(first, last);
      return {
        main: [`Each month from age ${v.start}`, me.month, 'inr'], rows: [[`Total by age ${v.live}`, me.total, 'inr'], ['Best age to start, if you live that long', `${r.best.age}`, 'x'], [`Total if you start at ${r.best.age}`, r.best.total, 'inr']],
        say: `Waiting from ${START.from} to ${START.to} pays off if you live past ${Math.floor(even)}. Before that, starting early gives more in total.`,
        table: { head: ['Start at', 'Each month', `Total by ${v.live}`], rows: r.list.map((x) => [String(x.age), F.inr(x.month), F.inr(x.total)]) },
      };
    },
  }]);
  if (c === 'us') add([{
    id: 'refinance', cat: 'home', name: 'Refinance', d: 'Check if a new mortgage saves you money.', icon: ICON.swap, q: 'Is it worth refinancing my mortgage?',
    f: [money('balance', 'You still owe', 300000), perc('rate', 'Your rate now', 7.25, { zero: true, max: 30 }), years('left', 'Years left', 27, { max: 40 }), perc('newRate', 'New rate', 6.25, { zero: true, max: 30 }), years('newYears', 'Years of the new loan', 30, { max: 40 }), money('cost', 'Closing costs', 6000, { zero: true })],
    run(v) {
      const r = M.refinance(v), better = r.save > 0;
      return {
        main: [better ? 'You save each month' : 'You pay more each month', Math.abs(r.save), 'inr'], rows: [['Payment now', r.now, 'inr'], ['New payment', r.next, 'inr'], ...(better ? [['Closing costs are earned back in', span(Math.ceil(r.even)), 'x']] : []), [r.total >= 0 ? 'Saved over the whole loan' : 'Extra cost over the whole loan', Math.abs(r.total), 'inr']],
        say: better && r.total < 0 ? 'Your payment falls, but you pay for longer, so the loan costs you more in the end. Ask for a shorter loan too.' : better ? `It is worth it if you keep this home for more than ${span(Math.ceil(r.even))}.` : r.total > 0 ? 'You pay more each month, but the loan ends sooner and costs less in total.' : 'This does not help you. The new loan costs more each month and in total.',
      };
    },
    about: 'Refinancing means replacing your mortgage with a new one, usually to get a lower rate. It has costs at the start. This shows what you save each month and how long it takes to earn those costs back.', how: 'Both payments are worked out for a fixed-rate loan. Closing costs ÷ monthly saving = months to earn them back.', watch: 'A new 30-year loan starts the clock again. If closing costs are added to the loan, you pay interest on them too. Compare offers from at least three lenders.', rel: ['mortgage', 'affordability', 'card'],
  }]);
  if (c === 'uk') add([{
    id: 'redundancy', cat: 'tax', name: 'Redundancy pay', d: 'Find the least your employer must pay you.', icon: ICON.door, q: 'How much redundancy pay should I get?',
    f: [whole('age', 'Your age', 42, { min: 16, max: 90 }), whole('years', 'Full years in this job', 8, { zero: true, max: 60 }), money('week', 'Your weekly pay, before tax', 650)],
    run(v) {
      if (v.age - v.years < 14) return { err: 'Please check your age and your years in this job.' };
      if (v.years < 2) return { main: ['Legal minimum', 0, 'inr'], rows: [], say: 'You need 2 full years in the job for the legal minimum. Your contract may still give you something, and you should get paid notice.' };
      const r = M.redundancy(v), L = R.leave;
      return { main: ['Legal minimum', r.total, 'inr'], rows: [['Weeks of pay', r.weeks, 'num'], ['Weekly pay that counts', r.pay, 'inr2'], ['Years that count', r.counted, 'num']], say: `This is tax-free. ${v.week > L.week ? `Only ${F.inr(L.week)} of your weekly pay counts by law. ` : ''}Your contract may promise more, so check it before you sign anything.` };
    },
    about: 'If your job disappears, your employer must pay you a minimum amount after 2 years of work. Each full year gives you half a week, one week, or one and a half weeks of pay, depending on your age.', how: `Each year counts for ½ week under age 22, 1 week from 22 to 40, and 1½ weeks from 41. Up to ${R.leave.years} years and ${F.inr(R.leave.week)} a week count, so the most is ${F.inr(R.leave.week * R.leave.years * 1.5)}. This is for jobs ending in ${R.year}.`, watch: 'Northern Ireland has its own weekly limit. Notice pay and unused holiday come on top, and those are taxed. ACAS gives free advice if something looks wrong.', rel: ['take-home', 'budget', 'goal'],
  }]);
})();
