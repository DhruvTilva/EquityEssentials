/* © Friendly Penny. All rights reserved. Copying or rebuilding this website, by hand or with an AI tool, is not allowed without written permission: https://dhruvtilva.github.io/EquityEssentials/terms/#copying */
/* Official rates and pure maths for the countries other than India. No DOM access, so Node can test it.
   Sources: US: IRS Rev. Proc. 2025-32 and 2026-35, Notice 2026-66, Topic 409. UK: GOV.UK Budget 2026 Annex A.
   Canada: CRA figures for 2026 and 2027. Australia: ATO rates for 2026-27 and the 2026 capital gains reform. */
(function (root) {
  const pct = (n) => n / 100;
  const X = Infinity;

  // Brackets are [top of the band, rate]. All amounts are in the country's own money.
  const WORLD = {
    us: {
      asOf: 'December 2026',
      rates: [10, 12, 22, 24, 32, 35, 37], gainRates: [15, 20],
      status: { single: 'Single', joint: 'Married, filing together', head: 'Head of household' },
      years: {
        2026: {
          income: { single: [12400, 50400, 105700, 201775, 256225, 640600, X], joint: [24800, 100800, 211400, 403550, 512450, 768700, X], head: [17700, 67450, 105700, 201750, 256200, 640600, X] },
          gains: { single: [49450, 545500], joint: [98900, 613700], head: [66200, 579600] },
          deduction: { single: 16100, joint: 32200, head: 24150 },
          k401: 24500, k401at50: 8000, k401at60: 11250, total: 72000, ira: 7500, iraAt50: 1100, roth: { single: [153000, 168000], joint: [242000, 252000] },
        },
        2027: {
          income: { single: [12800, 52025, 109125, 208325, 264550, 661375, X], joint: [25600, 104050, 218250, 416650, 529100, 793650, X], head: [18250, 69650, 109100, 208300, 264550, 661350, X] },
          gains: { single: [51050, 563200], joint: [102100, 633600], head: [68350, 598400] },
          deduction: { single: 16600, joint: 33200, head: 24925 },
          k401: 25500, k401at50: 8500, k401at60: 11750, total: 75000, ira: 7500, iraAt50: 1100, roth: { single: [158000, 173000], joint: [250000, 260000] },
        },
      },
      niit: { rate: 3.8, single: 200000, joint: 250000, head: 200000 }, lossLimit: 3000,
    },
    uk: {
      asOf: 'December 2026', year: '2026 to 2027',
      allowance: 12570, taper: 100000, basic: 37700, additional: 125140,
      income: [20, 40, 45], dividend: [10.75, 35.75, 39.35], dividendFree: 500,
      cgt: [18, 24], cgtFree: 3000, isa: 20000, lisaHome: 450000, lisa: { max: 4000, bonus: 25, exit: 25 }, lisaOver: 20, stamp: 0.5, pension: 60000,
      // Pay, student loans and savings. ni: [starts at, full rate up to, rate, rate above]. Loan amounts are yearly.
      work: {
        ni: [12570, 50270, 8, 2], scot: [[3967, 19], [16956, 20], [31092, 21], [62430, 42], [125140, 45], [X, 48]],
        loans: { 1: 26900, 2: 29385, 4: 33795, 5: 25000, pg: 21000 }, interest: { 1: 4.1, 2: 4.1, 4: 4.1, 5: 4.1, pg: 6 }, plan2: { top: 6, from: 52885 }, share: { main: 9, pg: 6 },
        psa: [1000, 500, 0], starter: 5000, savings: { from: '2027-04-06', before: [20, 40, 45], after: [24, 44, 49] },
        bonds: { rate: 4.35, odds: 21000 },
      },
    },
    ca: {
      asOf: 'December 2026',
      income: { 2026: [[58523, 14], [117045, 20.5], [181440, 26], [258482, 29], [X, 33]], 2027: [[60044, 14], [120088, 20.5], [186157, 26], [265203, 29], [X, 33]] },
      inclusion: 50, tfsa: { 2026: 7000, 2027: 7500 }, rrsp: { 2026: 33810, 2027: 35390 }, rrspShare: 18, fhsa: { year: 8000, life: 40000, years: 15 },
    },
    au: {
      asOf: 'December 2026', year: '2026-27',
      income: [[18200, 0], [45000, 15], [135000, 30], [190000, 37], [X, 45]], medicare: 2, medicareFrom: 28011, medicareStep: 10,
      discount: 50, reform: '2027-07-01', nextLow: 14, minTax: 30, sg: 12, cap: 32500, afterTaxCap: 130000, superTax: 15, company: { 30: 30, 25: 25 },
    },
  };

  // Tax on an income, with brackets as [top, rate].
  function bandTax(bands, income) {
    let tax = 0, from = 0;
    for (const [top, rate] of bands) { if (income <= from) break; tax += (Math.min(income, top) - from) * pct(rate); from = top; }
    return tax;
  }
  const usBands = (year, status) => WORLD.us.years[year].income[status].map((top, i) => [top, WORLD.us.rates[i]]);

  /* ---------- United States ---------- */
  // income is taxable income before this gain. Long-term gains sit on top of it.
  function usGains({ year, status, term, buy, sell, cost, income }) {
    const U = WORLD.us, Y = U.years[year], gain = sell - buy - cost;
    if (gain <= 0) return { gain, tax: 0, niit: 0, total: 0, at: [0, 0, 0] };
    let tax, at = [0, 0, 0];
    if (term === 'long') {
      const [zero, fifteen] = Y.gains[status];
      at[0] = Math.max(0, Math.min(gain, zero - income));
      at[1] = Math.max(0, Math.min(gain - at[0], fifteen - Math.max(income, zero)));
      at[2] = gain - at[0] - at[1];
      tax = at[1] * pct(WORLD.us.gainRates[0]) + at[2] * pct(WORLD.us.gainRates[1]);
    } else { const b = usBands(year, status); tax = bandTax(b, income + gain) - bandTax(b, income); }
    // The extra tax looks at total income, so the standard deduction is added back.
    const niit = Math.min(gain, Math.max(0, income + Y.deduction[status] + gain - U.niit[status])) * pct(U.niit.rate);
    return { gain, tax, niit, total: tax + niit, at };
  }
  const k401Limit = (year, age) => { const y = WORLD.us.years[year]; return y.k401 + (age >= 60 && age <= 63 ? y.k401at60 : age >= 50 ? y.k401at50 : 0); };
  // Money goes in at the end of each month. Limits stay at this year's level.
  function k401({ year, salary, give, match, upTo, age, retire, balance, rate, raise }) {
    const i = pct(rate) / 12; let bal = balance, mine = 0, boss = 0, pay = salary, capped = false;
    const points = [{ year: 0, invested: balance, value: balance }];
    for (let a = age; a < retire; a++) {
      const want = pay * pct(give), me = Math.min(want, k401Limit(year, a)), extra = Math.min(pay * pct(Math.min((me / pay) * 100, upTo)) * pct(match), Math.max(0, WORLD.us.years[year].total - Math.min(me, WORLD.us.years[year].k401)));
      if (want > me + 0.5) capped = true;
      for (let m = 0; m < 12; m++) bal = bal * (1 + i) + (me + extra) / 12;
      mine += me; boss += extra; pay *= 1 + pct(raise);
      points.push({ year: a - age + 1, invested: balance + mine, value: bal });
    }
    const missed = Math.max(0, pct(upTo - give)) * salary * pct(match);
    return { value: bal, mine, boss, capped, missed, points };
  }

  // The same pre-tax money each year in two accounts: taxed on the way in, or taxed on the way out.
  function nowOrLater(yearly, years, rate, taxNow, taxLater) {
    let pot = 0; const points = [{ year: 0, now: 0, later: 0 }];
    for (let y = 1; y <= years; y++) { pot = (pot + yearly) * (1 + pct(rate)); points.push({ year: y, now: pot * (1 - pct(taxNow)), later: pot * (1 - pct(taxLater)) }); }
    return { now: pot * (1 - pct(taxNow)), later: pot * (1 - pct(taxLater)), pot, points };
  }

  // Yearly deposits in a tax-free account, against an ordinary one where the whole gain is taxed at the end.
  function shelter(yearly, years, rate, taxOn) {
    let pot = 0; const points = [{ year: 0, invested: 0, value: 0 }];
    for (let y = 1; y <= years; y++) { pot = (pot + yearly) * (1 + pct(rate)); points.push({ year: y, invested: yearly * y, value: pot }); }
    const gain = pot - yearly * years, tax = Math.max(0, taxOn(Math.max(0, gain)));
    return { value: pot, invested: yearly * years, gain, tax, points };
  }

  /* ---------- United Kingdom ---------- */
  const ukAllowance = (total) => { const K = WORLD.uk; return Math.max(0, K.allowance - Math.max(0, total - K.taper) / 2); };
  function ukGains({ buy, sell, cost, used, income }) {
    const K = WORLD.uk, gain = sell - buy - cost;
    if (gain <= 0) return { gain, free: 0, low: 0, high: 0, total: 0 };
    const free = Math.min(gain, Math.max(0, K.cgtFree - used)), left = gain - free;
    const low = Math.min(left, Math.max(0, K.basic - Math.max(0, income - ukAllowance(income)))), high = left - low;
    return { gain, free, low, high, total: low * pct(K.cgt[0]) + high * pct(K.cgt[1]) };
  }
  // Dividends sit on top of other income. The £500 is taxed at 0% but still uses up the band it falls in.
  function ukDividend(income, dividend) {
    const K = WORLD.uk, pa = ukAllowance(income + dividend), other = Math.max(0, income - pa);
    let left = Math.max(0, dividend - Math.max(0, pa - income)), at = other, free = Math.min(left, K.dividendFree), tax = 0;
    const taxable = left - free; at += free; left -= free;
    [K.basic, K.additional, X].forEach((top, i) => { const part = Math.max(0, Math.min(left, top - at)); tax += part * pct(K.dividend[i]); left -= part; at += part; });
    return { tax, taxable, keep: dividend - tax };
  }
  function ukTrade({ price, qty, sell, fee, stamped }) {
    const cost = price * qty, stamp = stamped ? cost * pct(WORLD.uk.stamp) : 0, total = stamp + fee * 2;
    return { cost, stamp, fees: fee * 2, total, net: sell * qty - cost - total, breakeven: (cost + total) / qty };
  }

  /* ---------- Canada ---------- */
  // Canadian fixed mortgages add interest twice a year, not every month.
  const canadaRate = (rate) => ((1 + pct(rate) / 2) ** (1 / 6) - 1) * 1200;

  /* ---------- Australia ---------- */
  function auTax(income) {
    const A = WORLD.au;
    return bandTax(A.income, income) + Math.min(income * pct(A.medicare), Math.max(0, income - A.medicareFrom) * pct(A.medicareStep));
  }
  // Rules for sales before 1 July 2027.
  function auGains({ buy, sell, cost, long, income }) {
    const gain = sell - buy - cost;
    if (gain <= 0) return { gain, off: 0, taxable: 0, total: 0 };
    const off = long ? gain * pct(WORLD.au.discount) : 0, taxable = gain - off;
    return { gain, off, taxable, total: auTax(income + taxable) - auTax(income) };
  }
  function franking({ dividend, franked, company, income }) {
    const credit = dividend * pct(franked) * (WORLD.au.company[company] / (100 - WORLD.au.company[company])), tax = auTax(income + dividend + credit) - auTax(income);
    return { credit, taxable: dividend + credit, tax, due: tax - credit, keep: dividend + credit - tax };
  }
  // Employer and before-tax money, less 15% tax, at the end of each month. The yearly cap stays at today's level.
  function superannuation({ salary, extra, age, retire, balance, rate, raise }) {
    const A = WORLD.au, i = pct(rate) / 12; let bal = balance, pay = salary, paid = 0, capped = false;
    const points = [{ year: 0, invested: balance, value: balance }];
    for (let a = age; a < retire; a++) {
      const want = pay * pct(A.sg) + extra, inn = Math.min(want, A.cap) * (1 - pct(A.superTax));
      if (want > A.cap + 0.5) capped = true;
      for (let m = 0; m < 12; m++) bal = bal * (1 + i) + inn / 12;
      paid += inn; pay *= 1 + pct(raise); points.push({ year: a - age + 1, invested: balance + paid, value: bal });
    }
    return { value: bal, paid, capped, points };
  }

  /* ---------- every country ---------- */
  // Dividends paid once a year, spent or used to buy more shares.
  function reinvest(amount, yieldPct, divGrowth, priceGrowth, years) {
    let price = 1, div = pct(yieldPct), units = amount, cash = 0;
    const points = [{ year: 0, invested: amount, value: amount }];
    for (let y = 1; y <= years; y++) {
      price *= 1 + pct(priceGrowth); units += (units * div) / price; cash += amount * div; div *= 1 + pct(divGrowth);
      points.push({ year: y, invested: amount * price + cash, value: units * price });
    }
    return { value: units * price, spent: amount * price + cash, cash, income: units * div, points };
  }
  function transfer(amount, fee, offered, market) {
    const got = (amount - fee) * offered, fair = amount * market;
    return { got, fair, hidden: ((amount - fee) * (market - offered)) / market, cost: (fair - got) / market };
  }

  /* ---------- United Kingdom: pay, savings and student loans ---------- */
  // how: 'net' pension taken before tax, 'sac' salary sacrifice, 'ras' taken after tax with 20% added.
  function takeHome({ salary, pension, how, loan, pg, scot }) {
    const U = WORLD.uk, K = U.work, put = (salary * pension) / 100, pay = salary - (how === 'sac' ? put : 0), wide = how === 'ras' ? put : 0;
    const bands = (scot ? K.scot : [[U.basic, U.income[0]], [U.additional, U.income[1]], [X, U.income[2]]]).map(([top, r]) => [top + wide, r]);
    const tax = bandTax(bands, Math.max(0, salary - put + wide - ukAllowance(salary - put)));
    const [start, top, rate, above] = K.ni, ni = Math.max(0, Math.min(pay, top) - start) * pct(rate) + Math.max(0, pay - top) * pct(above);
    const debt = (loan ? Math.max(0, pay - K.loans[loan]) * pct(K.share.main) : 0) + (pg ? Math.max(0, pay - K.loans.pg) * pct(K.share.pg) : 0);
    const mine = how === 'ras' ? put * (1 - pct(WORLD.uk.income[0])) : how === 'net' ? put : 0;
    return { tax, ni, loan: debt, pension: put, net: pay - tax - ni - debt - mine };
  }
  function savingsTax(income, interest, day = new Date().toISOString().slice(0, 10)) {
    const U = WORLD.uk, K = U.work, free = ukAllowance(income + interest), other = Math.max(0, income - free), left = Math.max(0, interest - Math.max(0, free - income));
    const all = other + left, psa = K.psa[all > U.additional ? 2 : all > U.basic ? 1 : 0], starter = Math.max(0, K.starter - other), zero = Math.min(left, starter + psa);
    const r = day >= K.savings.from ? K.savings.after : K.savings.before, bands = [[U.basic, r[0]], [U.additional, r[1]], [X, r[2]]];
    return { tax: bandTax(bands, all) - bandTax(bands, other + zero), taxed: left - zero, free: interest - left + zero, psa };
  }
  // Month by month until the loan is repaid or cancelled. Interest and thresholds follow today's rules.
  function studentLoan({ balance, plan, salary, raise, lift, left, extra }) {
    const K = WORLD.uk.work, share = pct(plan === 'pg' ? K.share.pg : K.share.main), points = [{ year: 0, bal: balance }];
    let bal = balance, pay = salary, from = K.loans[plan], high = K.plan2.from, paid = 0, months = 0;
    for (let y = 1; y <= left && bal > 0.005; y++) {
      const base = K.interest[plan], rate = plan === '2' ? base + (K.plan2.top - base) * Math.min(1, Math.max(0, (pay - from) / (high - from))) : base;
      for (let m = 0; m < 12 && bal > 0.005; m++) { bal *= 1 + pct(rate) / 12; const p = Math.min(bal, (Math.max(0, pay - from) * share) / 12 + extra); bal -= p; paid += p; months++; }
      points.push({ year: y, bal: Math.max(0, bal) }); pay *= 1 + pct(raise); from *= 1 + pct(lift); high *= 1 + pct(lift);
    }
    return { paid, months, cancelled: bal > 0.005 ? bal : 0, points };
  }
  function premiumBonds(amount) {
    const B = WORLD.uk.work.bonds, none = (draws) => (1 - 1 / B.odds) ** (amount * draws);
    return { average: amount * pct(B.rate), year: (1 - none(12)) * 100, month: (1 - none(1)) * 100, prizes: (amount * 12) / B.odds };
  }

  /* ---------- exchange holidays, worked out from each exchange's rules ---------- */
  // Returns [date, name, 'early' if the market only closes early], weekdays only.
  function holidays(country, year, official) {
    const D = 864e5, at = (mo, d) => Date.UTC(year, mo - 1, d), wd = (t) => new Date(t).getUTCDay(), iso = (t) => new Date(t).toISOString().slice(0, 10);
    const nth = (mo, n) => at(mo, 1) + (((8 - wd(at(mo, 1))) % 7) + 7 * (n - 1)) * D; // nth Monday
    const lastMon = (mo) => { const e = Date.UTC(year, mo, 0); return e - ((wd(e) + 6) % 7) * D; };
    const a = year % 19, b = Math.floor(year / 100), c = year % 100, h = (19 * a + b - (b >> 2) - Math.floor((b - Math.floor((b + 8) / 25) + 1) / 3) + 15) % 30;
    const l = (32 + 2 * (b % 4) + 2 * (c >> 2) - h - (c % 4)) % 7, g = Math.floor((a + 11 * h + 22 * l) / 451), k = h + l - 7 * g + 114;
    const easter = at(Math.floor(k / 31), (k % 31) + 1);
    const list = [], add = (t, name, early) => list.push(early ? [iso(t), name, 'early'] : [iso(t), name]);
    const next = (t, name) => { const w = wd(t); add(t + (w === 6 ? 2 : w === 0 ? 1 : 0) * D, w % 6 ? name : name + ', moved'); };
    const near = (t, name) => { const w = wd(t); add(t + (w === 6 ? -1 : w === 0 ? 1 : 0) * D, w % 6 ? name : name + ', observed'); };
    const jan1 = at(1, 1), xmas = at(12, 25), wx = wd(xmas);
    if (country === 'us') {
      if (wd(jan1) !== 6) near(jan1, 'New Year’s Day');
      add(nth(1, 3), 'Martin Luther King, Jr. Day'); add(nth(2, 3), 'Washington’s Birthday'); add(easter - 2 * D, 'Good Friday'); add(lastMon(5), 'Memorial Day');
      near(at(6, 19), 'Juneteenth'); if ([2, 3, 4, 5].includes(wd(at(7, 4)))) add(at(7, 3), 'Day before Independence Day', true);
      near(at(7, 4), 'Independence Day'); add(nth(9, 1), 'Labor Day');
      const thanks = at(11, 1) + (((11 - wd(at(11, 1))) % 7) + 21) * D; add(thanks, 'Thanksgiving Day'); add(thanks + D, 'Day after Thanksgiving', true);
      if ([2, 3, 4, 5].includes(wx)) add(xmas - D, 'Christmas Eve', true); near(xmas, 'Christmas Day');
    } else {
      next(jan1, 'New Year’s Day');
      if (country === 'ca') add(nth(2, 3), 'Family Day');
      if (country === 'au') next(at(1, 26), 'Australia Day');
      add(easter - 2 * D, 'Good Friday');
      if (country !== 'ca') add(easter + D, 'Easter Monday');
      if (country === 'uk') { add(nth(5, 1), 'Early May bank holiday'); add(lastMon(5), 'Spring bank holiday'); add(lastMon(8), 'Summer bank holiday'); }
      if (country === 'ca') { const v = at(5, 24); add(v - ((wd(v) + 6) % 7) * D, 'Victoria Day'); next(at(7, 1), 'Canada Day'); add(nth(8, 1), 'Civic Holiday'); add(nth(9, 1), 'Labour Day'); add(nth(10, 2), 'Thanksgiving Day'); }
      if (country === 'au') { if (wd(at(4, 25)) % 6 && at(4, 25) !== easter + D) add(at(4, 25), 'Anzac Day'); add(nth(6, 2), 'King’s Birthday'); }
      // The London and Sydney markets close early on the last trading day before Christmas and before New Year.
      const before = (t) => { do t -= D; while (!(wd(t) % 6)); return t; };
      if (country !== 'ca') add(before(xmas), wx % 6 && wx !== 1 ? 'Christmas Eve' : 'Last trading day before Christmas', true);
      else if (wd(xmas - D) % 6) add(xmas - D, 'Christmas Eve', true);
      if (wx === 6) { add(xmas + 2 * D, 'Christmas Day, moved'); add(xmas + 3 * D, 'Boxing Day, moved'); }
      else if (wx === 0) { add(xmas + D, 'Boxing Day'); add(xmas + 2 * D, 'Christmas Day, moved'); }
      else { add(xmas, 'Christmas Day'); next(xmas + D, 'Boxing Day'); }
      if (country !== 'ca') add(before(Date.UTC(year + 1, 0, 1)), wd(at(12, 31)) % 6 ? 'New Year’s Eve' : 'Last trading day of the year', true);
    }
    list.sort((x, y) => (x[0] < y[0] ? -1 : 1));
    // An official list for the year adds one-off holidays and drops any that were moved.
    const real = (official || []).filter((x) => x[0].startsWith(String(year)));
    if (real.length < 6) return list;
    const names = Object.fromEntries(list.map((x) => [x[0], x[1]]));
    return [...list.filter((x) => x[2] && !real.some((r) => r[0] === x[0])), ...real.map(([d, n]) => [d, names[d] || n])].sort((x, y) => (x[0] < y[0] ? -1 : 1));
  }

  // Values that the owner entered in the form on GitHub. In a list, null means no upper limit.
  const put = (to, from) => { for (const [k, v] of Object.entries(from || {})) { if (v && typeof v === 'object' && !Array.isArray(v) && to[k]) put(to[k], v); else to[k] = JSON.parse(JSON.stringify(v), (_, x) => (x === null ? Infinity : x)); } };
  put(WORLD, Object.fromEntries(Object.entries(root.RATES_SET || {}).filter(([c]) => WORLD[c])));

  // Values that the updater read from official pages.
  const live = root.WORLD_LIVE || {};
  Object.assign(WORLD.uk, live.uk);
  Object.assign(WORLD.uk.work, live.ukWork);
  WORLD.uk.work.scot = WORLD.uk.work.scot.map(([top, rate]) => [top === null ? X : top, rate]);
  for (const [y, v] of Object.entries(live.us || {})) if (WORLD.us.years[y]) Object.assign(WORLD.us.years[y], v);
  // A new tax year starts with last year's account limits until the IRS page shows the new ones.
  Object.keys(WORLD.us.years).forEach((y, i, all) => { if (i) WORLD.us.years[y] = { ...WORLD.us.years[all[i - 1]], ...WORLD.us.years[y] }; });

  // Tax years with figures: the current one, or the closest that exists, and the one after it.
  function taxYears(known, today = new Date().getFullYear()) {
    const all = Object.keys(known).map(Number), now = Math.min(all[all.length - 1], Math.max(all[0], today)), i = Math.min(all.indexOf(now), Math.max(0, all.length - 2));
    return { now, show: all.slice(i, i + 2) };
  }
  // This year and the next one, by the clock.
  const comingHolidays = (country) => { const y = new Date().getFullYear(); return [y, y + 1].flatMap((n) => holidays(country, n, country === 'uk' ? live.ukHolidays : null)); };

  const api = { WORLD, put, holidays, comingHolidays, taxYears, live, bandTax, usBands, usGains, k401Limit, k401, nowOrLater, shelter, ukAllowance, ukGains, ukDividend, ukTrade, canadaRate, auTax, auGains, franking, superannuation, reinvest, transfer, takeHome, savingsTax, studentLoan, premiumBonds };
  if (typeof module !== 'undefined') module.exports = api; else root.World = api;
})(this);
