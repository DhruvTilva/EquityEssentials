/* What comes after an answer: “What if?”, working backwards from a wish, and the next tool with the numbers carried over.
   It only asks the calculators again with other numbers, so there is no second set of formulas here. No DOM access. */
(function (EE) {
  const { F, TOOLS, CO, form } = EE, IN = CO.id === 'in', row = (r, l) => r.rows.find((x) => x[0] === l)?.[1], n = (x) => +x || 0, byId = (id) => TOOLS.find((t) => t.id === id);
  // A round step near a part of an amount: 1, 2 or 5 with zeros.
  const step = (x, part = 0.1) => { const y = Math.max(x * part, 1), z = 10 ** Math.floor(Math.log10(y)); return ([1, 2, 5].find((k) => k * z >= y * 0.99) || 10) * z; };
  const str = (x) => String(+(+x).toFixed(2)), cash = (x) => F.inr(x), pc = (x) => `${F.num(x)}%`;

  /* ---------- What if? ---------- */
  // Each line: [words, the numbers that change]. A line that makes no sense for the typed numbers returns nothing.
  const more = (k, words, part) => (s) => { const x = step(n(s[k]), part); return [`${cash(x)} ${words}`, { [k]: str(n(s[k]) + x) }]; };
  const up = (k, by, words) => (s) => (n(s[k]) + by > 0 ? [words, { [k]: str(n(s[k]) + by) }] : null), low = (k, by, words) => (s) => (n(s[k]) > by ? [words, { [k]: str(n(s[k]) - by) }] : null);
  const rise = (k, share, words) => (s) => [words, { [k]: str(Math.round(n(s[k]) * share)) }];
  const EXTRA = (words) => (s) => { const x = n(s.x) || 0, by = step(n(s.price ?? s.p), 0.0005); return [`${cash(by)} ${words}`, { x: str(x + by) }]; };
  const IF = {
    salary: [rise('ctc', 1.1, 'Your CTC goes up by 10%'), (s) => [`You choose the ${s.regime === 'new' ? 'old' : 'new'} tax regime`, { regime: s.regime === 'new' ? 'old' : 'new' }], (s) => (s.pf === 'full' ? ['PF is cut only up to the legal limit', { pf: 'limit' }] : null)],
    'take-home': [rise('salary', 1.1, 'Your pay goes up by 10%'), (s) => (s.give !== undefined ? [`You put ${pc(5)} more into your ${CO.id === 'us' ? '401(k)' : 'plan at work'}`, { give: str(n(s.give) + 5) }] : s.pension !== undefined ? [`You put ${pc(5)} more into your pension`, { pension: str(n(s.pension) + 5) }] : null)],
    sip: [more('m', 'more every month', 0.2), up('n', 5, 'You keep going 5 years longer'), low('r', 3, 'It grows 3% a year less'), (s) => (n(s.step) < 10 ? ['You raise the amount 10% every year', { step: '10' }] : null)],
    'step-up-sip': [more('m', 'more every month', 0.2), up('n', 5, 'You keep going 5 years longer'), low('r', 3, 'It grows 3% a year less')],
    goal: [low('r', 3, 'Your money grows 3% a year less'), up('n', 3, 'You wait 3 years longer'), up('inf', 2, 'Prices rise 2% a year faster')],
    'goal-date': [more('m', 'more every month', 0.2), (s) => (n(s.step) < 10 ? ['You raise the amount 10% every year', { step: '10' }] : null), low('r', 3, 'Your money grows 3% a year less')],
    lumpsum: [up('n', 5, 'You leave it 5 years longer'), low('r', 3, 'It grows 3% a year less')],
    emi: [up('r', 1, 'The interest rate is 1% higher'), low('n', 5, 'You repay 5 years sooner'), rise('p', 0.9, 'You borrow 10% less')],
    loan: [up('r', 1, 'The interest rate is 1% higher'), low('n', 1, 'You repay 1 year sooner'), rise('p', 0.9, 'You borrow 10% less')],
    mortgage: [up('r', 1, 'The interest rate is 1% higher'), low('n', 5, 'You repay 5 years sooner'), EXTRA('extra every month')],
    prepay: [more('extra', 'more every month', 0.5), up('r', 1, 'The interest rate is 1% higher')],
    card: [more('pay', 'more every month', 0.3), (s) => (n(s.rate) > 6 ? [`You move it to ${pc(Math.round(n(s.rate) / 2))} interest`, { rate: str(Math.round(n(s.rate) / 2)) }] : null)],
    'debt-order': [(s) => { const x = n(s.extra) || step(s.debts.reduce((a, r) => a + n(r[2]), 0), 0.2); return [`${cash(x)} more every month`, { extra: str(n(s.extra) + x) }]; }, (s) => (n(s.extra) > 0 ? ['You pay nothing extra', { extra: '0' }] : null)],
    retirement: [up('retire', 3, 'You retire 3 years later'), low('retire', 3, 'You retire 3 years sooner'), up('inflation', 1, 'Prices rise 1% a year faster'), low('pre', 2, 'Your money grows 2% a year less')],
    fire: [more('invest', 'more invested every month', 0.2), rise('expense', 0.9, 'You spend 10% less'), low('r', 2, 'Your money grows 2% a year less')],
    swp: [rise('w', 0.9, 'You take out 10% less'), low('r', 2, 'Your money grows 2% a year less')],
    inflation: [up('inf', 2, 'Prices rise 2% a year faster'), up('n', 5, 'You look 5 years further')],
    affordability: [more('down', IN || CO.id === 'us' || CO.id === 'ca' ? 'more for the down payment' : 'more for the deposit', 0.3), up('rate', 1, 'The interest rate is 1% higher'), (s) => (n(s.debts) > 0 ? ['You clear your other debts first', { debts: '0' }] : null)],
    'loan-limit': [up('r', 1, 'The interest rate is 1% higher'), (s) => (n(s.other) > 0 ? ['You clear your other EMIs first', { other: '0' }] : null), low('n', 5, 'You repay 5 years sooner')],
    'rent-or-buy': [up('years', 5, 'You stay 5 years longer'), low('grow', 2, 'Home prices grow 2% a year less'), rise('rent', 1.1, 'The rent is 10% higher')],
    'pay-or-invest': [low('earn', 3, 'Your investment earns 3% a year less'), up('rate', 1, 'The loan rate is 1% higher')],
    'fd-or-fund': [low('mf', 3, 'The fund earns 3% a year less'), up('n', 3, 'You wait 3 years longer')],
    payday: [(s) => { const d = Date.parse(s.payday + 'T00:00Z'); return d ? ['Your pay comes 3 days late', { payday: new Date(d + 3 * 864e5).toISOString().slice(0, 10) }] : null; }, (s) => (n(s.bills) > 0 ? ['Your bills are 20% higher', { bills: str(Math.round(n(s.bills) * 1.2)) }] : null), (s) => (n(s.buy) > 0 ? ['You find it for half the price', { buy: str(Math.round(n(s.buy) / 2)) }] : null)],
    'car-cost': [up('keep', 3, 'You keep it 3 years longer'), rise('price', 0.8, 'You buy a car that costs 20% less'), rise('dist', 0.7, 'You drive 30% less')],
  };
  // A second line that matters as much as the answer.
  const ALSO = { emi: 'Total interest', loan: 'Total interest', mortgage: 'Total interest', prepay: 'Interest with extra', card: 'Interest you pay', 'debt-order': 'Interest, highest rate first', retirement: 'Invest every month from now' };
  const LASTS = new Set(['swp']); // here more time is good, so “sooner” would be the wrong word
  const span = (m) => { const y = Math.floor(m / 12), r = m % 12, s = (k, w) => (k ? `${k} ${w}${k > 1 ? 's' : ''}` : ''); return [s(y, 'year'), s(r, 'month')].filter(Boolean).join(' '); };
  const gap = (a, b, f, name) => { const d = b - a; if (!Number.isFinite(d)) return ''; return Math.abs(d) < 0.5 ? '' : `${name ? name + ': ' : ''}${F[f](Math.abs(d))} ${d > 0 ? 'more' : 'less'}`; };
  // → [{ say, put, main, note }] for the numbers in the boxes, or [] when the answer itself has a problem.
  function whatIf(t, state) {
    const list = IF[t.of || t.id], base = list && form.solve(t, state); if (!base?.r) return [];
    const was = base.r, also = ALSO[t.of || t.id];
    return list.map((make) => make(state)).filter(Boolean).map(([say, put]) => {
      const got = form.solve(t, { ...state, ...put }); if (!got.r) return null;
      const r = got.r, [l, x, f] = r.main, same = l === was.main[0], notes = [];
      if (Number.isFinite(r.n) && Number.isFinite(was.n)) { const d = r.n - was.n; if (d) notes.push(`${span(Math.abs(d))} ${(LASTS.has(t.id) ? ['longer', 'less'] : ['later', 'sooner'])[d > 0 ? 0 : 1]}`); }
      else if (same && f !== 'x') notes.push(gap(was.main[1], x, f));
      if (also) notes.push(gap(row(was, also), row(r, also), 'inr', also));
      return { say, put, main: (same && !(r.tone < 0)) || f === 'x' ? F[f](x) : `${l} ${F[f](x)}`, note: notes.filter(Boolean).join(' · ') };
    }).filter((w) => w && (w.note || w.main !== F[was.main[2]](was.main[1]))); // a change that changes nothing says nothing
  }

  /* ---------- working backwards ---------- */
  // ask: the wish, k: the box to find, get: what the answer gives, want: 'min' finds the smallest number that is enough, 'max' the largest that still fits.
  const pay = (k, need) => ({ ask: IN ? 'Money you want in hand every month' : 'Money you want to keep every month', k, want: 'min', get: (r) => (IN ? r.main[1] : row(r, 'Take-home pay each year') / 12), wish: (r, g) => Math.ceil((g * 1.2) / step(g, 0.01)) * step(g, 0.01), say: need, title: 'What pay do I need?' });
  const borrow = (say, k = 'p') => ({ ask: 'You can pay this much every month', k, want: 'max', get: (r) => r.main[1], wish: (r, g) => Math.round(g / step(g, 0.01)) * step(g, 0.01), say, title: 'What can I borrow for my budget?' });
  const by = (k, say, title) => ({ ask: 'Be clear by', k, want: 'min', months: true, get: (r) => -r.n, say, title, wish: () => 12 });
  const BACK = {
    salary: pay('ctc', 'You need a yearly CTC of about'), 'take-home': pay('salary', 'You need yearly pay of about'),
    sip: { ask: 'Amount you want at the end', k: 'm', want: 'min', get: (r) => r.main[1], wish: (r, g) => step(g, 1), say: 'Invest this much every month, about', title: 'How much must I invest to reach an amount?' },
    lumpsum: { ask: 'Amount you want at the end', k: 'p', want: 'min', get: (r) => r.main[1], wish: (r, g) => step(g, 1), say: 'Put in this much now, about', title: 'How much must I put in to reach an amount?' },
    emi: borrow('You can borrow about'), loan: borrow('You can borrow about'),
    mortgage: { ...borrow('', 'price'), say: (s) => (s.kind === 'loan' ? 'You can borrow about' : 'You can buy a home for about'), title: 'What home fits my monthly budget?', lo: (s) => (s.kind === 'loan' ? 0 : n(s.down)) },
    'car-cost': { ...borrow('You can buy a car for about', 'price'), ask: 'You can spend this much a month on a car, with everything', title: 'What car fits my monthly budget?', lo: (s) => n(s.down) },
    card: by('pay', 'Pay this much every month, about', 'What payment clears it by a date?'), 'debt-order': by('extra', 'Pay this much extra every month, about', 'What extra payment clears everything by a date?'),
    fire: { ask: 'Age when you want to stop working', whole: true, k: 'invest', want: 'min', get: (r, s) => -(n(s.age) + r.n / 12), sign: -1, wish: (r, g, s) => Math.max(n(s.age) + 1, Math.ceil(n(s.age) + r.n / 12) - 5), say: 'Invest this much every month, about', title: 'What must I invest to stop at a chosen age?' },
    swp: { ask: 'Years you want the money to last', whole: true, k: 'w', want: 'max', put: (x) => ({ n: String(x) }), ok: (r) => row(r, 'Balance at the end') > 0, wish: (r, g, s) => n(s.n), say: 'Take out this much every month, about', title: 'How much can I take out safely?' },
  };
  // With two offers, the wish is a better deal, and the answer is what to ask for.
  BACK['job-offer'] = { ask: 'Offer B should be better by, per year', k: 'bPay', want: 'min', get: (r) => r.gap, wish: (r, g, s) => step(n(s.aPay), 0.05), say: `Ask for ${IN ? 'a yearly CTC' : 'yearly pay'} of about`, title: 'What pay should I ask for in offer B?' };
  const spec = (t) => BACK[t.of || t.id];
  const value = (t, state, k, x, B) => { const s = { ...state, [k]: String(x), ...(B.set || {}) }, a = form.solve(t, s); return a.r ? { r: a.r, s } : null; };
  // The wish to start with, for the numbers in the boxes.
  function wish(t, state) { const B = spec(t), a = B && form.solve(t, state); return a?.r ? B.wish(a.r, B.get ? B.get(a.r, state) : 0, state) : null; }
  // → { x, say, put } or { err }
  function backwards(t, state, goal) {
    const B = spec(t); if (!B) return null; goal = +goal;
    if (!(goal > 0)) return { err: 'Enter a number that is more than zero.' }; if (B.whole && goal % 1) return { err: 'Enter a whole number.' };
    if (B.k === 'invest' && goal <= n(state.age)) return { err: 'Choose an age that is above your age now.' };
    const aim = B.months ? -goal : (B.sign || 1) * goal, s0 = { ...state, ...(B.put ? B.put(goal) : {}) }, min = B.want === 'min';
    // A payment that never clears a debt gives no answer. It counts as “not enough”.
    const fits = (x) => { const v = value(t, s0, B.k, x, B); if (B.ok) return v ? B.ok(v.r) : false; if (!v) return false; const g = B.get(v.r, v.s); return min ? g >= aim - 1e-6 : g <= aim + 1e-6; };
    const lo0 = B.lo ? B.lo(state) : 0; let lo = lo0, hi = Math.max(lo * 2, 100);
    if (min) {
      if (fits(0)) return { x: 0, none: true, put: null };
      while (!fits(hi)) { lo = hi; hi *= 2; if (hi > 1e12) return { err: 'No amount gets you there with these numbers. Give it more time, or change the other boxes.' }; }
      for (let i = 0; i < 50 && hi - lo > hi * 1e-7; i++) { const m = (lo + hi) / 2; if (fits(m)) hi = m; else lo = m; }
    } else {
      if (!fits(Math.max(lo * 1.0001, lo + 1))) return { err: B.ok ? 'These numbers do not work together. Check the other boxes.' : 'This is less than the other costs in your boxes. Try a bigger amount.' };
      while (fits(hi)) { lo = hi; hi *= 2; if (hi > 1e12) return { err: 'These numbers do not work together. Check the other boxes.' }; }
      for (let i = 0; i < 50 && hi - lo > hi * 1e-7; i++) { const m = (lo + hi) / 2; if (fits(m)) lo = m; else hi = m; }
    }
    // A round number on the safe side, so the wish still comes true.
    const x0 = min ? hi : lo, z = 10 ** Math.max(0, Math.floor(Math.log10(x0)) - 3), y = (min ? Math.ceil(x0 / z) : Math.floor(x0 / z)) * z, x = y > lo0 && fits(y) ? y : min ? Math.ceil(x0) : Math.floor(x0);
    return { x, say: typeof B.say === 'function' ? B.say(state) : B.say, put: { ...(B.put ? B.put(goal) : {}), [B.k]: String(x) } };
  }

  /* ---------- the next tool ---------- */
  const r0 = (x) => String(Math.round(x)), years = (s) => str(n(s.n) + n(s.mo) / 12);
  // [tool, words, numbers to carry]. Only numbers that mean the same thing in both tools are carried.
  const SLIP = (s, t) => ['payslip', 'My payslip says something else. Find out why', { ...s, ...(t.code ? { state: t.code } : {}), ...EE.payslip?.blank }];
  const STEP = {
    // The old and the new pay side by side, after tax.
    'pay-rise': (s, r) => { const k = IN ? 'ctc' : 'salary'; return [[IN ? 'salary' : 'take-home', 'See how much of the rise reaches your bank', { [k]: s.pay }, { [k]: r0(r.main[1]) }]]; },
    salary: (s, r) => [['budget', 'Plan your month with this pay', { pay: r0(r.main[1]) }]], 'take-home': (s, r) => [['budget', 'Plan your month with this pay', { pay: r0(row(r, 'Take-home pay each year') / 12) }]],
    budget: (s, r) => { const need = ['home', 'bills', 'food', 'move', 'must'].reduce((a, k) => a + n(s[k]), 0), left = r.main[1]; return [need > 0 && ['emergency', 'Build an emergency fund first', { need: r0(need), ...(left > 0 ? { m: r0(left) } : {}) }], left > 0 && ['sip', 'See what you get if you invest what is left', { m: r0(left) }]]; },
    emergency: (s) => [n(s.m) > 0 && ['goal-date', 'Next, save the same amount for a goal', { m: s.m }]],
    'goal-date': (s) => [n(s.m) > 0 && ['delay', 'See what waiting would cost you', { m: s.m }]],
    affordability: (s, r) => [['mortgage', 'See the monthly cost of this home', { kind: 'price', price: r0(r.main[1]), down: s.down, r: s.rate, n: s.years }], ['rent-or-buy', 'Check if renting is better', { price: r0(r.main[1]), down: s.down, rate: s.rate }]],
    mortgage: (s, r) => [['pay-or-invest', 'Have extra money? Pay the loan or invest', { left: r0(row(r, 'You borrow')), rate: s.r, years: s.n }], s.kind !== 'loan' && ['rent-or-buy', 'Check if renting is better', { price: s.price, down: s.down, rate: s.r }]],
    'loan-limit': (s, r) => [['emi', 'See the EMI for this loan', { p: r0(r.main[1]), r: s.r, n: s.n }], ['prepay', 'See how to finish it sooner', { p: r0(r.main[1]), r: s.r, n: s.n }]],
    emi: (s) => [['prepay', 'See how paying extra helps', { p: s.p, r: s.r, n: years(s) }]], prepay: (s) => [n(s.extra) > 0 && ['pay-or-invest', 'Or would investing be better?', { left: s.p, rate: s.r, years: s.n, extra: s.extra }]],
    card: (s) => [['debt-order', 'Add your other debts and plan them together', { debts: [[s.bal, s.rate, s.pay]] }], ['emergency', 'Once it is clear, save the same amount', { m: s.pay }]],
    'debt-order': (s, r) => [['emergency', 'Once you are free, save the same amount', { m: r0(row(r, 'You pay each month in total')) }]],
    retirement: (s, r) => [row(r, 'Invest every month from now') > 0 && ['sip', 'See this monthly amount grow', { m: r0(row(r, 'Invest every month from now')), r: s.pre, n: str(n(s.retire) - n(s.age)) }]],
  };
  // → [{ id, say, put }] with numbers that the next tool accepts.
  function steps(t, state, r) {
    return [...(STEP[t.of || t.id]?.(state, r) || []), ...(['salary', 'take-home'].includes(t.of || t.id) ? [SLIP(state, t)] : [])].filter(Boolean).map(([id, say, put, putB]) => {
      const to = byId(id); if (!to) return null; const ok = Object.fromEntries(Object.entries(put).filter(([k, x]) => to.f.some((f) => f.k === k) && x !== undefined && (x !== '' || id === 'payslip')));
      return Object.keys(ok).length && !form.parse(to, { ...form.defaults(to), ...ok }).err ? { id, say, put: ok, ...(putB ? { putB } : {}) } : null;
    }).filter(Boolean);
  }
  EE.next = { whatIf, backwards, wish, steps, spec, step, IF, BACK };
})(window.EE);
