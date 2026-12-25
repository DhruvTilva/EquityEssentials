/* “Can I afford this before payday?” Every country has it. The maths comes first and has no DOM access, so tests/payday.test.js can check it.
   To take this tool out: remove this file, its script line in the five country pages, and run tools/stamp.py. */
(function () {
  /* ---------- the maths: whole cents (or paise) and whole days ---------- */
  const DAY = 864e5, num = (iso) => Math.round(Date.parse(iso + 'T00:00Z') / DAY), iso = (n) => new Date(n * DAY).toISOString().slice(0, 10), c100 = (x) => Math.round(x * 100);
  // Today by the clock of this device, not by London time.
  const today = (d = new Date()) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
  // cash and keep in cents. bills, ins: [{ day, amt }], where day 0 is today. n: days from today to the day before payday.
  // low[d] is the smallest balance on day d: money that goes out counts before money that comes in on the same day.
  function flow({ cash, bills, ins, n, buy = 0, on = 0 }) {
    const low = []; let bal = cash;
    for (let d = 0; d < n; d++) { for (const b of bills) if (b.day === d) bal -= b.amt; if (buy && d === on) bal -= buy; low.push(bal); for (const i of ins) if (i.day === d) bal += i.amt; }
    return { low, end: bal };
  }
  const tight = (low, keep, from = 0) => { let at = from; for (let d = from; d < low.length; d++) if (low[d] < low[at]) at = d; return { at, free: low[at] - keep }; };
  // The same amount every day, starting today, that never takes the money under `keep`. Rounded down.
  const daily = (low, keep) => Math.max(0, Math.floor(Math.min(...low.map((x, d) => (x - keep) / (d + 1)))));
  function plan(q) {
    const { keep, buy, n } = q, none = flow({ ...q, buy: 0 }), most = tight(none.low, keep), now = flow(q), t = tight(now.low, keep);
    let wait = -1; if (buy && t.free < 0) for (let d = 1; d < n && wait < 0; d++) if (tight(none.low, keep, d).free >= buy) wait = d;
    // Waiting only helps if the plan without the purchase is fine too.
    if (wait > 0 && most.free < 0) wait = -1;
    return { none, now, t, base: most, most: Math.max(0, most.free), each: daily(now.low, keep), eachNone: daily(none.low, keep), wait, eachWait: wait > 0 ? daily(flow({ ...q, on: wait }).low, keep) : 0 };
  }
  if (typeof module !== 'undefined') module.exports = { flow, plan, daily, tight, num, iso, today };
  if (typeof window === 'undefined' || !window.EE) return;

  /* ---------- the tool ---------- */
  const EE = window.EE, { CO, F, add, H } = EE, { money, pick } = H, c = CO.id, IN = c === 'in', only = (x) => x[c], esc = (s) => String(s).replace(/[&<>"]/g, (x) => `&#${x.charCodeAt(0)};`);
  const EX = only({ in: [12000, 7000, 2000, 1200], us: [900, 520, 100, 80], uk: [600, 340, 60, 60], ca: [850, 480, 100, 80], au: [1100, 640, 120, 90] }), PAYDAY = c === 'us' || c === 'ca' ? 'paycheck' : 'pay';
  const say2 = (x) => (x % 100 ? F.inr2(x / 100) : F.inr(x / 100)), when = (d0, d) => (d === 0 ? 'today' : d === 1 ? 'tomorrow' : new Date((d0 + d) * DAY).toLocaleDateString(CO.loc, { weekday: 'long', day: 'numeric', month: 'long', timeZone: 'UTC' }));
  const after = (days) => iso(num(today()) + days), date = (k, l, get, o = {}) => ({ k, l, type: 'date', get d() { return get(); }, ...o });
  const many = (n) => (n === 1 ? '1 day' : `${n} days`), GAP = { 7: 7, 14: 14, 15: 15, 30: 30 };
  function run(v) {
    const d0 = num(v.now || today()), n = num(v.payday) - d0, late = v.on && num(v.on) < d0 && !v.now;
    if (late) return { err: `This balance is from ${new Date(num(v.on) * DAY).toLocaleDateString(CO.loc, { day: 'numeric', month: 'long', timeZone: 'UTC' })}. Type the money you have today, and remove the bills you have paid.`, fix: ['It is still the same', { on: today() }] };
    if (n < 0) return { err: 'That payday has passed. Choose your next one, and check the money you have today.' };
    if (n === 0) return { err: 'Payday is today. When the money is there, type your new balance and the payday after this one.' };
    if (n > 62) return { err: 'Choose a payday in the next two months. For a longer plan, use the budget planner.' };
    const day = (r) => num(r.date) - d0, list = v.list || [], coming = v.coming || [];
    if (coming.some((r) => day(r) < 0)) return { err: 'Some money coming in has a date that has passed. If it has arrived, it is part of the money you have now, so remove that line.' };
    // A bill with a past date is still to pay, so it counts today. A bill without a date counts today too, to be safe.
    const bills = [...(v.bills ? [{ day: 0, amt: c100(v.bills) }] : []), ...list.map((r) => ({ day: Math.max(0, day(r)), amt: c100(r.amt) }))].filter((b) => b.day < n), ins = coming.map((r) => ({ day: day(r), amt: c100(r.amt) })).filter((b) => b.day < n);
    const skipped = list.filter((r) => day(r) >= n).length + coming.filter((r) => day(r) >= n).length;
    const q = { cash: c100(v.cash), keep: c100(v.keep), buy: c100(v.buy), bills, ins, n }, p = plan(q), low = p.t.free + q.keep, under = p.t.free < 0, zero = low < 0, short = zero ? -low : -p.t.free;
    const on = when(d0, p.t.at), cause = bills.filter((b) => b.day === p.t.at).reduce((a, b) => a + b.amt, 0), why = p.t.at > 0 && cause ? `, when ${say2(cause)} goes out` : '', fine = p.base.free >= 0;
    // After payday the plan starts again: the new pay, less the bills until the next one, and the same protected money.
    const next = v.pay ? c100(v.pay) - c100(v.later || 0) : null, len = GAP[v.gap] || 30, fits = next !== null && q.buy && next >= q.buy, payOn = new Date((d0 + n) * DAY).toLocaleDateString(CO.loc, { weekday: 'long', day: 'numeric', month: 'long', timeZone: 'UTC' });
    const choice = (name, res, note, set) => `<tr><th scope="row">${name}</th><td>${res}</td><td>${note}${set ? ` <button class="b" type="button" data-set="${esc(JSON.stringify(set))}">Try this</button>` : ''}</td></tr>`;
    const lines = [];
    if (q.buy) {
      lines.push(choice('Buy it today', under ? `${say2(short)} ${zero ? 'short' : 'too much'}` : `${say2(p.each)} a day`, under ? (zero ? 'Your money would run out' : 'It uses money you wanted to keep') : `for everything else, for ${many(n)}`));
      if (under) lines.push(p.wait > 0 ? choice('Wait', `${say2(p.eachWait)} a day`, `Buy it ${when(d0, p.wait)}, after more money comes in`) : fits ? choice('Wait for payday', `${say2(Math.floor((next - q.buy) / len))} a day after it`, `Buy it on ${payOn}. This starts from your next pay only`) : next !== null ? choice('Wait for payday', 'Still too much', 'Your next pay, less its bills, does not cover it') : choice('Wait for payday', 'Not known yet', 'Add your next pay under “Exact dates, and after payday” to see'));
      else lines.push(choice('Do not buy it', `${say2(p.eachNone)} a day`, `${say2(p.eachNone - p.each)} a day more to spend`));
      const cut = Math.floor(p.most / 100); if (under || p.most > q.buy) lines.push(choice(under ? 'Try a lower price' : 'The most you could pay today', p.most >= 100 || p.most > 0 ? `Up to ${say2(p.most)}` : 'Nothing today', p.most > 0 ? 'but then nothing is left for other days' : 'Your bills already use it all', under && cut > 0 ? { buy: String(cut) } : null));
    }
    const html = lines.length ? `<h2 class="line">Your choices</h2><div class="scroll"><table class="pick"><thead class="sr"><tr><th>Choice</th><th>What you get</th><th>What it means</th></tr></thead><tbody>${lines.join('')}</tbody></table></div>` : '';
    const ends = bills.reduce((a, b) => a + b.amt, 0), xs = [...Array(n)].map((_, d) => d), series = [{ n: q.buy ? 'If you buy it today' : 'Your money', d: p.now.low.map((x) => x / 100) }, ...(q.buy ? [{ n: 'If you do not', d: p.none.low.map((x) => x / 100) }] : [])];
    const tail = `${skipped ? ' Dates on or after payday are not counted here.' : ''}`;
    const text = under
      ? (zero ? `You would be ${say2(short)} short ${on}${why}. ` : `You stay above zero, but ${on} you would use ${say2(short)} of the money you wanted to keep${why}. `) + (!fine ? 'Your bills are more than the money you have, even without buying anything. Ask the company for a later date before you borrow.' : 'Without this purchase, your bills are covered.')
      : `${q.buy ? 'You can buy it today. ' : ''}After your bills${q.keep ? ' and the money you keep' : ''}, ${say2(p.t.free)} is left for food, travel and everything else until ${when(d0, n)}.${p.each === 0 ? ' That leaves nothing for the days before payday.' : ''}`;
    return {
      free: p.t.free / 100, each: p.each / 100, most: p.most / 100, wait: p.wait, lowAt: p.t.at,
      main: under ? [zero ? 'You would be short by' : 'Money you wanted to keep, used', short / 100, short % 100 ? 'inr2' : 'inr'] : [q.buy ? 'After buying it, you have each day' : 'You can spend each day', p.each / 100, p.each % 100 ? 'inr2' : 'inr'], ...(under ? { tone: -1 } : {}),
      rows: [['Days until payday', n, 'num'], ['Bills before payday', ends / 100, 'inr'], ...(ins.length ? [['Money coming in before payday', ins.reduce((a, b) => a + b.amt, 0) / 100, 'inr']] : []), ['The most you could spend today, once', p.most / 100, 'inr2'], [`Lowest your money gets, ${on}`, low / 100, 'inr2']],
      say: text + tail, html,
      ...(n > 1 ? { chart: { x: xs, xl: 'Day', xf: 'day', series } } : {}),
    };
  }
  // The chart's days are written as dates.
  F.day = (d) => (d === 0 ? 'Today' : new Date((num(today()) + d) * DAY).toLocaleDateString(CO.loc, { day: 'numeric', month: 'short', timeZone: 'UTC' }));
  const cols = [['date', 'Date'], ['amt', 'Amount']], L = 'After payday (optional)';
  const tool = {
    id: 'payday', cat: 'daily', name: 'Money until payday', d: 'See what is safe to spend, and what happens if you wait.', q: 'Can I afford this before payday?',
    icon: '<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/><path d="M8.500 15.500l2.500 2.500 4.500-4.500"/>',
    f: [
      money('cash', 'Money you can use now', EX[0], { neg: true, zero: true, help: 'What your bank app shows today. Do not add a credit card or an overdraft.' }), date('payday', 'Next payday', () => after(10), { help: 'The day the money really arrives. Change it if your payday falls on a weekend or a holiday.' }),
      money('bills', 'Bills still to pay before then', EX[1], { zero: true, help: 'Only what has not left your account yet.' }), money('buy', 'What you want to buy', EX[3], { opt: true, zero: true, help: 'Leave it empty to see what you can spend each day.' }), money('keep', 'Money you do not want to touch', EX[2], { opt: true, zero: true, help: 'A small safety amount for surprises.' }),
      { k: 'list', l: 'Bills with a date', cols, d: [['', '']], opt: true, paid: true, help: 'With a date, we can find a bad day in the middle. Do not add the same bill above too.' }, { k: 'coming', l: 'Money that will surely come before payday', cols, d: [['', '']], opt: true, help: 'Such as a refund. Leave out anything you are not sure of.' },
      money('pay', `Your next ${PAYDAY}`, '', { opt: true, zero: true, help: 'Only needed to see if you can buy it after payday.' }), money('later', 'Bills between that payday and the next one', '', { opt: true, zero: true }), pick('gap', 'You are paid', { 30: 'Every month', 15: 'Twice a month', 14: IN || c === 'us' || c === 'ca' ? 'Every 2 weeks' : 'Every fortnight', 7: 'Every week' }, { d: only({ in: '30', us: '14', uk: '30', ca: '14', au: '14' }) }),
      { ...date('on', 'Balance checked on', () => today()), hide: true },
    ],
    wipe: () => ({ cash: '', bills: '', buy: '', keep: '', list: [['', '']], coming: [['', '']], pay: '', later: '' }), stamp: { cash: 'on' }, remindOn: ['payday', 'Remind me on payday'], blankPicture: true, moreOpen: false, moreName: 'Exact dates, and after payday', run,
    about: 'Type the money you have now, the bills still to pay and your next payday. You see what is safe to spend each day, and what changes if you buy something today, wait or choose a lower price.',
    how: 'Money now, less unpaid bills, less the money you want to keep. We check the lowest point of every day, not only the end, and count money going out before money coming in. The daily amount is rounded down.',
    watch: 'It only knows what you type. A bill you forget, or pay that comes late, changes the answer. Money left for each day still has to cover food and travel. We do not suggest borrowing to fill a gap: ask the company for a later date first.',
    rel: ['budget', 'emergency', 'card'],
    // The answer depends on today’s date, so the prepared page shows this fixed example instead.
    sample: () => { const [cash, bills, keep, buy] = EX, left = cash - bills - keep, m = (x) => F.inr(x); return `<div><span class="soft">After buying it, you have each day</span><div class="big">${m((left - buy) / 10)}</div><p class="say">Example: you have ${m(cash)}, bills of ${m(bills)}, and you want to keep ${m(keep)}. Payday is in 10 days, so ${m(left)} is free, or ${m(left / 10)} a day. If you spend ${m(buy)} today, ${m((left - buy) / 10)} a day is left. The most you could spend today is ${m(left)}.</p></div>`; },
  };
  add([tool], { payday: ['list', 'coming', 'pay', 'later', 'gap'] });
  EE.payday = { run, today, plan, after };
  (EE.lead ||= []).push(['budget', 'payday'], [IN ? 'salary' : 'take-home', 'payday']);
})();
