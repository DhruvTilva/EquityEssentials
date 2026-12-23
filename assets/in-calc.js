/* © Friendly Penny. All rights reserved. Copying or rebuilding this website, by hand or with an AI tool, is not allowed without written permission: https://dhruvtilva.github.io/EquityEssentials/terms/#copying */
/* India only: rates and calculations for savings schemes, tax and salary. No DOM access, so they can be tested with Node.
   Values entered in the form on GitHub (rates-set.js) win over the ones here. */
(function (root) {
  const C = typeof module !== 'undefined' ? require('./calc.js') : root.Calc, R = C.RATES, X = Infinity, pct = (n) => n / 100;
  const base = {
    post: { ssy: 8.2, scss: 8.2, nsc: 7.7, mis: 7.4, kvp: 7.5, quarter: 'October to December 2026' },
    epf: { rate: 8.25, year: '2025-26', limit: 25000, share: 12, eps: 8.33 }, // limit: monthly pay, from 17 September 2026. share and eps: part of pay, in percent
    // New regime: top of each band, and the rate of each band. The last rate has no top.
    tax: { tops: [400000, 800000, 1200000, 1600000, 2000000, 2400000], rates: [0, 5, 10, 15, 20, 25, 30], free: 1200000, std: 75000 },
  };
  for (const k in base) R[k] = { ...base[k], ...R[k] };
  Object.assign(R, {
    old: { std: 50000, free: 500000, nil: { a: 250000, b: 300000, c: 500000 }, c80: 150000, tops: [500000, 1000000], rates: [5, 20, 30] },
    surcharge: [[5e6, 10], [1e7, 15], [2e7, 25], [5e7, 37]], // the new regime stops at 25%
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
    const cess = (tax + sur) * pct(R.cess);
    return { tax, sur, cess, total: tax + sur + cess };
  }
  function compareTax({ income, salaried, age, less }) {
    const n = Math.max(0, income - (salaried ? R.tax.std : 0)), o = Math.max(0, income - (salaried ? R.old.std : 0) - less);
    // The deductions that would make the old regime cost the same as the new one.
    const now = incomeTax(n, 'new', age), was = incomeTax(o, 'old', age);
    let lo = 0, hi = income;
    for (let i = 0; i < 60; i++) { const mid = (lo + hi) / 2; if (incomeTax(Math.max(0, income - (salaried ? R.old.std : 0) - mid), 'old', age).total > now.total) lo = mid; else hi = mid; }
    return { now, was, taxableNew: n, taxableOld: o, needed: hi };
  }
  // bonus: a part of the CTC that is not paid every month. cuts: other yearly deductions from pay.
  function salary({ ctc, basic, pf, grat, pt, regime, bonus = 0, cuts = 0 }) {
    const pay = ctc * pct(basic), on = pf === 'none' ? 0 : pf === 'limit' ? Math.min(pay, R.epf.limit * 12) : pay, share = on * pct(R.epf.share);
    const gratuity = grat ? (pay * 15) / 26 / 12 : 0, gross = Math.max(0, ctc - share - gratuity);
    const taxOn = (g) => incomeTax(Math.max(0, regime === 'new' ? g - R.tax.std : g - R.old.std - pt - Math.min(R.old.c80, share)), regime).total;
    const tax = taxOn(gross), extra = Math.max(0, bonus - (tax - taxOn(Math.max(0, gross - bonus)))), net = gross - share - pt - tax - cuts;
    return { gross, pf: share, gratuity, tax, net, bonus: extra, monthly: (net - extra) / 12 };
  }
  const hra = ({ basic, got, rent, city }) => { const parts = [got, Math.max(0, rent - basic * 0.1), basic * (city === 'big' ? 0.5 : 0.4)], free = Math.min(...parts); return { free, taxed: got - free, by: parts.indexOf(free) }; };
  function gratuity({ basic, total, years, months, covered }) {
    // Labour codes: allowances above half of the total pay count as wages.
    const wages = Math.max(basic, total / 2), n = covered ? years + (months > 6 ? 1 : 0) : years, amount = (wages * 15 * n) / (covered ? 26 : 30);
    return { wages, n, amount, free: Math.min(amount, R.gratuity) };
  }
  function leavePay({ basic, days, years, used }) {
    const got = (basic / 30) * days, free = Math.min(got, basic * 10, (basic / 30) * Math.min(days, 30 * years), Math.max(0, R.leave - used));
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
  function fire({ expense, invest, saved, r, inf, take }) {
    const i = (1 + pct(r)) ** (1 / 12) - 1, target = (m) => ((expense * 12) / pct(take)) * (1 + pct(inf)) ** (m / 12), points = [{ year: 0, value: saved, invested: target(0) }];
    let bal = saved, m = 0;
    while (bal < target(m) && m < 720) { bal = (bal + invest) * (1 + i); m++; if (m % 12 === 0) points.push({ year: m / 12, value: bal, invested: target(m) }); }
    return { months: bal >= target(m) ? m : null, target: target(m), today: target(0), points };
  }

  /* ---------- loans and trading ---------- */
  function prepay({ p, r, n, extra, once }) {
    const pay = C.emi(p, r, n * 12).pay, i = pct(r) / 12;
    const run = (start, add) => { let bal = start, interest = 0, m = 0; const at = [p]; while (bal > 0.5 && m < 600) { const c = bal * i; interest += c; bal = Math.max(0, bal + c - pay - add); m++; if (m % 12 === 0) at.push(bal); } return { interest, months: m, at }; };
    const a = run(p, 0), b = run(Math.max(0, p - once), extra);
    return { pay, a, b, saved: a.interest - b.interest };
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

  const api = { APY, incomeTax, compareTax, salary, hra, gratuity, leavePay, fd, rd, ssy, epf, fire, prepay, flatRate, loanLimit, mtf };
  if (typeof module !== 'undefined') module.exports = api; else root.InCalc = api;
})(this);
