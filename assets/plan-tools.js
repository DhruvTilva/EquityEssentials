/* Tools for a decision: a job offer, extra money, a goal, a car, working for yourself. Every country has them, with its own tax.
   Also the freedom, waiting and emergency tools for the countries outside India. The maths is in calc.js, more-calc.js and in-calc.js. */
(function () {
  const C = window.Calc, EE = window.EE, { CO, F, words, months, add, H } = EE, { money, perc, count, whole, years, pick, plural } = H;
  const c = CO.id, IN = c === 'in', M = window.More, I = window.InCalc, W = window.World, R = IN ? C.RATES : W.WORLD[c], only = (x) => x[c], span = (n) => months(n) || 'less than a month';
  const sorted = (o) => Object.fromEntries(Object.entries(o).sort((a, b) => (a[1] < b[1] ? -1 : 1)));
  const states = c === 'us' ? sorted(Object.fromEntries(Object.entries(R.states).map(([k, s]) => [k, s.n]))) : c === 'ca' ? sorted(R.names) : null, HERE = only({ us: 'TX', ca: 'on' }), PLACE = c === 'us' ? 'state' : 'province';
  const Q = IN || c === 'uk' || c === 'au' ? null : W.taxYears(c === 'us' ? R.years : R.tfsa), NOW = Q && String(Q.now), year = () => pick('year', 'Tax year', Object.fromEntries(Q.show.map((y) => [y, String(y)])), { d: NOW });
  const RISK = { fire: '<path d="M12 3c1 4 5 5 5 10a5 5 0 0 1-10 0c0-2 1-3 2-4 0 2 1 3 2 3 0-3-1-5 1-9z"/>', wait: '<path d="M7 3h10M7 21h10M8 3c0 5 8 5 8 9s-8 4-8 9M16 3c0 5-8 5-8 9s8 4 8 9"/>', safe: '<path d="M12 3l8 3v6c0 5-3.500 7.500-8 9-4.500-1.500-8-4-8-9V6z"/><path d="M12 8v8M8 12h8"/>' };
  const ICON = {
    offer: '<rect x="2" y="8" width="9" height="12" rx="1.500"/><rect x="13" y="4" width="9" height="16" rx="1.500"/><path d="M5 12h3M16 8h3M16 12h3"/>', split: '<path d="M12 21v-7M12 14L5 7M12 14l7-7"/><path d="M5 12V7h5M14 7h5v5"/>', flag: '<path d="M6 21V4M6 4h11l-2.500 4L17 12H6"/>',
    car: '<path d="M4 16v-4l2-5h12l2 5v4z"/><path d="M4 12h16M6 16v3M18 16v3"/>', self: '<rect x="4" y="5" width="16" height="11" rx="1.500"/><path d="M2 20h20M9 12l2-2-2-2M13 12h3"/>', keys: '<circle cx="8" cy="8" r="4.500"/><path d="M11.500 11.500L20 20M16 16l3-3"/>', ...RISK,
  };

  /* ---------- two job offers ---------- */
  // What one offer is worth: cash after tax, and money that goes to your retirement.
  const worth = {
    in: (o) => { const r = I.salary({ ctc: o.pay, basic: 50, pf: 'limit', grat: true, pt: 2400, regime: 'new', bonus: o.put }); return { net: r.net, own: r.pf * 2, monthly: r.monthly }; },
    us: (o) => ({ net: M.usPay({ year: NOW, status: 'single', salary: o.pay, state: o.at }).net, own: o.pay * o.put / 100 }),
    uk: (o) => ({ net: W.takeHome({ salary: o.pay, pension: 0, how: 'net', loan: 0, pg: false, scot: false }).net, own: o.pay * o.put / 100 }),
    ca: (o) => ({ net: M.caPay({ year: NOW, salary: o.pay, prov: o.at }).net, own: o.pay * o.put / 100 }),
    au: (o) => { const r = M.auPay({ salary: o.pay, inside: false, debt: false }); return { net: r.net, own: o.pay * o.put / 100 }; },
  }[c];
  const OFFER = only({ in: [[1200000, 100000, 6000, 45, 30], [1500000, 200000, 26000, 50, 25]], us: [[75000, 4, 150, 40, 25], [85000, 3, 450, 47, 20]], uk: [[38000, 5, 100, 37.5, 33], [43000, 3, 320, 42, 30]], ca: [[70000, 4, 150, 40, 25], [80000, 3, 400, 46, 22]], au: [[90000, 12, 150, 38, 30], [100000, 12, 420, 44, 30]] });
  const PUT = only({ in: 'bonus and other pay that is not monthly', us: 'employer’s 401(k) money', uk: 'employer’s pension money', ca: 'employer’s RRSP or pension money', au: 'employer’s super' });
  const side = (n, i) => { const o = OFFER[i], k = 'ab'[i]; return [money(`${k}Pay`, `${n}: ${IN ? 'yearly CTC' : 'yearly pay'}`, o[0]), ...(states ? [pick(`${k}At`, `${n}: ${PLACE}`, states, { d: HERE })] : []), IN ? money(`${k}Put`, `${n}: ${PUT}`, o[1], { zero: true }) : perc(`${k}Put`, `${n}: ${PUT}, part of pay`, o[1], { zero: true, max: 40 }), money(`${k}Cost`, `${n}: ${IN ? 'rent and travel' : 'travel, parking and childcare'}, per month`, o[2], { zero: true }), count(`${k}Hours`, `${n}: hours a week, with travel`, o[3], { max: 110 }), whole(`${k}Off`, `${n}: paid days off a year, with holidays`, o[4], { zero: true, max: 150 })]; };

  /* ---------- working for yourself ---------- */
  const SELF = {
    in: () => {
      const P = R.presume, kinds = { pro: `Freelancer or professional (${P.pro}% counts as profit)`, online: `Small business, paid by bank or UPI (${P.online}%)`, cash: `Small business, paid in cash (${P.cash}%)`, real: 'I use my real profit' };
      return {
        name: 'Freelancer tax', q: 'I work for myself. How much tax will I pay?', f: [money('earn', 'You receive in a year', 3000000), money('costs', 'Your real work costs in a year', 400000, { zero: true }), pick('how', 'How you count your profit', kinds)], more: [],
        run(v) {
          if (v.costs >= v.earn) return { err: 'Your costs are as big as what you receive, so there is no profit to tax.' };
          const real = v.earn - v.costs, profit = v.how === 'real' ? real : v.earn * P[v.how] / 100, t = I.incomeTax(profit, 'new').total, o = I.incomeTax(real, 'new').total, top = v.how === 'pro' ? P.proTop : P.bizTop, over = v.how !== 'real' && v.earn > top;
          if (over) return { err: `The simple method is only for receipts up to ${words(top)} a year. Choose “I use my real profit”.` };
          return {
            main: ['Income tax for the year', t, 'inr'], rows: [['Profit that is taxed', profit, 'inr'], ['Keep aside each month', t / 12, 'inr'], ['Tax, as a part of what you receive', t / v.earn * 100, 'pct'], ['You keep, after costs and tax', real - t, 'inr'], ...(v.how === 'real' ? [] : [['Tax if you use your real profit', o, 'inr']])],
            say: !t ? 'You pay no income tax on this under the new regime. You may still have to file a return.' : v.how !== 'real' && o > t ? `The simple method saves you ${F.inr(o - t)} compared with your real profit. Put ${F.inr(t / 12)} aside each month.` : v.how !== 'real' && o < t ? `Your real profit would give ${F.inr(t - o)} less tax, but then you must keep full accounts.` : `Put ${F.inr(t / 12)} aside each month, so the tax does not surprise you.`,
          };
        },
        about: 'Nobody takes tax from your pay when you work for yourself, except some TDS. This shows the income tax for the year in the new regime, and how much to put aside each month.',
        how: `With the simple method, a fixed part of what you receive counts as profit: ${P.pro}% for listed professions such as doctors, lawyers, engineers, accountants and IT consultants, and ${P.online}% or ${P.cash}% for a small business. Tax is then worked out with the new regime’s slabs and ${R.cess}% cess.`,
        watch: `The simple method is for receipts up to ${words(P.proTop)} for professionals and ${words(P.bizTop)} for a business, if almost all of it does not come in cash. Lower limits apply if more than 5% is cash. Not every freelancer is in the list of professions. If you use it, pay the whole tax by 15 March. GST is separate.`, rel: ['advance-tax', 'tds', 'gst'],
      };
    },
    us: () => ({
      name: 'Self-employment tax', q: 'I work for myself. How much should I save for taxes?', f: [money('earn', 'You get paid in a year', 80000), money('costs', 'Your work costs in a year', 10000, { zero: true }), pick('state', 'State where you live', states, { d: 'TX' }), pick('status', 'You file taxes as', R.status), year()], more: ['status', 'year'],
      run(v) {
        const profit = v.earn - v.costs; if (profit <= 0) return { err: 'Your costs are as big as your income, so there is no profit to tax.' };
        const r = M.usSelf({ ...v, profit });
        return { main: ['Save for taxes each month', r.tax / 12, 'inr'], rows: [['Tax for the year', r.tax, 'inr'], ['Social Security and Medicare', r.self, 'inr'], ['Federal income tax', r.fed, 'inr'], [`${R.states[v.state].n} income tax`, r.state, 'inr'], ['Every three months to the IRS', (r.self + r.fed) / 4, 'inr'], ['You keep', r.net, 'inr']], say: `Move ${F.pct(r.tax / v.earn * 100)} of every payment you get into a separate account. Then the money is there when the tax is due.` };
      },
      about: 'When you work for yourself, nobody takes tax out of your pay. You also pay both halves of Social Security and Medicare. This shows how much to set aside from every payment.',
      how: 'Self-employment tax is ' + 2 * (R.fica.ss * 10 + R.fica.medicare * 10) / 10 + '% of ' + R.rule.seBase + '% of your profit, up to the yearly limit for Social Security. Half of it lowers your income tax. So does the ' + R.qbi + '% business income deduction, which shrinks at high incomes.',
      watch: 'Counts only this income and the standard deduction. A second job, a spouse’s pay, credits and city taxes change the result. If you will owe ' + F.inr(R.rule.estimated) + ' or more, the IRS expects a payment four times a year.', rel: ['take-home', 'ira', 'budget'],
    }),
    uk: () => ({
      name: 'Self-employed tax', q: 'I am self-employed. How much tax should I put aside?', f: [money('earn', 'You get paid in a year', 42000), money('costs', 'Your work costs in a year', 5000, { zero: true }), pick('scot', 'Where you live', { no: 'England, Wales or Northern Ireland', yes: 'Scotland' }), pick('loan', 'Student loan', { 0: 'None', 1: 'Plan 1', 2: 'Plan 2', 4: 'Plan 4 (Scotland)', 5: 'Plan 5' })], more: ['scot', 'loan'],
      run(v) {
        const profit = v.earn - Math.max(v.costs, Math.min(R.rule.trade, v.earn)); if (profit <= 0) return { err: 'After your costs or the ' + F.inr(R.rule.trade) + ' trading allowance there is no profit to tax.' };
        const r = M.ukSelf({ profit, loan: +v.loan, pg: false, scot: v.scot === 'yes' });
        return { main: ['Put aside each month', r.all / 12, 'inr'], rows: [['Income Tax', r.tax, 'inr'], ['National Insurance (Class 4)', r.ni, 'inr'], ...(r.loan ? [['Student loan', r.loan, 'inr']] : []), ['Total for the year', r.all, 'inr'], ...(r.tax + r.ni > 1000 ? [['First January bill, with the part paid ahead', r.all + (r.tax + r.ni) / 2, 'inr']] : []), ['You keep, after costs and tax', v.earn - v.costs - r.all, 'inr']], say: r.tax + r.ni > 1000 ? `Your first bill can be a shock. HMRC also asks for half of the next year in advance, so have ${F.inr(r.all + (r.tax + r.ni) / 2)} ready.` : `Move ${F.pct(r.all / v.earn * 100)} of every payment into a separate account.` };
      },
      about: 'When you are self-employed, you pay your own Income Tax and National Insurance through Self Assessment. This shows what to put aside each month, and how big the first bill can be.',
      how: `Profit is what you get paid minus your costs, or minus the ${F.inr(R.rule.trade)} trading allowance if that is more. Income Tax is the same as for a salary. Class 4 National Insurance is ${R.self[0]}% of profit from ${F.inr(R.work.ni[0])} to ${F.inr(R.work.ni[1])}, and ${R.self[1]}% above that.`,
      watch: 'Counts only this income. If you also have a job, more of the profit can be taxed at a higher rate. Sign up for Self Assessment by 5 October after the tax year in which you start. You normally pay by 31 January.', rel: ['take-home', 'pension', 'vat'],
    }),
    ca: () => ({
      name: 'Self-employed tax', q: 'I work for myself. How much tax and CPP should I set aside?', f: [money('earn', 'You get paid in a year', 75000), money('costs', 'Your work costs in a year', 8000, { zero: true }), pick('prov', 'Province or territory', states, { d: 'on' }), year()], more: ['year'],
      run(v) {
        const profit = v.earn - v.costs; if (profit <= 0) return { err: 'Your costs are as big as your income, so there is no profit to tax.' };
        const r = M.caPay({ year: v.year, salary: profit, prov: v.prov, own: true }), all = r.fed + r.prov + r.cpp + r.ei, same = M.caPay({ year: v.year, salary: profit, prov: v.prov });
        return { main: ['Set aside each month', all / 12, 'inr'], rows: [['Total for the year', all, 'inr'], ['Federal tax', r.fed, 'inr'], ['Provincial tax', r.prov, 'inr'], [v.prov === 'qc' ? 'QPP, both halves' : 'CPP, both halves', r.cpp, 'inr'], ...(r.ei ? [['QPIP', r.ei, 'inr']] : []), ['You keep', r.net, 'inr'], ['An employee with the same pay keeps', same.net, 'inr']], say: `Move ${F.pct(all / v.earn * 100)} of every payment into a separate account. You pay both halves of ${v.prov === 'qc' ? 'QPP' : 'CPP'}, so you keep ${F.inr(Math.max(0, same.net - r.net))} less than an employee with the same pay.` };
      },
      about: 'When you work for yourself, you pay your own income tax and both halves of CPP. Nobody takes it out for you. This shows how much to set aside from every payment.',
      how: 'Profit is what you get paid minus your costs. You pay twice the CPP of an employee, but half of it lowers your taxable income. EI is not counted, because it is optional when you work for yourself.',
      watch: 'Counts only this income. You must register for GST/HST once you bill more than ' + F.inr(R.rule.gstFrom) + ' in four quarters in a row. You can file until 15 June, but any tax is due on 30 April.', rel: ['take-home', 'gst-hst', 'rrsp'],
    }),
    au: () => ({
      name: 'Sole trader tax', q: 'I am a sole trader. How much tax should I put aside?', f: [money('earn', 'You get paid in a year, without GST', 95000), money('costs', 'Your work costs in a year', 12000, { zero: true }), pick('debt', 'Study loan (HELP)', { no: 'No', yes: 'Yes' }), perc('sup', 'You want to put in super', 12, { zero: true, max: 50, help: 'You do not have to pay super for yourself, but nobody else will.' })], more: ['debt', 'sup'],
      run(v) {
        const profit = v.earn - v.costs; if (profit <= 0) return { err: 'Your costs are as big as your income, so there is no profit to tax.' };
        const put = Math.min(profit * v.sup / 100, R.cap), r = M.auSelf({ profit: profit - put, debt: false }), loan = v.debt === 'yes' ? M.auSelf({ profit, debt: true }).loan : 0, all = r.tax + r.medicare + loan;
        return { main: ['Put aside for tax each month', all / 12, 'inr'], rows: [['Tax and Medicare for the year', r.tax + r.medicare, 'inr'], ...(loan ? [['Study loan', loan, 'inr']] : []), ['Small business offset, already taken off', r.off, 'inr'], ['Super you pay yourself', put, 'inr'], ['You keep', profit - put - all, 'inr']], say: `Move ${F.pct(all / v.earn * 100)} of every payment into a separate account for tax${put ? `, and ${F.inr(put / 12)} a month into super` : ''}.` };
      },
      about: 'As a sole trader you pay your own tax and super. Nobody takes it out for you. This shows how much to put aside from every payment.',
      how: `Profit is what you get paid minus your costs. Super you claim lowers it more. Tax uses the normal rates and the Medicare levy. The small business offset then takes off ${R.small.share}% of the tax on the profit, up to ${F.inr(R.small.max)}.`,
      watch: 'Counts only this income. You must register for GST once you turn over ' + F.inr(R.rule.gstFrom) + ' a year. The ATO may ask you to pay tax every quarter (PAYG instalments). Tell your super fund if you want to claim your own payments.', rel: ['take-home', 'gst', 'salary-sacrifice'],
    }),
  };
  const { more: SELFMORE, ...self } = SELF[c]();

  /* ---------- a car ---------- */
  // One litre in gallons, and how each country says how far a car goes on its fuel.
  const KM = IN || c === 'ca' || c === 'au', D = KM ? 'km' : 'mile', road = (v) => (c === 'uk' ? v.price2 * 4.546 / v.eff : c === 'ca' || c === 'au' ? v.price2 * v.eff / 100 : v.price2 / v.eff);
  const CAR = only({ in: [900000, 7, 45, 180000, 9, 5, 800, 16, 100, 22000, 12000, 800, 18], us: [35000, 6, 45, 6000, 7, 5, 1000, 28, 3.3, 2000, 900, 40, 2.5], uk: [20000, 6, 40, 4000, 8, 4, 620, 45, 1.4, 700, 600, 40, 2.4], ca: [38000, 6, 45, 6000, 7, 5, 1300, 8.5, 1.45, 1900, 900, 40, 2.3], au: [38000, 6, 45, 8000, 8, 5, 1050, 8, 1.9, 1400, 700, 80, 2.6] });

  add([
    {
      id: 'job-offer', cat: 'tax', name: 'Job offer comparison', d: 'See which offer really pays you more.', icon: ICON.offer, q: 'Which of these two jobs leaves me better off?',
      f: [...side('Offer A', 0), ...side('Offer B', 1)],
      run(v) {
        const val = (k) => { const o = { pay: v[`${k}Pay`], put: v[`${k}Put`], at: v[`${k}At`] }, r = worth(o), cost = v[`${k}Cost`] * 12, all = r.net + r.own - cost, hours = v[`${k}Hours`] * (52 - Math.min(51, v[`${k}Off`] / 5)); return { ...r, cost, all, left: r.net - cost, hour: all / hours, hours }; };
        if (IN && ['a', 'b'].some((k) => v[`${k}Put`] >= v[`${k}Pay`])) return { err: 'The bonus has to be smaller than the CTC.' };
        const a = val('a'), b = val('b'), gap = b.all - a.all, best = gap >= 0 ? 'Offer B' : 'Offer A', perHour = b.hour >= a.hour ? 'Offer B' : 'Offer A';
        return {
          main: [Math.abs(gap) < 1 ? 'Both are worth the same' : `${best} is worth more by, per year`, Math.abs(gap), 'inr'],
          rows: [['Cash left each month, offer A', a.left / 12, 'inr'], ['Cash left each month, offer B', b.left / 12, 'inr'], ['Real pay per hour, offer A', a.hour, 'inr2'], ['Real pay per hour, offer B', b.hour, 'inr2'], ...(Math.abs(gap) < 1 ? [] : [['Extra monthly cost that would cancel this', Math.abs(gap) / 12, 'inr']])],
          side: {
            names: ['Offer A', 'Offer B'], best: Math.abs(gap) < 1 ? -1 : gap > 0 ? 1 : 0, tag: 'Worth more', used: new Set(['Cash left each month, offer A', 'Cash left each month, offer B', 'Real pay per hour, offer A', 'Real pay per hour, offer B']),
            rows: [['What it is worth in a year', a.all, b.all], ['Pay after tax', a.net, b.net], [only({ in: 'PF, your part and the employer’s', us: 'Employer’s 401(k) money', uk: 'Employer’s pension money', ca: 'Employer’s retirement money', au: 'Employer’s super' }), a.own, b.own], ['Costs of the job', -a.cost, -b.cost], ['Cash left each month', a.left / 12, b.left / 12], ['Real pay per hour', a.hour, b.hour, 'inr2'], ['Hours you give in a year', Math.round(a.hours), Math.round(b.hours), 'num']].map(([n, x, y, f = 'inr']) => [n, [x || 0, f], [y || 0, f]]),
          },
          say: perHour !== best && Math.abs(gap) >= 1 ? `${best} gives you more money, but ${perHour} pays more for each hour of your life. Decide which one matters more to you now.` : `${best} is ahead on money and for each hour too. Now compare what money cannot show: the people, the work and what you will learn.`,
        };
      },
      about: `A bigger ${IN ? 'CTC' : 'salary'} is not always a better offer. Tax, ${IN ? 'PF, rent in a new city' : 'travel costs'} and longer hours can eat the difference. This compares both offers after all of that, down to your real pay for each hour.`,
      how: `Value of an offer = pay after tax + ${IN ? 'PF from you and the employer' : 'the employer’s retirement money'} − the costs you enter. Real pay per hour = that value ÷ the hours you give in a year. ${only({ in: 'Tax uses the new regime. Basic pay is taken as half of the CTC, and PF is on the monthly pay limit.', us: 'Tax is for a single person with the standard deduction.', uk: 'Tax uses the rates in England, Wales and Northern Ireland, without a student loan.', ca: 'Tax, CPP and EI are for the province you choose.', au: 'Tax uses resident rates, without a study loan.' })}`,
      watch: `Moving to another city? Put the new rent and travel in that offer’s monthly costs. ${only({ in: 'Ask how much of the bonus people really got last year. A joining bonus often has to be paid back if you leave early.', us: 'Health insurance can differ by thousands of dollars a year, so add what you would pay to the monthly costs.', uk: 'Ask if you have to pay in to get the full pension money. A bonus is usually not guaranteed.', ca: 'Ask about the health and dental plan too. A bonus is usually not guaranteed.', au: 'Check if the pay is “plus super” or includes it. This tool takes super as extra.' })} A safe job with a normal boss is worth money too.`, rel: IN ? ['salary', 'pay-rise', 'budget'] : ['take-home', 'pay-rise', 'budget'],
    },
    {
      id: 'self-employed', cat: 'tax', d: 'See your tax and what to put aside each month.', icon: ICON.self, ...self,
    },
    {
      id: 'pay-or-invest', cat: IN ? 'daily' : 'home', name: 'Pay off loan or invest', d: 'See where your extra money does more.', icon: ICON.split, q: 'I have extra money each month. Should I pay off my loan or invest it?',
      f: [money('left', 'Loan left to pay', only({ in: 3000000, us: 250000, uk: 160000, ca: 320000, au: 450000 })), perc('rate', 'Loan interest rate', only({ in: 8.5, us: 6.5, uk: 4.75, ca: 4.75, au: 6 }), { max: 60 }), years('years', 'Years left', only({ in: 15, us: 25, uk: 20, ca: 20, au: 25 }), { max: 40 }), money('extra', 'Extra money each month', only({ in: 10000, us: 300, uk: 200, ca: 300, au: 400 })), perc('earn', 'Expected yearly return if you invest', IN ? 11 : 6.5, { zero: true, max: 30 }), perc('tax', 'Tax on the profit', only({ in: IN ? C.RATES.ltcg : 0, us: 15, uk: 0, ca: 0, au: 15 }), { zero: true, max: 50, help: only({ in: `Long-term profit on shares and equity funds is taxed at ${IN ? C.RATES.ltcg : ''}% above the yearly free amount.`, us: 'Use 0 for a Roth IRA.', uk: 'Use 0 for an ISA.', ca: 'Use 0 for a TFSA.', au: 'Use half of your tax rate for assets you hold for more than a year.' }) })],
      run(v) {
        const eff = c === 'ca' ? W.canadaRate(v.rate) : v.rate, r = C.payOrInvest({ ...v, rate: eff }), gap = r.invest - r.loan, close = Math.abs(gap) < r.loan * 0.01, win = gap > 0;
        return {
          main: [close ? 'Both end about the same' : `${win ? 'Investing' : 'Paying off the loan'} leaves you ahead by`, Math.abs(gap), 'inr'],
          rows: [['Investing must earn more than, per year', r.need, 'pct'], ['Interest you save by paying off', r.saved, 'inr'], ['The loan ends sooner by', r.sooner ? span(r.sooner) : 'less than a month', 'x'], ['You would have, if you pay off first', r.loan, 'inr'], ['You would have, if you invest', r.invest, 'inr']],
          say: close ? 'The numbers are almost equal, so take the safe one: paying off the loan is certain.' : win ? `Investing wins only if it really earns ${F.num(v.earn)}% a year. Below ${F.pct(r.need)} the loan is better, and the saving on a loan is certain.` : `Paying off the loan is a sure gain. To beat it, your money would have to earn more than ${F.pct(r.need)} every year.`,
        };
      },
      about: 'Every extra payment on a loan gives you a sure saving. Investing may give you more, but nobody can promise it. This compares both until the day the loan would have ended, and shows the return you would need.',
      how: 'Plan 1: the extra money goes to the loan. When the loan is gone, you invest the whole monthly amount. Plan 2: you pay the loan as usual and invest the extra. Tax on the profit is taken off at the end of both.',
      watch: `Clear credit cards first and keep an emergency fund. ${only({ in: 'Banks cannot charge a fee for paying off a floating rate home loan early. In the old tax regime, a home loan can also lower your tax, which is not counted here.', us: 'If your employer adds money to your 401(k), take all of that first. A mortgage tax deduction is not counted.', uk: 'Most fixed deals let you overpay only 10% a year without a charge. If your employer matches pension money, take that first.', ca: 'Most mortgages limit how much you can pay early each year. If your employer matches RRSP money, take that first.', au: 'An offset account saves the same interest and keeps your money free to use.' })}`, rel: IN ? ['prepay', 'sip', 'emergency'] : ['mortgage', 'sip', 'emergency'],
    },
    {
      id: 'goal-date', cat: 'invest', name: 'When will I reach my goal?', d: 'See the date your savings reach an amount.', icon: ICON.flag, q: IN ? 'How long will it take me to reach ₹1 crore?' : `How long will it take me to save ${F.inr(100000)}?`,
      f: [money('goal', 'The amount you want', IN ? 10000000 : 100000), money('saved', 'You already have', IN ? 200000 : 5000, { zero: true }), money('m', 'You add every month', IN ? 15000 : 500, { zero: true }), perc('r', 'Expected yearly return', IN ? 11 : 5, { max: 40 }), perc('step', 'You add more every year by', 0, { zero: true, max: 50 }), perc('inf', 'Raise the goal with prices, per year', 0, { zero: true, max: 20, help: 'Use this if you want the amount in today’s money.' })],
      run(v) {
        if (!v.m && !v.saved) return { err: 'Enter what you have or what you add each month.' };
        const a = C.goalDate(v); if (a.months === null) return { err: 'At this pace you do not reach the goal within 100 years. Add more each month, or choose a smaller goal.' };
        const plus = v.m ? C.goalDate({ ...v, m: v.m * 1.2 }) : null, fast = plus && a.months - plus.months, on = (k) => new Date(new Date().getFullYear(), new Date().getMonth() + k, 1).toLocaleDateString(CO.loc, { month: 'long', year: 'numeric' });
        return {
          n: a.months, main: ['You reach it in', a.months ? span(a.months) : 'You are there now', 'x'], rows: [['You put in', a.invested, 'inr'], ['Growth does the rest', a.value - a.invested, 'inr'], ...(v.inf ? [['The goal by then', a.target, 'inr']] : [])],
          ...(a.months ? { table: { head: ['Part of the goal', 'Time from now'], rows: a.marks.map((k, i) => [`${(i + 1) * 25}%`, k ? span(k) : 'Done']) } } : {}),
          say: !a.months ? 'You already have this amount. Set the next goal.' : `${fast > 0 ? `Adding ${F.inr(v.m * 0.2)} more each month gets you there ${span(fast)} sooner.` : 'Keep going at this pace.'}${a.marks[0] && a.marks[3] - a.marks[2] < a.marks[0] ? ` The first quarter takes ${span(a.marks[0])}, but the last one only ${span(a.marks[3] - a.marks[2])}, because your money starts to earn too.` : ''}`,
          chart: a.points.length > 2 ? { x: a.points.map((p) => p.year), xl: 'Year', series: [{ n: 'Your money', d: a.points.map((p) => p.value) }, { n: 'You put in', d: a.points.map((p) => p.invested) }] } : null,
        };
      },
      about: 'Most calculators ask how many years you will save. This one works the other way: you say the amount, and it tells you when you get there. It also shows each step on the way.',
      how: 'Your money grows every month at the yearly return ÷ 12, and your monthly amount is added. The tool counts the months until you reach the goal.',
      watch: 'Real returns go up and down, so the date can move by years. If you need the money within three years, use a safe return and a safe account. Tax is not counted.', rel: ['goal', 'sip', 'delay'],
    },
    {
      id: 'car-cost', cat: 'daily', name: 'Car cost', d: `See what a car costs per month and per ${D}.`, icon: ICON.car, q: IN ? 'What does my car really cost, and is a cab cheaper?' : 'What does a car really cost me each month?',
      f: [money('price', 'Price of the car, with all fees', CAR[0]), years('keep', 'You keep it for', CAR[1], { max: 25 }), perc('resale', 'Part of the price you get back when you sell', CAR[2], { zero: true, max: 100 }), count('dist', KM ? 'You drive each month, in km' : 'You drive each month, in miles', CAR[6]), money('insure', 'Insurance, per year', CAR[9], { zero: true }), money('service', 'Service, tyres and repairs, per year', CAR[10], { zero: true }), money('other', 'Parking, tolls and road tax, per month', CAR[11], { zero: true }), money('down', c === 'uk' || c === 'au' ? 'Deposit' : 'Down payment', CAR[3], { zero: true }), perc('rate', 'Car loan interest rate', CAR[4], { zero: true, max: 40 }), years('term', 'Car loan', CAR[5], { max: 10 }), count('eff', only({ in: 'Km for each litre', us: 'Miles for each gallon', uk: 'Miles for each gallon (mpg)', ca: 'Litres for each 100 km', au: 'Litres for each 100 km' }), CAR[7]), money('price2', c === 'us' ? 'Fuel price, per gallon' : 'Fuel price, per litre', CAR[8]), money('cab', `Taxi or app cab, per ${D}`, CAR[12], { zero: true })],
      run(v) {
        if (v.down > v.price) return { err: 'The money you pay now cannot be more than the price.' };
        const r = C.carCost({ ...v, road: road(v) }), cab = v.cab * v.dist, p = r.parts, list = [['Loss of value', p.fall], ['Fuel', p.fuel], ['Insurance', p.insure], ['Service and repairs', p.service], ['Parking, tolls and tax', p.other], ['Loan interest', p.interest]].filter((x) => x[1] > 0).sort((a, b) => b[1] - a[1]), even = v.cab > road(v) ? (r.total - p.fuel) / (v.keep * 12) / (v.cab - road(v)) : null, away = v.cab > 0;
        return {
          main: ['Your car costs, per month', r.month, 'inr'], rows: [[`For each ${D}`, r.each, 'inr2'], [`Total in ${plural(v.keep, 'year')}`, r.total, 'inr'], ...(r.pay ? [['Loan payment, per month', r.pay, 'inr']] : []), ...(away ? [[`The same ${D === 'km' ? 'km' : 'miles'} by taxi, per month`, cab, 'inr']] : [])],
          table: { head: ['What you pay for', 'Per month', 'Share'], rows: list.map(([n, x]) => [n, F.inr(x / (v.keep * 12)), F.pct(x / r.total * 100)]) },
          say: `${list[0][0]} is the biggest cost. ${!away ? '' : cab < r.month ? `Taking a taxi for every trip would cost ${F.inr(r.month - cab)} less a month.${even ? ` The car becomes cheaper from about ${F.num(Math.ceil(even / 10) * 10)} ${KM ? 'km' : 'miles'} a month.` : ''}` : `For this much driving, your own car is cheaper than a taxi by ${F.inr(cab - r.month)} a month.`}`,
        };
      },
      about: `Most people look at the loan payment and the fuel. The biggest cost is often one you never get a bill for: the car loses value every year. This adds everything up, per month and per ${D}.`,
      how: `Cost = price − what you sell it for + loan interest + fuel + insurance + service + parking, tolls and tax. Then it is divided by the months and the ${KM ? 'km' : 'miles'}.`,
      watch: `${only({ in: 'Use the on-road price, not the ex-showroom price. For an electric car, enter km for each unit and the price of a unit.', us: 'For an electric car, enter miles for each kWh and the price of a kWh.', uk: 'For an electric car the fuel fields do not fit, so set a very high mpg and put charging under “Parking, tolls and road tax”.', ca: 'Add winter tires to the yearly service. For an electric car, enter kWh for each 100 km and the price of a kWh.', au: 'Rego goes with parking and tolls, as one-twelfth. For an electric car, enter kWh for each 100 km and the price of a kWh.' })} A used car loses less value, so try a lower price too.`, rel: IN ? ['emi', 'budget', 'flat-rate'] : ['lease-or-buy', 'loan', 'budget'],
    },
    ...(IN ? [] : [
      {
        id: 'lease-or-buy', cat: 'daily', name: only({ us: 'Lease or buy a car', uk: 'Lease or buy a car', ca: 'Lease or finance a car', au: 'Lease or buy a car' }), d: 'Compare the real cost of both.', icon: ICON.keys, q: `Is it cheaper to lease a car or to buy it ${c === 'ca' ? 'with a loan' : 'on finance'}?`,
        f: [money('lease', 'Lease payment, per month', only({ us: 420, uk: 290, ca: 520, au: 650 })), money('up', 'Lease: you pay at the start', only({ us: 2500, uk: 1800, ca: 2500, au: 2000 }), { zero: true }), whole('months', 'Length of the lease, in months', only({ us: 36, uk: 36, ca: 48, au: 36 }), { min: 6, max: 84 }), money('price', 'Price if you buy, with tax and fees', only({ us: 36000, uk: 25000, ca: 42000, au: 42000 })), money('down', c === 'uk' || c === 'au' ? 'Deposit if you buy' : 'Down payment if you buy', only({ us: 5000, uk: 3000, ca: 5000, au: 6000 }), { zero: true }), perc('rate', 'Loan interest rate', only({ us: 7, uk: 8, ca: 7, au: 8 }), { zero: true, max: 40 }), whole('term', 'Length of the loan, in months', only({ us: 60, uk: 48, ca: 72, au: 60 }), { min: 6, max: 96 }), perc('worth', 'Value left when the lease would end', only({ us: 58, uk: 48, ca: 50, au: 55 }), { zero: true, max: 100, help: 'As a part of the price. Look up what a car of that age sells for.' }), money('end', 'Lease: fees at the end', only({ us: 400, uk: 250, ca: 500, au: 500 }), { zero: true, help: 'Extra distance, scratches and the return fee.' })],
        run(v) {
          if (v.down > v.price) return { err: 'The money you pay now cannot be more than the price.' };
          const value = v.price * v.worth / 100, r = C.leaseOrBuy({ ...v, value }), lease = r.lease + v.end, gap = lease - r.buy, buy = gap > 0;
          return {
            main: [Math.abs(gap) < 1 ? 'Both cost the same' : `${buy ? 'Buying' : 'Leasing'} is cheaper by`, Math.abs(gap), 'inr'], rows: [['Leasing costs you', lease, 'inr'], ['Buying costs you', r.buy, 'inr'], ['Loan payment, per month', r.pay, 'inr'], ['The car would be worth', value, 'inr'], ['Loan left on that day', r.left, 'inr']],
            say: r.left > value ? `After ${v.months} months you would owe more on the loan than the car is worth. A bigger ${c === 'uk' || c === 'au' ? 'deposit' : 'down payment'} or a shorter loan avoids that.` : buy ? `Buying has the higher monthly payment, but you own a car worth ${F.inr(value)} at the end. If you keep it longer, buying wins by more.` : `Leasing is cheaper for these ${v.months} months, but you own nothing at the end and start paying again.`,
          };
        },
        about: 'A lease looks cheap because you see only the monthly payment. But you give the car back at the end. This counts what the car is still worth if you buy, so both are compared fairly.',
        how: 'Leasing = start payment + all monthly payments + fees at the end. Buying = down payment + loan payments until the same day + loan left − what the car is worth.',
        watch: only({ us: 'A lease has a mileage limit, and ending it early is very expensive. Use the price after the tax you pay in your state.', uk: 'This is for personal lease (PCH) against a loan or hire purchase. With PCP you can choose to buy at the end, so compare that final payment too. Leases have a mileage limit.', ca: 'A lease has a kilometre limit, and ending it early is expensive. In most provinces you pay sales tax on each lease payment, so enter it with tax.', au: 'A novated lease through your employer has its own tax savings, which are not counted here. Leases have a kilometre limit.' }), rel: ['car-cost', 'loan', 'budget'],
      },
      {
        id: 'fire', cat: 'invest', name: only({ us: 'Retire early (FIRE)', uk: 'Retire early (FIRE)', ca: 'Retire early (FIRE)', au: 'Retire early (FIRE)' }), d: 'Find the age when you could stop working.', icon: ICON.fire, q: 'When will I have enough to stop working?',
        f: [whole('age', 'Your age', 32, { min: 18, max: 70 }), money('expense', 'You spend now, per month', only({ us: 4000, uk: 2000, ca: 3600, au: 4200 })), money('invest', 'You invest every month', only({ us: 1800, uk: 900, ca: 1500, au: 1800 })), money('saved', 'Already invested', only({ us: 60000, uk: 35000, ca: 50000, au: 60000 }), { zero: true }), perc('r', 'Expected yearly return', 7, { max: 30 }), perc('inf', 'Price rise per year', 3, { zero: true, max: 20 }), perc('take', 'Money you use each year after that', 4, { max: 10 })],
        run(v) {
          const f = C.fire(v); if (f.months === null) return { err: 'At this pace your savings never reach the amount you need. Try investing more or spending less.' };
          const less = C.fire({ ...v, expense: v.expense * 0.9, invest: v.invest + v.expense * 0.1 }), fast = less.months === null ? 0 : f.months - less.months;
          return { n: f.months, main: ['You could stop working at', `age ${Math.ceil(v.age + f.months / 12)}`, 'x'], rows: [['That is in', f.months ? span(f.months) : 'You have enough now', 'x'], ['Amount you will need then', f.target, 'inr'], ['The same in today’s money', f.today, 'inr'], ...(fast > 0 ? [['Spend 10% less and invest it: sooner by', span(fast), 'x']] : [])], say: `You need ${F.num(100 / v.take)} times your yearly spending. ${f.months ? `Prices rise too, so the target grows from ${words(f.today)} to ${words(f.target)} by then.` : 'You are already there.'}`, chart: f.points.length > 2 ? { x: f.points.map((p) => p.year), xl: 'Year', series: [{ n: 'Your money', d: f.points.map((p) => p.value) }, { n: 'What you need', d: f.points.map((p) => p.invested) }] } : null };
        },
        about: 'FIRE means Financial Independence, Retire Early. You are there when your investments can pay for your life. This shows how many years that takes, and how much spending less speeds it up.',
        how: 'You need your yearly spending ÷ the part you use each year. At 4%, that is 25 times your yearly spending. The target rises with prices every year.',
        watch: only({ us: 'The 4% rule was tested for 30 years. For a longer retirement, 3% to 3.5% is safer. Health insurance before Medicare at 65 is a big cost, and most retirement accounts have a penalty before 59½, with some ways around it.', uk: 'You normally cannot touch a pension before 55, or 57 from April 2028, so keep enough in an ISA for the years before that. For a long retirement, 3% to 3.5% is safer than 4%. The State Pension is not counted.', ca: 'For a long retirement, 3% to 3.5% is safer than 4%. CPP and OAS start later and are not counted here. Money from an RRSP is taxed when you take it out, but a TFSA is not.', au: 'You normally cannot use your super before 60, so keep enough outside super for the years before that. For a long retirement, 3% to 3.5% is safer than 4%. The Age Pension is not counted.' }), rel: ['retirement', 'sip', 'swp'],
      },
      {
        id: 'delay', cat: 'invest', name: 'Cost of waiting', d: 'See what starting later costs you.', icon: ICON.wait, q: 'What do I lose if I start investing later?',
        f: [money('m', 'You will invest every month', only({ us: 300, uk: 200, ca: 300, au: 300 })), perc('r', 'Expected yearly return', 7, { max: 30 }), years('n', 'Years until you need the money', 30, { min: 2 }), years('d', 'Years you wait', 5, { max: 40 })],
        run(v) {
          if (v.d >= v.n) return { err: 'The years you wait have to be fewer than the total years.' };
          const a = C.sip(v.m, v.r, v.n), b = C.sip(v.m, v.r, v.n - v.d), more = C.sipForGoal(a.value, v.r, v.n - v.d);
          return { main: ['Waiting costs you', a.value - b.value, 'inr'], rows: [['Start now', a.value, 'inr'], [`Start after ${plural(v.d, 'year')}`, b.value, 'inr'], ['Money you did not put in', a.invested - b.invested, 'inr'], ['To catch up, invest every month', more, 'inr']], say: `You keep ${words(a.invested - b.invested)} in your pocket by waiting, but you end with ${words(a.value - b.value)} less. To catch up later, you would need ${F.inr(more)} a month.` };
        },
        about: 'The first years of investing matter most, because that money has the longest time to grow. This shows the price of saying “I will start later”.', how: 'Both plans use the same monthly amount and return, and end in the same year.',
        watch: `Pay off expensive debts, such as credit cards, and build an emergency fund before you start. ${only({ us: 'The exception is a 401(k) match: that is extra pay, so take it from the first day.', uk: 'The exception is your workplace pension: your employer adds money, so do not opt out.', ca: 'The exception is money your employer adds to your RRSP: take it from the first day.', au: 'Your super is already invested from your first job, so check that it is in a good, low-fee option.' })}`, rel: ['sip', 'emergency', 'goal-date'],
      },
      {
        id: 'emergency', cat: 'daily', name: 'Emergency fund', d: 'Find how much to keep for bad days.', icon: ICON.safe, q: 'How much should I keep aside for an emergency?',
        f: [money('need', 'Must-pay costs, per month', only({ us: 3200, uk: 1700, ca: 3000, au: 3600 }), { help: 'Home, food, bills, insurance, transport and loan payments.' }), pick('n', 'Your income', { 6: 'Steady job, one earner', 3: 'Two steady earners at home', 9: 'Self-employed or freelance', 12: 'Income changes a lot' }, { d: '6' }), money('saved', 'Already kept aside', only({ us: 2000, uk: 1000, ca: 2000, au: 2500 }), { zero: true }), money('m', 'You can add every month', only({ us: 400, uk: 200, ca: 350, au: 450 }))],
        run(v) { const goal = v.need * v.n, gap = Math.max(0, goal - v.saved), t = Math.ceil(gap / v.m), first = Math.max(0, v.need - v.saved); return { main: ['Keep aside', goal, 'inr'], rows: [['Months of costs covered', +v.n, 'num'], ['Still to save', gap, 'inr'], ...(first ? [['First step: one month of costs, in', span(Math.ceil(first / v.m)), 'x']] : []), ...(gap ? [['Time to get there', span(t), 'x']] : [])], say: gap ? `You can cover ${F.num(v.saved / v.need)} months today. Adding ${F.inr(v.m)} a month gets you there in ${span(t)}. Start with one month, because even that keeps most surprises off your card.` : 'You already have enough. Put new savings into your other goals.' }; },
        about: 'An emergency fund is money for a lost job, an illness or a sudden repair. It keeps you from using an expensive card or selling your investments at a bad time.', how: 'Must-pay costs × 3 to 12 months. The less steady your income, the more months you need.',
        watch: `Keep it where you can get it within a day and it cannot fall in value. ${only({ us: 'A high-yield savings account with FDIC insurance is a good place.', uk: 'An easy access savings account is a good place. Do not use a fixed-term account.', ca: 'A savings account inside or outside a TFSA is a good place. Do not lock it in a GIC.', au: 'A high interest savings account or your home loan’s offset account is a good place.' })}`, rel: ['budget', 'delay', 'card'],
      },
    ]),
  ], { 'job-offer': ['aHours', 'aOff', 'bHours', 'bOff'], 'self-employed': SELFMORE, 'pay-or-invest': ['tax'], 'goal-date': ['step', 'inf'], 'car-cost': ['down', 'rate', 'term', 'eff', 'price2', 'cab'], 'lease-or-buy': ['rate', 'term', 'worth', 'end'], fire: ['r', 'inf', 'take'] });
  // The older tools lead on to these. answers.js adds the links once every tool is there.
  const lead = { [IN ? 'salary' : 'take-home']: 'job-offer', 'pay-rise': 'job-offer', [IN ? 'prepay' : 'mortgage']: 'pay-or-invest', goal: 'goal-date', sip: 'goal-date', [IN ? 'emi' : 'loan']: 'car-cost', [IN ? 'income-tax' : 'pay-rate']: 'self-employed', ...(IN ? {} : { budget: 'emergency', retirement: 'fire' }) };
  EE.lead = Object.entries(lead);
})();
