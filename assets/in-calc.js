/* © Friendly Penny. All rights reserved. Copying or rebuilding this website, by hand or with an AI tool, is not allowed without written permission: https://dhruvtilva.github.io/EquityEssentials/terms/#copying */
/* India only: rates and calculations for savings schemes, tax and salary. No DOM access, so they can be tested with Node.
   Values entered in the form on GitHub (rates-set.js) win over the ones here. */
(function (root) {
  const C = typeof module !== 'undefined' ? require('./calc.js') : root.Calc, R = C.RATES, X = Infinity, pct = (n) => n / 100;
  const base = {
    post: { ssy: 8.2, scss: 8.2, nsc: 7.7, mis: 7.4, kvp: 7.5, quarter: 'October to December 2026' },
    homeLoan: { small: 3000000, middle: 7500000, low: 90, mid: 80, high: 75 }, // the most a bank may lend, as a part of the home's value: loans up to small, up to middle, and above
    epf: { rate: 8.25, year: '2025-26', limit: 25000, share: 12, eps: 8.33 }, // limit: monthly pay, from 17 September 2026. share and eps: part of pay, in percent
    // New regime: top of each band, and the rate of each band. The last rate has no top.
    tax: { tops: [400000, 800000, 1200000, 1600000, 2000000, 2400000], rates: [0, 5, 10, 15, 20, 25, 30], free: 1200000, std: 75000 },
  };
  for (const k in base) R[k] = { ...base[k], ...R[k] };
  Object.assign(R, {
    old: { std: 50000, free: 500000, nil: { a: 250000, b: 300000, c: 500000 }, c80: 150000, health: 25000, healthOld: 50000, home: 200000, nps: 50000, tops: [500000, 1000000], rates: [5, 20, 30] },
    surcharge: [[5e6, 10], [1e7, 15], [2e7, 25], [5e7, 37]], // the new regime stops at 25%
    // Profit counted by the simple method for freelancers and small businesses, and tax when a home or land is sold.
    presume: { pro: 50, online: 6, cash: 8, proTop: 7500000, bizTop: 30000000 }, land: { flat: 12.5, indexed: 20 },
    cii: Object.fromEntries([100, 105, 109, 113, 117, 122, 129, 137, 148, 167, 184, 200, 220, 240, 254, 264, 272, 280, 289, 301, 317, 331, 348, 363, 376, 384].map((n, i) => [2001 + i, n])), // cost inflation index, by the year in which April falls
    // Limits that are used in texts. npsKeep: percent. npsAll and npsMid: savings. bond: 54EC bonds. late: percent a month.
    rule: { npsKeep: 20, npsAll: 800000, npsMid: 1200000, rentPan: 100000, gstFrom: 2000000, gstLow: 1000000, bond: 5000000, late: 1, insured: 500000, npsGov: 40, margin: 20, apyLow: 1000, apyHigh: 5000, ssyLow: 250, ssyHigh: 150000 },
    // hra: percent of basic pay taken off the rent, and the free part in big and other cities. grat: days of pay for a year, and working days in a month.
    hra: { less: 10, big: 50, other: 40 }, grat: { days: 15, month: 26, plain: 30 }, leaveRule: { months: 10, days: 30 }, gstRates: { list: [5, 18, 40], gold: 3 },
    noPan: 20, oneBill: 30000, advanceMin: 10000, gratuity: 2000000, leave: 2500000, advance: [[15, 'June'], [45, 'September'], [75, 'December'], [100, 'March']],
    // [name, rate, limit, what the limit counts, rate without PAN]
    tdsOn: {
      bank: ['Bank or post office interest', 10, 50000, 'a year'], senior: ['Bank interest, age 60 or over', 10, 100000, 'a year'],
      rent: ['Rent paid by a business', 10, 50000, 'a month'], tenant: ['Rent paid by a person', 2, 50000, 'a month'],
      pro: ['Professional fees', 10, 50000, 'a year'], commission: ['Commission or brokerage', 2, 20000, 'a year'],
      person: ['Contractor: a person', 1, 100000, 'a year'], firm: ['Contractor: a company or firm', 2, 100000, 'a year'],
      home: ['Buying a property', 1, 5000000, 'in total'],
    },
  });
  C.put(R, root.RATES_SET?.in);
  R.tdsOn.dividend = ['Dividends', R.tds.rate, R.tds.above, 'a year'];
  // Atal Pension Yojana: monthly payment for ages 18 to 40, for each pension amount.
  const APY = {
    1000: [42, 46, 50, 54, 59, 64, 70, 76, 82, 90, 97, 106, 116, 126, 138, 151, 165, 181, 198, 218, 240, 264, 291],
    2000: [84, 92, 100, 108, 117, 127, 139, 151, 164, 178, 194, 212, 231, 252, 276, 302, 330, 362, 396, 436, 480, 528, 582],
    3000: [126, 138, 150, 162, 177, 192, 208, 226, 246, 268, 292, 318, 347, 379, 414, 453, 495, 543, 594, 654, 720, 792, 873],
    4000: [168, 183, 198, 215, 234, 254, 277, 301, 327, 356, 388, 423, 462, 504, 551, 602, 659, 722, 792, 870, 957, 1054, 1164],
    5000: [210, 228, 248, 269, 292, 318, 346, 376, 409, 446, 485, 529, 577, 630, 689, 752, 824, 902, 990, 1087, 1196, 1318, 1454],
  };

  /* ---------- tax and salary ---------- */
  const inBands = (income, bands) => { let t = 0, from = 0; for (const [top, r] of bands) { t += Math.max(0, Math.min(income, top) - from) * pct(r); from = Math.max(from, top); } return t; };
  // Tax on taxable income, after every deduction. age: a under 60, b 60 to 79, c 80 or over.
  function incomeTax(income, regime, age = 'a') {
    const isNew = regime === 'new', T = R.tax, O = R.old, free = isNew ? T.free : O.free;
    const bands = isNew ? [...T.tops, X].map((top, i) => [top, T.rates[i]]) : [[O.nil[age], 0], ...[...O.tops, X].map((top, i) => [top, O.rates[i]])];
    const plain = (x) => { const t = inBands(x, bands); return x <= free ? 0 : isNew ? Math.min(t, x - free) : t; };
    const steps = R.surcharge.filter(([, r]) => !isNew || r <= 25), n = steps.filter(([s]) => income > s).length;
    let tax = plain(income), sur = 0;
    if (n) {
      const [from, r] = steps[n - 1], before = plain(from) * (1 + pct(n > 1 ? steps[n - 2][1] : 0));
      sur = Math.max(0, Math.min(tax * (1 + pct(r)), before + income - from) - tax);
    }
    const cess = (tax + sur) * pct(R.cess), slabs = inBands(income, bands);
    // parts: how much of the income is in each band, and its tax.
    const parts = bands.map(([top, r], i) => { const from = i ? bands[i - 1][0] : 0, part = Math.max(0, Math.min(income, top) - from); return { from, top, r, part, tax: part * pct(r) }; }).filter((b) => b.top > b.from);
    return { tax, sur, cess, total: tax + sur + cess, slabs, parts, rebate: slabs - tax };
  }
  // Deductions of the old regime, each cut to its own limit. hra counts only for a salary.
  function oldCuts({ c80 = 0, nps = 0, health = 0, hra = 0, home = 0, less = 0, age = 'a', salaried = true }) {
    const O = R.old, top = age === 'a' ? O.health : O.healthOld, list = [['c80', c80, O.c80], ['nps', nps, O.nps], ['health', health, top], ['hra', salaried ? hra : 0, X], ['home', home, O.home], ['less', less, X]].map(([k, x, max]) => ({ k, put: +x || 0, max, used: Math.min(+x || 0, max) }));
    return { list, total: list.reduce((s, x) => s + x.used, 0), over: list.filter((x) => x.put > x.max) };
  }
  function compareTax({ income, salaried, age, less }) {
    const n = Math.max(0, income - (salaried ? R.tax.std : 0)), o = Math.max(0, income - (salaried ? R.old.std : 0) - less);
    // The deductions that would make the old regime cost the same as the new one.
    const now = incomeTax(n, 'new', age), was = incomeTax(o, 'old', age);
    let lo = 0, hi = income;
    for (let i = 0; i < 60; i++) { const mid = (lo + hi) / 2; if (incomeTax(Math.max(0, income - (salaried ? R.old.std : 0) - mid), 'old', age).total > now.total) lo = mid; else hi = mid; }
    return { now, was, taxableNew: n, taxableOld: o, needed: hi };
  }
  // bonus: a part of the CTC that is not paid every month. cuts: other yearly deductions from pay. got: the part of the bonus that is really paid.
  function salary({ ctc, basic, pf, grat, pt, regime, bonus = 0, cuts = 0, got = bonus }) {
    const pay = ctc * pct(basic), on = pf === 'none' ? 0 : pf === 'limit' ? Math.min(pay, R.epf.limit * 12) : pay, share = on * pct(R.epf.share);
    const gratuity = grat ? (pay * R.grat.days) / R.grat.month / 12 : 0, gross = Math.max(0, ctc - share - gratuity - (bonus - got));
    const taxOn = (g) => incomeTax(Math.max(0, regime === 'new' ? g - R.tax.std : g - R.old.std - pt - Math.min(R.old.c80, share)), regime).total;
    const tax = taxOn(gross), extra = Math.max(0, got - (tax - taxOn(Math.max(0, gross - got)))), net = gross - share - pt - tax - cuts;
    return { gross, pf: share, gratuity, tax, net, bonus: extra, monthly: (net - extra) / 12 };
  }
  const hra = ({ basic, got, rent, city }) => { const parts = [got, Math.max(0, rent - basic * pct(R.hra.less)), basic * pct(city === 'big' ? R.hra.big : R.hra.other)], free = Math.min(...parts); return { free, taxed: got - free, by: parts.indexOf(free) }; };
  function gratuity({ basic, total, years, months, covered }) {
    // Labour codes: allowances above half of the total pay count as wages.
    const wages = Math.max(basic, total / 2), n = covered ? years + (months > 6 ? 1 : 0) : years, amount = (wages * R.grat.days * n) / (covered ? R.grat.month : R.grat.plain);
    return { wages, n, amount, free: Math.min(amount, R.gratuity) };
  }
  function leavePay({ basic, days, years, used }) {
    const got = (basic / 30) * days, free = Math.min(got, basic * R.leaveRule.months, (basic / 30) * Math.min(days, R.leaveRule.days * years), Math.max(0, R.leave - used));
    return { got, free, taxed: got - free };
  }

  /* ---------- savings ---------- */
  const fd = (p, r, months) => p * (1 + pct(r) / 4) ** (months / 3);
  function rd(m, r, months) { let value = 0; const points = [{ year: 0, value: 0, invested: 0 }]; for (let k = 1; k <= months; k++) { value += fd(m, r, k); if (k % 12 === 0 || k === months) points.push({ year: Math.round((k / 12) * 100) / 100, value, invested: m * k }); } return { value, invested: m * months, points }; }
  // Pay in for 15 years. The account closes 21 years after it was opened.
  function ssy(y, r) { let value = 0; const points = [{ year: 0, value, invested: 0 }]; for (let k = 1; k <= 21; k++) { value = (value + (k <= 15 ? y : 0)) * (1 + pct(r)); points.push({ year: k, value, invested: y * Math.min(k, 15) }); } return { value, invested: y * 15, points }; }
  function epf({ pay, on, rise, saved, rate, years }) {
    let bal = saved, mine = 0, boss = 0, eps = 0; const points = [{ year: 0, value: saved, invested: saved }];
    for (let y = 1; y <= years; y++) {
      const b = on === 'limit' ? Math.min(pay, R.epf.limit) : pay, me = b * pct(R.epf.share), pension = Math.min(b, R.epf.limit) * pct(R.epf.eps), them = me - pension;
      let interest = 0;
      for (let m = 0; m < 12; m++) { interest += (bal * pct(rate)) / 12; bal += me + them; }
      bal += interest; mine += me * 12; boss += them * 12; eps += pension * 12; pay *= 1 + pct(rise);
      points.push({ year: y, value: bal, invested: saved + mine + boss });
    }
    return { value: bal, mine, boss, eps, interest: bal - saved - mine - boss, points };
  }

  /* ---------- loans and trading ---------- */
  // yearly: a lump sum every 12 months, the first one after `from` months. c: the bank lowers the EMI after each lump sum and the end date stays.
  function prepay({ p, r, n, extra, once, yearly = 0, from = 12 }) {
    const pay = C.emi(p, r, n * 12).pay, i = pct(r) / 12;
    const lump = (m) => (yearly && m >= from && (m - from) % 12 === 0 ? yearly : 0);
    const run = (start, add, more = true) => { let bal = start, interest = 0, m = 0; const at = [p]; while (bal > 0.5 && m < 600) { const c = bal * i; interest += c; m++; bal = Math.max(0, bal + c - pay - add - (more ? lump(m) : 0)); if (m % 12 === 0) at.push(bal); } return { interest, months: m, at }; };
    const a = run(p, 0, false), b = run(Math.max(0, p - once), extra), all = n * 12;
    let bal = Math.max(0, p - once), now = bal > 0 ? C.emi(bal, r, all).pay : 0, interest = 0, m = 0, last = now;
    while (bal > 0.5 && m < all) { const x = bal * i; interest += x; m++; bal = Math.max(0, bal + x - now - extra); last = now; const l = lump(m); if (l && bal > 0) { bal = Math.max(0, bal - l); if (bal > 0.5 && m < all) now = C.emi(bal, r, all - m).pay; } }
    return { pay, a, b, saved: a.interest - b.interest, c: { interest, months: m, pay: last } };
  }
  // The yearly rate on the shrinking balance that gives the same instalment as a flat rate.
  function flatRate(p, flat, years) {
    const interest = (p * pct(flat) * years), n = years * 12, pay = (p + interest) / n;
    let lo = 0, hi = 200;
    for (let k = 0; k < 100; k++) { const mid = (lo + hi) / 2; if (C.emi(p, mid, n).pay < pay) lo = mid; else hi = mid; }
    return { pay, interest, real: hi, fair: C.emi(p, flat, n) };
  }
  const loanLimit = (income, share, other, r, years) => { const pay = Math.max(0, income * pct(share) - other); return { pay, loan: pay / C.emi(1, r, years * 12).pay }; };
  function mtf({ buy, sell, qty, own, rate, days, brokerPct, brokerCap }) {
    const value = buy * qty, mine = value * pct(own), loan = value - mine, interest = (loan * pct(rate) * days) / 365, t = C.tradeCost({ seg: 'delivery', buy, sell, qty, brokerPct, brokerCap, dp: 15.34 });
    return { mine, loan, interest, charges: t.total, net: t.net - interest, gross: t.gross };
  }

  // Tax when a home or land is sold. old: bought before 23 July 2024, so the lower of two methods counts. again: money put in another home.
  function propertySale({ buy, year, old, better, sell, cost, again, long, slab }) {
    const now = Math.max(...Object.keys(R.cii)), grow = R.cii[now] / R.cii[year], net = sell - cost, gain = net - buy - better, more = 1 + pct(R.cess);
    if (!long) return { gain, tax: Math.max(0, gain) * pct(slab) * more, plain: null, indexed: null };
    const left = (g) => Math.max(0, g - Math.min(again, Math.max(0, g))), base = (buy + better) * grow, plain = left(gain) * pct(R.land.flat) * more, indexed = old ? left(net - base) * pct(R.land.indexed) * more : null;
    return { gain, base, plain, indexed, tax: indexed === null ? plain : Math.min(plain, indexed) };
  }
  // The fee is borrowed in equal parts at the start of each study year. Banks charge simple interest until the first EMI.
  function studyLoan({ p, r, study, wait, years }) {
    const n = Math.ceil(study), hold = study + wait / 12; let add = 0;
    for (let k = 0; k < n; k++) add += (p / n) * pct(r) * (hold - k);
    const late = C.emi(p + add, r, years * 12), early = C.emi(p, r, years * 12);
    return { add, late, early, total: late.total, cheap: early.total + add, monthly: add / (hold * 12) };
  }

  // The most a bank may lend for a home of this price, and the dearest home for the loan and savings you have. `costs` is stamp duty and fees, in percent.
  const homeMost = (price) => { const H = R.homeLoan; return Math.max(Math.min(H.small, price * pct(H.low)), Math.min(H.middle, price * pct(H.mid)), price * pct(H.high)); };
  const homePrice = (loan, own, costs) => { let lo = 0, hi = (loan + own) * 2; for (let i = 0; i < 60; i++) { const p = (lo + hi) / 2; if (Math.min(loan, homeMost(p)) + own >= p * (1 + pct(costs))) lo = p; else hi = p; } return { price: lo, loan: Math.min(loan, homeMost(lo)) }; };
  const api = { homeMost, homePrice, oldCuts, propertySale, studyLoan, APY, incomeTax, compareTax, salary, hra, gratuity, leavePay, fd, rd, ssy, epf, fire: C.fire, prepay, flatRate, loanLimit, mtf };
  if (typeof module !== 'undefined') module.exports = api; else root.InCalc = api;
})(this);
