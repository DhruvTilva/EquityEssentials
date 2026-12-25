/* Side by side: how a tool's two choices are put next to each other, how option B starts in “Compare two”, and short hints under questions. No DOM access. */
(function (EE) {
  const { F, TOOLS, V, CO } = EE, { esc } = V, IN = CO.id === 'in';

  /* ---------- the two choices inside one answer ---------- */
  // Each entry: [name A, name B], which way is better (1: more, -1: less), the words for the winner, and the lines: [label, A, B].
  // A and B are names of lines in the tool's own answer, or values with their format.
  // A line is always looked up by its name, because its place in the answer can change.
  const of = (r, l) => (r.rows.find((x) => x[0].startsWith(l)) || [, NaN])[1];
  const main = (r) => [r.main[1], r.main[2]], EMI = IN ? 'EMI' : 'payment';
  const SIDE = {
    'fd-or-fund': () => [['Fixed deposit', 'Mutual fund'], 1, 'More money', [['You have after tax', 'FD, after tax', 'Mutual fund, after tax'], ['Tax you pay', 'Lost to tax on the FD', 'Tax on the fund'], ['Is it certain?', ['Yes, fixed', 'x'], ['No, a guess', 'x']]]],
    'step-up-sip': (r) => [['Normal SIP', 'Step-up SIP'], 1, 'More money', [['You could have', 'Normal SIP could give you', main(r)], ['You put in', 'You put in, normal SIP', 'You put in, step-up SIP']]],
    'fund-fees': (r, v) => [IN ? ['Regular plan', 'Direct plan'] : ['First fund', 'Second fund'], 1, 'More money', [['You could have', IN ? 'Regular plan' : 'First fund', IN ? 'Direct plan' : 'Second fund'], ['Yearly fee', [v.a, 'pct'], [v.b, 'pct']]]],
    delay: (r, v) => [['Start now', r.rows[1][0]], 1, 'More money', [['You could have', 'Start now', r.rows[1][0]], ['You put in', [v.m * 12 * v.n, 'inr'], [v.m * 12 * (v.n - v.d), 'inr']], ['Years your money grows', [v.n, 'num'], [v.n - v.d, 'num']]]],
    'rent-or-buy': (r, v) => [['Buy', 'Rent and invest'], 1, 'More money', [['You would have', 'If you buy, you would have', 'If you rent and invest, you would have'], ['You pay each month at first', IN ? 'Home loan EMI' : 'Monthly mortgage payment', [v.rent, 'inr']]]],
    'pay-or-invest': () => [['Pay off the loan', 'Invest'], 1, 'More money', [['You would have', 'You would have, if you pay off first', 'You would have, if you invest'], ['Is it certain?', ['Yes', 'x'], ['No, a guess', 'x']]]],
    'debt-order': (r, v) => v.debts.length > 1 && [['Highest rate first', 'Smallest debt first'], -1, 'Costs less', [['Interest you pay', 'Interest, highest rate first', 'Interest, smallest debt first']]],
    'switch-loan': (r) => [['Stay', 'Move'], -1, 'Lower payment', [[`Monthly ${EMI}`, `Monthly ${EMI} now`, `New monthly ${EMI}`], ['Fees', [0, 'inr'], [r.v.fee, 'inr']]]],
    refinance: (r, v) => [['Your loan now', 'New loan'], -1, 'Lower payment', [['Monthly payment', 'Payment now', 'New payment'], ['Years to pay', [v.left, 'num'], [v.newYears, 'num']], ['Closing costs', [0, 'inr'], [v.cost, 'inr']]]],
    'lease-or-buy': (r, v) => [['Lease', 'Buy'], -1, 'Costs less', [['Real cost', 'Leasing costs you', 'Buying costs you'], ['Each month', [v.lease, 'inr'], 'Loan payment, per month'], ['At the end you own', ['Nothing', 'x'], ['The car', 'x']]]],
    'tfsa-or-rrsp': (r, v) => [['TFSA', 'RRSP'], 1, 'More money', [['You keep, after tax', 'TFSA', 'RRSP, after tax'], ['When you pay the tax', ['Now', 'x'], ['Later', 'x']], ['At a tax rate of', [v.now, 'pct'], [v.later, 'pct']]]],
    ira: (r, v) => [['Roth', 'Traditional'], 1, 'More money', [['You keep, after tax', 'Roth, after tax', 'Traditional, after tax'], ['When you pay the tax', ['Now', 'x'], ['Later', 'x']], ['At a tax rate of', [v.now, 'pct'], [v.later, 'pct']]]],
    prepay: (r, v) => (v.extra || v.once || v.yearly) && [['Without extra', 'With extra'], -1, 'Costs less', [['Interest you pay', 'Interest without extra', 'Interest with extra'], ['Loan ends in', [EE.H.plural(v.n, 'year'), 'x'], 'Loan ends in'], ['You pay each month', 'EMI you pay now', [r.rows[0][1] + v.extra, 'inr']]]],
    'flat-rate': (r, v) => [['Flat rate', 'Reducing rate'], -1, 'Costs less', [[`EMI at ${v.r}%`, 'EMI at the flat rate', `EMI at ${v.r}% reducing`], ['Total interest', 'Total interest', [r.rows[1][1] - r.rows[3][1], 'inr']]]],
    reinvest: (r) => [['Spend the dividends', 'Reinvest them'], 1, 'More money', [['Shares and dividends together', 'If you spend the dividends', main(r)], ['Of this, paid to you as cash', 'Dividends spent along the way', [0, 'inr']]]],
    card: (r, v) => v.more > 0 && [[`${F.inr(v.pay)} a month`, `${F.inr(v.pay + v.more)} a month`], -1, 'Costs less', [['Interest you pay', 'Interest you pay', [of(r, 'Interest you pay') - of(r, 'Interest you save'), 'inr']], ['Card is clear in', main(r), `Paying ${F.inr(v.pay + v.more)} a month`]]],
    loan: (r, v) => v.x > 0 && [['Normal payment', 'With extra'], -1, 'Costs less', [['Interest you pay', 'Total interest', 'Interest with the extra payment'], ['You pay each month', main(r), [r.main[1] + v.x, 'inr2']]]],
    'simple-interest': (r) => [['Simple interest', 'Compound interest'], 1, 'Earns more', [['Interest', main(r), 'With compound interest'], ['Total amount', 'Total amount', [r.rows[0][1] - r.main[1] + r.rows[1][1], 'inr']]]],
    cagr: (r, v) => [['Your money', `Same money at ${v.fd}%`], 1, 'More money', [['It became', [v.to, 'inr'], `Same money at ${v.fd}%`], ['Growth each year', main(r), [v.fd, 'pct']]]],
    'loan-limit': (r) => [['The bank may offer', 'Safer for you'], 0, '', [['Loan', main(r), 'A safer loan (30% of income)'], ['EMI each month', 'EMI for that loan', 'EMI for the safer loan']]],
    'self-employed': (r, v) => IN && v.how !== 'real' && [['Simple method', 'Real profit'], -1, 'Less tax', [['Tax for the year', main(r), 'Tax if you use your real profit'], ['Profit that is taxed', 'Profit that is taxed', [Math.max(0, v.earn - v.costs), 'inr']]]],
    'property-sale': (r) => [['Way 1', 'Way 2'], -1, 'Less tax', [['Tax to pay', r.rows[1]?.[0], r.rows[2]?.[0]], ['How it is taxed', ['Lower rate, on the full profit', 'x'], ['Higher rate, after price rise', 'x']]]],
    'education-loan': (r) => [['Pay nothing while you study', 'Pay the interest while you study'], -1, 'Costs less', [['Monthly EMI after your studies', main(r), 'EMI if you pay the interest while you study'], ['Total you repay', 'Total you repay', [r.rows[2][1] - r.rows[4][1], 'inr']]]],
    'student-loan': (r, v) => v.extra > 0 && [['Normal payments', 'Paying extra'], -1, 'Costs less', [['You repay in total', main(r), 'Total if you pay extra'], ['How it ends', 'Without paying extra', 'With the extra']]],
    lisa: (r, v) => [['Normal ISA', 'Lifetime ISA'], 1, 'More money', [['You could have', 'Same money in a normal ISA', main(r)], ['Government bonus', [0, 'inr'], 'Government bonus'], ['You put in', 'You put in', 'You put in']]],
    'premium-bonds': () => [['Premium Bonds, on average', 'Savings account'], 1, 'More money', [['You get in a year', 'Average winnings in a year', 'Savings account, in a year'], ['Is it certain?', ['No, it is luck', 'x'], ['Yes', 'x']]]],
  };
  // → { names, best: 0, 1 or -1, tag, rows: [[label, [value, format], [value, format]]], used: lines that need not be shown twice, more } or null
  function sides(t, r, v) {
    if (r.side) return r.side;
    const make = SIDE[t.of || t.id]; if (!make || r.err) return null;
    const got = make({ ...r, v }, v); if (!got) return null;
    const used = new Set(), cell = (x) => { if (Array.isArray(x)) return x; const row = r.rows.find((q) => q[0] === x); if (!row) return null; used.add(x); return [row[1], row[2]]; };
    const [names, way, tag, lines] = got, rows = lines.map(([l, a, b]) => [l, cell(a), cell(b)]).filter(([, a, b]) => a && b);
    if (!rows.length || rows[0][0] !== lines[0][0]) return null;
    const gap = (rows[0][2][0] - rows[0][1][0]) * way, tie = Math.abs(gap) < 1 || /^Both/.test(r.main[0]);
    return { names, best: !way || tie ? -1 : gap > 0 ? 1 : 0, tag, rows, used };
  }
  const show = ([x, f, n]) => (n ? `<small>${esc(n)}</small>` : '') + esc(F[f](x));
  // Two bars, drawn only when both numbers can be compared by length.
  const bars = ([a, b]) => { const top = Math.max(a[0], b[0]); return a[1] !== 'x' && a[1] === b[1] && a[0] >= 0 && b[0] >= 0 && top > 0 ? [a, b].map((x) => `<i class="meter" style="--w:${((x[0] / top) * 100).toFixed(1)}%"></i>`) : ['', '']; };
  function sheet(names, rows, best = -1, tag = '') {
    const line = bars([rows[0][1], rows[0][2]]), on = (i) => (best === i ? ' class="best"' : '');
    return `<table class="duo"><thead><tr><td></td>${names.map((n, i) => `<th scope="col"${on(i)}>${esc(n)}${best === i && tag ? ` <em>${esc(tag)}</em>` : ''}</th>`).join('')}</tr></thead><tbody>${rows.map(([l, a, b, sum], k) => `<tr${k === 0 ? ' class="lead1"' : sum ? ' class="tot"' : ''}><th scope="row">${esc(l)}</th><td${on(0)}>${show(a)}${k ? '' : line[0]}</td><td${on(1)}>${show(b)}${k ? '' : line[1]}</td></tr>`).join('')}</tbody></table>`;
  }
  // The table and the other lines of an answer, for the browser and for the prepared pages.
  function body(t, r, v) {
    const s = sides(t, r, v), rest = s ? r.rows.filter((x) => !s.used.has(x[0])) : r.rows;
    return `${s ? sheet(s.names, s.rows, s.best, s.tag) + (s.more || '') : ''}${rest.length ? `<dl>${rest.map(([a, b, k]) => `<div><dt>${esc(a)}</dt><dd>${esc(F[k](b))}</dd></div>`).join('')}</dl>` : ''}`;
  }

  /* ---------- two answers of the same tool ---------- */
  // Every line of both answers, with a dash where only one has it, and one sentence about the main number.
  function versus(a, b) {
    const same = a.main[0] === b.main[0], [l, x, f] = a.main, y = b.main[1], gap = y - x, num = same && f !== 'x' && b.main[2] === f;
    const rows = [[same ? l : 'Answer', [x, f, same ? '' : l], [y, b.main[2], same ? '' : b.main[0]]], ...a.rows.map(([n, v, k]) => { const q = b.rows.find((z) => z[0] === n); return [n, [v, k], q ? [q[1], q[2]] : ['–', 'x']]; }), ...b.rows.filter(([n]) => !a.rows.some((z) => z[0] === n)).map(([n, v, k]) => [n, ['–', 'x'], [v, k]])];
    const lead = num ? (F[f](Math.abs(gap)) === F[f](0) ? `${l}: both options give the same.` : `${l}: option B is ${gap > 0 ? 'higher' : 'lower'} by ${F[f](Math.abs(gap))}.`) : same && F[f](x) === F[f](y) ? `${l}: both options give the same.` : 'Here are both answers, side by side.';
    return { rows, lead };
  }
  // The main line of both answers in one graph. Where one option ends earlier, its line ends too.
  const LINE = { prepay: 1 };
  function lines(t, a, b, names) {
    const p = a.chart, q = b.chart, i = LINE[t.id] || 0; if (!p || !q || p.xl !== q.xl || p.series[i]?.n !== q.series[i]?.n) return null;
    const x = [...new Set([...p.x, ...q.x])].sort((m, n) => m - n);
    const fit = (c) => x.map((v) => { const j = c.x.findIndex((z) => z >= v); if (j < 0 || (!j && c.x[0] > v)) return null; const d = c.series[i].d; return c.x[j] === v ? d[j] : d[j - 1] + ((d[j] - d[j - 1]) * (v - c.x[j - 1])) / (c.x[j] - c.x[j - 1]); });
    return { x, xl: p.xl, xf: p.xf, title: p.series[i].n, series: [p, q].map((c, k) => ({ n: names[k], d: fit(c) })) };
  }

  /* ---------- “Compare two”: what is different in option B at the start ---------- */
  // Question to change, and how. Without an entry, the first amount is made a fifth bigger.
  const more = (n) => (x) => +x + n, less = (n) => (x) => Math.max(0.5, +x - n), by = (n) => (x) => +(+x * n).toPrecision(2), other = (x, f, to) => (to && to !== x ? to : Object.keys(f.opts).find((k) => k !== x));
  const set = (to) => (x, f) => other(x, f, to);
  const TRY = {
    sip: ['m', by(1.5)], ira: ['later', more(10)], 'step-up-sip': ['step', more(5)], lumpsum: ['n', more(5)], goal: ['n', more(3)], swp: ['w', by(0.8)], retirement: ['retire', more(3)], emi: ['n', less(5)], fd: ['r', more(0.5)], ppf: ['n', more(5)], 'income-tax': ['income', by(1.2)],
    salary: ['regime', set('old')], 'take-home': ['state', set('TX')], hra: ['rent', by(1.3)], loan: ['n', less(1)], mortgage: ['n', less(10)], 'loan-limit': ['n', more(5)], prepay: ['extra', by(2)], card: ['pay', by(1.5)], brokerage: ['seg', set('intraday')], 'capital-gains': ['term', set()],
    'debt-order': ['extra', by(2)], cagr: ['n', less(2)], recovery: ['rate', more(5)], 'position-size': ['risk', by(2)], 'fd-or-fund': ['mf', less(3)], inflation: ['inf', more(2)], 'simple-interest': ['n', more(3)], fire: ['invest', by(1.5)], 'goal-date': ['m', by(1.5)], 'rent-or-buy': ['years', more(8)], affordability: ['down', by(1.5)], 'post-office': ['s', set('mis')], 'option-payoff': ['k', by(1.05)],
  };
  function start(t, state) {
    const l = t.f[0]; if (l.cols && !TRY[t.id]) { const j = l.cols.findIndex(([k]) => k !== 'date'), x = state[l.k].map((q) => [...q]); x.at(-1)[j] = String(x.at(-1)[j] * 2); return { k: l.k, x }; }
    const [k, how] = TRY[t.of || t.id] || [], f = t.f.find((x) => x.k === k) || t.f.find((x) => !x.opts && !x.cols && !x.more && x.type !== 'date' && +state[x.k] > 0) || t.f.find((x) => x.opts);
    if (!f || f.cols) return null;
    let x = f.k === k ? how(state[f.k], f) : 0;
    if (f.k !== k) x = f.opts ? other(state[f.k], f) : by(f.max !== undefined && state[f.k] * 1.2 > f.max ? 0.75 : 1.2)(state[f.k]);
    if (!f.opts) { if (f.max !== undefined) x = Math.min(x, f.max); if (f.min !== undefined) x = Math.max(x, f.min); if (f.int || f.u === 'years') x = Math.max(1, Math.round(x)); }
    if (!f.opts && String(x) === String(state[f.k])) x = f.max === undefined || +x + 1 <= f.max ? +x + 1 : +x - 1; // a small whole number, such as the number of children
    return x === undefined || String(x) === String(state[f.k]) ? null : { k: f.k, x: String(x) };
  }

  /* ---------- short hints under questions that people often do not understand ---------- */
  const HINT = [
    [/^Expected yearly return/, IN ? 'Your own guess. Many people try 10% to 12% for share funds and 6% to 7% for safe savings.' : 'Your own guess. Many people try 5% to 7% for share funds and less for safe savings.'],
    [/^Fund return you expect/, 'Your own guess. Many people try 10% to 12% for share funds.'], [/^Return before retirement/, 'Growth of your savings while you still work. Your own guess.'], [/^Return after retirement/, 'Usually lower, because the money is kept safer.'],
    [/^Return you want/, 'The yearly return that would make this share worth buying for you.'], [/^(Inflation|Price rise per year|Prices rise every year by)$/, 'How much prices go up each year.'],
    [/^(Raise the amount|Raise it|You add more) every year by/, 'For example, when your pay goes up.'], [/^Raise the withdrawal/, 'To keep up with rising prices.'],
    [/^Your income tax slab/, 'The highest rate you pay on your income.'], [/^Basic pay, part of CTC/, 'Look at your salary slip. It is often 40% to 50%.'], [/^Your yearly CTC/, 'The full yearly pay in your offer letter, before any cuts.'],
    [/^Strike price/, 'The price fixed in the option.'], [/^Premium per share/, 'What the option costs for one share.'], [/^Lot size/, 'Shares in one lot. Your broker’s app shows it.'], [/^Implied volatility/, 'Shown as “IV” in the option chain.'], [/^Risk-free rate/, 'The yearly rate of a safe government bond.'],
    [/^Stop-loss price/, 'The price where you will sell to stop a bigger loss.'], [/^Earnings per share/, 'Yearly profit for one share. Finance sites show it as EPS.'], [/^Book value per share/, 'What the company owns after its debts, for one share.'], [/^Expense ratio/, 'The yearly fee. You find it on the fund’s page.'], [/^Flat interest rate/, 'The rate the seller tells you.'],
    [/^Free cash flow/, 'Cash left after running the business. See the cash flow statement.'], [/^Dividend yield/, 'Yearly dividend as a part of the share price.'], [/^Pension rate/, 'What an insurer pays each year on the money you give it.'], [/^Part used to buy a pension/, 'The rest is paid to you in cash.'], [/^Money you use each year after that/, 'Many people plan with 3% to 4%.'],
  ];
  const hint = (f) => f.help || HINT.find(([re]) => re.test(f.l))?.[1] || '';

  EE.pair = { versus, lines, SIDE, TRY, HINT, sides, sheet, body, start, hint, show };
})(window.EE);
