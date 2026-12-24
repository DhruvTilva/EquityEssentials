/* © Friendly Penny. All rights reserved. Copying or rebuilding this website, by hand or with an AI tool, is not allowed without written permission: https://dhruvtilva.github.io/EquityEssentials/terms/#copying */
/* Pure calculation functions. No DOM access, so they can be tested with Node. */
(function (root) {
  const pct = (n) => n / 100;

  // Every official rate on the site, in percent or rupees. The wording on the pages is built from these too.
  // STT: from 1 Apr 2026. NSE transaction charges: from 1 Mar 2026.
  const RATES = {
    asOf: 'December 2026',
    gst: 18,
    sebi: 0.0001,
    sttExercise: 0.15, // options that end in profit, on settlement value
    stcg: 20, ltcg: 12.5, ltcgExempt: 125000, cess: 4,
    tds: { rate: 10, above: 10000 }, // on dividends, per company per year
    ppf: { rate: 7.1, quarter: 'October to December 2026', min: 500, max: 150000 },
    seg: {
      delivery: { name: 'Equity delivery', sttBuy: 0.1, sttSell: 0.1, txn: 0.00307, stamp: 0.015 },
      intraday: { name: 'Equity intraday', sttBuy: 0, sttSell: 0.025, txn: 0.00307, stamp: 0.003 },
      futures: { name: 'Futures', sttBuy: 0, sttSell: 0.05, txn: 0.00183, stamp: 0.002 },
      options: { name: 'Options (premium)', sttBuy: 0, sttSell: 0.15, txn: 0.03553, stamp: 0.003 },
    },
  };
  // Values that the owner entered in the form on GitHub. In a list, null means no upper limit.
  const put = (to, from) => { for (const [k, v] of Object.entries(from || {})) { if (v && typeof v === 'object' && !Array.isArray(v) && to[k]) put(to[k], v); else to[k] = JSON.parse(JSON.stringify(v), (_, x) => (x === null ? Infinity : x)); } };
  put(RATES, root.RATES_SET?.in);

  function average(rows) {
    const qty = rows.reduce((s, r) => s + r.qty, 0);
    const cost = rows.reduce((s, r) => s + r.qty * r.price, 0);
    return { qty, cost, avg: cost / qty };
  }

  // Shares to buy at `price` to move the average from `avg` to `target`. Null if impossible.
  function sharesForTarget(qty, avg, price, target) {
    const n = (qty * (avg - target)) / (target - price);
    return Number.isFinite(n) && n >= 0 ? n : null;
  }

  // brokerPct 0 means a flat fee of brokerCap per order.
  function tradeCost({ seg, buy, sell, qty, brokerPct, brokerCap, dp }) {
    const s = RATES.seg[seg];
    const b = buy * qty, v = sell * qty, turnover = b + v;
    const fee = (x) => (brokerPct > 0 ? Math.min(x * pct(brokerPct), brokerCap) : brokerCap);
    const brokerage = fee(b) + fee(v);
    const stt = b * pct(s.sttBuy) + v * pct(s.sttSell);
    const txn = turnover * pct(s.txn);
    const sebi = turnover * pct(RATES.sebi);
    const stamp = b * pct(s.stamp);
    const gst = (brokerage + txn + sebi) * pct(RATES.gst);
    const dpFee = seg === 'delivery' ? dp : 0;
    const total = brokerage + stt + txn + sebi + stamp + gst + dpFee;
    return { turnover, brokerage, stt, txn, sebi, stamp, gst, dp: dpFee, total, gross: v - b, net: v - b - total };
  }
  function breakeven(t) {
    let lo = 0, hi = t.buy * 2 + 1000 + (t.dp + 2 * t.brokerCap) * 2;
    for (let i = 0; i < 100; i++) {
      const mid = (lo + hi) / 2;
      if (tradeCost({ ...t, sell: mid }).net < 0) lo = mid; else hi = mid;
    }
    return hi;
  }

  function positionSize(capital, riskPct, entry, stop) {
    const perShare = Math.abs(entry - stop), risk = capital * pct(riskPct);
    const byRisk = Math.floor(risk / perShare + 1e-9), byCash = Math.floor(capital / entry + 1e-9);
    const qty = Math.min(byRisk, byCash);
    return { perShare, risk, qty, capped: byCash < byRisk, value: qty * entry, loss: qty * perShare };
  }

  const recovery = (lossPct) => (100 / (100 - lossPct) - 1) * 100;

  function pivots(h, l, c) {
    const p = (h + l + c) / 3, r = h - l;
    return {
      Classic: [h + 2 * (p - l), p + r, 2 * p - l, p, 2 * p - h, p - r, l - 2 * (h - p)],
      Fibonacci: [p + r, p + 0.618 * r, p + 0.382 * r, p, p - 0.382 * r, p - 0.618 * r, p - r],
      Camarilla: [c + (r * 1.1) / 4, c + (r * 1.1) / 6, c + (r * 1.1) / 12, p, c - (r * 1.1) / 12, c - (r * 1.1) / 6, c - (r * 1.1) / 4],
    };
  }

  function bonusSplit(kind, qty, avg, x, y) {
    const newQty = kind === 'bonus' ? qty * (1 + x / y) : (qty * x) / y;
    return { newQty, newAvg: (qty * avg) / newQty };
  }

  function capitalGains(term, buy, sell, cost, used) {
    const gain = sell - buy - cost;
    if (gain <= 0) return { gain, exempt: 0, taxable: 0, tax: 0, cess: 0, total: 0 };
    const exempt = term === 'long' ? Math.min(gain, Math.max(0, RATES.ltcgExempt - used)) : 0;
    const taxable = gain - exempt;
    const tax = taxable * pct(term === 'long' ? RATES.ltcg : RATES.stcg);
    const cess = tax * pct(RATES.cess);
    return { gain, exempt, taxable, tax, cess, total: tax + cess };
  }

  function normCdf(x) {
    const t = 1 / (1 + 0.2316419 * Math.abs(x));
    const d = 0.3989422804014327 * Math.exp((-x * x) / 2);
    const p = d * t * (0.31938153 + t * (-0.356563782 + t * (1.781477937 + t * (-1.821255978 + t * 1.330274429))));
    return x >= 0 ? 1 - p : p;
  }
  function blackScholes(type, S, K, days, vol, r) {
    const T = days / 365, v = pct(vol), q = pct(r), rt = Math.sqrt(T);
    const d1 = (Math.log(S / K) + (q + (v * v) / 2) * T) / (v * rt), d2 = d1 - v * rt;
    const n1 = Math.exp((-d1 * d1) / 2) / Math.sqrt(2 * Math.PI), disc = K * Math.exp(-q * T);
    const call = type === 'call', s = call ? 1 : -1;
    return {
      price: s * (S * normCdf(s * d1) - disc * normCdf(s * d2)),
      delta: call ? normCdf(d1) : normCdf(d1) - 1,
      gamma: n1 / (S * v * rt),
      theta: (-(S * n1 * v) / (2 * rt) - s * q * disc * normCdf(s * d2)) / 365,
      vega: (S * n1 * rt) / 100,
      rho: (s * T * disc * normCdf(s * d2)) / 100,
    };
  }
  function optionPnl(type, side, K, premium, units, spot) {
    const value = Math.max(0, type === 'call' ? spot - K : K - spot);
    return (side === 'buy' ? value - premium : premium - value) * units;
  }

  const graham = (eps, bv) => Math.sqrt(22.5 * eps * bv);
  function dcf(fcf, growth, years, terminal, discount, netDebt, shares) {
    let pv = 0, f = fcf;
    for (let y = 1; y <= years; y++) { f *= 1 + pct(growth); pv += f / (1 + pct(discount)) ** y; }
    const tv = (f * (1 + pct(terminal))) / pct(discount - terminal) / (1 + pct(discount)) ** years;
    return { pv, tv, ev: pv + tv, equity: pv + tv - netDebt, perShare: (pv + tv - netDebt) / shares };
  }

  // Instalment at the start of each month, rate/12 per month.
  // `years` may have a part, such as 0.5 for 6 deposits.
  function sip(monthly, rate, years, step = 0, start = 0) {
    const i = pct(rate) / 12, all = Math.round(years * 12);
    let value = start, invested = start, m = monthly;
    const points = [{ year: 0, invested, value }];
    for (let done = 0; done < all;) {
      for (let k = 0; k < 12 && done < all; k++, done++) { value = (value + m) * (1 + i); invested += m; }
      points.push({ year: Math.round((done / 12) * 100) / 100, invested, value });
      m *= 1 + pct(step);
    }
    return { invested, value, points };
  }
  const sipForGoal = (goal, rate, years, step = 0) => goal / sip(1, rate, years, step).value;

  function lumpsum(amount, rate, years, perYear = 1) {
    const points = [];
    for (let y = 0; y <= years; y++) points.push({ year: y, invested: amount, value: amount * (1 + pct(rate) / perYear) ** (y * perYear) });
    if (years % 1) points.push({ year: Math.round(years * 100) / 100, invested: amount, value: amount * (1 + pct(rate) / perYear) ** (years * perYear) });
    return { invested: amount, value: amount * (1 + pct(rate) / perYear) ** (years * perYear), points };
  }

  // Withdrawal at the end of each month, optionally rising every year.
  function swp(corpus, monthly, rate, years, step = 0) {
    const i = pct(rate) / 12;
    let bal = corpus, out = 0, w = monthly, lasted = null;
    const points = [{ year: 0, value: corpus }];
    for (let y = 1; y <= years; y++) {
      for (let k = 1; k <= 12; k++) {
        bal *= 1 + i;
        const take = Math.min(w, bal);
        bal -= take; out += take;
        if (bal <= 1e-6 && lasted === null) lasted = (y - 1) * 12 + k;
      }
      points.push({ year: y, value: bal });
      w *= 1 + pct(step);
    }
    return { balance: bal, withdrawn: out, lasted, points };
  }

  // FD: interest is added every 3 months and taxed every year. Fund: gain is taxed once, at sale after a year.
  // slab is the income tax slab in percent. Cess is added to both taxes.
  function fdOrFund(amount, years, fdRate, fundRate, slab) {
    const yearly = (1 + pct(fdRate) / 4) ** 4 - 1, kept = 1 - pct(slab) * (1 + pct(RATES.cess));
    const fdAt = (y, k) => amount * (1 + yearly * k) ** y;
    const fund = (r) => { const value = amount * (1 + pct(r)) ** years, tax = capitalGains('long', amount, value, 0, 0).total; return { value, tax, net: value - tax }; };
    const fd = fdAt(years, kept), f = fund(fundRate);
    let lo = 0, hi = fdRate + 1;
    for (let i = 0; i < 100; i++) { const mid = (lo + hi) / 2; if (fund(mid).net < fd) lo = mid; else hi = mid; }
    const points = [];
    for (let y = 0; y <= years; y++) points.push({ year: y, fd: fdAt(y, kept), fund: amount * (1 + pct(fundRate)) ** y });
    points[years].fund = f.net;
    return { fd, fdBeforeTax: fdAt(years, 1), fund: f.net, fundBeforeTax: f.value, fundTax: f.tax, needed: hi, points };
  }

  // The yearly rate you really pay when fees are taken from what you receive.
  function realRate(got, pay, months) {
    let lo = 0, hi = 1000;
    for (let k = 0; k < 100; k++) { const mid = (lo + hi) / 2; if (emi(got, mid, months).pay < pay) lo = mid; else hi = mid; }
    return hi;
  }

  const cagr = (from, to, years) => ((to / from) ** (1 / years) - 1) * 100;

  // flows: [{t: ms timestamp, amount}], money out negative, money in positive.
  function xirr(flows) {
    if (!flows.some((f) => f.amount < 0) || !flows.some((f) => f.amount > 0)) return null;
    const t0 = Math.min(...flows.map((f) => f.t));
    const npv = (r) => flows.reduce((s, f) => s + f.amount / (1 + r) ** ((f.t - t0) / 31536e6), 0);
    let lo = -0.9999, hi = 1;
    while (npv(lo) * npv(hi) > 0 && hi < 1e6) hi *= 4;
    if (npv(lo) * npv(hi) > 0) return null;
    for (let i = 0; i < 200; i++) {
      const mid = (lo + hi) / 2;
      if (npv(lo) * npv(mid) <= 0) hi = mid; else lo = mid;
    }
    return ((lo + hi) / 2) * 100;
  }

  function ppf(yearly, rate, years) {
    let value = 0, invested = 0;
    const points = [{ year: 0, invested, value }];
    for (let y = 1; y <= years; y++) { value = (value + yearly) * (1 + pct(rate)); invested += yearly; points.push({ year: y, invested, value }); }
    return { invested, value, points };
  }

  function emi(principal, rate, months) {
    const i = pct(rate) / 12;
    const pay = i === 0 ? principal / months : (principal * i * (1 + i) ** months) / ((1 + i) ** months - 1);
    let bal = principal;
    const points = [{ year: 0, value: principal }];
    for (let m = 1; m <= months; m++) {
      bal = Math.max(0, bal * (1 + i) - pay);
      if (m % 12 === 0 || m === months) points.push({ year: Math.round((m / 12) * 100) / 100, value: bal < 0.01 ? 0 : bal });
    }
    return { pay, total: pay * months, interest: pay * months - principal, points };
  }

  function retirement({ expense, age, retire, life, inflation, pre, post, saved }) {
    const n = retire - age, months = (life - retire) * 12;
    const atRetire = expense * (1 + pct(inflation)) ** n;
    const real = ((1 + pct(post)) / (1 + pct(inflation))) ** (1 / 12) - 1;
    const corpus = Math.abs(real) < 1e-9 ? atRetire * months : (atRetire * (1 - (1 + real) ** -months) * (1 + real)) / real;
    const savedGrown = saved * (1 + pct(pre) / 12) ** (n * 12);
    const gap = Math.max(0, corpus - savedGrown);
    return { atRetire, corpus, savedGrown, gap, sip: gap ? sipForGoal(gap, pre, n) : 0, years: n };
  }

  function cardPayoff(balance, rate, pay) {
    const i = rate / 1200; if (pay <= balance * i + 0.005) return null;
    let bal = balance, months = 0, interest = 0; const points = [{ month: 0, bal }];
    while (bal > 0.005 && months < 1200) { const add = bal * i; interest += add; bal = Math.max(0, bal + add - pay); months++; points.push({ month: months, bal }); }
    return { months, interest, total: balance + interest, points };
  }
  // Both people spend the same each month. Whoever pays less for housing invests the difference.
  function rentOrBuy({ price, down, rate, term, rent, years, grow, rentUp, earn, keep, buyCost, sellCost }) {
    const first = down + price * pct(buyCost), loan = Math.max(0, price - down), r = rate, pay = loan ? emi(loan, r, term * 12).pay : 0, i = pct(earn) / 12;
    let bal = loan, home = price, now = rent, renter = first, buyer = 0; const points = [{ year: 0, buy: price * (1 - pct(sellCost)) - bal, rent: renter }];
    for (let y = 1; y <= years; y++) {
      for (let m = 0; m < 12; m++) {
        const own = (bal > 0.005 ? pay : 0) + (home * pct(keep)) / 12; renter *= 1 + i; buyer *= 1 + i;
        if (own > now) renter += own - now; else buyer += now - own;
        if (bal > 0.005) bal = Math.max(0, bal * (1 + r / 1200) - pay);
      }
      home *= 1 + pct(grow); now *= 1 + pct(rentUp); points.push({ year: y, buy: home * (1 - pct(sellCost)) - bal + buyer, rent: renter });
    }
    return { buy: points[years].buy, rent: renter, home, bal, pay, first, points, from: points.find((p) => p.year && p.buy > p.rent)?.year };
  }

  /* ---------- plans and debts ---------- */
  // Several debts. The same total is paid every month; what is above the smallest payments goes to one debt first.
  // first: 'rate' the highest rate, 'size' the smallest debt. Null if the payments never clear them.
  function debtPlan(list, extra, first) {
    const d = list.map((x, i) => ({ ...x, i, left: x.owe })), total = d.reduce((s, x) => s + x.pay, 0) + extra, order = [...d].sort(first === 'rate' ? (a, b) => b.rate - a.rate || a.owe - b.owe : (a, b) => a.owe - b.owe || b.rate - a.rate);
    let months = 0, interest = 0; const ends = [], points = [{ month: 0, left: d.reduce((s, x) => s + x.left, 0) }];
    while (d.some((x) => x.left > 0.005)) {
      if (++months > 720) return null;
      let money = total;
      for (const x of d) { const add = (x.left * x.rate) / 1200; interest += add; x.left += add; }
      for (const x of d) { const p = Math.min(x.pay, x.left); x.left -= p; money -= p; }
      for (const x of order) { const p = Math.min(money, x.left); x.left -= p; money -= p; }
      for (const x of order) if (x.left <= 0.005 && !ends.some((e) => e.i === x.i)) ends.push({ i: x.i, month: months });
      points.push({ month: months, left: d.reduce((s, x) => s + x.left, 0) });
    }
    return { months, interest, ends, points, total };
  }
  // The same fund with two different yearly fees.
  function fees({ start, monthly, years, rate, a, b }) {
    const run = (fee) => sip(monthly, rate - fee, years, 0, start), x = run(a), y = run(b);
    return { a: x.value, b: y.value, invested: x.invested, points: x.points.map((p, i) => ({ year: p.year, a: p.value, b: y.points[i].value })) };
  }
  // Money needed today to pay `yearly` for some years, when growth beats price rise by `real` percent.
  const need = (yearly, years, real) => { const i = pct(real); return i ? yearly * (1 - (1 + i) ** -years) / i * (1 + i) : yearly * years; };
  // Moving a loan to a lower rate, with the same end date.
  function moveLoan({ left, rate, years, next, fee }) {
    const old = emi(left, rate, years * 12), now = emi(left, next, years * 12), less = old.pay - now.pay;
    return { old, now, less, save: old.interest - now.interest - fee, back: less > 0 ? Math.ceil(fee / less - 1e-9) : null };
  }

  function fire({ expense, invest, saved, r, inf, take }) {
    const i = (1 + pct(r)) ** (1 / 12) - 1, target = (m) => ((expense * 12) / pct(take)) * (1 + pct(inf)) ** (m / 12), points = [{ year: 0, value: saved, invested: target(0) }];
    let bal = saved, m = 0;
    while (bal < target(m) && m < 720) { bal = (bal + invest) * (1 + i); m++; if (m % 12 === 0) points.push({ year: m / 12, value: bal, invested: target(m) }); }
    return { months: bal >= target(m) ? m : null, target: target(m), today: target(0), points };
  }
  // When savings reach a goal. The goal can grow with prices.
  function goalDate({ goal, saved, m, step = 0, r, inf = 0 }) {
    const i = pct(r) / 12, at = (k) => goal * (1 + pct(inf)) ** (k / 12), points = [{ year: 0, value: saved, invested: saved }], marks = []; let bal = saved, add = m, put = saved, k = 0;
    const check = () => { while (marks.length < 4 && bal >= at(k) * (marks.length + 1) * 0.25 - 0.005) marks.push(k); };
    check();
    while (marks.length < 4 && k < 1200) { bal = (bal + add) * (1 + i); put += add; k++; if (k % 12 === 0) { add *= 1 + pct(step); points.push({ year: k / 12, value: bal, invested: put }); } check(); }
    return { months: marks.length > 3 ? k : null, value: bal, invested: put, target: at(k), marks, points };
  }
  // Extra money every month: into the loan, or invested. Both end on the day the loan would have ended.
  function payOrInvest({ left, rate, years, extra, earn, tax = 0 }) {
    const n = years * 12, pay = emi(left, rate, n).pay, i = pct(rate) / 12;
    const run = (e) => {
      const g = pct(e) / 12, after = (v, put) => v - Math.max(0, v - put) * pct(tax); let bal = left, a = 0, putA = 0, b = 0, done = 0;
      for (let m = 1; m <= n; m++) {
        b = b * (1 + g) + extra; a *= 1 + g;
        if (bal > 0.005) { const due = bal * (1 + i), p = Math.min(due, pay + extra); bal = due - p; const rest = pay + extra - p; a += rest; putA += rest; if (bal <= 0.005) done = m; } else { a += pay + extra; putA += pay + extra; }
      }
      return { loan: after(a, putA), invest: after(b, extra * n), done };
    };
    let lo = 0, hi = 60; for (let k = 0; k < 50; k++) { const mid = (lo + hi) / 2, x = run(mid); if (x.invest < x.loan) lo = mid; else hi = mid; }
    const full = run(earn); let bal = left, usual = 0, quick = 0, b2 = left;
    for (let m = 0; m < n; m++) { usual += bal * i; bal = bal * (1 + i) - pay; if (b2 > 0.005) { quick += b2 * i; b2 = Math.max(0, b2 * (1 + i) - pay - extra); } }
    return { ...full, pay, need: hi, saved: usual - quick, sooner: n - full.done };
  }
  // What a loan costs in the first `months`: interest paid and what is still owed.
  function loanPart(p, rate, term, months) {
    if (p <= 0) return { pay: 0, paid: 0, interest: 0, left: 0 };
    const pay = emi(p, rate, term).pay, i = pct(rate) / 12, n = Math.min(term, months); let bal = p, interest = 0;
    for (let m = 0; m < n; m++) { interest += bal * i; bal = Math.max(0, bal * (1 + i) - pay); }
    return { pay, paid: pay * n, interest, left: n >= term ? 0 : bal };
  }
  // road: money for fuel per km or mile.
  function carCost({ price, keep, resale, down, rate, term, dist, road, insure, service, other }) {
    const n = keep * 12, loan = loanPart(price - down, rate, term * 12, n), value = price * pct(resale), parts = { fall: price - value, interest: loan.interest, fuel: dist * road * n, insure: insure * keep, service: service * keep, other: other * n };
    const total = Object.values(parts).reduce((a, b) => a + b, 0);
    return { parts, total, month: total / n, each: dist ? total / (dist * n) : 0, pay: loan.pay };
  }
  function leaseOrBuy({ up, lease, months, price, down, rate, term, value }) {
    const l = loanPart(price - down, rate, term, months);
    return { lease: up + lease * months, buy: down + l.paid + l.left - value, pay: l.pay, left: l.left };
  }

  const api = { fire, goalDate, payOrInvest, carCost, leaseOrBuy, put, RATES, average, sharesForTarget, tradeCost, breakeven, positionSize, recovery, pivots, bonusSplit, capitalGains, blackScholes, optionPnl, graham, dcf, sip, sipForGoal, lumpsum, fdOrFund, swp, cagr, xirr, ppf, emi, realRate, retirement, cardPayoff, rentOrBuy, debtPlan, fees, need, moveLoan };
  if (typeof module !== 'undefined') module.exports = api; else root.Calc = api;
})(this);
