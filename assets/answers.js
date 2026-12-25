/* © Friendly Penny. All rights reserved. Copying or rebuilding this website, by hand or with an AI tool, is not allowed without written permission: https://dhruvtilva.github.io/EquityEssentials/terms/#copying */
/* Quick answers under a calculator, and the titles that search engines show.
   The answers are worked out by the calculator itself, so they are right after every rate change. */
(function () {
  const E = window.EE, V = E.V, { F, CO } = E, K = 1000, L = 100000;
  // Older tools lead on to the newer ones (plan-tools.js, country-tools.js).
  for (const [from, to] of E.lead) { const t = E.TOOLS.find((x) => x.id === from); if (t && !t.rel.includes(to)) t.rel.push(to); }
  // Tool: [input down the side, its values, input across the top, its values, other inputs, extra results to show]. Without an input across the top, the main results are shown.
  const HOMES = { us: [200, 300, 400, 500, 750], uk: [200, 250, 300, 400, 500], ca: [400, 500, 600, 800, 1000], au: [500, 650, 800, 1000, 1300] }[CO.id]?.map((n) => n * K);
  const ALL = {
    in: {
      sip: ['m', [1000, 2000, 5000, 10000, 20000], 'n', [10, 15, 20]], 'step-up-sip': ['m', [2000, 5000, 10000, 20000], 'n', [10, 15, 20]], lumpsum: ['p', [50000, L, 5 * L, 10 * L], 'n', [5, 10, 20]], swp: ['w', [20000, 30000, 40000, 50000, 75000]],
      emi: ['p', [5 * L, 10 * L, 20 * L, 30 * L, 50 * L], 'n', [10, 15, 20]], fd: ['p', [50000, L, 5 * L, 10 * L], 'n', [12, 36, 60]], rd: ['m', [1000, 2000, 5000, 10000], 'n', [12, 36, 60]], ppf: ['y', [12000, 50000, L, 1.5 * L], 'n', [15, 20, 25]], ssy: ['y', [12000, 50000, L, 1.5 * L]],
      epf: ['pay', [15000, 25000, 40000, 60000, L]], nps: ['m', [1000, 2000, 5000, 10000], 'age', [25, 30, 40]], apy: ['age', [18, 20, 25, 30, 35, 40], 'p', [1000, 3000, 5000]], 'simple-interest': ['p', [10000, 50000, L, 5 * L], 'n', [1, 3, 5]], 'post-office': ['p', [L, 5 * L, 10 * L, 15 * L]],
      'income-tax': ['income', [8 * L, 12 * L, 13 * L, 15 * L, 20 * L, 30 * L]], salary: ['ctc', [5 * L, 8 * L, 10 * L, 12 * L, 15 * L, 20 * L]], hra: ['rent', [10000, 15000, 20000, 30000]], gratuity: ['basic', [20000, 30000, 50000, L], 'years', [5, 10, 20], { total: 0 }], gst: ['a', [100, 500, 1000, 5000], 'rate'],
      goal: ['goal', [5 * L, 10 * L, 25 * L, 50 * L], 'n', [5, 10, 15], { saved: 0 }], retirement: ['expense', [30000, 50000, 75000, L]], inflation: ['p', [10000, 50000, L], 'n', [5, 10, 20]], fire: ['expense', [25000, 40000, 60000, L]], delay: ['d', [1, 3, 5, 10]], emergency: ['need', [20000, 30000, 50000, L], 'n', [3, 6, 12], { saved: 0 }],
      prepay: ['extra', [2000, 5000, 10000, 20000]], 'loan-limit': ['income', [30000, 50000, 80000, L, 1.5 * L]], 'flat-rate': ['r', [5, 8, 10, 12]], mtf: ['days', [7, 30, 90, 180]], 'self-employed': ['earn', [6 * L, 10 * L, 20 * L, 30 * L, 50 * L]], 'property-sale': ['sell', [50 * L, 75 * L, 100 * L, 150 * L]], 'education-loan': ['p', [5 * L, 10 * L, 20 * L, 40 * L], 'years', [5, 10, 15]], 'goal-date': ['goal', [10 * L, 50 * L, 100 * L, 200 * L], 'm', [5000, 10000, 20000, 50000], { saved: 0 }], 'car-cost': ['dist', [300, 600, 1000, 1500, 2500]], recovery: ['now', [90000, 80000, 70000, 50000, 30000]], 'fd-or-fund': ['n', [3, 5, 10]], brokerage: ['seg', null, null, null, {}, ['Total charges']],
    },
    us: {
      'take-home': ['salary', [40, 50, 60, 75, 100, 150].map((n) => n * K)], '401k': ['age', [25, 30, 40, 50]], rmd: ['age', [73, 75, 80, 85, 90]], 'sales-tax': ['a', [10, 50, 100, 500], 'r', [6, 8, 10]], refinance: ['newRate', [6.5, 6, 5.5, 5]], 'self-employed': ['earn', [30, 50, 80, 120, 200].map((n) => n * K), null, null, { costs: 0 }], college: ['age', [0, 3, 5, 10, 14], null, null, { saved: 0 }], fire: ['expense', [2500, 4000, 6000, 8000]], ira: ['n', [10, 20, 30]],
      mortgage: ['price', HOMES, 'r', [6, 6.5, 7], { down: 40000 }], affordability: ['income', [60, 80, 100, 150, 200].map((n) => n * K)],
    },
    uk: {
      'take-home': ['salary', [25, 30, 35, 40, 50, 60, 80, 100].map((n) => n * K)], 'stamp-duty': ['price', HOMES, 'buyer'], 'student-loan': ['salary', [30, 35, 45, 60].map((n) => n * K)], redundancy: ['years', [2, 5, 10, 15, 20]], 'self-employed': ['earn', [15, 25, 35, 50, 80].map((n) => n * K), null, null, { costs: 0 }], maternity: ['pay', [15, 20, 28, 35, 50].map((n) => n * K)], 'state-pension': ['have', [10, 15, 20, 25, 30, 35], null, null, { more: 0, buy: 0 }], fire: ['expense', [1200, 2000, 3000, 4000]], 'child-benefit': ['income', [50, 65, 70, 80].map((n) => n * K)], 'inheritance-tax': ['estate', [325, 500, 600, 800, 1000].map((n) => n * K)],
      'savings-tax': ['amount', [10, 20, 30, 50].map((n) => n * K)], 'premium-bonds': ['amount', [100, 500, 1000, 5000, 10000]], isa: ['a', [1000, 5000, 10000, 20000], 'n', [5, 10, 20]], 'dividend-tax': ['dividend', [500, 1000, 3000, 10000], null, null, {}, ['Taxed part']], pension: ['a', [100, 200, 300, 500], 'n', [10, 20, 30]], lisa: ['n', [2, 5, 10]],
      mortgage: ['price', HOMES, 'r', [4, 4.75, 5.5], { down: 40000 }], affordability: ['income', [30, 40, 55, 70, 100].map((n) => n * K)], vat: ['a', [10, 50, 100, 500], 'r'],
    },
    ca: {
      'take-home': ['salary', [40, 50, 65, 80, 100, 150].map((n) => n * K)], 'land-transfer-tax': ['price', HOMES, 'place', ['on', 'toronto', 'bc']], 'gst-hst': ['p', null, null, null, {}, []], 'child-benefit': ['income', [30, 50, 75, 100, 150].map((n) => n * K)], tfsa: ['a', [1000, 3000, 7000], 'n', [10, 20, 30]], rrsp: ['a', [2000, 5000, 8000, 12000]], fhsa: ['n', [2, 3, 5]], 'self-employed': ['earn', [30, 50, 75, 100, 150].map((n) => n * K), null, null, { costs: 0 }], resp: ['age', [0, 3, 6, 10, 14]], ei: ['pay', [30, 40, 50, 60, 80].map((n) => n * K)], rrif: ['age', [65, 71, 75, 80, 85, 90, 95]], fire: ['expense', [2000, 3000, 4500, 6000]],
      mortgage: ['price', HOMES, 'r', [4, 4.75, 5.5], { down: 120000 }], affordability: ['income', [80, 100, 120, 150, 200].map((n) => n * K)],
    },
    au: {
      'take-home': ['salary', [50, 60, 75, 90, 120, 150].map((n) => n * K)], 'stamp-duty': ['price', HOMES, 'state', ['nsw', 'vic', 'qld']], super: ['age', [25, 35, 45, 55]], 'salary-sacrifice': ['a', [2000, 5000, 10000]], 'self-employed': ['earn', [40, 60, 90, 120, 180].map((n) => n * K), null, null, { costs: 0 }], rental: ['rent', [400, 500, 600, 700, 850]], 'help-debt': ['debt', [15000, 25000, 40000, 60000], 'salary', [75000, 90000, 120000]], fire: ['expense', [2500, 4000, 6000]], redundancy: ['years', [1, 2, 4, 6, 9]], gst: ['a', [10, 50, 100, 500], null, null, {}, ['Tax at 10%']],
      mortgage: ['price', HOMES, 'r', [5.5, 6, 6.5], { down: 100000 }], affordability: ['income', [80, 100, 130, 180].map((n) => n * K)],
    },
  };
  // The same in every country outside India.
  const WORLD = {
    sip: ['m', [100, 200, 500, 1000], 'n', [10, 20, 30]], lumpsum: ['p', [1000, 5000, 10000, 50000], 'n', [5, 10, 20]], goal: ['goal', [10000, 25000, 50000, 100000], 'n', [3, 5, 10], { saved: 0 }], retirement: ['expense', [1500, 2500, 4000, 6000]], swp: ['w', [1000, 1500, 2000, 3000]], inflation: ['p', [100, 1000, 10000], 'n', [5, 10, 20]],
    'goal-date': ['goal', [10000, 50000, 100000, 500000, 1000000], 'm', [250, 500, 1000, 2000], { saved: 0 }], delay: ['d', [1, 3, 5, 10]], emergency: ['need', [1500, 2500, 3500, 5000], 'n', [3, 6, 12], { saved: 0 }], 'car-cost': ['dist', [300, 600, 1000, 1500]],
    loan: ['p', [5000, 10000, 20000, 30000], 'n', [3, 5, 7], { x: 0 }], card: ['pay', [100, 150, 200, 300]], 'pay-rate': ['amount', [15, 18, 20, 25, 30, 40]], recovery: ['now', [9000, 8000, 7000, 5000, 3000]], 'rent-or-buy': ['years', [3, 5, 10, 20]], reinvest: ['n', [5, 10, 20]],
  };
  const QUICK = { ...(CO.id === 'in' ? {} : WORLD), ...ALL[CO.id] };
  const say = (f, v) => (f.opts ? f.opts[v] : f.u === CO.sym ? (v % 1 ? F.inr2(v) : F.inr(v)) : f.u === '%' ? `${v}%` : f.u ? `${v} ${v === 1 && f.u.endsWith('s') ? f.u.slice(0, -1) : f.u}` : /months/i.test(f.l) ? `${v} months` : /years/i.test(f.l) ? `${v} ${v === 1 ? 'year' : 'years'}` : `${v}`);
  const age = (f, v) => (/\bage\b/i.test(f.l) ? `Age ${v}` : say(f, v));
  const answers = (t) => {
    const q = t.quick || QUICK[t.id]; if (!q) return null;
    const by = (k) => { const f = t.f.find((x) => x.k === k); if (!f) throw new Error(`${CO.id}/${t.id} has no input ${k}`); return f; };
    const [k, vals, k2, cols, fixed, extra] = q, row = by(k), col = k2 && by(k2), start = { ...Object.fromEntries(t.f.map((f) => [f.k, f.d])), ...fixed };
    const run = (more) => t.run({ ...start, ...more }), show = ([, v, how]) => (F[how] || String)(v);
    const side = vals || Object.keys(row.opts), top = col && (cols || Object.keys(col.opts));
    let head, rows;
    if (col) { head = [row.l, ...top.map((c) => (col.u === '%' ? 'At ' : '') + age(col, c))]; rows = side.map((v) => [age(row, v), ...top.map((c) => { const r = run({ [k]: v, [k2]: c }); return r.err ? '–' : show(r.main); })]); } else {
      const got = side.map((v) => [v, run({ [k]: v })]).filter(([, r]) => !r.err), base = run({});
      const names = extra || got[0][1].rows.map((r) => r[0]).filter((n) => got.every(([, r]) => r.rows.some((x) => x[0] === n)) && n !== row.l).slice(0, 2);
      const same = got.every(([, r]) => r.main[0] === base.main[0]);
      head = [row.l, same ? base.main[0] : 'Answer', ...names];
      rows = got.map(([v, r]) => [age(row, v), same ? show(r.main) : `${r.main[0]}: ${show(r.main)}`, ...names.map((n) => show(r.rows.find((x) => x[0] === n)))]);
    }
    const kept = t.f.filter((f) => f.k !== k && f.k !== k2 && !(f.more && f.opts) && !(t.id === 'sip' && f.k === 'inf') && start[f.k] !== 0 && start[f.k] !== '').map((f) => `${f.l.replace(/\?$/, '')}: ${say(f, start[f.k])}`);
    return { head, rows, what: col ? run({}).main[0] : '', kept };
  };
  // What people type into a search engine, for the pages where it differs from the tool's own name. Keep each under 46 characters.
  const T = {
    in: {
      home: 'Money calculators for India: SIP, EMI, tax', average: 'Stock average calculator for shares', 'target-average': 'Averaging down calculator for shares', brokerage: 'Brokerage calculator India with STT and GST', 'bonus-split': 'Bonus share and stock split calculator', sip: 'SIP calculator India: see your returns', 'step-up-sip': 'Step-up SIP calculator India', lumpsum: 'Lump sum investment calculator India', swp: 'SWP calculator: monthly income from savings',
      emi: 'Loan EMI calculator: home, car, personal', 'job-offer': 'Job offer comparison calculator India: CTC', 'self-employed': 'Freelancer tax calculator India (44ADA)', 'property-sale': 'Property capital gains tax calculator India', 'education-loan': 'Education loan EMI calculator India', 'goal-date': 'How long to reach 1 crore? SIP calculator', 'car-cost': 'Car running cost calculator India, per km', 'pay-or-invest': 'Prepay home loan or invest? Calculator India', 'pay-rise': 'Salary hike calculator India', 'fund-fees': 'Direct vs regular mutual fund calculator', 'life-cover': 'Term insurance cover calculator India', 'switch-loan': 'Home loan balance transfer calculator', card: 'Credit card interest calculator India', prepay: 'Home loan prepayment calculator India', 'loan-limit': 'Home loan eligibility calculator India', 'flat-rate': 'Flat vs reducing interest rate calculator', fd: 'FD calculator India: maturity amount', rd: 'RD calculator India: maturity amount', ppf: 'PPF calculator India: maturity and interest', ssy: 'Sukanya Samriddhi Yojana (SSY) calculator', epf: 'EPF calculator India: PF balance and interest',
      nps: 'NPS calculator India: pension and lump sum', apy: 'Atal Pension Yojana (APY) calculator, chart', 'post-office': 'Post office scheme calculator: MIS, SCSS, NSC', 'income-tax': 'Income tax calculator: new vs old regime', salary: 'Salary calculator India: CTC to in-hand', hra: 'HRA exemption calculator India', gratuity: 'Gratuity calculator India', leave: 'Leave encashment calculator India', 'advance-tax': 'Advance tax calculator India with due dates', tds: 'TDS calculator India', gst: 'GST calculator India: add or remove GST',
      'capital-gains': 'Capital gains tax calculator India: shares', 'dividend-yield': 'Dividend yield calculator India', fire: 'FIRE calculator India: retire early', 'fd-or-fund': 'FD vs mutual fund calculator, after tax', mtf: 'MTF interest calculator India', margin: 'Intraday margin calculator India', inflation: 'Inflation calculator India: future cost',
      actions: 'Dividends, bonuses and splits: ex-dates India', results: 'Quarterly results calendar India', insider: 'Insider trading data India', watchlist: 'ASM and GSM stock list India', holidays: 'Stock market holidays India: is it open now?', rates: 'STT, GST and tax rates on shares in India', glossary: 'Stock market terms explained in simple words', 'mutual-funds': 'How to choose a mutual fund in India', books: 'Best books on investing and money for beginners',
    },
    us: {
      home: 'Money calculators for the US: pay, mortgage', 'take-home': 'Paycheck calculator: take-home pay by state', 'pay-rise': 'Pay raise calculator US', 'self-employed': 'Self-employment tax calculator US (1099)', college: 'College savings calculator US (529 plan)', 'fund-fees': 'Expense ratio calculator US: fund fees', mortgage: 'Mortgage calculator with taxes and insurance', affordability: 'How much house can I afford? Calculator', '401k': '401(k) calculator with employer match', ira: 'Roth vs traditional IRA calculator', rmd: 'RMD calculator: required minimum distribution', 'sales-tax': 'Sales tax calculator US', refinance: 'Mortgage refinance calculator US', 'social-security': 'When to take Social Security: 62, 67 or 70', rates: 'US tax brackets, 401(k) and IRA limits',
    },
    uk: {
      home: 'Money calculators for the UK: pay, mortgage', 'take-home': 'Take-home pay calculator UK: salary after tax', 'switch-loan': 'Remortgage calculator UK: is it worth it?', 'self-employed': 'Self-employed tax calculator UK', maternity: 'Maternity pay calculator UK (SMP)', 'state-pension': 'State Pension calculator UK: NI years', 'pay-or-invest': 'Overpay mortgage or invest? Calculator UK', mortgage: 'Mortgage repayment calculator UK', affordability: 'How much can I borrow? Mortgage calculator UK', 'stamp-duty': 'Stamp duty calculator UK: all nations', 'student-loan': 'Student loan repayment calculator UK', redundancy: 'Redundancy pay calculator UK', 'child-benefit': 'Child Benefit calculator UK: tax charge', vat: 'VAT calculator UK: add or remove VAT', isa: 'Stocks and shares ISA calculator UK', lisa: 'Lifetime ISA (LISA) calculator UK', 'premium-bonds': 'Premium Bonds calculator: chance to win', 'share-costs': 'Share dealing cost and stamp duty calculator', rates: 'UK tax rates, bands and ISA allowances', pension: 'Pension calculator UK with tax relief',
    },
    ca: {
      home: 'Money calculators for Canada: pay, mortgage', 'take-home': 'Take-home pay calculator Canada by province', 'pay-rise': 'Pay raise calculator Canada', 'self-employed': 'Self-employed tax calculator Canada with CPP', resp: 'RESP calculator Canada with CESG grant', ei: 'EI calculator Canada: weekly benefit', rrif: 'RRIF minimum withdrawal calculator Canada', 'lease-or-buy': 'Lease vs finance car calculator Canada', 'fund-fees': 'MER calculator Canada: fund fees', 'switch-loan': 'Mortgage switch calculator Canada', mortgage: 'Mortgage payment calculator Canada', affordability: 'Mortgage affordability calculator Canada', 'land-transfer-tax': 'Land transfer tax calculator Canada', 'gst-hst': 'GST and HST calculator Canada by province', cpp: 'When to take CPP: 60, 65 or 70? Calculator', 'child-benefit': 'Canada Child Benefit (CCB) calculator', 'tfsa-or-rrsp': 'TFSA vs RRSP calculator Canada', rrsp: 'RRSP calculator Canada: tax refund', fhsa: 'FHSA calculator Canada: first home savings', rates: 'Canada tax brackets, TFSA and RRSP limits',
    },
    au: {
      home: 'Money calculators for Australia: pay, tax', 'take-home': 'Pay calculator Australia: salary after tax', 'switch-loan': 'Refinance home loan calculator Australia', 'self-employed': 'Sole trader tax calculator Australia', rental: 'Negative gearing calculator Australia', 'help-debt': 'HECS HELP debt repayment calculator Australia', mortgage: 'Mortgage repayment calculator Australia', affordability: 'Borrowing power calculator Australia', 'stamp-duty': 'Stamp duty calculator Australia: every state', super: 'Superannuation calculator Australia', redundancy: 'Redundancy pay calculator Australia', gst: 'GST calculator Australia: add or remove GST', franking: 'Franking credits calculator Australia', rates: 'Australian tax rates and super caps',
    },
  };
  const EVERY = { payslip: { in: 'Salary slip check: why is my in-hand less?', us: 'Pay stub check: why is my paycheck less?', uk: 'Payslip checker: why is my pay less?', ca: 'Pay stub check: why is my pay less?', au: 'Payslip checker: why is my pay less?' }[CO.id], payday: 'Can I afford it before payday? Calculator', 'job-offer': 'Job offer comparison calculator', 'pay-or-invest': 'Pay off loan or invest? Calculator', 'goal-date': 'How long to reach my savings goal calculator', 'car-cost': 'Car cost calculator: true cost', 'lease-or-buy': 'Lease vs buy car calculator', emergency: 'Emergency fund calculator', delay: 'Cost of waiting to invest calculator', fire: 'FIRE calculator: retire early', 'debt-order': 'Debt snowball vs avalanche calculator', 'net-worth': 'Net worth calculator', 'pay-rise': 'Pay rise calculator with inflation', 'fund-fees': 'Fund fee calculator', 'life-cover': 'Life insurance calculator: how much', 'switch-loan': 'Mortgage switch calculator', lumpsum: 'Compound interest calculator', sip: 'Monthly investment calculator', average: 'Stock average calculator', 'target-average': 'Averaging down calculator', card: 'Credit card payoff calculator', loan: 'Loan calculator: car and personal', 'rent-or-buy': 'Rent vs buy calculator', reinvest: 'Dividend reinvestment calculator', transfer: 'Money transfer calculator: real cost', 'pay-rate': 'Hourly to salary calculator', holidays: 'Stock market holidays', cagr: 'CAGR calculator', budget: 'Monthly budget calculator', goal: 'Savings goal calculator', swp: 'Retirement withdrawal calculator', dcf: 'DCF calculator: share fair value', portfolio: 'Free stock portfolio tracker', glossary: 'Money words explained: simple dictionary', learn: 'Learn to invest: simple guides', 'first-share': 'How to buy your first share', 'scam-check': 'Investment scam checker', principles: '10 investing principles for beginners', about: 'About us: who makes these money tools' };
  const own = V.title;
  // Google shows about 60 characters, and the site's name on its own line, so a long title goes without the name.
  const fit = (s) => (s.length > 60 ? s.replace(' | Friendly Penny', '') : s);
  // The About page is the same in every country.
  V.title = (id) => (id === 'about' ? `About Friendly Penny: money tools for ${CO.the}` : fit(full(id)));
  const full = (id) => {
    const mine = T[CO.id][id], all = EVERY[id], tool = E.TOOLS.find((t) => t.id === id); if (!mine && !all) return tool && /calculator|planner/i.test(tool.name) ? `${tool.name} ${V.PLACE} | Friendly Penny` : own(id);
    return `${mine || (all.includes(V.PLACE) ? all : `${all} ${V.PLACE}`)} | Friendly Penny`;
  };
  // The text under the title. The country's name makes it different from the same tool elsewhere.
  const low = (n) => (/^[A-Z][a-z]/.test(n) && !/^(Sukanya|Atal|Inheritance|Child Benefit|Canada|Premium|Lifetime|Roth|Social|Graham|FD)/.test(n) ? n[0].toLowerCase() + n.slice(1) : n);
  V.sum = (t) => `Free ${low(t.name)}${/calculator|planner/i.test(t.name) ? '' : ' calculator'} for ${CO.the}. ${t.q} ${t.about}`;
  // The text under the title of a guide.
  const G = {
    portfolio: `Add the shares you own and see your total profit or loss, and your biggest risk. Free, with no account. Works for shares in ${CO.the}.`,
    holidays: `Is the stock market open today? See the opening hours, whether it is open now, and every holiday still to come this year in ${CO.the}.`,
    'scam-check': `Got a tip, a trading app or a WhatsApp group? Tick what is true and see if it looks like a scam, and what to do if you already paid in ${CO.the}.`,
    'first-share': `Eight simple steps to buy your first share in ${CO.the}: open an account, choose a company, place the order and check it afterwards.`,
    principles: `Ten simple habits that protect beginners in ${CO.the} from the most expensive investing mistakes, each explained in a few plain words.`,
    glossary: `Money words in simple language for ${CO.the}. Search any word and read a one-line meaning, with a calculator where it helps.`,
    about: `Friendly Penny has free money calculators and simple guides for five countries. See who it is for, where the numbers come from and how to reach us.`,
    actions: 'Upcoming dividends, bonus shares and stock splits of Indian companies, with the ex-date and what each one means. Updated twice a day from BSE.',
    results: 'Which Indian companies announce their quarterly results next, with the date and the days left. Search any company. Updated from BSE.',
    insider: 'See when promoters, officers and employees of India’s 100 biggest companies bought or sold their own shares in the last 60 days.',
    watchlist: 'Check if a share is on the ASM or GSM watch list before you buy, and what each stage means for you. Updated from BSE.',
    rates: { in: 'STT, stamp duty, exchange charges, GST, capital gains tax, income tax slabs, PPF and other savings rates in India, all in one place.', us: 'This year’s federal tax brackets, capital gains rates and 401(k), IRA and HSA limits in the US, in simple tables.', uk: 'This year’s Income Tax bands, capital gains and dividend tax rates, and ISA and pension allowances in the UK, in simple tables.', ca: 'This year’s federal tax brackets, capital gains rules and TFSA, RRSP and FHSA limits in Canada, in simple tables.', au: 'This year’s income tax rates, capital gains rules and super contribution caps in Australia, in simple tables.' }[CO.id],
    'mutual-funds': 'What to check before you put money in a mutual fund in India: your goal, the cost, the risk and past returns, step by step.',
    books: 'Well-known books on money, investing and the stock market that beginners can follow, with a short note on what each one teaches.',
  };
  V.about = (id) => G[id] || `${V.INFO[id][1]} For ${CO.the}.`;
  V.answers = answers;
  V.quick = (t) => {
    const a = answers(t); if (!a) return '';
    return `<div class="quick"><h2>Quick answers</h2>${a.what ? `<p>${V.esc(a.what)}:</p>` : ''}${V.table(a.head, a.rows)}${a.kept.length ? `<p class="hint">These use: ${V.esc(a.kept.join('; '))}. Enter your own numbers above.</p>` : ''}</div>`;
  };
})();
