/* Tools and page order that only apply to India. */
(function () {
  const C = window.Calc, R = C.RATES, S = R.seg, { F, words, add, H, CO } = window.EE, { money, perc, whole, years, pick, growth } = H;
  add([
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
  ], { brokerage: ['brokerPct', 'brokerCap', 'dp'], 'capital-gains': ['cost', 'used'], 'dividend-yield': ['tax'], ppf: ['r', 'n'] });

  Object.assign(CO, {
    // First group on the home page, in this order.
    home: ['average', 'brokerage', 'sip', 'actions', 'capital-gains', 'ppf', 'portfolio', 'watchlist', 'results', 'insider', 'holidays', 'dividend-yield', 'fd-or-fund', 'step-up-sip', 'emi', 'bonus-split'],
    find: 'average, tax, SIP, P/E',
    clock: { zone: 'Asia/Kolkata', open: 555, close: 930, name: 'India time', source: 'BSE’s holiday notice', check: 'the BSE or NSE website' },
  });
  // Holiday lists entered in the form on GitHub replace the list for that year.
  const set = window.RATES_SET.holidays || {}, T = window.EE_TEXT;
  T.holidays = [...T.holidays.filter((h) => !set[h[0].slice(0, 4)]), ...Object.values(set).flat()].sort((a, b) => (a[0] < b[0] ? -1 : 1));
})();
