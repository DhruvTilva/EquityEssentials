/* India only: savings schemes, tax, salary, loan and trading-loan tools. The maths and rates are in in-calc.js. */
(function () {
  const C = window.Calc, I = window.InCalc, R = C.RATES, { F, words, months, add, H, CO, CATS } = window.EE, { money, perc, whole, years, pick, growth, balance, plural } = H;
  // The tax year that the rates belong to: April to March.
  const [mon, yr] = R.asOf.split(' '), y0 = +yr - (['January', 'February', 'March'].includes(mon) ? 1 : 0), YEAR = `${y0}-${String(y0 + 1).slice(2)}`;
  const P = R.post, E = R.epf, T = R.tax, YESNO = { yes: 'Yes', no: 'No' }, span = (m) => months(m) || 'less than a month';
  // Two new groups, placed before F&O and loans.
  const { options, daily } = CATS; delete CATS.options; delete CATS.daily;
  Object.assign(CATS, { save: 'Savings', tax: 'Tax and salary', options, daily });
  const PIG = '<path d="M4 12a7 6 0 0 1 7-6h4l3-2v4l2 3v3h-2l-2 3v2h-3v-2h-3v2H7v-3a6 6 0 0 1-3-4z"/>', DOC = '<path d="M6 3h9l4 4v14H6z"/>';

  add([
    /* ---------- savings ---------- */
    {
      id: 'epf', cat: 'save', name: 'EPF', d: 'See your provident fund at retirement.',
      icon: '<path d="M4 20V9l8-5 8 5v11z"/><path d="M9 20v-6h6v6"/>',
      q: 'How much provident fund will I have when I retire?',
      f: [money('pay', 'Basic pay and DA, per month', 40000), money('saved', 'EPF balance now', 200000, { zero: true }), whole('age', 'Your age', 30, { min: 18, max: 57 }), pick('on', 'PF is cut on', { full: 'Full basic pay', limit: `Up to ${F.inr(E.limit)} only` }), perc('rise', 'Pay rise every year', 5, { zero: true, max: 30 }), perc('rate', 'EPF interest rate', E.rate, { max: 15 })],
      run(v) {
        const n = 58 - v.age, e = I.epf({ ...v, years: n });
        return {
          main: ['At age 58', e.value, 'inr'], rows: [['You put in', e.mine, 'inr'], ['Employer puts in', e.boss, 'inr'], ['Interest', e.interest, 'inr'], ['Employer also pays into your pension (EPS)', e.eps, 'inr']],
          say: `You and your employer add ${words(e.mine + e.boss)} over ${plural(n, 'year')}, and interest adds ${words(e.interest)}. The pension part is separate and is paid to you monthly after 58.`, chart: growth(e.points),
        };
      },
      about: `EPF is a retirement account for salaried people. You put in ${E.share}% of your basic pay every month and your employer puts in the same. A part of the employer’s share goes to your pension.`,
      how: `${E.rate}% is the EPF rate for ${E.year}. The employer’s pension part is ${E.eps}% of pay up to ${F.inr(E.limit)}, the current limit. The rest goes to your EPF.`,
      watch: 'The rate is announced every year and can change. If your pay was above the limit when you first joined EPF, you may have no EPS pension, and the whole employer share goes to EPF. Taking money out before 5 years of service can be taxed.',
      rel: ['nps', 'ppf', 'salary'],
    },
    {
      id: 'nps', cat: 'save', name: 'NPS', d: 'See your NPS savings and monthly pension.',
      icon: '<circle cx="12" cy="8" r="4"/><path d="M5 20c0-4 3-6 7-6s7 2 7 6z"/>',
      q: 'What pension will NPS give me?',
      f: [money('m', 'You put in every month', 5000), whole('age', 'Your age', 30, { min: 18, max: 59 }), perc('r', 'Expected yearly return', 10, { max: 20 }), money('saved', 'NPS balance now', 0, { zero: true }), perc('ann', 'Part used to buy a pension', 40, { min: R.rule.npsKeep, max: 100 }), perc('ar', 'Pension rate, per year', 6, { max: 12 })],
      run(v) {
        const s = C.sip(v.m, v.r, 60 - v.age, 0, v.saved), pen = (s.value * v.ann) / 100, cash = s.value - pen, taxed = Math.max(0, cash - s.value * 0.6);
        return {
          main: ['Pension every month', (pen * v.ar) / 1200, 'inr'], rows: [['Savings at age 60', s.value, 'inr'], ['You put in', s.invested, 'inr'], ['Cash you get at 60', cash, 'inr'], ...(taxed ? [['Cash that may be taxed', taxed, 'inr']] : []), ['Used to buy the pension', pen, 'inr']],
          say: `You would get ${words(cash)} in cash at 60, and about ${F.inr((pen * v.ar) / 1200)} a month as pension.${s.value <= R.rule.npsAll ? ' With ' + words(R.rule.npsAll) + ' or less, you can take all of it as cash.' : taxed ? ` You may take up to ${100 - R.rule.npsKeep}% as cash, but only 60% is clearly tax-free.` : ''}`, chart: growth(s.points),
        };
      },
      about: 'NPS is a government pension scheme that invests your money in shares and bonds until you are 60. Then you take a part as cash, and the rest buys a pension that is paid every month.',
      how: 'Your monthly payments grow at the return you enter. At 60, the pension part earns the yearly pension rate, paid monthly. Since December 2025, people outside government jobs must use at least ' + R.rule.npsKeep + '% for the pension if they have more than ' + words(R.rule.npsMid) + '.',
      watch: 'The return is not fixed, because NPS invests in the market. The pension is taxed as income. Government employees must use at least ' + R.rule.npsGov + '% for the pension.',
      rel: ['epf', 'retirement', 'apy'],
    },
    {
      id: 'fd', cat: 'save', name: 'Fixed deposit (FD)', d: 'See what your FD pays when it ends.',
      icon: '<rect x="4" y="5" width="16" height="14" rx="2"/><circle cx="12" cy="12" r="3"/><path d="M12 5v2M12 17v2"/>',
      q: 'How much will my FD give me?',
      f: [money('p', 'Amount', 100000), perc('r', 'Interest rate', 7, { max: 15 }), whole('n', 'For how many months', 36, { max: 240 }), perc('tax', 'Your income tax slab', 0, { zero: true, max: 45 })],
      run(v) {
        const end = I.fd(v.p, v.r, v.n), after = I.fd(v.p, v.r * (1 - v.tax / 100), v.n), yearly = ((1 + v.r / 400) ** 4 - 1) * 100;
        return { main: ['You get', end, 'inr'], rows: [['Interest', end - v.p, 'inr'], ['Real yearly rate', yearly, 'pct'], ...(v.tax ? [['You keep after tax, about', after, 'inr']] : [])], say: `Your ${words(v.p)} earns ${F.inr(end - v.p)} in ${span(v.n)}. Interest is added every 3 months, so ${v.r}% works out to ${F.pct(yearly)} a year.` };
      },
      about: 'In a fixed deposit you give a bank your money for a fixed time, and it pays you a fixed rate. You know from the first day how much you will get.',
      how: 'Interest is added every 3 months, as most Indian banks do.',
      watch: 'FD interest is taxed at your slab every year. Taking money out early usually costs you some interest. Deposit insurance covers only a limited amount per person in each bank, so spread large sums.',
      rel: ['fd-or-fund', 'rd', 'post-office'],
    },
    {
      id: 'rd', cat: 'save', name: 'Recurring deposit (RD)', d: 'See what a fixed monthly deposit becomes.',
      icon: '<rect x="4" y="5" width="16" height="15" rx="2"/><path d="M4 10h16M8 3v4M16 3v4M12 13v4M10 15h4"/>',
      q: 'What will my monthly deposits become?',
      f: [money('m', 'Every month', 5000), perc('r', 'Interest rate', 6.7, { max: 15 }), whole('n', 'For how many months', 60, { max: 240 })],
      run(v) { const d = I.rd(v.m, v.r, v.n); return { main: ['You get', d.value, 'inr'], rows: [['You put in', d.invested, 'inr'], ['Interest', d.value - d.invested, 'inr']], say: `You put in ${words(d.invested)} over ${span(v.n)} and earn ${F.inr(d.value - d.invested)} in interest.`, chart: v.n >= 24 ? growth(d.points) : null }; },
      about: 'A recurring deposit is like a small FD every month. You put in the same amount each month, and the bank or post office pays a fixed rate until the end.',
      how: 'Each deposit earns interest from its own month, added every 3 months.',
      watch: 'RD interest is taxed at your slab, like an FD. Missing a month usually means a small fee.',
      rel: ['fd', 'sip', 'post-office'],
    },
    {
      id: 'ssy', cat: 'save', name: 'Sukanya Samriddhi (SSY)', d: 'Plan savings for your daughter.',
      icon: '<circle cx="12" cy="7" r="3.500"/><path d="M12 10.500L6 20h12z"/>',
      q: 'What will my daughter’s Sukanya account become?',
      f: [money('y', 'Every year', R.rule.ssyHigh, { min: R.rule.ssyLow, max: R.rule.ssyHigh }), whole('age', 'Her age now', 3, { zero: true, max: 10 }), perc('r', 'Interest rate', P.ssy, { max: 15 })],
      run(v) { const s = I.ssy(v.y, v.r); return { main: [`When she is ${v.age + 21}`, s.value, 'inr'], rows: [['You put in, over 15 years', s.invested, 'inr'], ['Interest, tax-free', s.value - s.invested, 'inr']], say: `You pay for 15 years and the money keeps growing for 6 more. She can take out up to half for her studies once she is 18.`, chart: growth(s.points) }; },
      about: 'Sukanya Samriddhi is a government savings account for a girl. You open it before she turns 10, pay in for 15 years, and it closes 21 years after you opened it. All the interest is tax-free.',
      how: `${P.ssy}% is the government rate for ${P.quarter}. Interest is added once a year. This assumes you pay in at the start of each year.`,
      watch: 'The rate is reviewed every quarter and can change. You can open accounts for at most two girls in a family, with an exception for twins or triplets.',
      rel: ['ppf', 'goal', 'post-office'],
    },
    {
      id: 'post-office', cat: 'save', name: 'Post office schemes', d: 'Check NSC, KVP, monthly income and senior schemes.',
      icon: '<path d="M3 6h18v12H3z"/><path d="M3 7l9 7 9-7"/>',
      q: 'What will I earn from a post office scheme?',
      f: [pick('s', 'Scheme', { scss: 'Senior Citizens Savings Scheme (SCSS)', mis: 'Monthly Income Scheme (MIS)', nsc: 'National Savings Certificate (NSC)', kvp: 'Kisan Vikas Patra (KVP)' }), money('p', 'Amount', 500000, { min: 1000 }), pick('who', 'Account', { one: 'One person', two: 'Joint, two or three people' }), perc('r', 'Interest rate', P.scss, { max: 15 })],
      preset: { k: 's', map: { scss: { r: P.scss }, mis: { r: P.mis }, nsc: { r: P.nsc }, kvp: { r: P.kvp } } },
      run(v) {
        const max = v.s === 'scss' ? 3e6 : v.s === 'mis' ? (v.who === 'two' ? 1500000 : 900000) : 0;
        if (max && v.p > max) return { err: `The most you can put in this scheme is ${words(max)}${v.s === 'mis' && v.who === 'one' ? ', or ₹15 lakh in a joint account' : ''}.` };
        if (v.s === 'scss') { const q = (v.p * v.r) / 400; return { main: ['You get every 3 months', q, 'inr'], rows: [['In a year', q * 4, 'inr'], ['Interest in 5 years', q * 20, 'inr'], ['You get back at the end', v.p, 'inr']], say: `That is like ${F.inr(q / 3)} a month for 5 years, and then your ${words(v.p)} comes back. It is for people aged 60 or over, and earlier for some retired people.` }; }
        if (v.s === 'mis') { const m = (v.p * v.r) / 1200; return { main: ['You get every month', m, 'inr'], rows: [['In a year', m * 12, 'inr'], ['Interest in 5 years', m * 60, 'inr'], ['You get back at the end', v.p, 'inr']], say: `You get ${F.inr(m)} every month for 5 years, and then your ${words(v.p)} comes back.` }; }
        if (v.s === 'nsc') { const e = v.p * (1 + v.r / 100) ** 5; return { main: ['After 5 years', e, 'inr'], rows: [['Interest', e - v.p, 'inr']], say: `Your ${words(v.p)} earns ${F.inr(e - v.p)} in 5 years. Nothing is paid out before that.` }; }
        const m = Math.round((Math.log(2) / Math.log(1 + v.r / 100)) * 12); return { main: ['Your money becomes', v.p * 2, 'inr'], rows: [['Time to double', months(m), 'x'], ['Interest', v.p, 'inr']], say: `Kisan Vikas Patra doubles your money in about ${months(m)}.` };
      },
      about: 'These are government savings schemes that you can open at a post office. The rate is fixed on the day you put the money in and stays the same until the end.',
      how: `Rates for ${P.quarter}: SCSS ${P.scss}%, MIS ${P.mis}%, NSC ${P.nsc}%, KVP ${P.kvp}%. SCSS pays every 3 months and MIS every month. NSC and KVP add interest once a year.`,
      watch: 'Interest from all four schemes is taxed at your slab. Closing SCSS or MIS early costs you a part of the money. NSC usually cannot be closed early.',
      rel: ['fd', 'ssy', 'ppf'],
    },
    {
      id: 'apy', cat: 'save', name: 'Atal Pension Yojana (APY)', d: 'See what to pay for a fixed pension.',
      icon: '<path d="M12 3a9 8 0 0 1 9 8H3a9 8 0 0 1 9-8z"/><path d="M12 11v7a2 2 0 0 0 4 0"/>',
      q: 'What must I pay for a fixed pension from age 60?',
      f: [whole('age', 'Your age', 30, { min: 18, max: 40 }), pick('p', 'Pension you want, per month', { 5000: '₹5,000', 4000: '₹4,000', 3000: '₹3,000', 2000: '₹2,000', 1000: '₹1,000' }, { d: '5000' })],
      run(v) {
        const row = I.APY[v.p], m = row[v.age - 18], n = 60 - v.age, late = v.age < 40 ? row[Math.min(22, v.age - 13)] : 0;
        return { main: ['You pay every month', m, 'inr'], rows: [['For how long', `${n} years`, 'x'], ['You pay in total', m * 12 * n, 'inr'], ['Pension from age 60, per month', +v.p, 'inr'], ['Your nominee gets later, about', v.p * 170, 'inr']], say: `Pay ${F.inr(m)} a month until 60, then get ${F.inr(+v.p)} a month for life. After you, your husband or wife gets the same pension.${late ? ` If you wait until ${Math.min(40, v.age + 5)}, it costs ${F.inr(late)} a month.` : ''}` };
      },
      about: 'Atal Pension Yojana gives you a fixed pension of ' + F.inr(R.rule.apyLow) + ' to ' + F.inr(R.rule.apyHigh) + ' a month from age 60. The government guarantees the minimum pension. The younger you start, the less you pay.',
      how: 'These are the monthly amounts from the official contribution chart for each age.',
      watch: 'You can join from age 18 to 40, and only if you do not pay income tax. ₹5,000 a month will buy much less by the time you are 60, so do not depend on this alone.',
      rel: ['nps', 'retirement', 'inflation'],
    },
    {
      id: 'simple-interest', cat: 'save', name: 'Simple interest', d: 'Work out interest and compare it with compound.',
      icon: '<path d="M4 19h16M6 19V9h3v10M11 19V9h3v10M16 19V9h3v10"/>',
      q: 'How much is the simple interest?',
      f: [money('p', 'Amount', 100000), perc('r', 'Interest rate, per year', 8, { max: 100 }), { ...whole('n', 'Years', 5, { max: 60 }), int: false, u: 'years' }],
      run(v) { const s = (v.p * v.r * v.n) / 100, c = v.p * (1 + v.r / 100) ** v.n - v.p; return { main: ['Interest', s, 'inr'], rows: [['Total amount', v.p + s, 'inr'], ['With compound interest', c, 'inr'], ['Difference', c - s, 'inr']], say: `Simple interest gives the same ${F.inr((v.p * v.r) / 100)} every year. ${c - s > 1 ? `Compound interest would give ${F.inr(c - s)} more, because the interest also earns interest.` : ''}` }; },
      about: 'Simple interest is counted only on the first amount, so it is the same every year. For example, ₹1,000 at 10% earns ₹100 each year.',
      how: 'Interest = amount × rate × years ÷ 100. Compound interest here is added once a year.',
      watch: 'Most bank deposits and loans use compound interest. Friends and small lenders often quote a monthly rate. 2% a month is 24% a year.',
      rel: ['lumpsum', 'fd', 'flat-rate'],
    },

    /* ---------- tax and salary ---------- */
    {
      id: 'income-tax', cat: 'tax', name: 'Income tax', d: 'Compare the new and old tax regimes.',
      icon: DOC + '<path d="M9 12h6M9 16h6M9 8h2"/>',
      q: 'How much income tax will I pay, and which regime is better?',
      f: [money('income', 'Your income in a year', 1500000, { help: 'Before any tax is cut. For a job, use your yearly pay without the employer’s PF.' }), pick('salaried', 'Is it a salary or pension?', YESNO),
        money('c80', 'PF, PPF, ELSS, life insurance (80C)', '', { opt: true, help: `Only up to ${F.inr(R.old.c80)} counts.` }), money('hra', 'Tax-free part of your HRA', '', { opt: true, help: 'If you pay rent. Our HRA tool works it out.' }), money('home', 'Home loan interest', '', { opt: true, help: `For the home you live in. Up to ${F.inr(R.old.home)} counts.` }),
        money('health', 'Health insurance you pay (80D)', '', { opt: true, help: `For your own family. Up to ${F.inr(R.old.health)}, or ${F.inr(R.old.healthOld)} from age 60.` }), money('nps', 'Your own extra NPS', '', { opt: true, help: `Up to ${F.inr(R.old.nps)} counts.` }), money('less', 'Other deductions', '', { opt: true, help: 'For example your parents’ health insurance, education loan interest or donations.' }), pick('age', 'Your age', { a: 'Under 60', b: '60 to 79', c: '80 or over' })],
      moreName: 'Your deductions and age', moreNote: 'These lower your tax only in the old regime. Leave a box empty if you do not know it.', moreOpen: true,
      run(v) {
        const salaried = v.salaried === 'yes', cut = I.oldCuts({ ...v, salaried }), t = I.compareTax({ income: v.income, age: v.age, salaried, less: cut.total }), a = t.now, b = t.was, best = Math.min(a.total, b.total), gap = Math.abs(a.total - b.total), isNew = a.total <= b.total;
        const std = (x) => (salaried ? -Math.min(v.income, x) : 0), row = (l, x, y, sum) => [l, [x || 0, 'inr'], [y || 0, 'inr'], sum], band = (p) => (Number.isFinite(p.top) ? `${words(p.from)} to ${words(p.top)}` : `Above ${words(p.from)}`);
        const list = (n, x) => `<div><h3>${n}</h3>${window.EE.V.table(['Part of your income', 'Rate', 'Tax'], x.parts.filter((p) => p.part > 0).map((p) => [band(p), p.r + '%', F.inr(p.tax)]))}</div>`;
        const over = cut.over.map((x) => ({ c80: '80C', nps: 'extra NPS', health: 'health insurance', home: 'home loan interest' }[x.k])), need = Math.ceil(t.needed / 1000) * 1000;
        return {
          main: [`Tax to pay, ${YEAR}`, best, 'inr'], rows: [['New regime', a.total, 'inr'], ['Old regime', b.total, 'inr'], ['Taxed income, new regime', t.taxableNew, 'inr'], ['Taxed income, old regime', t.taxableOld, 'inr'], ['Tax per month', best / 12, 'inr']],
          say: (gap < 1 ? (best ? 'Both regimes cost you the same.' : 'You pay no tax in either regime.') : `The ${isNew ? 'new' : 'old'} regime is better for you and saves ${F.inr(gap)}.${isNew && a.total > 0 ? ` The old one wins only if your deductions are above about ${words(need)}. ${cut.total ? `You entered ${words(cut.total)}.` : 'Add yours to check.'}` : ''}`) + (over.length ? ` You entered more than the limit for ${over.join(' and ')}, so only the limit is counted.` : ''),
          side: {
            names: ['New regime', 'Old regime'], best: gap < 1 ? -1 : isNew ? 0 : 1, tag: 'Less tax', used: new Set(['New regime', 'Old regime', 'Taxed income, new regime', 'Taxed income, old regime']),
            rows: [row('Tax to pay', a.total, b.total), row('Your income', v.income, v.income), ...(salaried ? [row('Standard deduction', std(R.tax.std), std(R.old.std))] : []), row('Your deductions', 0, -Math.min(cut.total, Math.max(0, v.income + std(R.old.std)))), row('Income that is taxed', t.taxableNew, t.taxableOld, true),
              row('Tax from the slabs', a.slabs, b.slabs), ...(a.rebate >= 1 || b.rebate >= 1 ? [row('Rebate for lower incomes', -a.rebate, -b.rebate)] : []), ...(a.sur || b.sur ? [row('Surcharge', a.sur, b.sur)] : []), row(`Cess (${R.cess}%)`, a.cess, b.cess), row('You keep after tax', v.income - a.total, v.income - b.total, true)],
            more: `<details><summary>See the tax slab by slab</summary><div class="pairs">${list('New regime', a)}${list('Old regime', b)}</div></details>`,
          },
        };
      },
      about: `India has two ways to work out income tax. The new regime has lower rates but few deductions. The old one lets you take off things like 80C and HRA. This shows which one costs you less.`,
      how: `New regime: no tax on income up to ${words(T.free)} after the ${F.inr(T.std)} standard deduction for salary. Old regime: standard deduction ${F.inr(R.old.std)}. Both add ${R.cess}% cess, and a surcharge above ${words(R.surcharge[0][0])}. Rates as of ${R.asOf}.`,
      watch: `Do not include profit from shares, mutual funds or property, or lottery wins. They have their own rates. The tax-free limit up to ${words(T.free)} is for people living in India.`,
      rel: ['salary', 'hra', 'advance-tax'],
    },
    {
      id: 'salary', cat: 'tax', name: 'In-hand salary', d: 'Turn your CTC into monthly take-home pay.',
      icon: '<rect x="3" y="6" width="18" height="13" rx="2"/><path d="M3 10h18"/><circle cx="16.500" cy="14.500" r="1.300"/>',
      q: 'What will I get in my bank account every month?',
      f: [money('ctc', 'Your yearly CTC', 1200000), perc('basic', 'Basic pay, part of CTC', 50, { max: 100 }), pick('pf', 'PF is cut on', { full: 'Full basic pay', limit: `Up to ${F.inr(E.limit)} a month`, none: 'No PF' }), pick('grat', 'Is gratuity part of your CTC?', YESNO), pick('regime', 'Tax regime', { new: 'New', old: 'Old' }), money('bonus', 'Bonus or variable pay inside your CTC, per year', 0, { zero: true }), money('cuts', 'Other cuts from your pay, per year', 0, { zero: true, help: 'For example, health insurance or a company loan.' }), money('pt', 'Professional tax, per year', 2400, { zero: true, max: 2500 })],
      run(v) {
        const s = I.salary({ ...v, grat: v.grat === 'yes' });
        if (s.monthly <= 0 || v.bonus >= s.gross) return { err: 'The cuts and the bonus are bigger than the pay. Check these numbers.' };
        return {
          main: ['You get every month', s.monthly, 'inr'], rows: [...(v.bonus ? [['Bonus after tax, once a year', s.bonus, 'inr']] : []), ['Income tax, per year', s.tax, 'inr'], ['Your PF, per year', s.pf, 'inr'], ['Employer’s PF, per year', s.pf, 'inr'], ...(s.gratuity ? [['Gratuity, per year', s.gratuity, 'inr']] : []), ['Professional tax, per year', v.pt, 'inr'], ...(v.cuts ? [['Other cuts, per year', v.cuts, 'inr']] : []), ['Take-home pay, per year', s.net, 'inr']],
          ...(v.bonus ? { table: { head: ['Variable pay you really get', 'Extra, after tax', 'Pay in the whole year'], rows: [0, 50, 100].map((p) => { const q = I.salary({ ...v, grat: v.grat === 'yes', got: (v.bonus * p) / 100 }); return [`${p}%`, F.inr(q.bonus), F.inr(q.net)]; }) } } : {}),
          say: `You take home ${F.pct((s.net / v.ctc) * 100)} of your CTC.${s.pf ? ` Another ${words(s.pf * 2)} a year goes into your PF, which is still your money.` : ''}`,
        };
      },
      about: 'CTC is what a company spends on you in a year. It includes PF and often gratuity, which do not reach your bank account each month. This shows the pay that does.',
      how: `In-hand pay = CTC − employer’s PF − gratuity − your PF − professional tax − income tax. PF is ${R.epf.share}% from you and ${R.epf.share}% from your employer.`,
      watch: 'A yearly bonus inside your CTC is not paid every month. Add it under “More options”, or your monthly pay will look too high. In the old regime this counts only PF as a deduction. Use the income tax calculator to add others.',
      rel: ['income-tax', 'epf', 'hra'],
    },
    {
      id: 'hra', cat: 'tax', name: 'HRA', d: 'See how much of your rent allowance is tax-free.',
      icon: '<path d="M4 11l8-7 8 7v9H4z"/><path d="M10 20v-5h4v5"/>',
      q: 'How much of my HRA is tax-free?',
      f: [money('basic', 'Basic pay and DA, per month', 50000), money('got', 'HRA you get, per month', 25000), money('rent', 'Rent you pay, per month', 20000, { zero: true }), pick('city', 'Where you live', { big: 'Delhi, Mumbai, Kolkata, Chennai, Bengaluru, Hyderabad, Pune or Ahmedabad', other: 'Another place' })],
      run(v) {
        const h = I.hra(v), why = ['you get no more HRA than this', `it is your rent minus ${R.hra.less}% of your basic pay`, `it is ${v.city === 'big' ? R.hra.big : R.hra.other}% of your basic pay`][h.by];
        return { main: ['Tax-free HRA, per year', h.free * 12, 'inr'], rows: [['Tax-free, per month', h.free, 'inr'], ['Taxed, per month', h.taxed, 'inr'], ['Taxed, per year', h.taxed * 12, 'inr']], say: h.free ? `${F.inr(h.free)} a month is tax-free, because ${why}.` : `Your rent is ${R.hra.less}% of your basic pay or less, so all of your HRA is taxed.` };
      },
      about: 'HRA is the part of your salary meant for rent. If you live in a rented home and choose the old tax regime, some of it is tax-free.',
      how: `The tax-free part is the smallest of three amounts: the HRA you get, your rent minus ${R.hra.less}% of basic pay, and ${R.hra.big}% of basic pay in the eight big cities or ${R.hra.other}% elsewhere. Four of these cities were added from 1 April 2026.`,
      watch: 'This works only in the old tax regime. Keep rent receipts. You also need your landlord’s PAN if the rent is above ' + words(R.rule.rentPan) + ' a year.',
      rel: ['income-tax', 'salary', 'tds'],
    },
    {
      id: 'gratuity', cat: 'tax', name: 'Gratuity', d: 'See what you get for your years of service.',
      icon: '<rect x="4" y="10" width="16" height="10"/><path d="M3 7h18v3H3zM12 7v13M12 7c-4 0-5-4-2-4 2 0 2 4 2 4zM12 7c4 0 5-4 2-4-2 0-2 4-2 4z"/>',
      q: 'How much gratuity will I get when I leave my job?',
      f: [money('basic', 'Last basic pay and DA, per month', 50000), money('total', 'Last total pay, per month', 90000, { zero: true }), whole('years', 'Full years of service', 10, { zero: true, max: 50 }), whole('months', 'Extra months', 0, { zero: true, max: 11 }), pick('covered', 'Is your employer covered by the gratuity law?', { yes: 'Yes (10 or more employees)', no: 'No' })],
      run(v) {
        const g = I.gratuity({ ...v, covered: v.covered === 'yes' }), early = v.years < 5;
        return {
          main: ['Gratuity', g.amount, 'inr'], rows: [['Pay used', g.wages, 'inr'], ['Years counted', g.n, 'num'], ['Tax-free part, up to', g.free, 'inr'], ['Taxed part', g.amount - g.free, 'inr']],
          say: `${early ? 'You usually need 5 years in one job to get gratuity. Workers on a fixed-term contract need only 1 year. ' : ''}You get 15 days’ pay for each year.${g.wages > v.basic ? ' Your allowances are more than half of your pay, so the extra is added to your basic pay.' : ''}`,
        };
      },
      about: 'Gratuity is a thank-you payment from your employer when you leave after 5 years or more. You get about half a month’s pay for each year you worked.',
      how: `Pay × 15 ÷ 26 × years, and more than 6 extra months counts as a year. If the employer is not covered, it is pay × 15 ÷ 30 × full years. Up to ${words(R.gratuity)} is tax-free over your lifetime.`,
      watch: 'Since 21 November 2025, basic pay and DA must be at least half of your total pay for this. The legal maximum is ' + words(R.gratuity) + ', but a company may pay more.',
      rel: ['leave', 'salary', 'epf'],
    },
    {
      id: 'leave', cat: 'tax', name: 'Leave encashment', d: 'See the pay for unused leave, and its tax.',
      icon: '<rect x="4" y="5" width="16" height="15" rx="2"/><path d="M4 10h16M8 3v4M16 3v4M9 15l2 2 4-4"/>',
      q: 'How much will I get for my unused leave, and is it taxed?',
      f: [money('basic', 'Basic pay and DA, per month', 60000), whole('days', 'Unused leave days', 90, { max: 1000 }), whole('years', 'Full years of service', 10, { max: 50 }), money('used', 'Tax-free amount used in earlier jobs', 0, { zero: true })],
      run(v) { const l = I.leavePay(v); return { main: ['You get', l.got, 'inr'], rows: [['Tax-free part', l.free, 'inr'], ['Taxed part', l.taxed, 'inr']], say: l.taxed < 1 ? 'All of it is tax-free if you get it when you leave your job or retire.' : `${F.inr(l.taxed)} is added to your income and taxed at your slab.` }; },
      about: 'If you have paid leave left when you leave a job, the company can pay you for those days. For private jobs, a large part of this money is tax-free.',
      how: `Basic pay ÷ 30 × leave days. The tax-free part is the smallest of: the amount you get, 10 months’ pay, pay for up to 30 days’ leave per year of service, and ${words(R.leave)} over your lifetime.`,
      watch: 'Money for leave that you cash in while still working is fully taxed. For government employees, all of it is tax-free at retirement. Company rules decide how many days are paid.',
      rel: ['gratuity', 'income-tax', 'salary'],
    },
    {
      id: 'advance-tax', cat: 'tax', name: 'Advance tax', d: 'See what to pay, and by which date.',
      icon: '<circle cx="12" cy="12" r="8.500"/><path d="M12 7v5l3.500 2"/>',
      q: 'Do I need to pay advance tax, and when?',
      f: [money('tax', 'Your total tax for this year', 100000, { help: 'Use the income tax and capital gains calculators to work it out.' }), money('tds', 'TDS already cut or expected', 20000, { zero: true }), money('paid', 'Advance tax already paid', 0, { zero: true }), pick('old', 'Are you 60 or over, with no business income?', { no: 'No', yes: 'Yes' })],
      run(v) {
        const due = Math.max(0, v.tax - v.tds), now = new Date(), y = now.getFullYear() - (now.getMonth() < 3 ? 1 : 0), dates = R.advance.map(([p, m], i) => [p, `15 ${m} ${i === 3 ? y + 1 : y}`]);
        if (v.old === 'yes') return { main: ['Advance tax', 0, 'inr'], rows: [], say: 'You do not have to pay advance tax. Pay any tax left when you file your return.' };
        if (due < R.advanceMin) return { main: ['Advance tax', 0, 'inr'], rows: [['Tax left after TDS', due, 'inr']], say: `You do not have to pay advance tax, because less than ${F.inr(R.advanceMin)} is left after TDS.` };
        // After 15 March the last date has passed, so the whole amount is due.
        const next = dates.find(([, d]) => new Date(d + ' 23:59') >= now) || dates[3], pay = Math.max(0, (due * next[0]) / 100 - v.paid);
        return { main: [`Pay by ${next[1]}`, pay, 'inr'], rows: [['Tax left after TDS', due, 'inr'], ...dates.map(([p, d]) => [`Total paid by ${d} (${p}%)`, (due * p) / 100, 'inr'])], say: pay ? `By ${next[1]} you should have paid ${next[0]}% of your tax for the year.` : 'You have already paid enough for the next date.' };
      },
      about: `If you owe ${F.inr(R.advanceMin)} or more in tax after TDS, you must pay it during the year, in four parts. This is common if you have share profits, rent or your own work.`,
      how: `${R.advance.map(([p, m]) => `${p}% by 15 ${m}`).join(', ').replace(/, (?=[^,]*$)/, ' and ')}.`,
      watch: 'If you pay late, interest is usually ' + R.rule.late + '% a month. If a share profit comes later in the year, pay the tax on it with the next part. People using the presumptive scheme pay everything by 15 March.',
      rel: ['income-tax', 'capital-gains', 'tds'],
    },
    {
      id: 'tds', cat: 'tax', name: 'TDS', d: 'See how much tax is cut before you are paid.',
      icon: '<circle cx="7" cy="7" r="3"/><circle cx="7" cy="17" r="3"/><path d="M9.500 8.500L20 17M9.500 15.500L20 7"/>',
      q: 'How much TDS will be cut from this payment?',
      f: [pick('on', 'What is the payment for?', Object.fromEntries(Object.entries(R.tdsOn).map(([k, x]) => [k, x[0]]))), money('a', 'Amount', 60000, { lk: Object.fromEntries(Object.entries(R.tdsOn).map(([k, x]) => [k, x[3] === 'a year' ? 'Total in a year' : x[3] === 'a month' ? 'Rent per month' : 'Price of the property'])) }), pick('pan', 'Has the person given a PAN?', YESNO)],
      labelBy: 'on',
      run(v) {
        const [, rate, limit, per] = R.tdsOn[v.on], hit = v.on === 'home' ? v.a >= limit : v.a > limit, r = v.pan === 'no' ? R.noPan : rate, t = hit ? (v.a * r) / 100 : 0, bill = /person|firm/.test(v.on) && !hit && v.a > R.oneBill;
        return { main: ['TDS', t, 'inr'], rows: [['Rate', r, 'pct'], ['Paid after TDS', v.a - t, 'inr'], ['Limit before TDS starts', `${F.inr(limit)} ${per}`, 'x']], say: hit ? `${F.pct(r)} is cut from the whole amount. The person who receives the money can count it against their tax when they file a return.` : `No TDS, because the amount is within the limit.${bill ? ` But if any single bill is above ${F.inr(R.oneBill)}, TDS is cut from it.` : ''}` };
      },
      about: 'TDS is tax cut from a payment before the money reaches you. The payer sends it to the government in your name, and you adjust it when you file your return.',
      how: `If the total goes above the limit, TDS is usually cut from the whole amount at the rate shown. Without a PAN, the rate is usually ${R.noPan}%.`,
      watch: `TDS is not extra tax. If too much was cut, you get it back when you file your return. For salary, use the in-hand salary calculator. Limits for contractors also apply to each single bill above ${F.inr(R.oneBill)}.`,
      rel: ['income-tax', 'advance-tax', 'gst'],
    },
    {
      id: 'gst', cat: 'tax', name: 'GST', d: 'Add GST to a price, or take it out.',
      icon: '<path d="M6 3h12v18l-3-2-3 2-3-2-3 2z"/><path d="M9 14l6-6"/><circle cx="9.500" cy="8.500" r="1"/><circle cx="14.500" cy="13.500" r="1"/>',
      q: 'What is the price with GST, or without it?',
      f: [pick('mode', 'What do you want?', { add: 'Add GST to a price', out: 'Take GST out of a price' }), money('a', 'Amount', 1000), pick('rate', 'GST rate', { ...Object.fromEntries(R.gstRates.list.map((r) => [r, r + '%'])), [R.gstRates.gold]: R.gstRates.gold + '% (gold and silver)' }, { d: String(R.gstRates.list[1]) })],
      run(v) { const r = +v.rate, net = v.mode === 'add' ? v.a : v.a / (1 + r / 100), g = (net * r) / 100; return { main: [v.mode === 'add' ? 'Price with GST' : 'Price without GST', v.mode === 'add' ? net + g : net, 'inr2'], rows: [['GST', g, 'inr2'], ['CGST', g / 2, 'inr2'], ['SGST', g / 2, 'inr2']], say: `${F.inr2(g)} of the final ${F.inr2(net + g)} is GST. If the buyer is in another state, it is charged as one IGST amount.` }; },
      about: 'GST is the tax added to most things you buy. This tells you the final price, or how much GST is hidden inside a price you already paid.',
      how: 'Adding: price × rate. Taking out: price ÷ (1 + rate). Within one state, half goes to the centre (CGST) and half to the state (SGST).',
      watch: `To take out ${R.gstRates.list[1]}% GST, do not take ${R.gstRates.list[1]}% off the final price. ${F.inr(1000 + R.gstRates.list[1] * 10)} has ${F.inr(R.gstRates.list[1] * 10)} of GST inside it, not ${F.inr((1000 + R.gstRates.list[1] * 10) * R.gstRates.list[1] / 100)}.`,
      rel: ['percentage', 'tds', 'income-tax'],
    },

    /* ---------- investing ---------- */
    {
      id: 'fire', cat: 'invest', name: 'Retire early (FIRE)', d: 'Find the age when you could stop working.',
      icon: '<path d="M12 3c1 4 5 5 5 10a5 5 0 0 1-10 0c0-2 1-3 2-4 0 2 1 3 2 3 0-3-1-5 1-9z"/>',
      q: 'When will I have enough to stop working?',
      f: [whole('age', 'Your age', 30, { min: 18, max: 70 }), money('expense', 'Your expenses now, per month', 40000), money('invest', 'You invest every month', 40000), money('saved', 'Already invested', 1000000, { zero: true }), perc('r', 'Expected yearly return', 11, { max: 30 }), perc('inf', 'Price rise per year', 6, { zero: true, max: 20 }), perc('take', 'Money you use each year after that', 3.5, { max: 10 })],
      run(v) {
        const f = I.fire(v);
        if (f.months === null) return { err: 'At this pace your savings never reach the amount you need. Try investing more or spending less.' };
        return { n: f.months, main: ['You could stop working at', `age ${Math.ceil(v.age + f.months / 12)}`, 'x'], rows: [['That is in', f.months ? span(f.months) : 'You have enough now', 'x'], ['Amount you will need then', f.target, 'inr'], ['The same in today’s money', f.today, 'inr']], say: `You need ${F.num(100 / v.take)} times your yearly expenses. ${f.months ? `Prices rise too, so the target grows from ${words(f.today)} to ${words(f.target)} by then.` : 'You are already there.'}`, chart: f.points.length > 2 ? { x: f.points.map((p) => p.year), xl: 'Year', series: [{ n: 'Your money', d: f.points.map((p) => p.value) }, { n: 'What you need', d: f.points.map((p) => p.invested) }] } : null };
      },
      about: 'FIRE means Financial Independence, Retire Early. You are there when your investments can pay your expenses for life. This shows how many years that will take you.',
      how: 'You need yearly expenses ÷ the part you use each year. At 3.5%, that is about 29 times your yearly expenses. The target rises with prices every year.',
      watch: 'Your monthly investment stays the same here. Raising it every year gets you there sooner. Keep separate money for health costs, a home and children’s studies.',
      rel: ['retirement', 'step-up-sip', 'swp'],
    },
    {
      id: 'delay', cat: 'invest', name: 'Cost of waiting', d: 'See what starting later costs you.',
      icon: '<path d="M7 3h10M7 21h10M8 3c0 5 8 5 8 9s-8 4-8 9M16 3c0 5-8 5-8 9s8 4 8 9"/>',
      q: 'What do I lose if I start investing later?',
      f: [money('m', 'You will invest every month', 10000), perc('r', 'Expected yearly return', 11, { max: 30 }), years('n', 'Years until you need the money', 25, { min: 2 }), years('d', 'Years you wait', 5, { max: 40 })],
      run(v) {
        if (v.d >= v.n) return { err: 'The years you wait have to be fewer than the total years.' };
        const a = C.sip(v.m, v.r, v.n), b = C.sip(v.m, v.r, v.n - v.d), more = C.sipForGoal(a.value, v.r, v.n - v.d);
        return { main: ['Waiting costs you', a.value - b.value, 'inr'], rows: [['Start now', a.value, 'inr'], [`Start after ${v.d} year${v.d > 1 ? 's' : ''}`, b.value, 'inr'], ['Money you did not put in', a.invested - b.invested, 'inr'], ['To catch up, invest every month', more, 'inr']], say: `You keep ${words(a.invested - b.invested)} in your pocket by waiting, but you end with ${words(a.value - b.value)} less. To catch up later, you would need ${F.inr(more)} a month.` };
      },
      about: 'The first years of investing matter most, because that money has the longest time to grow. This shows the price of saying “I will start later”.',
      how: 'Both plans use the same monthly amount and return, and end in the same year.',
      watch: 'Pay off costly loans, such as credit cards, and build an emergency fund before you start.',
      rel: ['sip', 'emergency', 'goal'],
    },
    {
      id: 'emergency', cat: 'invest', name: 'Emergency fund', d: 'Find how much to keep for bad days.',
      icon: '<path d="M12 3l8 3v6c0 5-3.500 7.500-8 9-4.500-1.500-8-4-8-9V6z"/><path d="M12 8v8M8 12h8"/>',
      q: 'How much should I keep aside for an emergency?',
      f: [money('need', 'Must-pay expenses, per month', 30000, { help: 'Rent, food, bills, EMIs, school fees and insurance.' }), pick('n', 'Your income', { 6: 'Steady job, one earner', 3: 'Two steady earners at home', 9: 'Business or freelance work', 12: 'Income changes a lot' }, { d: '6' }), money('saved', 'Already kept aside', 50000, { zero: true }), money('m', 'You can add every month', 10000)],
      run(v) { const goal = v.need * v.n, gap = Math.max(0, goal - v.saved), t = Math.ceil(gap / v.m); return { main: ['Keep aside', goal, 'inr'], rows: [['Months of expenses covered', +v.n, 'num'], ['Still to save', gap, 'inr'], ...(gap ? [['Time to get there', span(t), 'x']] : [])], say: gap ? `You can cover ${F.num(v.saved / v.need)} months today. Adding ${F.inr(v.m)} a month gets you there in ${span(t)}.` : 'You already have enough. Put new savings into your other goals.' }; },
      about: 'An emergency fund is money for a lost job, an illness or a sudden repair. It keeps you from taking a costly loan or selling your investments at a bad time.',
      how: 'Must-pay expenses × 3 to 12 months. The less steady your income, the more months you need.',
      watch: 'Keep it where you can get it in a day, such as a savings account or an FD you can break. Do not put it in shares.',
      rel: ['fd', 'delay', 'sip'],
    },

    /* ---------- loans ---------- */
    {
      id: 'prepay', cat: 'daily', name: 'Loan prepayment', d: 'See what paying extra saves on your loan.',
      icon: '<path d="M4 6l6 6 4-4 6 9"/><path d="M20 12v5h-5"/>',
      q: 'How much do I save if I pay extra on my loan?',
      f: [money('p', 'Loan left to pay', 3000000), perc('r', 'Interest rate', 8.5, { max: 40 }), years('n', 'Years left', 20, { max: 40 }), money('extra', 'Extra every month', 5000, { zero: true }), money('once', 'One extra payment now', 0, { zero: true }), money('yearly', 'Extra once every year, such as a bonus', 0, { zero: true }), H.whole('from', 'First yearly payment after, in months', 12, { min: 1, max: 60 })],
      run(v) {
        if (v.once >= v.p) return { err: 'The extra payment is as big as the loan, so it would close the loan today.' };
        const x = I.prepay(v), cut = x.a.months - x.b.months, len = Math.max(x.a.at.length, x.b.at.length), years_ = [...Array(len).keys()];
        return { main: ['Interest you save', x.saved, 'inr'], rows: [['EMI you pay now', x.pay, 'inr'], ['Loan ends in', span(x.b.months), 'x'], ['Sooner by', cut ? span(cut) : 'No change', 'x'], ['Interest without extra', x.a.interest, 'inr'], ['Interest with extra', x.b.interest, 'inr'], ...(cut ? [['Extra you pay in total', Math.max(0, x.b.interest + v.p - x.pay * x.b.months), 'inr']] : [])], ...(v.once || v.yearly ? { table: { head: ['What the bank changes', 'Loan ends in', 'Interest you save', 'EMI at the end'], rows: [['Fewer months, same EMI', span(x.b.months), F.inr(x.saved), F.inr(x.pay)], ['Smaller EMI, same end date', span(x.c.months), F.inr(x.a.interest - x.c.interest), F.inr(x.c.pay)]] } } : {}), say: cut ? `You finish ${span(cut)} sooner and save ${words(x.saved)} in interest.` : 'Add an extra payment to see what you save.', chart: { x: years_, xl: 'Year', series: [{ n: 'Without extra', d: years_.map((i) => x.a.at[i] || 0) }, { n: 'With extra', d: years_.map((i) => x.b.at[i] || 0) }] } };
      },
      about: 'Paying a little extra on a loan goes straight to the loan amount, so all the later interest is smaller. Even a small extra amount can cut years from a home loan.',
      how: 'Your EMI stays the same. Every extra rupee lowers the loan left, and the loan ends sooner. After a big extra payment, a bank can lower the EMI instead. The table compares both choices.',
      watch: 'Floating-rate home loans to people usually have no prepayment charge, but fixed-rate loans may. Keep your emergency fund before you pay extra.',
      rel: ['emi', 'loan-limit', 'emergency'],
    },
    {
      id: 'loan-limit', cat: 'daily', name: 'Loan eligibility', d: 'See how big a loan your income allows.',
      icon: '<path d="M4 11l8-7 8 7v9H4z"/><path d="M9 14l2 2 4-4"/>',
      q: 'How big a home, car or personal loan can I get?',
      f: [money('income', 'Your take-home pay, per month', 80000), money('other', 'EMIs you pay now', 0, { zero: true }), perc('r', 'Interest rate', 8.5, { max: 40 }), years('n', 'For how long', 20, { max: 40 }), perc('share', 'Part of income for all EMIs', 45, { max: 70 }), money('own', 'Buying a home? Your own savings for it', 1500000, { zero: true, help: 'Enter 0 for a car or personal loan.' }), perc('costs', 'Stamp duty, registration and other costs', 7, { zero: true, max: 20, more: true, help: 'As a part of the price. It is often 5% to 10%, depending on the state.' })],
      run(v) {
        const l = I.loanLimit(v.income, v.share, v.other, v.r, v.n), safe = I.loanLimit(v.income, 30, v.other, v.r, v.n);
        if (!l.pay) return { err: 'Your current EMIs already use the whole limit, so a bank may not lend you more now.' };
        const home = v.own > 0 ? I.homePrice(l.loan, v.own, v.costs) : null;
        return { main: ['A bank may lend you about', l.loan, 'inr'], rows: [...(home ? [['Home you could buy, about', home.price, 'inr'], ...(home.loan < l.loan - 1 ? [['Loan you would need for that home', home.loan, 'inr']] : [])] : []), ['EMI for that loan', l.pay, 'inr'], ['A safer loan (30% of income)', safe.loan, 'inr'], ['EMI for the safer loan', safe.pay, 'inr']], say: home && home.loan < l.loan - 1 ? 'Your savings are the limit here, not your income. A bank does not lend the full price, and stamp duty also comes from your own money.' : 'Banks often let all your EMIs use 40% to 50% of your income. Keeping them near 30% leaves room for a bad month.' };
      },
      about: 'Before giving a loan, a bank checks how much of your income is free for an EMI. This estimates the largest loan you may get, and a safer amount for you.',
      how: 'Income × the part allowed for EMIs − your current EMIs = the EMI you can pay. The loan is worked out from that EMI.',
      watch: `Banks also look at your credit score, age and job. For a home, they may lend only ${R.homeLoan.high}% to ${R.homeLoan.low}% of its value, and they may value it below the price. You pay the rest yourself, with stamp duty and fees.`,
      rel: ['emi', 'prepay', 'flat-rate'],
    },
    {
      id: 'flat-rate', cat: 'daily', name: 'Flat or reducing rate', d: 'Find the real cost of a “flat rate” loan.',
      icon: '<path d="M4 8h16M4 8l3-3M4 8l3 3"/><path d="M4 13c6 0 10 2 16 6"/>',
      q: 'This loan has a flat rate. What does it really cost?',
      f: [money('p', 'Loan amount', 500000), perc('r', 'Flat interest rate', 8, { max: 40 }), years('n', 'For how long', 5, { max: 30 })],
      run(v) { const f = I.flatRate(v.p, v.r, v.n); return { main: ['Real yearly rate', f.real, 'pct'], rows: [['EMI at the flat rate', f.pay, 'inr'], ['Total interest', f.interest, 'inr'], [`EMI at ${v.r}% reducing`, f.fair.pay, 'inr'], ['Extra interest you pay', f.interest - f.fair.interest, 'inr']], say: `A flat rate of ${v.r}% is really about ${F.pct(f.real)} a year, because you pay interest on the full amount even after you have repaid part of it.` }; },
      about: 'With a flat rate, you pay interest on the whole loan until the end. With a reducing rate, you pay only on what is left. So a flat rate looks cheap but costs almost double.',
      how: 'Flat interest = loan × rate × years. The real rate is the reducing rate that gives the same EMI.',
      watch: 'Car, bike and gadget loans are often sold with a flat rate. Always ask for the reducing rate, or the APR, before you compare offers.',
      rel: ['emi', 'loan-limit', 'simple-interest'],
    },

    /* ---------- trading with borrowed money ---------- */
    {
      id: 'mtf', cat: 'stocks', name: 'MTF interest', d: 'See the cost of buying shares with a broker’s loan.',
      icon: '<path d="M4 7h13l-3-3M20 17H7l3 3"/>',
      q: 'If I buy with MTF, what do I really earn?',
      f: [money('buy', 'Buy price', 500), money('sell', 'Sell price', 540), whole('qty', 'Quantity', 400), perc('own', 'Part you pay yourself', 30, { max: 100 }), whole('days', 'Days you hold', 45, { max: 1000 }), perc('rate', 'Broker’s interest, per year', 15, { max: 40 }), perc('brokerPct', 'Brokerage rate', 0.1, { zero: true, max: 3 }), money('brokerCap', 'Maximum brokerage per order', 20, { zero: true })],
      run(v) {
        const m = I.mtf(v);
        return { main: [m.net >= 0 ? 'You keep' : 'You lose', Math.abs(m.net), 'inr'], tone: m.net, rows: [['You pay yourself', m.mine, 'inr'], ['Broker lends you', m.loan, 'inr'], ['Interest', m.interest, 'inr'], ['Brokerage and charges', m.charges, 'inr'], ['Profit or loss on your own money', (m.net / m.mine) * 100, 'pct']], say: `Interest costs about ${F.inr2(m.interest / v.days)} a day. ${m.gross > 0 && m.net < 0 ? 'The price went up, but interest and charges ate the profit.' : `A 10% fall in the price would take ${F.pct(1000 / v.own)} of your own money.`}` };
      },
      about: 'MTF means Margin Trading Facility. You pay a part of the price, your broker lends you the rest, and you pay interest every day until you sell. Profits and losses both get bigger.',
      how: 'Interest = loan × yearly rate × days ÷ 365. Brokerage, STT and other delivery charges are added.',
      watch: 'If the price falls, the broker can ask for more money or sell your shares. Rates often run from about 10% to 18% a year. Some brokers also charge a pledge fee, which is not included.',
      rel: ['brokerage', 'margin', 'position-size'],
    },
    {
      id: 'margin', cat: 'stocks', name: 'Intraday margin', d: 'See the money needed for a same-day trade.',
      icon: '<path d="M4 16a8 8 0 0 1 16 0z"/><path d="M12 16l4-5"/>',
      q: 'How much money do I need for an intraday trade?',
      f: [money('price', 'Share price', 500), whole('qty', 'Quantity', 200), perc('need', 'Margin your broker asks for', R.rule.margin, { min: R.rule.margin, max: 100 }), money('cash', 'Money in your trading account', 25000)],
      run(v) {
        const value = v.price * v.qty, need = (value * v.need) / 100, most = Math.floor(v.cash / ((v.price * v.need) / 100));
        return { main: ['Money you need', need, 'inr'], rows: [['Value of the trade', value, 'inr'], ['Your trade is bigger than your money by', `${F.num(100 / v.need)} times`, 'x'], ['Most shares you can buy', most, 'num'], ['You lose if the price falls 2%', value * 0.02, 'inr'], ['That is this much of your margin', 200 / v.need, 'pct']], say: `${need > v.cash ? `You are ${F.inr(need - v.cash)} short for this trade. ` : ''}Every 1% move in the price changes your money by ${F.pct(100 / v.need)}.` };
      },
      about: 'For a same-day trade, a broker asks for only a part of the price. This part is the margin. It lets you trade more than you have, but losses grow just as fast.',
      how: 'Margin = price × quantity × margin %. For shares, the lowest allowed is ' + R.rule.margin + '%, which means up to ' + Math.round(100 / R.rule.margin) + ' times your money.',
      watch: 'Riskier shares need a bigger margin, so check the exact number in your broker’s app. Futures and options have their own margins, which change every day. SEBI found that most intraday traders lose money.',
      rel: ['mtf', 'position-size', 'brokerage'],
    },
  ], {
    epf: ['on', 'rise', 'rate'], nps: ['saved', 'ann', 'ar'], fd: ['tax'], ssy: ['r'], 'post-office': ['who', 'r'], 'income-tax': ['c80', 'hra', 'home', 'health', 'nps', 'less', 'age'], salary: ['grat', 'regime', 'bonus', 'cuts', 'pt'], gratuity: ['months', 'covered'], leave: ['used'], 'advance-tax': ['old'], tds: ['pan'],
    fire: ['r', 'inf', 'take'], prepay: ['once', 'yearly', 'from'], 'loan-limit': ['share'], mtf: ['brokerPct', 'brokerCap'],
  });
  window.EE.TOOLS.find((t) => t.id === 'ppf').cat = 'save';

  // Popular searches that an existing tool already answers.
  CO.terms = {
    lumpsum: 'mutual fund returns compound interest', sip: 'mutual fund returns monthly', emi: 'home car personal bike education loan', cagr: 'roi return on investment', xirr: 'irr internal rate of return', retirement: 'pension', epf: 'provident fund pf eps pension', nps: 'national pension system annuity',
    fd: 'bank deposit', rd: 'monthly deposit', ssy: 'girl daughter ssy', 'post-office': 'nsc kvp mis scss senior citizen small savings', apy: 'pension atal', 'income-tax': 'slab regime 80c rebate itr', salary: 'ctc take home pay net', hra: 'house rent allowance', gratuity: 'job leaving', leave: 'el holidays', tds: 'tax deducted at source',
    gst: 'cgst sgst igst invoice', fire: 'financial independence', delay: 'delay late start', prepay: 'home loan part payment foreclosure', 'loan-limit': 'home loan eligibility', 'flat-rate': 'car bike loan reducing', mtf: 'margin trading facility leverage', margin: 'leverage intraday mis', emergency: 'savings safety',
  };
  CO.find = 'SIP, tax, EPF, EMI';
  CO.home.splice(8, 0, 'income-tax', 'salary', 'epf', 'fd');
  CO.rateTables = () => [
    ['Government savings', ['Scheme', 'Rate a year'], [['EPF', E.rate + '%'], ['PPF', R.ppf.rate + '%'], ['Sukanya Samriddhi', P.ssy + '%'], ['Senior Citizens Savings Scheme', P.scss + '%'], ['National Savings Certificate', P.nsc + '%'], ['Kisan Vikas Patra', P.kvp + '%'], ['Monthly Income Scheme', P.mis + '%']]],
    ['Income tax, new regime', ['Yearly income after deductions', 'Rate'], [...T.tops.map((x, i) => [`Up to ${words(x)}`, T.rates[i] ? T.rates[i] + '%' : 'None']), [`Above ${words(T.tops[5])}`, T.rates[6] + '%']]],
  ];
  const G = window.EE_TEXT.glossary;
  G.push(['EPF', 'A retirement account for salaried people. You and your employer both put in ' + R.epf.share + '% of basic pay.', 'epf'], ['NPS', 'A government pension scheme that invests your money until you are 60.', 'nps'], ['TDS', 'Tax cut from a payment before the money reaches you.', 'tds'], ['HRA', 'The part of a salary meant for rent. Some of it can be tax-free in the old tax regime.', 'hra'], ['CTC', 'Everything a company spends on you in a year, not only what reaches your bank account.', 'salary'], ['MTF', 'Buying shares with a loan from your broker, with interest charged every day.', 'mtf']);
})();
