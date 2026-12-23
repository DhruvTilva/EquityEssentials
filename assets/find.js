/* The search on each country's home page: which tool or guide fits the words, and the answer when the words hold numbers.
   Everything runs in the browser and nothing is sent. No DOM access, so tests/find.test.js can run it. */
(function () {
  const EE = window.EE, { TOOLS, CO, F } = EE, V = EE.V, T = window.EE_TEXT, IN = CO.id === 'in', LEARN = window.EE_LEARN || [];
  const has = (id) => TOOLS.some((t) => t.id === id), first = (...ids) => ids.find((id) => has(id) || V.OTHER.some((o) => o[0] === id));

  // More words for a tool that its name and text do not have.
  const EXTRA = { 'job-offer': 'job switch new job offer letter compare salary ctc package', 'pay-or-invest': 'prepay overpay mortgage sip extra money', 'goal-date': 'how long crore million millionaire save time', 'car-cost': 'car running cost fuel petrol diesel gas own cab uber ola taxi ownership', 'self-employed': 'freelancer freelance 1099 sole trader abn contractor gig side hustle business presumptive 44ada 44ad se tax quarterly', 'lease-or-buy': 'car lease finance pcp pch hire purchase', fire: 'financial independence early freedom', delay: 'start late waiting', emergency: 'rainy day savings lost job', 'property-sale': 'property flat land house capital gains ltcg indexation cii sell plot', 'education-loan': 'student loan study abroad moratorium', college: '529 tuition university kids child', maternity: 'smp maternity allowance baby leave parental pregnant', 'state-pension': 'national insurance years ni gaps voluntary class 3 forecast', resp: 'cesg education savings grant child college university', ei: 'employment insurance unemployment benefit maternity parental sickness laid off', rrif: 'rrsp withdrawal minimum retirement 71', rental: 'negative gearing investment property landlord', 'help-debt': 'hecs student loan study indexation', brokerage: 'zerodha groww charges stt gst', 'capital-gains': 'ltcg stcg income tax', goal: 'child education house', retirement: 'pension', 'option-price': 'delta theta vega black scholes', 'option-payoff': 'call put f&o', emi: 'home car loan', lumpsum: 'fd fixed deposit mutual fund', ratios: 'pe pb roe valuation', 'position-size': 'risk reward stop loss', portfolio: 'holdings profit loss tracker', actions: 'dividend bonus split buyback rights', results: 'quarterly earnings profit q3', insider: 'promoter sebi pit', watchlist: 'asm gsm surveillance', holidays: 'closed open today timing trading hours', 'step-up-sip': 'top up increase', 'fd-or-fund': 'fixed deposit versus tax', reinvest: 'drip', transfer: 'remittance currency exchange wire', mortgage: 'home loan house', loan: 'car loan personal loan', 'debt-order': 'snowball avalanche several debts multiple loans', 'net-worth': 'assets liabilities wealth', 'pay-rise': 'increment appraisal hike raise', 'fund-fees': 'expense ratio mer ocf management fee direct regular ter', 'life-cover': 'term insurance human life value', 'switch-loan': 'balance transfer refinance remortgage lower rate', card: 'minimum due interest apr', budget: '50 30 20 spending expenses', ...CO.terms };
  for (const k of ['card', 'budget', 'rent-or-buy']) if (IN) EXTRA[k] = { card: 'credit card minimum due interest', budget: '50 30 20 spending expenses monthly', 'rent-or-buy': 'home house flat property' }[k];

  // Phrases with one clear meaning. The first tool that this country has is the best answer.
  const MEANS = [
    ['home loan|housing loan|house loan|flat loan', first('emi', 'mortgage')], ['mortgage|mortgage payment', first('mortgage', 'emi')], ['car loan|bike loan|personal loan|auto loan|vehicle loan|loan|emi|loan emi', first('emi', 'loan')],
    ['stock split|share split|bonus share|bonus shares|bonus issue|split', first('bonus-split', 'stock-split')],
    ['take home|take home pay|take home salary|in hand|in hand salary|inhand|net pay|net salary|salary after tax|after tax salary|after tax pay|paycheck|pay after tax|ctc|ctc to in hand|salary', first('salary', 'take-home')],
    ['income tax|tax on salary|tax slab|tax regime|tax calculator|tax', first('income-tax', 'take-home')],
    ['monthly investment|monthly invest|invest monthly|invest every month|investing monthly|regular investment|mutual fund|mutual fund return', first('sip')],
    ['retire early|early retirement|financial independence|financial freedom', first('fire', 'retirement')], ['retire|retirement', first('retirement')],
    ['compound interest|one time investment|lump sum', first('lumpsum')], ['simple interest', first('simple-interest', 'lumpsum')],
    ['how much house|house afford|afford house|afford home|home afford|how much can i borrow|borrowing power|loan eligibility|home loan eligibility', first('affordability', 'loan-limit')],
    ['job offer|compare job offers|two job offers|job switch|new job', first('job-offer')], ['prepay or invest|pay off mortgage or invest|overpay or invest|loan or invest|sip or prepay', first('pay-or-invest')], ['how long to save|when will i reach|time to reach goal|become a millionaire|become crorepati', first('goal-date')], ['car cost|cost of a car|car running cost|cab or car|own car', first('car-cost')], ['freelancer|freelancer tax|freelance|self employed|self employed tax|self employment tax|self employment|sole trader|1099|1099 tax|1099 taxes|side hustle|44ada|presumptive tax', first('self-employed')], ['lease or buy|lease vs buy|lease or finance|lease car|car lease', first('lease-or-buy')], ['emergency fund|rainy day fund', first('emergency')],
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
    ...V.OTHER.filter(([id]) => ['results', 'insider', 'watchlist', 'holidays'].includes(id)).map(([id, n, d]) => ({ id, n, d, x: EXTRA[id], k: 'tool' })),
    ...V.PAGES.map(([id, n, d]) => ({ id, n, d, k: 'page' })), ...T.glossary.map(([n, d, id]) => ({ id: id || 'glossary', n, d, k: 'word' })),
    ...LEARN.map(([id, n, d, f]) => ({ id: V.OWN + id, n, d, x: f, k: 'guide' })),
  ].map((e) => ({ ...e, name: list(e.n), more: list(e.x || ''), text: list(e.d) }));
  const WORDS = new Map(); for (const e of INDEX) for (const [l, n] of [[e.name, 3], [e.more, 3], [e.text, 1]]) for (const w of l) WORDS.set(w, (WORDS.get(w) || 0) + n);
  for (const [p] of MEANS) for (const w of list(p)) WORDS.set(w, (WORDS.get(w) || 0) + 9);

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
  const known = [...WORDS.keys()];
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
    const short = ` ${ws.join(' ')} `, means = MEANS.filter(([p]) => { const k = ` ${list(p).join(' ')} `; return text.includes(k) || short.includes(k); }).sort((a, b) => b[0].length - a[0].length), best = means[0];
    const score = (e) => {
      let s = 0, found = 0; const name = ` ${e.name.join(' ')} `;
      for (const w of ws) { const n = hit(e.name, w), x = hit(e.more, w), t = hit(e.text, w); s += Math.max(n * 10, x * 7, t * 3) + (n && x ? 1 : 0); if (n || x || t) found += n || x ? 1 : 0.6; }
      const cover = found / ws.length; s *= cover * cover;
      if (name.trim() === all) s += 40; else if (name.startsWith(text.trimEnd())) s += 12; else if (e.name.length > 1 && all.length > 2 && name.includes(text)) s += 8;
      if (e.more.length && all.length > 2 && ` ${e.more.join(' ')} `.includes(text)) s += 8;
      if (e.k === 'tool' && s) s += asks ? 0 : 3; if (e.k === 'guide' && asks) s *= 1.3; if (e.k === 'word') s -= 3;
      if (best && e.id === best[1] && e.k !== 'guide' && e.k !== 'word') s += asks && ws.length > 3 ? 12 : 34 * (list(best[0]).filter((w) => !STOP.has(w)).length / ws.length) + 6;
      return s;
    };
    const r = INDEX.map((e) => [e, score(e)]).filter((x) => x[1] > 2).sort((a, b) => b[1] - a[1]), top = r[0]?.[1] || 0;
    return [...there, ...r.filter((x) => x[1] >= top * 0.2).map((x) => x[0]).filter((e, i, l) => e.id === 'glossary' || l.findIndex((x) => x.id === e.id) === i)].slice(0, most);
  }

  /* ---------- a question with numbers in it ---------- */
  // Where the amount, the years and the percent go. per: the amount is for a month or a year.
  const TAKES = {
    'self-employed': { m: 'earn', per: 'year' }, 'goal-date': { m: 'goal', r: 'r' }, 'education-loan': { m: 'p', n: 'years', r: 'r' }, maternity: { m: 'pay', per: 'year' }, ei: { m: 'pay', per: 'year' }, 'help-debt': { m: 'debt' }, rrif: { m: 'balance' },
    sip: { m: 'm', n: 'n', r: 'r', per: 'month' }, 'step-up-sip': { m: 'm', n: 'n', r: 'r', per: 'month' }, lumpsum: { m: 'p', n: 'n', r: 'r' }, emi: { m: 'p', n: 'n', r: 'r' }, loan: { m: 'p', n: 'n', r: 'r' }, mortgage: { m: 'price', n: 'n', r: 'r' }, goal: { m: 'goal', n: 'n', r: 'r' },
    fd: { m: 'p', months: 'n', r: 'r' }, rd: { m: 'm', months: 'n', r: 'r', per: 'month' }, ppf: { m: 'y', n: 'n', r: 'r', per: 'year' }, swp: { m: 'c', n: 'n', r: 'r' }, inflation: { m: 'p', n: 'n', r: 'inf' }, 'simple-interest': { m: 'p', r: 'r' },
    'income-tax': { m: 'income', per: 'year' }, salary: { m: 'ctc', per: 'year' }, 'take-home': { m: 'salary', per: 'year' }, affordability: { m: 'income', per: 'year' }, retirement: { m: 'expense', per: 'month' }, fire: { m: 'expense', per: 'month' }, 'pay-rise': { m: 'pay', r: 'x', per: 'year' }, 'stamp-duty': { m: 'price' }, 'land-transfer-tax': { m: 'price' }, gst: { m: 'a' }, vat: { m: 'a' }, 'sales-tax': { m: 'a', r: 'r' }, 'gst-hst': { m: 'a' }, card: { m: 'bal', r: 'rate' }, 'pay-rate': { m: 'amount' },
  };
  const SIZE = { k: 1e3, thousand: 1e3, l: 1e5, lac: 1e5, lacs: 1e5, lakh: 1e5, lakhs: 1e5, lpa: 1e5, cr: 1e7, crore: 1e7, crores: 1e7, m: 1e6, mn: 1e6, million: 1e6 };
  // Takes the numbers out of a sentence. Returns the words that are left and { m, n, months, r }.
  function read(q) {
    const v = {}; let s = ` ${q.toLowerCase().replace(/(\d),(?=\d)/g, '$1')} `;
    s = s.replace(/401\s*\(?k\)?/g, ' 401k ').replace(/(\d+(?:\.\d+)?)\s*(?:%|percent\b|per cent\b)/, (_, x) => { v.r = +x; return ' '; });
    s = s.replace(/(\d+)\s*-?\s*(?:years?|yrs?|yr)\b/, (_, x) => { v.n = +x; return ' '; }).replace(/(\d+)\s*-?\s*months?\b/, (_, x) => { v.months = +x; return ' '; });
    s = s.replace(/[₹$£]?\s*\b(?:rs\.?\s*)?(\d+(?:\.\d+)?)\s*(k|thousand|lacs?|lakhs?|lpa|l|crores?|cr|million|mn|m)?(?![a-z0-9])/g, (all, x, u) => { if (v.m !== undefined || (!u && /^(19|20)\d\d$/.test(x) && !/[₹$£]/.test(all))) return all; v.m = +x * (SIZE[u] || 1); if (u === 'lpa') v.lpa = true; return u === 'lpa' ? ' salary ' : ' '; });
    v.month = /\b(month|monthly|every month|pm)\b/.test(s); v.year = /\b(year|yearly|annual|annually|pa)\b/.test(s);
    v.hour = /\b(hour|hourly|hr)\b/.test(s); s = s.replace(/\b(?:per|a|an|every|each)\s+(?:year|month|hour)\b(?!\s*(?:invest|sip))|\b(?:yearly|annual|annually)\b/g, (x) => (/every month/.test(x) ? x : ' '));
    return { text: s.replace(/^\s*(?:how much|what is|what will|what)\b/, ' ').replace(/\s+/g, ' ').trim(), v, how: /\bhow much\b/.test(s) };
  }
  // The tool and the filled-in numbers for a sentence, or null. The caller checks the numbers and works out the answer.
  function ask(q) {
    const { text, v, how } = read(q); if (v.m === undefined && (v.r === undefined || v.n === undefined)) return null;
    const percent = q.toLowerCase().match(/(\d+(?:\.\d+)?)\s*(?:%|percent|per cent)\s*of\s*[₹$£]?\s*([\d,.]+)\s*(k|lakhs?|crores?|million)?\s*$/);
    if (percent && has('percentage')) return { id: 'percentage', put: { mode: 'of', a: percent[1], b: String(+percent[2].replace(/,/g, '') * (SIZE[percent[3]] || 1)) } };
    if (!text.replace(/[^a-z]/g, '')) return null;
    const top = search(text, 1)[0]; if (!top || !(TAKES[top.id] || V.states?.[top.id])) return null;
    let id = top.id; if (v.hour && has('pay-rate') && v.m !== undefined) return { id: 'pay-rate', put: { amount: String(v.m), per: 'hour' } };
    // “How much SIP for 1 crore” asks for the monthly amount, not for the result of paying a crore a month.
    if (id === 'sip' && (how || /\b(need|needed|required|reach|get|make|become|target)\b/.test(text)) && v.m >= (IN ? 5e5 : 2e4)) id = 'goal';
    const to = TAKES[id] || TAKES['take-home'], put = {};
    if (v.m !== undefined) { let m = v.m; if (to.per === 'year' && v.month && !v.lpa) m *= 12; if (to.per === 'month' && v.year && !v.month) m /= 12; if ((id === 'salary' || id === 'income-tax') && m < 100 && IN) m *= 1e5; put[to.m] = String(Math.round(m * 100) / 100); }
    if (id === 'mortgage' && v.m) { const t = TOOLS.find((x) => x.id === id); if (t.f.some((f) => f.k === 'down')) { put.price = String(Math.round(v.m * 1.25)); put.down = String(Math.round(v.m * 0.25)); } } // the amount is the loan, after 20% down
    if (v.r !== undefined && to.r) put[to.r] = String(v.r);
    const months = v.months ?? (v.n !== undefined ? v.n * 12 : undefined), n = v.n ?? (v.months % 12 === 0 ? v.months / 12 : undefined);
    if (to.n && n !== undefined) put[to.n] = String(n); if (to.months && months !== undefined) put[to.months] = String(months);
    if (id === 'goal') put.inf = '0'; // the amount in the question is the amount wanted on that day
    return Object.keys(put).length ? { id, put } : null;
  }
  // Everything to show for what was typed: the filled-in tool, if the words hold numbers, and the list.
  function find(q) {
    const a = ask(q); if (!a) return { ask: null, list: search(q) };
    const t = TOOLS.find((x) => x.id === a.id) || V.states[a.id], rest = search(read(q).text);
    return { ask: a, list: [{ id: t.id, n: t.name, d: t.q }, ...rest.filter((e) => e.id !== t.id)].slice(0, 6) };
  }
  EE.find = { find, search, ask, read };
})();
