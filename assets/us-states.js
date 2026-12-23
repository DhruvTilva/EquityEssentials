/* A paycheck page for every US state, such as us/take-home/texas/. Everything on it is worked out from the state's own tax rules
   in more-calc.js, so a changed rate changes the page too. */
(function () {
  const E = window.EE, V = E.V, { F, TOOLS } = E, M = window.More, R = window.World.WORLD.us, main = TOOLS.find((t) => t.id === 'take-home'), esc = V.esc;
  // Official tax office (from the IRS list of state websites), and the states next to it.
  const S = {
    AL: ['www.revenue.alabama.gov/', 'FL GA MS TN'], AK: ['tax.alaska.gov/', 'WA HI OR'], AZ: ['azdor.gov/', 'CA CO NV NM UT'], AR: ['www.dfa.arkansas.gov/', 'LA MS MO OK TN TX'], CA: ['www.ftb.ca.gov/', 'AZ NV OR WA TX'], CO: ['cdor.colorado.gov/', 'AZ KS NE NM OK UT WY'], CT: ['portal.ct.gov/drs', 'MA NY RI NJ'], DE: ['revenue.delaware.gov/', 'MD NJ PA'], DC: ['otr.cfo.dc.gov/', 'MD VA WV PA'], FL: ['floridarevenue.com/', 'AL GA NC TX'], GA: ['dor.georgia.gov/', 'AL FL NC SC TN'], HI: ['tax.hawaii.gov/', 'CA WA AK NV'], ID: ['tax.idaho.gov/', 'MT NV OR UT WA WY'],
    IL: ['tax.illinois.gov/', 'IN IA KY MO WI'], IN: ['www.in.gov/dor/', 'IL KY MI OH'], IA: ['revenue.iowa.gov/', 'IL MN MO NE SD WI'], KS: ['www.ksrevenue.gov/', 'CO MO NE OK'], KY: ['revenue.ky.gov/', 'IL IN MO OH TN VA WV'], LA: ['revenue.louisiana.gov/', 'AR MS TX'], ME: ['www.maine.gov/revenue/', 'NH MA VT'], MD: ['www.marylandtaxes.gov/', 'DE DC PA VA WV'], MA: ['www.mass.gov/orgs/massachusetts-department-of-revenue', 'CT NH NY RI VT'], MI: ['www.michigan.gov/taxes', 'IN OH WI'], MN: ['www.revenue.state.mn.us/', 'IA ND SD WI'], MS: ['www.dor.ms.gov/', 'AL AR LA TN'], MO: ['dor.mo.gov/', 'AR IL IA KS KY NE OK TN'],
    MT: ['mtrevenue.gov/', 'ID ND SD WY'], NE: ['revenue.nebraska.gov/', 'CO IA KS MO SD WY'], NV: ['tax.nv.gov/', 'AZ CA ID OR UT'], NH: ['www.revenue.nh.gov/', 'ME MA VT'], NJ: ['www.nj.gov/treasury/taxation/', 'DE NY PA CT'], NM: ['www.tax.newmexico.gov/', 'AZ CO OK TX UT'], NY: ['www.tax.ny.gov/', 'CT MA NJ PA VT'], NC: ['www.ncdor.gov/', 'GA SC TN VA'], ND: ['www.tax.nd.gov/', 'MN MT SD'], OH: ['tax.ohio.gov/', 'IN KY MI PA WV'], OK: ['oklahoma.gov/tax.html', 'AR CO KS MO NM TX'], OR: ['www.oregon.gov/dor/', 'CA ID NV WA'], PA: ['www.pa.gov/agencies/revenue', 'DE MD NJ NY OH WV'],
    RI: ['tax.ri.gov/', 'CT MA NY'], SC: ['dor.sc.gov/', 'GA NC FL TN'], SD: ['dor.sd.gov/', 'IA MN MT NE ND WY'], TN: ['www.tn.gov/revenue', 'AL AR GA KY MS MO NC VA'], TX: ['comptroller.texas.gov/taxes/', 'AR LA NM OK CA FL'], UT: ['tax.utah.gov/', 'AZ CO ID NV NM WY'], VT: ['tax.vermont.gov/', 'MA NH NY'], VA: ['www.tax.virginia.gov/', 'DC KY MD NC TN WV'], WA: ['dor.wa.gov/', 'ID OR CA'], WV: ['tax.wv.gov/', 'KY MD OH PA VA'], WI: ['www.revenue.wi.gov/', 'IL IA MI MN'], WY: ['revenue.wyo.gov/', 'CO ID MT NE SD UT'],
  };
  const name = (k) => (k === 'DC' ? 'Washington, D.C.' : R.states[k].n), slug = (k) => `take-home/${name(k).toLowerCase().replace(/[.,]/g, '').replace(/ /g, '-')}`;
  const field = main.f.find((f) => f.k === 'year'), year = field.d, codes = Object.keys(S).sort((a, b) => (name(a) < name(b) ? -1 : 1));
  const MID = 60000, pay = (k, salary = MID, y = year) => M.usPay({ year: y, status: 'single', salary, state: k });
  const order = codes.map((k) => [k, Math.round(pay(k).net)]).sort((a, b) => b[1] - a[1]), place = Object.fromEntries(order.map(([k, n]) => [k, 1 + order.filter((x) => x[1] > n).length]));
  const rule = (k) => { const s = R.states[k]; return +year < 2027 && s.before ? { ...s, ...s.before } : s; };
  const list = (a) => (a.length > 1 ? `${a.slice(0, -1).join(', ')} and ${a.at(-1)}` : a[0]);
  const free = (k) => { const b = rule(k).single; return b.length === 1 && !b[0][1]; };

  // How the state taxes pay, in one or two sentences.
  function about(k) {
    const n = name(k), s = rule(k), b = s.single, off = s.off === 'fed' ? R.years[year].deduction.single : s.off ? s.off[0] : 0, top = b.at(-1), out = [];
    if (free(k)) out.push(`${n} has no state income tax on wages. Only federal tax, Social Security and Medicare come out of your pay${M.insurance(k, year).length ? ', plus the state insurance below' : ''}.`);
    else {
      const steps = b.filter(([, r]) => r > 0), zero = b[0][1] === 0 ? b[0][0] : 0;
      out.push(steps.length === 1 ? `${n} taxes pay at one rate, ${top[1]}%${zero ? `, on what is above ${F.inr(zero)}` : ''}.` : `${n} income tax goes up in ${steps.length} steps, from ${steps[0][1]}% to ${top[1]}%.`);
      if (off && !['al', 'mo', 'or', 'ri'].includes(s.rule)) out.push(`The first ${F.inr(off)} of a single person’s pay is taken off before it is taxed.`);
    }
    const i = M.insurance(k, year); if (i.length) out.push(`Workers there also pay ${list(i.map(([x, r, cap]) => `${r}% for ${x}${cap === 'ss' || !cap ? '' : ` on pay up to ${F.inr(cap)}`}`))}.`);
    if (s.rule === 'local') out.push(`Many places in ${n} add a city or county income tax. Add yours under “More options”.`);
    if (s.rule === 'city') out.push('New York City has its own income tax too. Add it under “More options”.');
    return out.join(' ');
  }
  function bands(k) {
    const s = rule(k), get = (b) => Object.fromEntries(b.map(([to, r], i) => [r, `${F.inr(i ? b[i - 1][0] : 0)}${to === Infinity ? ' and up' : ` to ${F.inr(to)}`}`])), a = get(s.single), j = get(s.joint);
    if (s.single.length < 2) return '';
    const n = name(k), next = R.states[k].before && +year < 2027;
    return `<div class="quick"><h2>${n} income tax rates</h2>${V.table(['Rate', 'Single', 'Couple filing together'], [...new Set([...Object.keys(a), ...Object.keys(j)])].sort((x, y) => x - y).map((r) => [r + '%', a[r] || '–', j[r] || '–']))}<p class="hint">For ${year}, on pay after the amounts that are taken off first.${k === 'CA' ? ' California adds 1% on income above $1 million.' : ''}${next ? ` ${n} has new rates from 1 January 2027. Choose 2027 under “More options” to see your pay with them.` : ''}</p></div>`;
  }
  function compare(k) {
    const mine = Math.round(pay(k).net), near = S[k][1].split(' ').map((x) => [x, Math.round(pay(x).net)]).sort((a, b) => b[1] - a[1]), at = place[k], tie = order.filter((x) => x[1] === mine).length > 1;
    const text = `On ${F.inr(MID)} a year, a single person keeps ${F.inr(mine)} in ${name(k)}. That is ${tie ? 'joint ' : ''}number ${at} of 51 when all states and Washington, D.C. are put in order, with the highest pay first.`;
    return `<div class="quick"><h2>${name(k)} and other states</h2><p>${esc(text)}</p><div class="scroll"><table><thead><tr><th>State</th><th>You keep</th><th>Compared with ${esc(name(k))}</th></tr></thead><tbody>${near.map(([x, n]) => `<tr><td><a href="${V.url(slug(x))}">${esc(name(x))}</a></td><td>${F.inr(n)}</td><td>${n === mine ? 'The same' : `${F.inr(Math.abs(n - mine))} ${n > mine ? 'more' : 'less'}`}</td></tr>`).join('')}</tbody></table></div><p class="hint">The cost of living and other taxes, such as sales and property tax, are different too.</p></div>`;
  }
  // Pay needed for a round take-home amount, and what is left of a raise.
  function goals(k) {
    const n = name(k), need = (month) => { let a = 0, b = 400000; while (b - a > 1) { const m = (a + b) / 2; if (pay(k, m).net < month * 12) a = m; else b = m; } return Math.ceil(b / 100) * 100; };
    const more = Math.round(pay(k, MID + 1000).net - pay(k).net);
    return `<div class="quick"><h2>What salary do you need in ${n}?</h2>${V.table(['To take home each month', 'You need about', 'Per hour, full time'], [3000, 4000, 5000, 6000, 8000].map((x) => { const y = need(x); return [F.inr(x), `${F.inr(y)} a year`, F.inr2(y / 2080)]; }))}<p class="hint">For a single person in ${year}, before health insurance or a 401(k). At ${F.inr(MID)}, a raise of ${F.inr(1000)} adds about ${F.inr(more)} to your take-home pay in ${n}.</p></div>`;
  }
  // The 30 agreements between states: you pay tax on wages only where you live.
  const PAIRS = 'IL-IA IL-KY IL-MI IL-WI IN-KY IN-MI IN-OH IN-PA IN-WI KY-MI KY-OH KY-VA KY-WV KY-WI MD-DC MD-PA MD-VA MD-WV MI-MN MI-OH MI-WI MN-ND MT-ND NJ-PA OH-PA OH-WV PA-VA PA-WV VA-DC VA-WV'.split(' ').map((p) => p.split('-'));
  const NOTE = {
    AK: 'Alaska has no state sales tax either, but many towns charge their own. Most people who live there for a full year can ask for the Permanent Fund dividend. That money is taxed by the IRS.',
    FL: 'Florida’s constitution does not allow a tax on personal income, so wages, pensions and Social Security are all free of state tax. The state gets its money from a 6% sales tax instead, and counties can add to it.',
    NV: 'Nevada gets most of its money from sales tax and casinos. If you live in Nevada but go to work in California, California still taxes that pay.',
    NH: 'New Hampshire has no state sales tax either, and its old tax on interest and dividends ended in 2025. Property tax is high, so look at it before you buy a home there.',
    SD: 'South Dakota lives mainly on sales tax, and groceries are taxed too. The state rate is 4.2%, and it goes back to 4.5% on 1 July 2027. Cities can add more.',
    TN: 'Tennessee ended its last tax on interest and dividends in 2021. Its sales tax is one of the highest in the country: 7% for the state, plus the local rate.',
    TX: 'The Texas constitution does not allow a tax on personal income. Property tax is higher than in most states, so a home can cost you more each month than the same price elsewhere.',
    WA: 'Washington does not tax wages, but it taxes very large gains from selling shares and similar assets. If you live in Washington and work in Oregon, Oregon still taxes that pay.',
    WY: 'Wyoming gets much of its money from mining, oil and gas, so other taxes are low too. The state sales tax is 4%, and counties can add to it.',
    AZ: 'If you live in California, Indiana, Oregon or Virginia and work in Arizona, you can ask your employer not to take Arizona tax. You pay tax to your home state.',
    NY: 'If you work from home in another state for a New York employer, New York can still tax that pay, unless your job must be done there. Your home state may give you a credit for it.',
    CA: 'California counts you by where you do the work. If you live in another state and come to California for some days, it can tax the pay for those days.',
    DC: 'If you live in another state and work in Washington, D.C., you pay income tax only to the state where you live.',
    HI: 'Hawaii has no neighbor to commute to. What matters more is the cost of living, one of the highest in the country, so compare rent and food before you say yes to a job there.',
  };
  function across(k) {
    const n = name(k), with_ = PAIRS.filter((p) => p.includes(k)).map((p) => name(p[0] === k ? p[1] : p[0])).sort(), near = S[k][1].split(' ').filter((x) => !free(x)).map(name), out = [];
    if (NOTE[k]) out.push(NOTE[k]);
    if (with_.length) out.push(`${n} has an agreement with ${list(with_)}. If you live in one and work in the other, you pay state tax on your wages only where you live. Give your employer the exemption form, or the wrong state’s tax is taken.`);
    else if (!NOTE[k]) out.push(`${n} has no tax agreement with other states. If you live there and work in ${list(near.slice(0, 2)).replace(' and ', ' or ')}, you may need two state tax returns. ${n} normally gives you a credit for tax that you paid to the other state on the same pay.`);
    return `<div class="quick"><h2>${free(k) ? `No income tax in ${n}: what to know` : k === 'HI' ? 'Moving to Hawaii for work' : `Living in ${n} and working in another state`}</h2>${out.map((s) => `<p>${esc(s)}</p>`).join('')}</div>`;
  }
  const states = {};
  for (const k of codes) {
    const n = name(k), id = slug(k), tax = `${R.states[k].n} income tax`;
    states[id] = {
      ...main, id, of: 'take-home', code: k, state: n, name: `${n} paycheck`, d: `See your take-home pay in ${n} after federal${free(k) ? '' : ' and state'} tax.`, q: '', about: about(k), f: main.f.filter((f) => f.k !== 'state'), run: (v) => main.run({ ...v, state: k }),
      quick: ['salary', [30, 40, 50, 60, 75, 100, 150].map((x) => x * 1000), null, null, {}, ['Take-home pay each year', free(k) ? 'Federal income tax' : tax]],
      rel: ['take-home', 'budget', 'pay-rate'], more: undefined,
    };
    E.SRC[id] = [[`${n} tax office`, 'https://' + S[k][0]], ...E.SRC['take-home']];
  }
  V.states = states;
  V.after = (t) => (t.code ? (bands(t.code) + goals(t.code) + compare(t.code) + across(t.code)).replace(/D\.C\.\./g, 'D.C.') : t.id === 'take-home' ? `<div class="quick wide"><h2>Pick your state</h2><p>Each page has the state’s own tax rates and take-home pay for common salaries.</p><ul class="states">${codes.map((k) => `<li><a href="${V.url(slug(k))}">${esc(name(k))}</a></li>`).join('')}</ul></div>` : '');
  const title = V.title, sum = V.sum;
  V.title = (id) => (states[id] ? `${states[id].state} paycheck calculator: pay after tax${states[id].state.length < 9 ? ' | Friendly Penny' : ''}` : title(id));
  V.sum = (t) => { if (!t.code) return sum(t); const p = pay(t.code); return `Free ${t.name} calculator for ${year}. On ${F.inr(MID)} a year, a single person takes home about ${F.inr(p.net)}, or ${F.inr(p.net / 26)} every 2 weeks. See yours in seconds.`; };
})();
