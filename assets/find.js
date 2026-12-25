/* The search on each country's home page: which tool or guide fits the words. ask.js reads questions that hold numbers.
   Everything runs in the browser and nothing is sent. No DOM access, so tests/find.test.js can run it. */
(function () {
  const EE = window.EE, { TOOLS, CO, F } = EE, V = EE.V, T = window.EE_TEXT, IN = CO.id === 'in', LEARN = window.EE_LEARN || [];
  const has = (id) => TOOLS.some((t) => t.id === id), first = (...ids) => ids.find((id) => has(id) || V.OTHER.some((o) => o[0] === id));

  // More words for a tool that its name and text do not have.
  const EXTRA = { 'next-step': 'what to do first next step priority order beginner money check up save or pay debt or invest first', runway: 'without salary without job months survive savings last quit resign career break lose job no income', 'small-costs': 'netflix spotify prime hotstar gym apps memberships subscription coffee takeaway zomato swiggy recurring auto renew', payslip: 'salary slip pay stub paystub wrong lower less than expected deduction difference tax code too much tax tds', payday: 'spend till salary paycheck fortnight week money left last month end afford buy now safe to spend daily', plans: 'saved calculations reminder progress history', 'job-offer': 'relocation relocate moving to another city new city cost of living move job switch new job offer letter compare salary ctc package', 'pay-or-invest': 'prepay overpay mortgage sip extra money', 'goal-date': 'how long crore million millionaire save time', 'car-cost': 'car running cost fuel petrol diesel gas own cab uber ola taxi ownership', 'self-employed': 'freelancer freelance 1099 sole trader abn contractor gig side hustle business presumptive 44ada 44ad se tax quarterly', 'lease-or-buy': 'car lease finance pcp pch hire purchase', fire: 'financial independence early freedom', delay: 'start late waiting', emergency: 'rainy day savings lost job', 'property-sale': 'property flat land house capital gains ltcg indexation cii sell plot', 'education-loan': 'student loan study abroad moratorium', college: '529 tuition university kids child', maternity: 'smp maternity allowance baby leave parental pregnant', 'state-pension': 'national insurance years ni gaps voluntary class 3 forecast', resp: 'cesg education savings grant child college university', ei: 'employment insurance unemployment benefit maternity parental sickness laid off', rrif: 'rrsp withdrawal minimum retirement 71', rental: 'negative gearing investment property landlord', 'help-debt': 'hecs student loan study indexation', brokerage: 'zerodha groww charges stt gst', 'capital-gains': 'ltcg stcg income tax', goal: 'child education house', retirement: 'pension', 'option-price': 'delta theta vega black scholes', 'option-payoff': 'call put f&o', emi: 'home car loan', lumpsum: 'fd fixed deposit mutual fund', ratios: 'pe pb roe valuation', 'position-size': 'risk reward stop loss', portfolio: 'holdings profit loss tracker', actions: 'dividend bonus split buyback rights', results: 'quarterly earnings profit q3', insider: 'promoter sebi pit', watchlist: 'asm gsm surveillance', holidays: 'closed open today timing trading hours', 'step-up-sip': 'top up increase', 'fd-or-fund': 'fixed deposit versus tax', reinvest: 'drip', transfer: 'remittance currency exchange wire', mortgage: 'home loan house', loan: 'car loan personal loan', 'debt-order': 'snowball avalanche several debts multiple loans', 'net-worth': 'assets liabilities wealth', 'pay-rise': 'increment appraisal hike raise', 'fund-fees': 'expense ratio mer ocf management fee direct regular ter', 'life-cover': 'term insurance human life value', 'switch-loan': 'balance transfer refinance remortgage lower rate', card: 'minimum due interest apr', budget: '50 30 20 spending expenses', ...CO.terms };
  for (const k of ['card', 'budget', 'rent-or-buy']) if (IN) EXTRA[k] = { card: 'credit card minimum due interest', budget: '50 30 20 spending expenses monthly', 'rent-or-buy': 'home house flat property' }[k];

  // Phrases with one clear meaning. The first tool that this country has is the best answer.
  const MEANS = [
    ['home loan|housing loan|house loan|flat loan', first('emi', 'mortgage')], ['mortgage|mortgage payment', first('mortgage', 'emi')], ['car loan|bike loan|personal loan|auto loan|vehicle loan|loan|emi|loan emi', first('emi', 'loan')],
    ['stock split|share split|bonus share|bonus shares|bonus issue|split', first('bonus-split', 'stock-split')],
    ['take home|take home pay|take home salary|in hand|in hand salary|inhand|net pay|net salary|salary after tax|after tax salary|after tax pay|paycheck|pay after tax|ctc|ctc to in hand|salary', first('salary', 'take-home')],
    ['net to gross|gross from net|reverse salary|reverse tax|salary needed|salary need|required salary|what salary', first('salary', 'take-home')], ['my plan|my plans|saved plan|saved calculation|saved|reminder|remind me|remind|my goal', 'plans'], ['save each month|save every month|must save|save per month', first('goal')], ['how much home|home can i buy|home i can buy|house can i buy|home budget', first('affordability', 'loan-limit')], ['what car|car afford|afford car', first('car-cost')],
    ['payslip|payslip wrong|payslip check|check my payslip|salary slip|pay stub|paystub|paycheck lower|paycheck smaller|pay less than expected|salary less than expected|less salary credited|too much tax taken|why is my pay low|why is my paycheck low|why is my pay different', first('payslip')],
    ['spend till payday|spend until payday|spend before payday|afford this before payday|afford before payday|money left until payday|money left till payday|left until payday|left till payday|money until payday|money till payday|until payday|till payday|before payday|before salary day|till salary|until salary|before salary|until my next paycheck|before my next paycheck|before next paycheck|until next paycheck|spend this fortnight|spend this week|safe to spend|spend per day|spend a day|can i afford this|afford this', first('payday')],
    ['income tax|tax on salary|tax slab|tax regime|tax calculator|tax', first('income-tax', 'take-home')],
    ['monthly investment|monthly invest|invest monthly|invest every month|investing monthly|regular investment|mutual fund|mutual fund return', first('sip')],
    ['retire early|early retirement|financial independence|financial freedom', first('fire', 'retirement')], ['retire|retirement', first('retirement')],
    ['compound interest|one time investment|lump sum|lumpsum|lumpsum investment', first('lumpsum')], ['simple interest', first('simple-interest', 'lumpsum')],
    ['how much house|house afford|afford house|afford home|home afford|how much can i borrow|borrowing power|loan eligibility|home loan eligibility', first('affordability', 'loan-limit')],
    ['relocat|move city|moving city|another city for work|cost of living|job offer|compare job offers|two job offers|job switch|new job', first('job-offer')], ['prepay or invest|pay off mortgage or invest|overpay or invest|loan or invest|sip or prepay', first('pay-or-invest')], ['how long to save|when will i reach|time to reach goal|become a millionaire|become crorepati', first('goal-date')], ['car cost|cost of a car|car running cost|cab or car|own car', first('car-cost')], ['freelancer|freelancer tax|freelance|self employed|self employed tax|self employment tax|self employment|sole trader|1099|1099 tax|1099 taxes|side hustle|44ada|presumptive tax', first('self-employed')], ['lease or buy|lease vs buy|lease or finance|lease car|car lease', first('lease-or-buy')], ['emergency fund|rainy day fund', first('emergency')],
    ['sell house|sell property|property tax on sale|tax on property|indexation', first('property-sale')], ['education loan', first('education-loan', 'student-loan', 'loan')], ['college savings|save for college|529', first('college', 'resp')], ['maternity|maternity pay|maternity leave|smp', first('maternity', 'ei')], ['state pension', first('state-pension')], ['employment insurance|unemployment', first('ei')], ['negative gearing|rental property|investment property', first('rental')], ['hecs|hecs debt|help debt', first('help-debt')],
    ['stop loss|risk per trade', first('position-size')], ['pf|provident fund|pf balance', first('epf')], ['foreclosure|part payment|prepay|prepayment|loan prepayment|home loan prepayment', first('prepay')],
    ['salary hike|pay rise|pay raise|raise|hike|increment|appraisal', first('pay-rise')], ['credit card|credit card debt|credit card interest|card payoff|minimum due', first('card')],
    ['snowball|avalanche|which debt first|debt payoff|pay off debt', first('debt-order')], ['balance transfer|remortgage|switch mortgage|refinance|move loan', first('refinance', 'switch-loan')],
    ['term insurance|life insurance|life cover|insurance cover', first('life-cover')], ['expense ratio|direct or regular|direct vs regular|fund fees|fund charges', first('fund-fees')], ['net worth', first('net-worth')], ['budget|monthly budget|budget planner|50 30 20', first('budget')], ['scam|fraud check|is it a scam', first('scam-check')], ['stamp duty', first('stamp-duty')], ['pay', first('take-home', 'salary')], ['inheritance|inheritance tax', first('inheritance-tax')],
    ['rent or buy|rent vs buy|buy or rent', first('rent-or-buy')], ['stock average|share average|average price|average down', first('average')], ['sales tax', first('sales-tax', 'gst-hst', 'vat', 'gst')],
    ['ltcg|stcg|tax on shares|tax on stocks|capital gain|capital gains tax', first('capital-gains')], ['student loan', first('student-loan', 'help-debt', 'education-loan', 'loan')], ['swp|monthly income', first('swp')], ['dividend|dividends', first('actions', 'reinvest', 'dividend-tax')],
    ['fixed deposit|bank deposit', first('fd', 'lumpsum')], ['recurring deposit', first('rd', 'sip')], ['brokerage|brokerage charges', first('brokerage', 'share-costs')], ['market open|market timing|market holiday', first('holidays')],
    // Short names, such as SIP, FD or GST, always mean their own tool.
    ...TOOLS.filter((t) => /^[a-z0-9]{2,5}$/.test(t.id) && t.id !== 'card').map((t) => [t.id, t.id]),
  ].filter((x) => x[1]).flatMap(([l, id]) => l.split('|').map((p) => [p, id]));

  const plain = (s) => ` ${s.toLowerCase().replace(/['’.]/g, '').replace(/[^a-z0-9&%₹$£]+/g, ' ').trim()} `;
  const STOP = new Set('the is my to of in how what do does should on for and calculator calculate a an i me much many can if when will at with it get tool be are your you from or per was want'.split(' '));
  const ASKS = /^\s*(how|what|why|should|can|when|is|are|do|does|which|who)\b/;
  const base = (w) => (w.length > 4 && /[^s]s$/.test(w) ? w.slice(0, -1) : w);
  const list = (s) => plain(s).trim().split(' ').filter(Boolean).map(base);
  const INDEX = [
    ...TOOLS.map((t) => ({ id: t.id, n: t.name, d: t.q, x: EXTRA[t.id], k: 'tool' })),
    { id: 'portfolio', n: 'Portfolio tracker', d: 'See all your holdings, profit and risk together.', x: EXTRA.portfolio, k: 'tool' }, ...(IN ? [{ id: 'actions', n: 'Dividends, bonuses, splits', d: 'Upcoming and past dividends, bonuses, splits, rights and buybacks.', x: EXTRA.actions, k: 'tool' }] : []),
    ...V.OTHER.filter(([id]) => ['results', 'insider', 'watchlist', 'holidays', 'plans'].includes(id)).map(([id, n, d]) => ({ id, n, d, x: EXTRA[id], k: 'tool' })),
    ...V.PAGES.map(([id, n, d]) => ({ id, n, d, k: 'page' })), ...T.glossary.map(([n, d, id]) => ({ id: id || 'glossary', n, d, k: 'word' })),
    ...LEARN.map(([id, n, d, f]) => ({ id: V.OWN + id, n, d, x: f, k: 'guide' })),
  ].map((e) => ({ ...e, name: list(e.n), more: list(e.x || ''), text: list(e.d) }));
  const WORDS = new Map(); for (const e of INDEX) for (const [l, n] of [[e.name, 3], [e.more, 3], [e.text, 1]]) for (const w of l) WORDS.set(w, (WORDS.get(w) || 0) + n);
  for (const [p] of MEANS) for (const w of list(p)) WORDS.set(w, (WORDS.get(w) || 0) + 9);

  // Worries, in the words people use for them. Each answer is the start of the words that must all be in the question. The first pages that this country has come first.
  const LIFE = [
    ['deduct salar|deduct pay|cut salar|taken salar|taken pay|deduct', 'payslip ctc-and-in-hand smaller-paycheck read-pay-stub read-my-payslip'], ['understand payslip|understand salar slip|understand pay slip|understand pay stub|read payslip|read pay stub', 'payslip ctc-and-in-hand smaller-paycheck read-pay-stub read-my-payslip'],
    ['loan long|loan forever|loan never|finish loan|close loan early|loan early|loan faster|loan quick', 'prepay prepay-loan loan pay-or-invest pay-off-home-faster pay-mortgage-faster overpay-mortgage'],
    ['card interest high|card interest much|card interest too|card balance not|card rate high', 'card credit-card-minimum-due how-card-interest-works minimum-payment credit-card-interest balance-transfer'],
    ['save more|start saving|cannot save|cant save|not save|save nothing|unable save', 'small-costs budget spending-creeps-up save-when-nothing-left save-each-month monthly-budget paycheck-to-paycheck make-a-budget'],
    ['lost job|lost my job|laid off|lose job|losing job|got fired|redundant|no job|unemployed|terminated', 'plan/lost-job runway lost-your-job made-redundant fired-or-laid-off lost-my-job unemployment-benefits jobseeker'],
    ['buy car|buying car|need car|new car|afford car', 'car-cost new-or-used-car car-loan car-loans buying-used-car used-car buy-used-car lease-or-buy'],
    ['expens increas|expens rising|expens rise|expens going up|expens high|expens too|spend too much|spending too|spend increas|bill increas|cost increas|money disappear|money go|money run out|nothing left', 'spending-creeps-up small-costs budget monthly-budget make-a-budget save-when-nothing-left paycheck-to-paycheck cheaper-groceries cut-grocery-bill why-prices-rise'],
    ['invest losing|invest loss|invest lost|invest down|invest fall|fund losing|fund loss|fund down|sip loss|sip losing|sip down|portfolio down|portfolio loss|share fall|stock fall|market crash|market fall|market down', 'market-falls market-crash loss-in-shares recovery'],
    ['leave job|leave my job|quit job|quit my job|resign|career break|sabbatical|afford quit', 'quit-without-a-job runway leaving-a-job plan/change-job'], ['without job month|surviv without|live without salar|without salar|without pay|without income|without work|no income|no salar', 'runway quit-without-a-job plan/lost-job swp'],
    ['miss card|miss credit card|miss payment|late payment|forgot pay card|forgot card|late credit card', 'missed-card-payment card minimum-payment'], ['move city|moving city|shift city|new city|relocat|move house|moving house|move out|moving out', 'moving-costs moving-out job-offer how-much-rent'],
    ['pregnan|expecting baby|having baby|new baby|baby cost', 'plan/new-baby having-a-baby maternity parental-leave ei'], ['getting married|marriage cost|save marriage|wedding|before marriage', 'wedding-cost plan/getting-married goal'],
    ['where start|where begin|first money|start money|money advice|know nothing money|new money|beginner', 'next-step plan/money-basics where-to-start first-salary first-paycheck first-payday'], ['subscription', 'small-costs cancel-subscriptions cancel-subscription'],
    ['much rent|rent afford|afford rent|realistic rent', 'how-much-rent budget'], ['too much debt|out debt|debt free|cannot pay loan|cant pay loan|struggling debt|drowning debt', 'plan/out-of-debt debt-order free-debt-help help-with-debt debt-help-companies loan-settlement'],
    ['raise child|child cost|cost child|cost kid', 'having-a-baby child-care-costs childcare-costs childcare-cost childcare-help saving-for-a-child'], ['pension chang job|pension new job|pf chang job|pf new job|super new job|401k new job', 'transfer-old-pf old-401k combine-pensions find-lost-super workplace-pension'],
    ['zero cost emi|no cost emi|0 emi', 'no-cost-emi'], ['repay invest|prepay invest|pay loan invest|mortgage invest', 'pay-or-invest repay-or-invest overpay-or-invest'],
  ].map(([p, ids]) => [p.split('|').map((x) => x.split(' ')), ids.split(' ').map((id) => (has(id) ? id : LEARN.some((l) => l[0] === id) ? V.OWN + id : null)).filter(Boolean).slice(0, 5)]);
  for (const [ps] of LIFE) for (const w of ps.flat()) if (w.length > 4 && !WORDS.has(w)) WORDS.set(w, 2);
  const lives = (said) => { let best = null; for (const [ps, ids] of LIFE) for (const p of ps) { let i = 0; const all = p.every((w) => said.some((s) => (w.length < 4 ? s === w : s.startsWith(w)))); if (all && (i = p.join('').length) > (best?.[0] || 0)) best = [i, ids]; } return best?.[1] || []; };

  for (const t of Object.values(V.states || {})) for (const w of list(t.state)) WORDS.set(w, 9);

  // Letters added, missing, wrong or swapped. Stops counting above `max`.
  function apart(a, b, max) {
    if (Math.abs(a.length - b.length) > max) return max + 1;
    let two = [], one = [...Array(b.length + 1).keys()];
    for (let i = 1; i <= a.length; i++) {
      const now = [i]; for (let j = 1; j <= b.length; j++) { const same = a[i - 1] === b[j - 1]; now[j] = Math.min(one[j] + 1, now[j - 1] + 1, one[j - 1] + (same ? 0 : 1)); if (i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) now[j] = Math.min(now[j], two[j - 2] + 1); }
      two = one; one = now;
    }
    return one[b.length];
  }
  const known = [...WORDS.keys()], learn = (ws) => ws.forEach((w) => { if (!WORDS.has(w)) { WORDS.set(w, 5); known.push(w); } });
  function spell(w) {
    if (w.length < 4 || /\d/.test(w) || WORDS.has(w) || known.some((k) => k.startsWith(w))) return w;
    const max = w.length > 6 ? 2 : 1; let best = w, low = max + 1, top = 0;
    for (const k of known) { if (k.length < 4 || k[0] !== w[0]) continue; const d = apart(w, k, max); if (d < low || (d === low && d <= max && WORDS.get(k) > top)) { best = k; low = d; top = WORDS.get(k); } }
    return best;
  }

  const hit = (words, w) => (words.includes(w) ? 1 : w.length > 2 && words.some((x) => x.startsWith(w)) ? 0.6 : 0);
  function search(q, most = 7) {
    const asks = ASKS.test(q.toLowerCase()), said = list(q).filter((w) => !['calculator'].includes(w)).map((w) => (STOP.has(w) ? w : spell(w))), text = ` ${said.join(' ')} `, all = text.trim();
    let ws = said.filter((w) => w.length > 1 && !STOP.has(w)); if (!all) return []; if (!ws.length) ws = said.filter((w) => w.length > 1); if (!ws.length) return [];
    // “texas” or “paycheck in texas” opens that state's own page.
    const flat = text.replace('washington dc', 'washington d c'), there = Object.values(V.states || {}).map((t) => [t, ` ${list(t.state).join(' ')} `]).filter(([, s]) => flat.includes(s) || (all.length > 2 && s.startsWith(` ${all}`))).filter(([, s], i, l) => !l.some(([, o]) => o !== s && flat.includes(o) && o.length > s.length)).slice(0, 3).map(([t]) => ({ id: t.id, n: t.name, d: t.d }));
    const short = ` ${ws.join(' ')} `, means = MEANS.filter(([p]) => { const k = ` ${list(p).join(' ')} `; return text.includes(k) || short.includes(k); }).sort((a, b) => b[0].length - a[0].length), best = means[0], life = lives(said);
    const score = (e) => {
      let s = 0, found = 0; const name = ` ${e.name.join(' ')} `;
      for (const w of ws) { const n = hit(e.name, w), x = hit(e.more, w), t = hit(e.text, w); s += Math.max(n * 10, x * 7, t * 3) + (n && x ? 1 : 0); if (n || x || t) found += n || x ? 1 : 0.6; }
      const cover = found / ws.length; s *= cover * cover;
      if (name.trim() === all) s += 40; else if (name.startsWith(text.trimEnd())) s += 12; else if (e.name.length > 1 && all.length > 2 && name.includes(text)) s += 8;
      if (e.more.length && all.length > 2 && ` ${e.more.join(' ')} `.includes(text)) s += 8;
      if (e.k === 'tool' && s) s += asks ? 0 : 3; if (e.k === 'guide' && asks) s *= 1.3; if (e.k === 'word') s -= 3;
      if (best && e.id === best[1] && e.k !== 'guide' && e.k !== 'word') s += asks && ws.length > 3 ? 12 : 34 * (list(best[0]).filter((w) => !STOP.has(w)).length / ws.length) + 6;
      const own = e.k === 'word' || (e.k === 'page') ? -1 : life.indexOf(e.id); if (own >= 0) s += (asks || life.length < 3 ? 40 : 44) - own * 4;
      return s;
    };
    const r = INDEX.map((e) => [e, score(e)]).filter((x) => x[1] > 2).sort((a, b) => b[1] - a[1]), top = r[0]?.[1] || 0;
    return [...there, ...r.filter((x) => x[1] >= top * 0.2).map((x) => x[0]).filter((e, i, l) => e.id === 'glossary' || l.findIndex((x) => x.id === e.id) === i)].slice(0, most);
  }

  EE.find = { search, spell, learn, list, WORDS, STOP, EXTRA };
})();
