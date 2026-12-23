/* Pay, home, budget and pension tools for the countries other than India. The maths and rates are in more-calc.js. */
(function () {
  const M = window.More, W = window.World.WORLD, EE = window.EE, { TOOLS, CO, CATS, F, words, months, add, H } = EE, { money, perc, count, whole, years, pick } = H;
  const c = CO.id, R = W[c], Y = CO.sym, m = (n) => Y + n.toLocaleString(CO.loc), only = (x) => x[c], NO = { no: 'No', yes: 'Yes' };
  const span = (n) => months(n) || 'less than a month';
  // Two new groups. The mortgage and take-home tools move into them.
  const { stocks, value, invest, options } = CATS; for (const k in CATS) delete CATS[k];
  Object.assign(CATS, { home: 'Home', tax: 'Pay and tax', stocks, value, invest, options, daily: 'Debt and more' });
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
        f: [money('salary', 'Your yearly pay', 70000), pick('state', 'State where you live and work', names, { d: 'CA' }), pick('status', 'You file taxes as', R.status), pick('per', 'You are paid', { 26: 'Every 2 weeks', 24: 'Twice a month', 12: 'Every month', 52: 'Every week' }, { d: '26' }), perc('give', 'You put in a 401(k)', 0, { zero: true, max: 100 }), money('health', 'Health insurance taken from pay, per month', 0, { zero: true }), perc('local', 'City or county income tax', 0, { zero: true, max: 6, help: 'For example, about 3 to 4% in New York City and 2 to 3% in Maryland counties.' }), YEARS(R.years)],
        run(v) {
          const at = (salary) => M.usPay({ ...v, salary }), t = at(v.salary), s = R.states[v.state], many = +v.per;
          return {
            main: [`You get ${{ 26: 'every 2 weeks', 24: 'twice a month', 12: 'each month', 52: 'each week' }[many]}`, t.net / many, 'inr2'],
            rows: [['Take-home pay each year', t.net, 'inr'], ['Federal income tax', t.fed, 'inr'], ['Social Security', t.ss, 'inr'], ['Medicare', t.medicare, 'inr'], [`${s.n} income tax`, t.state, 'inr'], ...(t.insure ? [['State insurance and leave', t.insure, 'inr']] : []), ...(t.city ? [['City or county tax', t.city, 'inr']] : []), ...(t.put401 ? [['Goes into your 401(k)', t.put401, 'inr']] : []), ...(t.care ? [['Health insurance', t.care, 'inr']] : [])],
            say: `${paid(t.net, v.salary, at(v.salary + 1000).net - t.net)}${s.single[0][1] === 0 && s.single.length === 1 ? ` ${s.n} has no tax on wages.` : ''}${s.rule === 'local' && !v.local ? ` Many places in ${s.n} also have a city or county income tax. Add yours under “More options”.` : s.rule === 'city' && !v.local ? ' If you live in New York City, add its tax under “More options”.' : ''}`,
          };
        },
        about: 'Your employer takes federal tax, state tax, Social Security and Medicare from your pay. This shows what reaches your bank account. All 50 states and Washington, D.C. are included.',
        how: `Federal bands and the standard deduction for the year you pick. Social Security is ${R.fica.ss}% up to ${Object.entries(R.wageBase).slice(-2).reverse().map(([y, x], i) => (i ? ` (${F.inr(x)} in ${y})` : `${F.inr(x)} of pay in ${y}`)).join('')}, and Medicare is ${R.fica.medicare}%. State tax is for a person with no children. It includes the state tax changes that were final in ${R.asOf}. A few states adjust their limits later. State insurance and paid leave show the most a worker can be asked to pay.`,
        watch: 'This is an estimate for one job. For a couple it counts only this pay. Child credits, bonuses and what you wrote on your W-4 change the real amount. Some employers pay part of the state insurance for you.', rel: ['pay-rate', 'budget', '401k'], more: ['give', 'health', 'local', 'year'],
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
      how: `Tax bands from the Canada Revenue Agency for the year you pick, with the basic personal amounts. CPP is ${Object.entries(R.pay).slice(-2).reverse().map(([y, x]) => `${x.cpp[0]}% in ${y}`).join(' and ')}, with a second part on higher pay. The Ontario surtax and health premium are counted. Quebec tax comes from the province’s own yearly table.`,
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
      how: `Rates for ${R.year}, with the low income tax offset. The Medicare levy is ${R.medicare}%. Study loans take ${R.helpRate[0]}% of pay above ${F.inr(R.help.from)}, ${R.helpRate[1]}% above ${F.inr(R.help.mid)}, and never more than ${R.helpRate[2]}% of your pay. Employer super is ${R.sg}%.`,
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
        const first = v.first === 'yes', fresh = v.fresh === 'yes', t = M.landTax({ ...v, first, fresh }), fee = ['ab', 'sk', 'nl'].includes(v.place);
        return {
          main: [fee ? 'Fee to pay' : 'Tax to pay', t.total, 'inr'], rows: [...(t.city ? [['Ontario tax', t.tax, 'inr'], ['Toronto tax', t.city, 'inr']] : []), ...(t.off ? [['Taken off for you', t.off, 'inr']] : []), ['Price and tax together', v.price + t.total, 'inr'], ['Tax as a part of the price', (t.total / v.price) * 100, 'pct']],
          say: `${fee ? `${{ ab: 'Alberta', sk: 'Saskatchewan', nl: 'Newfoundland and Labrador' }[v.place]} has no land transfer tax, only a registration fee.` : t.total < 1 ? 'You do not have to pay this tax.' : costly(t.total, v.price)}${t.off > 1 ? ` You save ${F.inr(t.off)}.` : first && !fee && !['pe'].includes(v.place) ? ' There is no first-time buyer saving here at this price.' : ''}`,
        };
      },
      about: 'Most provinces charge a tax when a home gets a new owner. You pay it in cash when you take over the home, so you need it on top of your down payment. Toronto charges its own tax too.',
      how: `Each part of the price has its own rate, for example ${R.land.on[0][1]}% to ${R.land.on.at(-1)[1]}% in Ontario. First-time buyers can save up to ${F.inr(R.first.on)} in Ontario, ${F.inr(R.first.toronto)} more in Toronto and ${F.inr(R.first.bc)} in British Columbia.`,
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
        how: `Rates and first home rules of each state for ${R.year}. For example, New South Wales has no duty for a first home up to ${F.inr(R.first.nsw[0])}, Victoria up to ${F.inr(R.first.vic[0])} and Queensland up to ${F.inr(R.first.qld[0])}.`,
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

  /* ---------- mortgage ---------- */
  const LTERM = { us: 30, uk: 25, ca: 25, au: 30 }[c];
  const extraField = money('x', 'Extra you pay every month', 0, { zero: true, more: true }), HALF = pick('half', 'How you pay', { no: 'Once a month', yes: 'Half of it every 2 weeks' }, { more: true });
  const MORT = {
    us: () => ({
      more: [perc('tax', 'Property tax, per year', 1.1, { zero: true, max: 6, help: 'As a part of the home price. It is about 0.3% to 2.5%, depending on the state.' }), money('ins', 'Home insurance, per year', 2000, { zero: true }), perc('pmi', 'Mortgage insurance (PMI), per year', 0.6, { zero: true, max: 3, help: 'Only counted if you pay less than 20% down.' }), money('hoa', 'HOA fees, per month', 0, { zero: true }), extraField],
      run(v, loan) {
        const r = M.homeLoan({ loan, rate: v.r, years: v.n, extra: v.x }), old = M.homeLoan({ loan, rate: v.r, years: v.n }), tax = (v.price * v.tax) / 1200, ins = v.ins / 12, pmi = v.down < v.price * 0.2 ? (loan * v.pmi) / 1200 : 0, end = pmi ? r.monthAt(v.price * 0.8) : 0;
        return { r, old, main: r.pay + v.x + tax + ins + pmi + v.hoa, label: 'You pay each month', rows: [['Loan and interest', r.pay + v.x, 'inr'], ['Property tax', tax, 'inr'], ['Home insurance', ins, 'inr'], ...(pmi ? [['Mortgage insurance (PMI)', pmi, 'inr']] : []), ...(v.hoa ? [['HOA fees', v.hoa, 'inr']] : [])], say: pmi ? `You can ask to stop paying PMI after about ${span(end)}, when you owe 80% of the price.` : 'Tax and insurance are part of your real payment, and they usually go up over the years.' };
      },
      how: 'The loan payment is fixed for the whole time. Property tax, insurance and any HOA fee are added for each month. Mortgage insurance is counted until you owe 80% of the price.', watch: 'Rates here are only examples. Closing costs of about 2% to 5% are not included. Your lender must drop PMI by itself when you owe 78% on schedule, but you can ask earlier.', about: 'See the full monthly cost of a home, not only the loan. It includes property tax, insurance and mortgage insurance, so there are no surprises later.',
    }),
    uk: () => ({
      more: [years('fixed', 'Your rate is fixed for', 5, { max: 40 }), perc('later', 'Rate after that', 7, { zero: true, max: 25, help: 'Lenders call it the standard variable rate. Yours is on their website.' }), extraField],
      run(v, loan) {
        const q = { loan, rate: v.r, years: v.n, fixed: v.fixed, later: v.later }, r = M.homeLoan({ ...q, extra: v.x }), old = M.homeLoan(q);
        return { r, old, main: r.pay + v.x, label: 'You pay each month', rows: [...(r.next ? [['If you stay on the lender’s rate after that', r.next + v.x, 'inr'], [`Still owed after ${v.fixed} ${v.fixed === 1 ? 'year' : 'years'}`, r.atChange.left, 'inr']] : []), ['Loan as a part of the price', (loan / v.price) * 100, 'pct']], say: r.next > r.pay * 1.02 ? `Look for a new deal about 6 months before the fixed rate ends. Doing nothing could cost ${F.inr(r.next - r.pay)} more each month.` : 'A bigger deposit often gets you a lower rate. The usual steps are 10%, 15%, 25% and 40%.' };
      },
      how: 'A normal repayment mortgage. After the fixed years, the payment is worked out again with the later rate for the time that is left.', watch: 'Many fixed deals let you overpay only 10% of the loan each year without a charge. Arrangement fees are not included. Interest-only mortgages work differently.', about: 'See what a mortgage costs each month, and what can happen when your fixed rate ends. Most people have to find a new deal every 2 to 5 years.',
    }),
    ca: () => ({
      more: [years('fixed', 'Length of your term', 5, { max: 10 }), HALF, extraField],
      run(v, bare) {
        const least = M.caMinDown(v.price); if (v.down < least - 0.01) return { err: `For this price you need at least ${F.inr(least)} down.` };
        const part = (bare / v.price) * 100, fee = part > 80 ? (bare * M.caFee(part, v.n)) / 100 : 0; if (fee && v.n > 30) return { err: 'With less than 20% down, the mortgage can last at most 30 years.' };
        const loan = bare + fee, q = { loan, rate: window.World.canadaRate(v.r), years: v.n }, half = v.half === 'yes', r = M.homeLoan({ ...q, extra: v.x, half }), old = M.homeLoan(q), at = r.points[Math.min(v.fixed, r.points.length - 1)];
        return { r, old, main: half ? r.pay / 2 + (v.x * 12) / 26 : r.pay + v.x, label: half ? 'You pay every 2 weeks' : 'You pay each month', rows: [...(fee ? [['Mortgage insurance, added to the loan', fee, 'inr']] : []), [`Still owed after ${v.fixed} ${v.fixed === 1 ? 'year' : 'years'}`, at.left, 'inr'], ['Interest paid by then', at.interest, 'inr']], say: fee ? 'With less than 20% down, you must pay for mortgage insurance. It protects the lender, not you.' : `Your rate is set again after ${v.fixed} ${v.fixed === 1 ? 'year' : 'years'}, so leave room in your budget for a higher payment.` };
      },
      how: 'Canadian fixed-rate mortgages add interest twice a year, so the monthly rate is worked out from that. Half payments every 2 weeks make 26 a year, which equals one extra monthly payment.', watch: 'Variable rates add interest monthly and cost slightly more. Property tax, heating and condo fees are not included. Breaking a mortgage early can bring a large charge.', about: 'See your mortgage payment, the insurance you may need, and what you still owe when your term ends and the rate is set again.',
    }),
    au: () => ({
      more: [money('offset', 'Money in your offset account', 0, { zero: true, help: 'You pay no interest on this part of the loan.' }), HALF, money('fee', 'Loan fees, per month', 10, { zero: true }), extraField],
      run(v, loan) {
        const q = { loan, rate: v.r, years: v.n }, half = v.half === 'yes', r = M.homeLoan({ ...q, extra: v.x, half, offset: v.offset }), old = M.homeLoan(q), up = M.monthly(loan, v.r + 1, v.n * 12) - r.pay;
        return { r, old, main: half ? r.pay / 2 + ((v.x + v.fee) * 12) / 26 : r.pay + v.x + v.fee, label: half ? 'You pay every fortnight' : 'You pay each month', rows: [['If the rate goes up by 1%, each month', r.pay + up + v.x + v.fee, 'inr'], ['Loan as a part of the price', (loan / v.price) * 100, 'pct']], say: v.down < v.price * 0.2 ? 'With less than 20% deposit, lenders usually charge mortgage insurance (LMI). It is not included here.' : `Most home loans have a variable rate. A rise of 1% would add ${F.inr(up)} a month.` };
      },
      how: 'The payment is worked out for the full loan. Money in an offset account and extra payments do not change it, but they end the loan sooner. Half payments every fortnight make 26 a year, which equals one extra monthly payment.', watch: 'Stamp duty and lenders mortgage insurance are not included. Ask if a cheaper loan without an offset account suits you better.', about: 'See your home loan repayment, what a rate rise would do, and how much an offset account or extra payments save you.',
    }),
  }[c]();
  add([{
    id: 'mortgage', cat: 'home', name: 'Mortgage', d: { us: 'See your full monthly payment, with tax and insurance.', uk: 'See your payment now and when your deal ends.', ca: 'See your payment, insurance and what you will owe.', au: 'See your repayment and what an offset saves.' }[c], icon: '<path d="M4 11l8-7 8 7v9H4z"/><path d="M9 13h6M9 16h6"/>', q: 'What will my mortgage really cost each month?',
    f: [money('price', 'Price of the home', HOME), money('down', DOWN, Math.round(HOME * 0.2), { zero: true }), perc('r', 'Interest rate', RATE, { zero: true, max: 25 }), years('n', 'For how long', LTERM, { max: 40 }), ...MORT.more],
    run(v) {
      if (v.down >= v.price) return { err: `Your ${DOWN.toLowerCase()} covers the whole price, so you do not need a mortgage.` };
      const loan = v.price - v.down, a = MORT.run(v, loan); if (a.err) return a;
      const { r, old } = a, less = old.interest - r.interest, sooner = v.n * 12 - r.months;
      return {
        main: [a.label, a.main, 'inr'], rows: [...a.rows, ['You borrow', r.points[0].left, 'inr'], ['Total interest', r.interest, 'inr'], ...(less > 1 ? [['Interest you save', less, 'inr'], ['Finished sooner by', span(sooner), 'x']] : [])], say: a.say,
        chart: { x: r.points.map((p) => p.year), xl: 'Year', series: [{ n: 'Loan left', d: r.points.map((p) => p.left) }, { n: 'Interest paid so far', d: r.points.map((p) => p.interest) }] },
      };
    },
    about: MORT.about, how: MORT.how, watch: MORT.watch, rel: ['affordability', 'rent-or-buy', { us: 'refinance', uk: 'stamp-duty', ca: 'land-transfer-tax', au: 'stamp-duty' }[c]],
  }]);

  /* ---------- family, retirement and job loss ---------- */
  const KIDS = '<circle cx="9" cy="7" r="3"/><path d="M3 20v-3a6 6 0 0 1 12 0v3"/><circle cx="18" cy="12" r="2"/><path d="M18 16a3 3 0 0 1 3 3v1"/>', LEGACY = '<path d="M6 3h9l4 4v14H6z"/><path d="M15 3v4h4M9 12h7M9 16h4"/>', DRAW = '<path d="M4 10h16v10H4z"/><path d="M12 13v4M8 6l4-4 4 4M12 2v8"/>';
  if (c === 'us') add([{
    id: 'rmd', cat: 'invest', name: 'Required withdrawal (RMD)', d: 'See how much you must take from your IRA or 401(k).', icon: DRAW, q: 'How much do I have to withdraw from my IRA this year?',
    f: [whole('age', 'Age you turn this year', 75, { min: 50, max: 110 }), money('balance', 'Account value on December 31 last year', 400000), perc('grow', 'Growth you expect, per year', 5, { max: 20 })],
    run(v) {
      if (v.age < 73) return { main: ['You must withdraw', 0, 'inr'], rows: [], say: 'You do not have to take money out yet. The rule starts at age 73, or at 75 if you were born in 1960 or later.' };
      const list = M.rmd(v.age, v.balance, v.grow), a = list[0];
      return { main: ['You must withdraw this year', a.take, 'inr'], rows: [['Per month', a.take / 12, 'inr'], ['Part of your account', (a.take / v.balance) * 100, 'pct'], ['Number from the IRS table', a.life, 'num']], say: `Take it by December 31. In the first year you can wait until April 1 of the next year, but then you take two in one year.`, table: { head: ['Age', 'Withdraw', 'Left at year end'], rows: list.map((x) => [String(x.age), F.inr(x.take), F.inr(x.left)]) } };
    },
    about: 'From age 73 you must take some money out of a traditional IRA or 401(k) every year. This is called a required minimum distribution, or RMD. If you take too little, you pay a penalty.', how: 'Account value on December 31 last year ÷ the number for your age in the IRS Uniform Lifetime Table.', watch: 'The penalty is up to 25% of what you did not take. The withdrawal is normally taxed as income. Roth IRAs have no required withdrawal while you live. If your spouse is your only heir and more than 10 years younger, you may take less.', rel: ['ira', '401k', 'social-security'],
  }]);
  if (c === 'uk') {
    const K = R.child, E = R.estate;
    add([{
      id: 'child-benefit', cat: 'tax', name: 'Child Benefit', d: 'See what you get and what you may pay back.', icon: KIDS, q: 'How much Child Benefit will I get?',
      f: [whole('kids', 'Number of children', 2, { min: 1, max: 12 }), money('income', 'Yearly income of the higher earner', 45000, { zero: true })],
      run(v) {
        const r = M.childUk(v.kids, v.income);
        return { main: ['You keep each year', r.net, 'inr'], rows: [['Paid every 4 weeks', r.year / 13, 'inr2'], ['Paid in a year', r.year, 'inr'], ...(r.back ? [['Paid back as tax', r.back, 'inr']] : [])], say: !r.back ? `You keep all of it, because no one in your home earns more than ${F.inr(K.from)}.` : r.share < 100 ? 'You still gain by claiming. Paying more into a pension lowers the income that counts, so you may keep more.' : 'You pay all of it back. Still fill in the form and choose not to be paid, because it can protect your State Pension.' };
      },
      about: 'Child Benefit is money for anyone raising a child under 16, or under 20 if they stay in approved education. If you or your partner earns a lot, some of it is paid back as tax.', how: `${F.inr2(K.first)} a week for the first child and ${F.inr2(K.next)} for each other child, for 52 weeks. You pay back 1% for every ${F.inr((K.to - K.from) / 100)} of income over ${F.inr(K.from)}, and all of it from ${F.inr(K.to)}.`, watch: 'Only the higher income counts, not both together. Use income after pension payments and Gift Aid. Child Benefit counts towards the benefit cap. New claims are only backdated by 3 months.', rel: ['take-home', 'pension', 'budget'],
    }, {
      id: 'inheritance-tax', cat: 'tax', name: 'Inheritance Tax', d: 'Check if your family would pay tax, and how much.', icon: LEGACY, q: 'Will my family pay Inheritance Tax?',
      f: [money('estate', 'Value of everything you own, minus debts', 600000), money('home', 'Part of that which is a home left to your children or grandchildren', 300000, { zero: true }), money('gift', 'Amount left to your husband, wife, civil partner or a charity', 0, { zero: true }), pick('two', 'Did a husband, wife or civil partner die before you and leave you everything?', NO)],
      run(v) {
        if (v.home + v.gift > v.estate) return { err: 'The home and the amount left to your partner or a charity cannot be more than everything you own.' };
        const r = M.estateTax({ ...v, two: v.two === 'yes' });
        return { main: ['Tax to pay', r.tax, 'inr'], rows: [['Tax-free amount', r.free, 'inr'], ['Amount that is taxed', r.taxed, 'inr'], ['Left for your family and others', v.estate - r.tax, 'inr']], say: r.tax ? `The first ${F.inr(r.free)} is free of tax. The rest is taxed at ${E.rate}%.` : 'Your family would pay no Inheritance Tax.' };
      },
      about: `When someone dies, tax may be due on what they leave behind. Most families pay nothing, because the first ${F.inr(E.free)} is tax-free, and more if a home goes to children or grandchildren.`, how: `${F.inr(E.free)} is tax-free, plus up to ${F.inr(E.home)} for a home left to children or grandchildren. That second part shrinks by £1 for every £2 above ${F.inr(E.taper)}. Both can double if your partner died first and used none of theirs. The rest is taxed at ${E.rate}%.`, watch: 'Gifts from the last 7 years can count too. From 6 April 2027 most unused pension money is also counted, so add it. This does not cover business or farm property, or the 36% rate for large gifts to charity. A solicitor can check your own case.', rel: ['savings-tax', 'pension', 'isa'],
    }]);
  }
  if (c === 'ca') { const K = R.child; add([{
    id: 'child-benefit', cat: 'tax', name: 'Canada Child Benefit', d: 'See what you get each month for your children.', icon: KIDS, q: 'How much Canada Child Benefit (CCB) will I get?',
    f: [whole('under', 'Children under 6', 1, { zero: true, max: 10 }), whole('over', 'Children from 6 to 17', 1, { zero: true, max: 10 }), money('income', 'Your family income last year, after deductions', 75000, { zero: true })],
    run(v) {
      if (v.under + v.over < 1) return { err: 'Enter at least one child.' };
      const r = M.childCa(v.under, v.over, v.income);
      return { main: ['You get each month', r.year / 12, 'inr2'], rows: [['For a full year', r.year, 'inr'], ['Most you could get', r.most, 'inr'], ['Taken off because of income', r.cut, 'inr']], say: !r.year ? 'Your family income is too high for this benefit. File your taxes anyway, because it is checked again every July.' : r.cut ? 'It is tax-free. An RRSP payment lowers the income that counts, so it can raise this benefit.' : 'You get the full amount, and it is tax-free.' };
    },
    about: 'The Canada Child Benefit is tax-free money paid every month to families with children under 18. Families with a lower income get more. To keep getting it, you and your partner must file taxes every year.', how: `Up to ${F.inr(K.under)} a year for a child under 6 and ${F.inr(K.over)} for a child from 6 to 17. It falls once family income is over ${F.inr(K.from)}, and more slowly over ${F.inr(K.to)}.`, watch: 'Use line 23600 of both tax returns, added together. Payments change every July, based on the year before. Provinces may add their own money, and a child with a disability can get more. With shared custody, each parent gets half.', rel: ['take-home', 'rrsp', 'budget'],
  }]); }
  if (c === 'au') add([{
    id: 'redundancy', cat: 'tax', name: 'Redundancy pay', d: 'Find the least you are owed if your job ends.', icon: ICON.door, q: 'How much redundancy pay should I get?',
    f: [whole('years', 'Full years in this job', 6, { zero: true, max: 60 }), money('week', 'Your weekly base pay, before tax', 1500), pick('small', 'Does your employer have fewer than 15 workers?', NO)],
    run(v) {
      const none = (say) => ({ main: ['Legal minimum', 0, 'inr'], rows: [], say });
      if (v.years < 1) return none('You need 1 full year in the job. You should still get notice and any unused annual leave.');
      if (v.small === 'yes') return none('Small employers usually do not have to pay it. Some awards still give you something, so check yours. You should still get notice and unused annual leave.');
      const r = M.auRedundancy(v.years, v.week);
      return { main: ['Legal minimum', r.total, 'inr'], rows: [['Weeks of pay', r.weeks, 'num'], ['Tax-free limit for your years', r.free, 'inr'], ['Part that may be taxed', r.taxed, 'inr']], say: `${r.taxed ? `The first ${F.inr(r.free)} is tax-free in a genuine redundancy.` : 'In a genuine redundancy, all of this is tax-free.'}${v.years >= 10 ? ' It is lower from 10 years on, because long service leave is usually paid too.' : ''} Your award or contract may give you more.` };
    },
    about: 'If your employer no longer needs your job, you are usually owed redundancy pay after one year. It grows from 4 weeks of pay to 16 weeks, depending on how long you worked there.', how: `Weeks of pay from the National Employment Standards: 4, 6, 7, 8, 10, 11, 13, 14 and 16 weeks for 1 to 9 full years, then 12 weeks from 10 years. The tax-free limit is ${F.inr(R.leave.base)} plus ${F.inr(R.leave.year)} for each full year.`, watch: 'Casual workers and people on fixed contracts that end are usually not covered. The tax-free limit does not apply once you reach Age Pension age. The Fair Work Ombudsman helps for free.', rel: ['take-home', 'budget', 'super'],
  }]);
})();
