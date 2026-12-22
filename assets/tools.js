/* Every calculator: its inputs, its result, and a plain-language reading of the result.
   run(v) returns { err } or { main:[label, value, format], rows, say, chart?, table?, tone? }.
   Formats: inr (₹, whole), inr2 (₹, paise), num, pct, x (text as is). */
(function () {
  const C = window.Calc, R = C.RATES, S = R.seg;
  const nf = (n, d = 0) => (n || 0).toLocaleString('en-IN', { minimumFractionDigits: d, maximumFractionDigits: d });
  const F = {
    inr: (n) => (n < 0 && Math.round(n) ? '−' : '') + '₹' + nf(Math.abs(Math.round(n))),
    inr2: (n) => (n < -0.004 ? '−' : '') + '₹' + nf(Math.abs(n), 2),
    num: (n) => n.toLocaleString('en-IN', { maximumFractionDigits: 2 }),
    pct: (n) => nf(n, 2) + '%',
    x: String,
  };
  // ₹1,25,00,000 reads as "₹1.25 crore" in sentences.
  const words = (n) => {
    const a = Math.abs(n), s = n < 0 ? '−₹' : '₹';
    const t = (x) => x.toLocaleString('en-IN', { maximumFractionDigits: 2 });
    return a >= 1e7 ? s + t(a / 1e7) + ' crore' : a >= 1e5 ? s + t(a / 1e5) + ' lakh' : F.inr(n);
  };
  const months = (m) => [Math.floor(m / 12) && `${Math.floor(m / 12)} year${m >= 24 ? 's' : ''}`, m % 12 && `${m % 12} month${m % 12 > 1 ? 's' : ''}`].filter(Boolean).join(' ');
  const plural = (n, w) => `${F.num(n)} ${w}${n === 1 ? '' : 's'}`;

  // Field helpers: key, label, default, extras
  const money = (k, l, d, o) => ({ k, l, d, u: '₹', ...o });
  const perc = (k, l, d, o) => ({ k, l, d, u: '%', ...o });
  const count = (k, l, d, o) => ({ k, l, d, ...o });
  const whole = (k, l, d, o) => ({ k, l, d, int: true, ...o });
  const years = (k, l, d, o) => ({ k, l, d, u: 'years', int: true, min: 1, max: 60, ...o });
  const pick = (k, l, opts, o) => ({ k, l, opts, d: Object.keys(opts)[0], ...o });
  const RET = 'Expected yearly return';
  const growth = (p) => ({ x: p.map((q) => q.year), xl: 'Year', series: [{ n: 'Value', d: p.map((q) => q.value) }, { n: 'You put in', d: p.map((q) => q.invested) }] });
  const balance = (p, n) => ({ x: p.map((q) => q.year), xl: 'Year', series: [{ n, d: p.map((q) => q.value) }] });

  const CATS = { stocks: 'Shares', value: 'Fair price', invest: 'Investing', options: 'F&O', daily: 'Loans and more' };

  const TOOLS = [
    /* ---------- shares ---------- */
    {
      id: 'average', cat: 'stocks', name: 'Stock average', d: 'Find your average price when you bought at different rates.',
      icon: '<path d="M4 8h16M4 16h16"/><circle cx="8" cy="8" r="2.4"/><circle cx="16" cy="16" r="2.4"/>',
      q: 'I bought the same share at different prices. What is my average?',
      f: [{ k: 'rows', l: 'Your purchases', cols: [['qty', 'Quantity'], ['price', 'Price ₹']], d: [[50, 1200], [30, 1050], [40, 940]] }, money('now', 'Price today', 1100, { opt: true })],
      run(v) {
        const a = C.average(v.rows), low = Math.min(...v.rows.map((r) => r.price)), high = Math.max(...v.rows.map((r) => r.price));
        const pl = v.now * a.qty - a.cost;
        return {
          main: ['Average price', a.avg, 'inr2'],
          rows: [['Total shares', a.qty, 'num'], ['Total invested', a.cost, 'inr'], ...(v.now ? [['Worth today', v.now * a.qty, 'inr'], ['Profit or loss', pl, 'inr'], ['Return', (pl / a.cost) * 100, 'pct']] : [])],
          tone: v.now ? pl : 0,
          say: `You paid between ${F.inr2(low)} and ${F.inr2(high)}, which works out to ${F.inr2(a.avg)} a share. ` + (v.now ? (pl >= 0 ? `At ${F.inr2(v.now)} you are ahead by ${words(pl)} before charges and tax.` : `The price has to rise ${F.pct((a.avg / v.now - 1) * 100)} from ${F.inr2(v.now)} for you to get your money back.`) : 'Above this price you are in profit, before charges and tax.'),
        };
      },
      about: 'Did you buy the same share at different prices? This gives you one average price. For example, 10 shares at ₹100 and 10 shares at ₹80 make your average ₹90.',
      how: 'Add up quantity × price for every purchase, then divide by the total number of shares.',
      watch: 'A lower average is not a profit. It only means more of your money is now in the same share. Average down only if you would buy the company today for the first time.',
      rel: ['target-average', 'recovery', 'position-size'],
    },
    {
      id: 'target-average', cat: 'stocks', name: 'Averaging down', d: 'See how many more shares bring your average down.',
      icon: '<path d="M4 5l6 6 4-3 6 8"/><path d="M20 10v6h-6"/>',
      q: 'My stock has fallen. How many more shares bring my average down?',
      f: [count('qty', 'Shares you hold', 100), money('avg', 'Your average price', 500), money('price', 'Price today', 400), money('target', 'Average you want', 450)],
      run(v) {
        const raw = C.sharesForTarget(v.qty, v.avg, v.price, v.target);
        if (raw === null) return { err: `An average of ${F.inr2(v.target)} is not reachable. It has to sit between today's price (${F.inr2(v.price)}) and your current average (${F.inr2(v.avg)}).` };
        const n = Math.ceil(raw - 1e-9), cost = n * v.price, total = cost + v.qty * v.avg;
        return {
          main: ['Shares to buy', n, 'num'],
          rows: [['Extra money needed', cost, 'inr'], ['Total shares after', n + v.qty, 'num'], ['Total invested after', total, 'inr'], ['New average', total / (n + v.qty), 'inr2'], ['Loss today on what you hold', (v.price - v.avg) * v.qty, 'inr']],
          say: `Buying ${plural(n, 'more share')} costs ${words(cost)} and takes your total in this one company from ${words(v.qty * v.avg)} to ${words(total)}. If the price then drops another 10%, you lose ${words((n + v.qty) * v.price * 0.1)} instead of ${words(v.qty * v.price * 0.1)}.`,
        };
      },
      about: 'When a share you own falls, buying more brings your average price down. For example, you hold 100 shares at ₹500 and the price is now ₹400. Buying 100 more makes your average ₹450.',
      how: 'Shares to buy = held × (current average − target) ÷ (target − price today), rounded up.',
      watch: 'The closer your target is to today’s price, the faster the number of shares explodes. Check why the stock fell before adding money.',
      rel: ['average', 'recovery', 'position-size'],
    },
    {
      id: 'brokerage', cat: 'stocks', name: 'Brokerage and charges', d: 'Know what you really keep after all charges.',
      icon: '<path d="M6 3h12v18l-3-2-3 2-3-2-3 2z"/><path d="M9 8h6M9 12h6"/>',
      q: 'What will I actually keep after brokerage, STT and other charges?',
      f: [
        pick('seg', 'Type of trade', { delivery: 'Delivery: keep overnight or longer', intraday: 'Intraday: same-day shares', futures: 'Futures', options: 'Options (enter premium)' }),
        money('buy', 'Buy price', 1000), money('sell', 'Sell price', 1100), whole('qty', 'Quantity', 100),
        perc('brokerPct', 'Brokerage rate', 0, { zero: true, help: 'Put 0 for a flat fee per order.' }), money('brokerCap', 'Brokerage per order (flat, or maximum)', 0, { zero: true }),
        money('dp', 'DP charge when you sell', 15.34, { zero: true, help: 'Delivery only. Includes GST. Varies by broker.' }),
      ],
      preset: { k: 'seg', map: { delivery: { brokerPct: 0, brokerCap: 0 }, intraday: { brokerPct: 0.03, brokerCap: 20 }, futures: { brokerPct: 0.03, brokerCap: 20 }, options: { brokerPct: 0, brokerCap: 20 } } },
      run(v) {
        const t = C.tradeCost(v), be = C.breakeven(v);
        return {
          main: [t.net >= 0 ? 'You keep' : 'You lose', Math.abs(t.net), 'inr2'], tone: t.net,
          rows: [['Profit before charges', t.gross, 'inr2'], ['Brokerage', t.brokerage, 'inr2'], ['STT', t.stt, 'inr2'], ['NSE transaction charge', t.txn, 'inr2'], ['GST', t.gst, 'inr2'], ['Stamp duty', t.stamp, 'inr2'], ['SEBI fee', t.sebi, 'inr2'], ['DP charge', t.dp, 'inr2'], ['Total charges', t.total, 'inr2'], ['Price where you break even', be, 'inr2']],
          say: t.gross > 0 && t.net < 0 ? `The price went your way, but charges of ${F.inr2(t.total)} turned a ${F.inr2(t.gross)} gain into a loss. You needed to sell above ${F.inr2(be)}.`
            : t.gross > 0 ? `Charges take ${F.inr2(t.total)}, or ${F.pct((t.total / t.gross) * 100)} of your profit. Income tax on the gain is separate.`
              : `Charges add ${F.inr2(t.total)} to the trade. You needed to sell above ${F.inr2(be)} just to come out even.`,
        };
      },
      about: 'Every time you buy or sell a share, you pay brokerage, tax and small fees. This adds them all up and shows the profit that is really yours.',
      how: `NSE rates as of ${R.asOf}. STT: delivery ${S.delivery.sttBuy}% on both sides, intraday ${S.intraday.sttSell}%, futures ${S.futures.sttSell}% and options ${S.options.sttSell}% on the sell side. GST is ${R.gst}% of brokerage, transaction charge and SEBI fee.`,
      watch: 'Brokerage starts from common discount-broker rates. Change it to match your broker. Contract notes round some charges to the nearest rupee, and BSE rates differ.',
      rel: ['capital-gains', 'position-size', 'average'],
    },
    {
      id: 'capital-gains', cat: 'stocks', name: 'Capital gains tax', d: 'Check the tax on shares you sold at a profit.',
      icon: '<path d="M5 19L19 5"/><circle cx="7.5" cy="7.5" r="2.5"/><circle cx="16.5" cy="16.5" r="2.5"/>',
      q: 'I sold shares at a profit. How much tax will I pay?',
      f: [pick('term', 'How long did you hold?', { long: 'More than 12 months', short: '12 months or less' }), money('buy', 'Total bought for', 500000), money('sell', 'Total sold for', 800000), money('cost', 'Charges, except STT', 0, { zero: true }), money('used', 'Long-term gains already booked this year', 0, { zero: true })],
      run(v) {
        const t = C.capitalGains(v.term, v.buy, v.sell, v.cost, v.used), other = C.capitalGains(v.term === 'long' ? 'short' : 'long', v.buy, v.sell, v.cost, v.used);
        return {
          main: ['Tax to pay', t.total, 'inr'],
          rows: [['Gain or loss', t.gain, 'inr'], ['Tax-free part', t.exempt, 'inr'], ['Taxable gain', t.taxable, 'inr'], ['Tax', t.tax, 'inr'], ['Cess (4%)', t.cess, 'inr'], ['Left after tax', t.gain - t.total, 'inr']],
          say: t.gain <= 0 ? 'There is no gain, so there is no tax. You can usually set this loss off against other capital gains, and carry it forward if you file your return on time.'
            : v.term === 'short' ? `Because you sold within 12 months, the whole gain is taxed at ${R.stcg}%. The same gain after 12 months would cost ${F.inr(other.total)}, which is ${F.inr(t.total - other.total)} less.`
              : t.total === 0 ? `Your gain fits inside the ${words(R.ltcgExempt)} yearly tax-free limit, so there is nothing to pay.` : `The first ${words(t.exempt)} is tax-free and the rest is taxed at ${R.ltcg}%. Selling within 12 months would have cost ${F.inr(other.total)}.`,
        };
      },
      about: `When you sell shares at a profit, you pay a part of it as tax. Sell within 12 months and the tax is ${R.stcg}%. Hold for longer and it is ${R.ltcg}%, with the first ${words(R.ltcgExempt)} of profit each year tax-free.`,
      how: `For listed shares and equity mutual funds: ${R.stcg}% if held 12 months or less, ${R.ltcg}% above ${words(R.ltcgExempt)} a year if held longer, plus ${R.cess}% cess.`,
      watch: 'This leaves out surcharge on high incomes, the 31 January 2018 grandfathering rule and unused basic exemption. Intraday profit is business income and is taxed differently. Check with a tax adviser before filing.',
      rel: ['brokerage', 'dividend-yield', 'xirr'],
    },
    {
      id: 'position-size', cat: 'stocks', name: 'Position size', d: 'Decide how many shares are safe to buy.',
      icon: '<path d="M12 3l7 3v5c0 5-3 8-7 10-4-2-7-5-7-10V6z"/><path d="M9 12l2 2 4-4"/>',
      q: 'How many shares should I buy so one bad trade does not hurt me?',
      f: [money('capital', 'Money you trade with', 500000), perc('risk', 'Most you will lose on this trade', 1, { max: 100 }), money('entry', 'Buy price', 500), money('stop', 'Stop-loss price', 480), money('target', 'Target price', 550, { opt: true })],
      run(v) {
        if (v.stop >= v.entry) return { err: 'For a buy trade, the stop-loss has to be below the buy price.' };
        const p = C.positionSize(v.capital, v.risk, v.entry, v.stop), rr = (v.target - v.entry) / p.perShare;
        return {
          main: ['Shares to buy', p.qty, 'num'],
          rows: [['Money used', p.value, 'inr'], ['Share of your capital', (p.value / v.capital) * 100, 'pct'], ['Loss if the stop is hit', p.loss, 'inr'], ...(v.target ? [['Profit at target', (v.target - v.entry) * p.qty, 'inr'], ['Reward for each ₹1 risked', rr, 'inr2']] : [])],
          say: (p.capped ? `Your money runs out before your risk limit does, so ${plural(p.qty, 'share')} is the most you can buy. ` : `If you are wrong you lose about ${F.inr(p.loss)}. Even ten such losses in a row would leave you with roughly ${F.pct(100 * (1 - v.risk / 100) ** 10)} of your money. `) + (v.target && rr > 0 ? `At this reward you need to be right more than ${F.pct(100 / (1 + rr))} of the time to make money, before charges.` : ''),
        };
      },
      about: 'This tells you how many shares to buy, so that one wrong trade costs you only a small part of your money. For example, with ₹1 lakh and a 1% limit, a wrong trade costs you about ₹1,000.',
      how: 'Shares = (capital × risk %) ÷ (buy price − stop-loss), rounded down and limited to what you can afford.',
      watch: 'A stop-loss does not guarantee your exit price. If a stock opens far below your stop, the loss is bigger.',
      rel: ['brokerage', 'recovery', 'pivot'],
    },
    {
      id: 'recovery', cat: 'stocks', name: 'Loss recovery', d: 'See how much a fallen share must rise to break even.',
      icon: '<path d="M4 6l5 9 4-4 7 7"/><path d="M4 20h16" stroke-dasharray="2 3"/>',
      q: 'My investment is down. How much must it rise to get back to even?',
      f: [money('put', 'Money invested', 100000), money('now', 'Worth now', 65000), perc('rate', 'Return you expect from here, per year', 12)],
      run(v) {
        if (v.now >= v.put) return { err: 'You are not in a loss, so there is nothing to recover.' };
        const loss = (1 - v.now / v.put) * 100, need = C.recovery(loss), y = Math.log(v.put / v.now) / Math.log(1 + v.rate / 100);
        const xs = [10, 20, 30, 40, 50, 60, 70, 80, 90];
        return {
          main: ['Rise needed', need, 'pct'], rows: [['Loss so far', loss, 'pct'], ['Money lost', v.put - v.now, 'inr'], ['Time to recover at that return', months(Math.ceil(y * 12)), 'x']],
          say: `A ${F.pct(loss)} fall needs a ${F.pct(need)} rise, because the climb starts from a smaller amount. At ${v.rate}% a year that takes about ${months(Math.ceil(y * 12))}.`,
          table: { head: ['If you lose', 'You need to gain'], rows: xs.map((x) => [x + '%', F.pct(C.recovery(x))]) },
        };
      },
      about: 'After a fall, a share has to rise by more than it fell. For example, ₹100 that falls 50% becomes ₹50, and that ₹50 must double to become ₹100 again.',
      how: 'Rise needed = 100 ÷ (100 − loss %) − 1.',
      watch: 'Do not hold a weak company only to “get back to even”. The market does not know your buying price. Ask whether this money would do better elsewhere.',
      rel: ['average', 'target-average', 'position-size'],
    },
    {
      id: 'bonus-split', cat: 'stocks', name: 'Bonus and split', d: 'See your shares and price after a bonus or split.',
      icon: '<rect x="4" y="4" width="7" height="7" rx="1.5"/><rect x="13" y="4" width="7" height="7" rx="1.5"/><rect x="4" y="13" width="7" height="7" rx="1.5"/><path d="M16.5 13.500v6M13.5 16.500h6"/>',
      q: 'The company announced a bonus or split. What happens to my shares?',
      f: [pick('kind', 'What was announced?', { bonus: 'Bonus shares', split: 'Stock split' }), whole('qty', 'Shares you hold', 100), money('avg', 'Your average price', 1500), count('x', 'New shares', 1, { lk: { bonus: 'Bonus shares you get', split: 'Old face value ₹' } }), count('y', 'For every', 2, { lk: { bonus: 'For every … shares held', split: 'New face value ₹' } })],
      labelBy: 'kind', preset: { k: 'kind', map: { bonus: { x: 1, y: 2 }, split: { x: 10, y: 2 } } },
      run(v) {
        const b = C.bonusSplit(v.kind, v.qty, v.avg, v.x, v.y), whole = Math.floor(b.newQty + 1e-9);
        return {
          main: ['Shares you will have', whole, 'num'],
          rows: [['New average price', b.newAvg, 'inr2'], ['Extra shares', whole - v.qty, 'num'], ['Total cost', v.qty * v.avg, 'inr'], ['Price adjusts to', (v.qty / b.newQty) * 100, 'pct']],
          say: `You go from ${F.num(v.qty)} to ${F.num(whole)} shares, but the price falls to about ${F.pct((v.qty / b.newQty) * 100)} of what it was. Your total value stays the same, so this is not a profit.${whole < b.newQty - 1e-6 ? ' The leftover fraction is normally paid in cash.' : ''}`,
        };
      },
      about: 'In a bonus, the company gives you free extra shares. In a split, each share is cut into smaller ones. You own more shares, but the price falls to match, so your total value stays the same.',
      how: 'Bonus x:y means x free shares for every y held. In a split, shares multiply by old face value ÷ new face value.',
      watch: 'You must own the shares before the ex-date. For tax, bonus shares have a cost of zero and their own holding period, so your broker may show a different average.',
      rel: ['average', 'dividend-yield', 'capital-gains'],
    },
    {
      id: 'dividend-yield', cat: 'stocks', name: 'Dividend income', d: 'Work out the dividend income from your shares.',
      icon: '<circle cx="12" cy="12" r="8"/><path d="M9 8h6M9 11h6M13 8c2 5-2 5-4 5l4 4"/>',
      q: 'How much dividend will I receive, and is it a good yield?',
      f: [money('price', 'Share price', 400), money('dps', 'Dividend per share in a year', 16), whole('qty', 'Shares you hold', 250), perc('tax', 'Your income tax slab', 20, { zero: true, max: 50 })],
      run(v) {
        const y = (v.dps / v.price) * 100, inc = v.dps * v.qty, tds = inc > R.tds.above ? (inc * R.tds.rate) / 100 : 0;
        return {
          main: ['Dividend yield', y, 'pct'],
          rows: [['Dividend in a year', inc, 'inr'], ['Tax at your slab', (inc * v.tax) / 100, 'inr'], ['Left after tax', inc * (1 - v.tax / 100), 'inr'], ['TDS the company may deduct', tds, 'inr'], ['Yield after tax', y * (1 - v.tax / 100), 'pct']],
          say: `Every ₹100 in this share pays you about ${F.inr2(y)} a year, or ${F.inr2(y * (1 - v.tax / 100))} after tax. ${tds ? `A company deducts ${R.tds.rate}% TDS when it pays you more than ${F.inr(R.tds.above)} in a year. You adjust it when you file your return.` : `This is below the ${F.inr(R.tds.above)} yearly limit at which a company deducts TDS.`}`,
        };
      },
      about: 'A dividend is cash that a company pays you for holding its shares. The yield tells you how good that payment is. For example, ₹4 a year on a ₹100 share is a 4% yield.',
      how: 'Dividend yield = yearly dividend per share ÷ share price. Dividends are taxed at your slab rate.',
      watch: 'A very high yield often means the price has crashed or the dividend was a one-off. The price also usually drops by about the dividend on the ex-date.',
      rel: ['ratios', 'bonus-split', 'capital-gains'],
    },
    {
      id: 'pivot', cat: 'stocks', name: 'Pivot points', d: 'Get today’s support and resistance levels.',
      icon: '<path d="M4 5h16M4 19h16" stroke-dasharray="3 3"/><path d="M4 14l5-4 4 4 7-5"/>',
      q: 'Where are today’s support and resistance levels?',
      f: [money('h', 'Previous day high', 1250), money('l', 'Previous day low', 1200), money('c', 'Previous day close', 1235)],
      run(v) {
        if (v.h < v.l || v.c > v.h || v.c < v.l) return { err: 'The close has to be between the low and the high.' };
        const p = C.pivots(v.h, v.l, v.c), k = Object.keys(p);
        return {
          main: ['Pivot', p.Classic[3], 'inr2'], rows: [['First resistance', p.Classic[2], 'inr2'], ['First support', p.Classic[4], 'inr2'], ['Previous day range', v.h - v.l, 'inr2']],
          say: `Many intraday traders treat a price above ${F.inr2(p.Classic[3])} as strength and below it as weakness. ${F.inr2(p.Classic[2])} is the first level where a rise may pause, and ${F.inr2(p.Classic[4])} where a fall may pause.`,
          table: { head: ['Level', ...k], rows: ['R3', 'R2', 'R1', 'Pivot', 'S1', 'S2', 'S3'].map((n, i) => [n, ...k.map((m) => F.inr2(p[m][i]))]) },
        };
      },
      about: 'Pivot points are price levels worked out from yesterday’s high, low and closing price. Day traders use them to guess where today’s price may stop rising or falling.',
      how: 'Pivot = (high + low + close) ÷ 3. The other levels come from the previous day’s range.',
      watch: 'These levels are arithmetic, not predictions. They matter mostly because many traders watch them.',
      rel: ['position-size', 'brokerage', 'option-payoff'],
    },

    /* ---------- valuation ---------- */
    {
      id: 'ratios', cat: 'value', name: 'P/E, P/B and ROE', d: 'Check if a share is cheap or expensive.',
      icon: '<path d="M12 4v16M7 20h10M5 7h14"/><path d="M5 7l-2.5 6h5zM19 7l-2.5 6h5z"/>',
      q: 'Is this share cheap or expensive?',
      f: [money('price', 'Share price', 1500), money('eps', 'Earnings per share (EPS), last 12 months', 60), money('bv', 'Book value per share', 400), perc('g', 'Expected yearly profit growth', 15), perc('fd', 'Fixed deposit rate, to compare', 7)],
      run(v) {
        const pe = v.price / v.eps, ey = 100 / pe, peg = pe / v.g;
        return {
          main: ['P/E ratio', pe, 'num'],
          rows: [['Earnings yield', ey, 'pct'], ['P/B ratio', v.price / v.bv, 'num'], ['Return on equity (ROE)', (v.eps / v.bv) * 100, 'pct'], ['PEG ratio', peg, 'num']],
          say: `You are paying ${F.inr2(pe)} for every ₹1 of yearly profit, so the company earns ${F.pct(ey)} on your price${ey < v.fd ? `, less than the ${v.fd}% from a fixed deposit. The price only makes sense if profit grows` : `, more than the ${v.fd}% from a fixed deposit`}. ${peg <= 1 ? 'Against the growth you expect, that is on the low side.' : peg <= 2 ? 'Against the growth you expect, that is neither cheap nor extreme.' : 'Against the growth you expect, that is on the high side.'}`,
        };
      },
      about: 'These numbers help you judge a share’s price. P/E is what you pay for ₹1 of yearly profit. P/B compares the price with what the company owns after its debts. ROE shows how much profit it makes on shareholders’ money.',
      how: 'P/E = price ÷ EPS. P/B = price ÷ book value. ROE = EPS ÷ book value. PEG = P/E ÷ growth rate.',
      watch: 'Compare only with companies in the same business. Banks, software and steel companies have very different normal ratios. A low P/E can also mean profits are about to fall.',
      rel: ['graham', 'dcf', 'dividend-yield'],
    },
    {
      id: 'graham', cat: 'value', name: 'Graham number', d: 'Find the most a careful investor would pay.',
      icon: '<path d="M3 12l3 0 3 7 5-14h7"/>',
      q: 'What is the most a careful investor would pay?',
      f: [money('eps', 'Earnings per share (EPS)', 60), money('bv', 'Book value per share', 400), money('price', 'Share price', 900)],
      run(v) {
        const g = C.graham(v.eps, v.bv), m = (1 - v.price / g) * 100;
        return {
          main: ['Graham number', g, 'inr2'], rows: [['Price today', v.price, 'inr2'], [m >= 0 ? 'Discount to Graham number' : 'Above Graham number by', Math.abs(m >= 0 ? m : (v.price / g - 1) * 100), 'pct']],
          say: m >= 0 ? `The price is ${F.pct(m)} below Benjamin Graham’s upper limit for a cautious buyer. That is a reason to study the company further, not a signal to buy.` : 'The price is above Graham’s limit for a cautious buyer. Many good, fast-growing companies are too, so use this as one check among several.',
        };
      },
      about: 'Benjamin Graham was a famous, careful investor. His formula uses a company’s profit and book value to find the highest price he would pay. If a share costs much more than this, look more closely before you buy.',
      how: 'Graham number = √(22.5 × EPS × book value). It assumes a fair price is at most 15 times earnings and 1.5 times book value.',
      watch: 'It suits steady companies with real assets. It undervalues software, consumer brands and other businesses that need few assets.',
      rel: ['ratios', 'dcf', 'position-size'],
    },
    {
      id: 'dcf', cat: 'value', name: 'Fair value (DCF)', d: 'Estimate what the whole business is worth.',
      icon: '<path d="M4 20V9l8-5 8 5v11z"/><path d="M9 20v-6h6v6"/>',
      q: 'What is the whole business worth, based on the cash it makes?',
      f: [money('fcf', 'Free cash flow last year, ₹ crore', 500), perc('g', 'Growth for the next years', 12, { neg: true, zero: true }), years('n', 'For how many years', 10, { max: 30 }), perc('tg', 'Growth after that', 5, { zero: true }), perc('r', 'Return you want', 12), money('debt', 'Debt minus cash, ₹ crore', 300, { neg: true, zero: true }), count('sh', 'Number of shares, crore', 20), money('price', 'Share price', 550)],
      run(v) {
        if (v.r <= v.tg) return { err: 'The return you want has to be higher than the growth after the first years.' };
        const d = C.dcf(v.fcf, v.g, v.n, v.tg, v.r, v.debt, v.sh), hi = C.dcf(v.fcf, v.g, v.n, v.tg, v.r + 1, v.debt, v.sh).perShare, m = (d.perShare / v.price - 1) * 100;
        return {
          main: ['Estimated value per share', d.perShare, 'inr2'], tone: m,
          rows: [['Compared with price today', m, 'pct'], ['Value of the first years, ₹ crore', d.pv, 'inr'], ['Value of everything after, ₹ crore', d.tv, 'inr'], ['Part that depends on the far future', (d.tv / d.ev) * 100, 'pct']],
          say: `With these assumptions the share is worth about ${F.inr(d.perShare)}. Ask for just 1% more return and it drops to ${F.inr(hi)}. Treat the answer as a range, never as one exact price.`,
        };
      },
      about: 'DCF means Discounted Cash Flow. It looks at the cash a company may make in the coming years and estimates what one share is worth today. You can then compare that with the market price.',
      how: 'Each future year’s cash is reduced by the return you want, then added up. Debt is subtracted and the rest is divided by the number of shares.',
      watch: 'Small changes in growth move the answer a lot. Try a pessimistic case first. Do not use this for banks or companies with unpredictable cash.',
      rel: ['graham', 'ratios', 'cagr'],
    },

    /* ---------- investing ---------- */
    {
      id: 'sip', cat: 'invest', name: 'SIP', d: 'See what investing every month can grow into.',
      icon: '<path d="M5 20v-4M10 20v-7M15 20V9M20 20V4"/>',
      q: 'If I invest every month, how much will I have?',
      f: [money('m', 'Every month', 10000), perc('r', RET, 12, { max: 50 }), years('n', 'For how long', 15), perc('step', 'Raise the amount every year by', 10, { zero: true, max: 100 }), perc('inf', 'Inflation', 6, { zero: true, max: 30 })],
      run(v) {
        const s = C.sip(v.m, v.r, v.n, v.step), flat = C.sip(v.m, v.r, v.n), real = s.value / (1 + v.inf / 100) ** v.n;
        return {
          main: ['You could have', s.value, 'inr'], rows: [['You put in', s.invested, 'inr'], ['Growth', s.value - s.invested, 'inr'], ['Worth in today’s money', real, 'inr']],
          say: `${words(s.value)} in ${v.n} years will buy what ${words(real)} buys today. ` + (v.step ? `Raising the amount by ${v.step}% each year adds ${words(s.value - flat.value)} compared with a fixed ${F.inr(v.m)}.` : 'Try raising the amount by 10% each year. It makes a large difference.'),
          chart: growth(s.points),
        };
      },
      about: 'SIP means Systematic Investment Plan. You put a fixed amount into a mutual fund every month and let it grow. For example, ₹5,000 a month for 10 years is ₹6 lakh. At 12% a year it becomes about ₹11.6 lakh.',
      how: 'Each instalment is invested at the start of the month and grows at one-twelfth of the yearly return per month.',
      watch: 'Real returns jump around. Equity can be down for years and no fund can promise 12%. Try 8% too, and see if your plan still works.',
      rel: ['goal', 'swp', 'inflation'],
    },
    {
      id: 'step-up-sip', cat: 'invest', name: 'Step-up SIP', d: 'Compare a normal SIP with one you raise every year.',
      icon: '<path d="M4 19h4v-4h4v-4h4V7h4"/><path d="M4 12l5-5M9 7H5.500M9 7v3.500"/>',
      q: 'What if I raise my SIP a little every year?',
      f: [money('m', 'Every month', 5000), perc('step', 'Raise it every year by', 10, { max: 100 }), years('n', 'For how long', 15), perc('r', RET, 12, { max: 50 })],
      run(v) {
        const flat = C.sip(v.m, v.r, v.n), up = C.sip(v.m, v.r, v.n, v.step), extra = up.value - flat.value, last = v.m * (1 + v.step / 100) ** (v.n - 1);
        return {
          main: ['Step-up SIP could give you', up.value, 'inr'],
          rows: [['Normal SIP could give you', flat.value, 'inr'], ['Extra from stepping up', extra, 'inr'], ['You put in, step-up SIP', up.invested, 'inr'], ['You put in, normal SIP', flat.invested, 'inr'], ['Monthly amount in the last year', last, 'inr']],
          say: `You put in ${words(up.invested - flat.invested)} more and could end with ${words(extra)} more. By the last year you would be investing ${F.inr(last)} a month, so check that your income can keep up.`,
          chart: { x: up.points.map((p) => p.year), xl: 'Year', series: [{ n: 'Step-up SIP', d: up.points.map((p) => p.value) }, { n: 'Normal SIP', d: flat.points.map((p) => p.value) }] },
        };
      },
      about: 'In a step-up SIP, you raise your monthly amount a little every year, for example when your salary goes up. This compares it with a normal SIP, where the amount never changes.',
      how: 'Both grow at the same yearly return. The step-up SIP raises the monthly amount once every 12 months.',
      watch: 'The return is a guess, and equity can be down for years. Much of the extra also comes from putting in more money, not only from growth.',
      rel: ['sip', 'goal', 'inflation'],
    },
    {
      id: 'fd-or-fund', cat: 'invest', name: 'FD or mutual fund', d: 'Compare what you keep from each after tax.',
      icon: '<path d="M12 4v16M8 20h8M5 7h14"/><path d="M5 7l-2.500 6h5zM19 7l-2.500 6h5z"/>',
      q: 'After tax, will an FD or a mutual fund leave me with more?',
      f: [money('p', 'Amount', 500000), years('n', 'For how long', 5, { max: 40 }), perc('fd', 'FD interest rate', 7, { max: 20 }), perc('mf', 'Fund return you expect, per year', 11, { max: 50 }), perc('tax', 'Your income tax slab', 20, { zero: true, max: 50 })],
      run(v) {
        const c = C.fdOrFund(v.p, v.n, v.fd, v.mf, v.tax), diff = c.fund - c.fd;
        return {
          main: [diff >= 0 ? 'Fund could leave you with more' : 'FD leaves you with more', Math.abs(diff), 'inr'],
          rows: [['FD, after tax', c.fd, 'inr'], ['Mutual fund, after tax', c.fund, 'inr'], ['Tax on the fund', c.fundTax, 'inr'], ['Lost to tax on the FD', c.fdBeforeTax - c.fd, 'inr'], ['Fund return needed to match the FD', c.needed, 'pct']],
          say: `If the fund earns less than ${F.pct(c.needed)} a year, the FD wins. The FD return is fixed. The fund return is only your guess, and you could even lose money.`,
          chart: { x: c.points.map((p) => p.year), xl: 'Year', series: [{ n: 'Mutual fund', d: c.points.map((p) => p.fund) }, { n: 'FD after tax', d: c.points.map((p) => p.fd) }] },
        };
      },
      about: 'FD interest is taxed every year at your income tax slab. An equity mutual fund is taxed only when you sell, usually at a lower rate. This shows what you really keep from each one.',
      how: `FD interest is added every 3 months and taxed yearly at your slab. The fund gain is taxed once, when you sell: ${R.ltcg}% above ${words(R.ltcgExempt)}. Both include ${R.cess}% cess. The last point on the chart is after tax.`,
      watch: 'This is for equity funds sold after more than 12 months. Debt funds are taxed at your slab, like an FD. Money you may need within about three years is safer in an FD.',
      rel: ['lumpsum', 'capital-gains', 'ppf'],
    },
    {
      id: 'goal', cat: 'invest', name: 'Goal planner', d: 'Find the monthly amount to reach your goal.',
      icon: '<circle cx="12" cy="12" r="8.5"/><circle cx="12" cy="12" r="4.5"/><circle cx="12" cy="12" r="1"/>',
      q: 'I need a certain amount by a certain year. How much should I invest?',
      f: [money('goal', 'What it costs today', 2000000), years('n', 'Years until you need it', 12), perc('inf', 'Price rise per year', 6, { zero: true, max: 30 }), perc('r', RET, 11, { max: 50 }), money('saved', 'Already saved for this', 200000, { zero: true }), perc('step', 'Raise the amount every year by', 5, { zero: true, max: 100 })],
      run(v) {
        const need = v.goal * (1 + v.inf / 100) ** v.n, have = C.sip(0, v.r, v.n, 0, v.saved).value, gap = Math.max(0, need - have), m = C.sipForGoal(gap, v.r, v.n, v.step), late = v.n > 2 ? C.sipForGoal(Math.max(0, need - C.sip(0, v.r, v.n - 2, 0, v.saved).value), v.r, v.n - 2, v.step) : 0;
        return {
          main: ['Invest every month', m, 'inr'], rows: [['What it will cost then', need, 'inr'], ['Your savings will grow to', have, 'inr'], ['Still needed', gap, 'inr'], ...(late && gap ? [['Per month if you start 2 years later', late, 'inr']] : [])],
          say: gap === 0 ? 'What you have already saved is enough, if it earns this return.' : `Rising prices turn ${words(v.goal)} into ${words(need)}. Start with ${F.inr(m)} a month${v.step ? `, raised ${v.step}% each year` : ''}.${late ? ` Waiting two years pushes that to ${F.inr(late)}.` : ''}`,
          chart: gap ? growth(C.sip(m, v.r, v.n, v.step, v.saved).points) : null,
        };
      },
      about: 'Are you saving for a house, a wedding or your child’s studies? Enter what it costs today and when you need the money. This adds the rise in prices and tells you how much to invest every month.',
      how: 'The goal is raised by inflation, your existing savings are grown, and the monthly amount fills the gap.',
      watch: 'Move money you need within about three years out of shares and into safer places. A market fall just before the goal is the biggest danger.',
      rel: ['sip', 'inflation', 'retirement'],
    },
    {
      id: 'lumpsum', cat: 'invest', name: 'Lump sum', d: 'See what a one-time investment becomes.',
      icon: '<ellipse cx="12" cy="6.5" rx="7" ry="3"/><path d="M5 6.500v11c0 1.7 3 3 7 3s7-1.3 7-3v-11M5 12c0 1.7 3 3 7 3s7-1.3 7-3"/>',
      q: 'If I invest once and leave it, what does it become?',
      f: [money('p', 'Amount', 100000), perc('r', RET, 12, { max: 50 }), years('n', 'For how long', 10), pick('f', 'Interest added', { 1: 'Once a year (mutual funds, shares)', 4: 'Every 3 months (most bank FDs)', 12: 'Every month' })],
      run(v) {
        const s = C.lumpsum(v.p, v.r, v.n, +v.f), dbl = Math.log(2) / (+v.f * Math.log(1 + v.r / 100 / +v.f));
        return { main: ['It becomes', s.value, 'inr'], rows: [['Growth', s.value - v.p, 'inr'], ['Times your money', s.value / v.p, 'num'], ['Money doubles in', months(Math.round(dbl * 12)) || 'under a month', 'x']], say: `At ${v.r}% your money doubles about every ${months(Math.round(dbl * 12)) || 'month'}. In ${v.n} years, ${words(v.p)} becomes ${words(s.value)}.`, chart: growth(s.points) };
      },
      about: 'A lump sum is money you invest once and leave to grow. For example, ₹1 lakh at 12% a year becomes about ₹3.11 lakh in 10 years.',
      how: 'Future value = amount × (1 + rate ÷ n) raised to (n × years), where n is how often interest is added.',
      watch: 'Bank FD interest is taxed every year at your slab, so what you keep is lower than shown.',
      rel: ['sip', 'cagr', 'inflation'],
    },
    {
      id: 'swp', cat: 'invest', name: 'Monthly income (SWP)', d: 'Check how long your savings last with monthly income.',
      icon: '<rect x="3" y="6" width="18" height="13" rx="2"/><path d="M3 10h18M12 13v4M10 15.500l2 2 2-2"/>',
      q: 'If I take money out every month, how long will my savings last?',
      f: [money('c', 'Your savings', 5000000), money('w', 'Take out every month', 35000), perc('r', RET, 8, { zero: true, max: 50 }), years('n', 'Check for how long', 25), perc('step', 'Raise the withdrawal every year by', 5, { zero: true, max: 100 })],
      run(v) {
        const s = C.swp(v.c, v.w, v.r, v.n, v.step), first = ((v.w * 12) / v.c) * 100;
        return {
          main: s.lasted ? ['Money lasts', months(s.lasted), 'x'] : [`Left after ${v.n} years`, s.balance, 'inr'], tone: s.lasted ? -1 : 0,
          rows: [['Total taken out', s.withdrawn, 'inr'], ['First-year withdrawal rate', first, 'pct'], ['Balance at the end', s.balance, 'inr']],
          say: s.lasted ? `Your savings run out after ${months(s.lasted)}, before the ${v.n} years you wanted. Take out less, or start with more.` : `Your savings survive ${v.n} years. You start by taking out ${F.pct(first)} of them a year. A bad market in the first few years could still cut this short, so keep a margin.`,
          chart: balance(s.points, 'Savings left'),
        };
      },
      about: 'SWP means Systematic Withdrawal Plan. Your savings stay invested, and a fixed amount comes to you every month, like a salary. This shows how long your money will last.',
      how: 'Each month the balance earns one-twelfth of the yearly return, then the withdrawal is taken out.',
      watch: 'Each withdrawal from a mutual fund is a sale, so part of it can be taxed as capital gains.',
      rel: ['retirement', 'inflation', 'sip'],
    },
    {
      id: 'retirement', cat: 'invest', name: 'Retirement', d: 'Find how much you need to stop working.',
      icon: '<circle cx="12" cy="12" r="4"/><path d="M12 3v2M12 19v2M3 12h2M19 12h2M5.6 5.600L7 7M17 17l1.4 1.400M5.6 18.400L7 17M17 7l1.4-1.4"/>',
      q: 'How much do I need to stop working?',
      f: [money('expense', 'Monthly spending today', 50000), whole('age', 'Your age', 30, { max: 99 }), whole('retire', 'Stop working at', 60, { max: 99 }), whole('life', 'Plan until age', 85, { max: 110 }), money('saved', 'Already saved', 500000, { zero: true }), perc('inflation', 'Inflation', 6, { zero: true, max: 30 }), perc('pre', 'Return before retirement', 11, { max: 50 }), perc('post', 'Return after retirement', 7, { max: 50 })],
      run(v) {
        if (!(v.age < v.retire && v.retire < v.life)) return { err: 'The ages have to go in order: your age, retirement age, then plan-until age.' };
        const r = C.retirement(v);
        return {
          main: ['You need', r.corpus, 'inr'], rows: [['Monthly spending at retirement', r.atRetire, 'inr'], ['Your savings will grow to', r.savedGrown, 'inr'], ['Invest every month from now', r.sip, 'inr']],
          say: `Because prices rise, today’s ${F.inr(v.expense)} a month becomes ${words(r.atRetire)} by the time you are ${v.retire}. ${words(r.corpus)} covers that until ${v.life}. ${r.gap ? `Investing ${F.inr(r.sip)} a month gets you there.` : 'What you have saved is already enough at this return.'}`,
          chart: growth(C.sip(r.sip, v.pre, r.years, 0, v.saved).points),
        };
      },
      about: 'This shows how much money you need before you stop working, so it can pay your monthly costs after that. It counts rising prices too, and tells you how much to invest every month from now.',
      how: 'Spending is raised by inflation to retirement, then the savings needed to pay it until the end age are worked out.',
      watch: 'Health costs usually rise faster than other prices. Keep health insurance separate from this plan.',
      rel: ['swp', 'goal', 'ppf'],
    },
    {
      id: 'cagr', cat: 'invest', name: 'CAGR', d: 'Turn total growth into a yearly return.',
      icon: '<path d="M4 19c8 0 12-5 15-13"/><path d="M14 6h5v5"/>',
      q: 'My money grew over some years. What was the yearly return?',
      f: [money('from', 'Started with', 100000), money('to', 'Became', 250000), count('n', 'Years', 6, { u: 'years' }), perc('fd', 'Compare with', 7)],
      run(v) {
        const c = C.cagr(v.from, v.to, v.n), alt = v.from * (1 + v.fd / 100) ** v.n;
        return { main: ['Yearly return (CAGR)', c, 'pct'], tone: c, rows: [['Total return', (v.to / v.from - 1) * 100, 'pct'], [`Same money at ${v.fd}%`, alt, 'inr'], ['Difference', v.to - alt, 'inr']], say: `A total return of ${F.pct((v.to / v.from - 1) * 100)} sounds different from ${F.pct(c)} a year, but they are the same thing. Use the yearly number to compare investments. ${v.to >= alt ? `You earned ${words(v.to - alt)} more than ${v.fd}% would have given.` : `${v.fd}% a year would have given you ${words(alt - v.to)} more.`}` };
      },
      about: 'CAGR means Compound Annual Growth Rate. It turns your total growth into one yearly number, so you can compare it with an FD. For example, ₹1 lakh that became ₹2 lakh in 6 years grew about 12.2% a year.',
      how: 'CAGR = (end ÷ start) raised to (1 ÷ years), minus 1.',
      watch: 'CAGR works only for one amount invested once. If you added or withdrew money along the way, use XIRR.',
      rel: ['xirr', 'lumpsum', 'inflation'],
    },
    {
      id: 'xirr', cat: 'invest', name: 'XIRR', d: 'Get your true return when you invested on different dates.',
      icon: '<rect x="4" y="5" width="16" height="15" rx="2"/><path d="M4 10h16M8 3v4M16 3v4M9 16l2-2 1.5 1.500L15 13"/>',
      q: 'I invested at different times. What is my real return?',
      f: [{ k: 'rows', l: 'Money you put in', cols: [['date', 'Date'], ['amount', 'Amount ₹']], d: [['2023-01-10', 50000], ['2023-09-15', 30000], ['2024-06-20', 40000]] }, money('now', 'Worth now, plus anything you took out', 165000), { k: 'on', l: 'As of', type: 'date', d: new Date(Date.now() - new Date().getTimezoneOffset() * 6e4).toISOString().slice(0, 10) }],
      run(v) {
        const last = Date.parse(v.on), flows = v.rows.map((r) => ({ t: Date.parse(r.date), amount: -r.amount }));
        if (flows.some((f) => f.t >= last)) return { err: 'Every investment date has to be before the “as of” date.' };
        const x = C.xirr([...flows, { t: last, amount: v.now }]), put = v.rows.reduce((s, r) => s + r.amount, 0);
        if (x === null) return { err: 'No sensible yearly return fits these numbers.' };
        return { main: ['Yearly return (XIRR)', x, 'pct'], tone: x, rows: [['Total put in', put, 'inr'], ['Profit or loss', v.now - put, 'inr'], ['Simple return', (v.now / put - 1) * 100, 'pct']], say: `Your money earned ${F.pct(x)} a year, counting how long each amount was actually invested. This is the number to compare with an FD or an index fund.` };
      },
      about: 'XIRR shows your real yearly return when you invested on different dates, as in a SIP. For example, you put in ₹1 lakh, then ₹1 lakh more a year later. If it is worth ₹2.3 lakh after two years, you earned about 9.7% a year.',
      how: 'XIRR is the single yearly rate at which all your investments, each from its own date, grow to the final value.',
      watch: 'Over periods shorter than a year XIRR exaggerates. A 5% gain in one month shows as roughly 80% a year.',
      rel: ['cagr', 'sip', 'capital-gains'],
    },
    {
      id: 'inflation', cat: 'invest', name: 'Inflation', d: 'See what today’s money will be worth later.',
      icon: '<path d="M6 8h12l-1 12H7zM9 8a3 3 0 0 1 6 0"/><path d="M12 17v-5M10 14l2-2 2 2"/>',
      q: 'What will today’s money be worth later?',
      f: [money('p', 'Amount today', 100000), perc('inf', 'Inflation', 6, { max: 50 }), years('n', 'Years from now', 20), perc('r', 'Return on your savings', 7, { zero: true, max: 50 })],
      run(v) {
        const k = (1 + v.inf / 100) ** v.n, real = ((1 + v.r / 100) / (1 + v.inf / 100) - 1) * 100;
        return { main: ['Same things will cost', v.p * k, 'inr'], rows: [['Buying power of today’s amount, if kept as cash', v.p / k, 'inr'], ['Your real return', real, 'pct']], tone: real, say: `Cash of ${words(v.p)} kept at home will buy only what ${words(v.p / k)} buys today. ${real > 0 ? `Earning ${v.r}%, you really get ahead by ${F.pct(real)} a year, before tax.` : `Earning ${v.r}%, you are falling behind prices.`}` };
      },
      about: 'Inflation means prices go up every year, so the same money buys less. For example, at 6% a year, something that costs ₹100 today will cost about ₹179 in 10 years.',
      how: 'Future cost = amount × (1 + inflation) raised to the number of years.',
      watch: 'Education and medical costs often rise faster than general inflation. Use a higher rate for those.',
      rel: ['goal', 'retirement', 'sip'],
    },
    {
      id: 'ppf', cat: 'invest', name: 'PPF', d: 'Work out how your PPF account will grow.',
      icon: '<path d="M4 10l8-6 8 6zM6 10v8M10 10v8M14 10v8M18 10v8M4 20h16"/>',
      q: 'What will my PPF account grow to?',
      f: [money('y', 'Every year', R.ppf.max, { max: R.ppf.max, min: R.ppf.min }), perc('r', 'Interest rate', R.ppf.rate), years('n', 'Years', 15, { min: 15, max: 50 })],
      run(v) {
        const p = C.ppf(v.y, v.r, v.n);
        return { main: ['At the end', p.value, 'inr'], rows: [['You put in', p.invested, 'inr'], ['Interest, tax-free', p.value - p.invested, 'inr']], say: `Interest adds ${words(p.value - p.invested)}, and you pay no tax on it. Someone in the 30% slab (${F.num(30 * (1 + R.cess / 100))}% with cess) would need about ${F.pct(v.r / (1 - 0.3 * (1 + R.cess / 100)))} from an FD to match this.`, chart: growth(p.points) };
      },
      about: `PPF means Public Provident Fund. It is a government savings account that locks your money for 15 years and pays tax-free interest. You can put in up to ${words(R.ppf.max)} a year.`,
      how: `Interest is added once a year. This assumes you deposit before 5 April. ${R.ppf.rate}% is the government rate for ${R.ppf.quarter}.`,
      watch: 'The rate is reviewed every quarter and can change. Money is locked for 15 years, apart from limited withdrawals and loans. You can extend in blocks of 5 years.',
      rel: ['sip', 'retirement', 'lumpsum'],
    },

    /* ---------- options ---------- */
    {
      id: 'option-payoff', cat: 'options', name: 'Option profit', d: 'See the profit or loss on a call or put.',
      icon: '<path d="M3 16h8l9-10"/><path d="M3 12h18" stroke-dasharray="2 3"/>',
      q: 'If the price moves, what do I make or lose on this option?',
      f: [pick('type', 'Option', { call: 'Call (price goes up)', put: 'Put (price goes down)' }), pick('side', 'You are', { buy: 'Buying', sell: 'Selling (writing)' }), money('k', 'Strike price', 1000), money('p', 'Premium per share', 25), whole('lot', 'Lot size', 500), whole('lots', 'Lots', 1), money('spot', 'Price at expiry, your guess', 1050)],
      run(v) {
        const u = v.lot * v.lots, call = v.type === 'call', buy = v.side === 'buy', be = call ? v.k + v.p : v.k - v.p, pay = (s) => C.optionPnl(v.type, v.side, v.k, v.p, u, s), cost = v.p * u, now = pay(v.spot);
        const span = Math.max(v.p * 4, v.k * 0.12, Math.abs(v.spot - v.k) * 1.2), lo = Math.max(0, v.k - span), xs = [...Array(41)].map((_, i) => lo + ((v.k + span - lo) * i) / 40), far = call ? null : (v.k - v.p) * u;
        return {
          main: [now >= 0 ? 'Profit at that price' : 'Loss at that price', Math.abs(now), 'inr'], tone: now,
          rows: [['Break-even price', be, 'inr2'], ['Most you can make', buy ? (call ? 'No limit' : F.inr(far)) : F.inr(cost), 'x'], ['Most you can lose', buy ? F.inr(cost) : call ? 'No limit' : F.inr(far), 'x'], [buy ? 'Premium you pay' : 'Premium you receive', cost, 'inr']],
          say: buy ? `You need the price ${call ? 'above' : 'below'} ${F.inr2(be)} at expiry to make money. If it ends ${call ? 'below' : 'above'} ${F.inr2(v.k)}, you lose the full ${F.inr(cost)}.` : `You keep up to ${F.inr(cost)}, but your loss ${call ? 'has no limit' : `can reach ${F.inr(far)}`} if the price moves against you. You also need margin money.`,
          chart: { x: xs, xl: 'Price at expiry', xf: 'inr', series: [{ n: 'Profit or loss', d: xs.map(pay) }], zero: true },
        };
      },
      about: 'An option lets you bet that a price will go up (call) or down (put). The buyer pays a small amount called the premium, and can lose all of it. The seller receives the premium, but can lose much more.',
      how: 'At expiry a call is worth price − strike and a put is worth strike − price, never less than zero. Premium is then added or subtracted.',
      watch: 'SEBI studies have found that around 9 in 10 individual F&O traders lose money. Brokerage, STT and slippage are not included here.',
      rel: ['option-price', 'brokerage', 'position-size'],
    },
    {
      id: 'option-price', cat: 'options', name: 'Option price and Greeks', d: 'Check a fair premium, with Delta, Theta and Vega.',
      icon: '<path d="M3 19c5 0 5-13 9-13s4 13 9 13"/><path d="M12 6v13"/>',
      q: 'Is this option’s premium fair, and what moves it?',
      f: [pick('type', 'Option', { call: 'Call', put: 'Put' }), money('s', 'Price now', 1000), money('k', 'Strike price', 1020), count('days', 'Days to expiry', 20), perc('vol', 'Implied volatility', 24), perc('r', 'Risk-free rate', 6.5, { zero: true })],
      run(v) {
        const b = C.blackScholes(v.type, v.s, v.k, v.days, v.vol, v.r);
        return {
          main: ['Theoretical premium', b.price, 'inr2'], rows: [['Delta', b.delta.toFixed(3), 'x'], ['Gamma', b.gamma.toFixed(5), 'x'], ['Theta, per day', b.theta, 'inr2'], ['Vega, per 1% volatility', b.vega, 'inr2'], ['Rho, per 1% rate', b.rho, 'inr2']],
          say: `If the share moves ₹1, this option moves about ${F.inr2(Math.abs(b.delta))}. Each day that passes ${b.theta <= 0 ? `costs the buyer about ${F.inr2(-b.theta)}` : `adds about ${F.inr2(b.theta)}`} per share even if nothing happens. If volatility falls by 5 points, the premium drops by about ${F.inr2(Math.min(b.price, b.vega * 5))}.`,
        };
      },
      about: 'This estimates a fair price for an option, so you can see if the market price looks high or low. The Greeks show what moves it: Delta for the share price, Theta for passing days and Vega for bigger or smaller swings.',
      how: 'Black-Scholes model for European options, without dividends. NSE options are European style.',
      watch: 'Volatility is a guess about the future. A premium that looks “cheap” usually means the market expects less movement than you do.',
      rel: ['option-payoff', 'position-size', 'brokerage'],
    },

    /* ---------- everyday ---------- */
    {
      id: 'emi', cat: 'daily', name: 'Loan EMI', d: 'Find your monthly instalment and total interest.',
      icon: '<path d="M4 11l8-7 8 7v9H4z"/><path d="M10 12h4M10 15h4"/>',
      q: 'What will my monthly instalment be, and what does the loan really cost?',
      f: [money('p', 'Loan amount', 3000000), perc('r', 'Interest rate', 8.5, { zero: true, max: 60 }), years('n', 'For how long', 20, { max: 40 })],
      run(v) {
        const e = C.emi(v.p, v.r, v.n * 12), s = v.n > 5 ? C.emi(v.p, v.r, (v.n - 5) * 12) : null;
        return { main: ['Monthly EMI', e.pay, 'inr'], rows: [['Total interest', e.interest, 'inr'], ['Total you repay', e.total, 'inr'], ['Interest for each ₹1 borrowed', e.interest / v.p, 'inr2']], say: `You borrow ${words(v.p)} and pay back ${words(e.total)}. ${s ? `Finishing 5 years sooner raises the EMI by ${F.inr(s.pay - e.pay)} but saves ${words(e.interest - s.interest)} in interest.` : ''}`, chart: balance(e.points, 'Loan left') };
      },
      about: 'EMI means Equated Monthly Instalment. It is the fixed amount you pay every month until your loan is finished. For example, ₹10 lakh at 9% for 10 years costs about ₹12,668 a month.',
      how: 'EMI = P × i × (1 + i)ⁿ ÷ ((1 + i)ⁿ − 1), where i is the monthly rate and n the number of months.',
      watch: 'In the early years most of the EMI is interest, so extra payments help most at the start. Fees and insurance are not included.',
      rel: ['sip', 'inflation', 'percentage'],
    },
    {
      id: 'percentage', cat: 'daily', name: 'Percentage', d: 'Work out any percentage or change.',
      icon: '<rect x="5" y="3" width="14" height="18" rx="2"/><path d="M8 7h8M8.5 12h.01M12 12h.01M15.5 12h.01M8.5 16h.01M12 16h.01M15.5 16h.01"/>',
      q: 'What percent is that, or how much has it changed?',
      f: [pick('mode', 'Work out', { change: 'Change from one number to another', of: 'A percent of a number', is: 'One number as a percent of another' }), count('a', 'From', 250, { neg: true, lk: { change: 'From', of: 'Percent', is: 'Number' } }), count('b', 'To', 310, { neg: true, lk: { change: 'To', of: 'Of', is: 'Out of' } })],
      labelBy: 'mode',
      run(v) {
        if (v.mode === 'of') return { main: ['Answer', (v.a * v.b) / 100, 'num'], rows: [['Number plus that', v.b * (1 + v.a / 100), 'num'], ['Number minus that', v.b * (1 - v.a / 100), 'num']], say: `${F.num(v.a)}% of ${F.num(v.b)} is ${F.num((v.a * v.b) / 100)}.` };
        if (v.mode === 'is') return { main: ['Answer', (v.a / v.b) * 100, 'pct'], rows: [['Remaining', 100 - (v.a / v.b) * 100, 'pct']], say: `${F.num(v.a)} is ${F.pct((v.a / v.b) * 100)} of ${F.num(v.b)}.` };
        const c = ((v.b - v.a) / Math.abs(v.a)) * 100;
        return { main: [c >= 0 ? 'Up by' : 'Down by', Math.abs(c), 'pct'], tone: c, rows: [['Difference', v.b - v.a, 'num'], ['Change needed to go back', ((v.a - v.b) / Math.abs(v.b)) * 100, 'pct']], say: `Going back from ${F.num(v.b)} to ${F.num(v.a)} is a ${F.pct(Math.abs((v.a - v.b) / v.b) * 100)} change, not ${F.pct(Math.abs(c))}, because it starts from a different number.` };
      },
      about: 'Percent means “out of every 100”. For example, if a price goes from ₹200 to ₹250, it is up 25%.',
      how: 'Change % = (new − old) ÷ old × 100.',
      watch: 'A rise from 5% to 6% is 1 percentage point, but a 20% increase. News reports often mix these up.',
      rel: ['recovery', 'cagr', 'average'],
    },
  ];

  // Fields that start hidden under “More options”, so each form opens short.
  const MORE = {'brokerage': ['brokerPct', 'brokerCap', 'dp'], 'capital-gains': ['cost', 'used'], 'position-size': ['target'], 'recovery': ['rate'], 'dividend-yield': ['tax'], 'ratios': ['g', 'fd'], 'dcf': ['tg', 'r', 'debt'], 'sip': ['step', 'inf'], 'goal': ['inf', 'saved', 'step'], 'lumpsum': ['f'], 'swp': ['step', 'n'], 'retirement': ['life', 'inflation', 'pre', 'post'], 'cagr': ['fd'], 'inflation': ['r'], 'ppf': ['r', 'n'], 'option-price': ['r']};
  for (const t of TOOLS) for (const f of t.f) f.more = (MORE[t.id] || []).includes(f.k);

  window.EE = { TOOLS, CATS, F, words, months };
})();
