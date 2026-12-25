/* Reads a question with numbers, such as “12 lpa with 2 lakh variable”, and fills in the right calculator.
   Every number gets a role (loan, rate, payment …). If one number, place or condition cannot be used, no answer is shown:
   the search asks one short question, or opens the tool with only the parts that are sure. No DOM access; nothing is sent. */
(function () {
  const EE = window.EE, { TOOLS, CO, F } = EE, FM = EE.form, { search, spell, learn, WORDS, STOP } = EE.find, c = CO.id, IN = c === 'in', Y = CO.sym;
  const tool = (id) => TOOLS.find((t) => t.id === id), has = (id) => !!tool(id);
  const PAY = IN ? 'salary' : 'take-home', HOME = IN ? 'emi' : 'mortgage';

  /* ---------- words that stand for a number or a time ---------- */
  const SIZE = { k: 1e3, thousand: 1e3, m: 1e6, mn: 1e6, mil: 1e6, million: 1e6, millions: 1e6, ...(IN ? { l: 1e5, lac: 1e5, lacs: 1e5, lakh: 1e5, lakhs: 1e5, lpa: 1e5, cr: 1e7, crore: 1e7, crores: 1e7 } : { lakh: 1e5, lakhs: 1e5, crore: 1e7, crores: 1e7 }) };
  const COUNT = { a: 1, an: 1, one: 1, two: 2, three: 3, four: 4, five: 5, six: 6, seven: 7, eight: 8, nine: 9, ten: 10, eleven: 11, twelve: 12, fifteen: 15, twenty: 20, 'twenty five': 25, thirty: 30, forty: 40, fifty: 50, hundred: 100, half: 0.5, zero: 0 };
  const TIME = { year: 'years', years: 'years', yr: 'years', yrs: 'years', y: 'years', month: 'months', months: 'months', mth: 'months', mths: 'months', mo: 'months', mos: 'months', week: 'weeks', weeks: 'weeks', day: 'days', days: 'days', hour: 'hours', hours: 'hours', hrs: 'hours' };
  const UNIT = [...Object.keys(SIZE), ...Object.keys(TIME)].sort((a, b) => b.length - a.length).join('|');
  const NUMBER = new RegExp(`(?<![\\w.,])(-\\s?)?(us\\$|c\\$|ca\\$|a\\$|au\\$|rs\\.?\\s?|inr\\s?|usd\\s?|gbp\\s?|cad\\s?|aud\\s?|[₹$£€])?\\s?(-\\s?)?(\\d+(?:\\.\\d+)?|\\.\\d+)\\s*-?\\s*(%|percent\\b|per cent\\b|pct\\b|(?:${UNIT})(?![a-z]))?(?![\\d%]|\\.\\d|,\\d|[a-z])`, 'g');
  const OWN = { in: /^(₹|rs|inr)/, us: /^(\$|us)/, uk: /^(£|gbp)/, ca: /^(\$|c\$|ca)/, au: /^(\$|a\$|au)/ }[c];

  /* ---------- places ---------- */
  const flat = (s) => s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[.,()]/g, '').trim();
  const PLACES = []; // [words, code, note]
  if (c === 'us') { for (const [k, s] of Object.entries(window.World.WORLD.us.states)) PLACES.push([flat(s.n), k]); PLACES.push(['washington dc', 'DC'], ['washington d c', 'DC'], ['washington state', 'WA']); for (const [n, k, own] of [['new york city', 'NY', 1], ['nyc', 'NY', 1], ['los angeles', 'CA'], ['san francisco', 'CA'], ['san diego', 'CA'], ['san jose', 'CA'], ['chicago', 'IL'], ['houston', 'TX'], ['dallas', 'TX'], ['austin', 'TX'], ['seattle', 'WA'], ['boston', 'MA'], ['miami', 'FL'], ['orlando', 'FL'], ['atlanta', 'GA'], ['denver', 'CO', 1], ['philadelphia', 'PA', 1], ['pittsburgh', 'PA', 1], ['phoenix', 'AZ'], ['las vegas', 'NV'], ['detroit', 'MI', 1], ['minneapolis', 'MN'], ['charlotte', 'NC'], ['nashville', 'TN'], ['baltimore', 'MD', 1], ['columbus', 'OH', 1], ['cleveland', 'OH', 1]]) PLACES.push([n, k, own && 'city']); }
  if (c === 'ca') { for (const [k, n] of Object.entries(window.World.WORLD.ca.names)) PLACES.push([flat(n), k]); for (const [n, k, own] of [['pei', 'pe'], ['newfoundland', 'nl'], ['toronto', 'on', 1], ['ottawa', 'on', 1], ['mississauga', 'on', 1], ['brampton', 'on', 1], ['hamilton', 'on', 1], ['montreal', 'qc', 1], ['quebec city', 'qc', 1], ['laval', 'qc', 1], ['vancouver', 'bc'], ['victoria', 'bc'], ['calgary', 'ab'], ['edmonton', 'ab'], ['winnipeg', 'mb'], ['halifax', 'ns'], ['regina', 'sk'], ['saskatoon', 'sk']]) PLACES.push([n, k, own && 'city']); }
  if (c === 'uk') for (const [n, k] of [['scotland', 'scotland'], ['scottish', 'scotland'], ['glasgow', 'scotland'], ['edinburgh', 'scotland'], ['aberdeen', 'scotland'], ['england', 'england'], ['english', 'england'], ['london', 'england'], ['manchester', 'england'], ['birmingham', 'england'], ['northern ireland', 'england'], ['belfast', 'england'], ['wales', 'wales'], ['welsh', 'wales'], ['cardiff', 'wales']]) PLACES.push([n, k]);
  if (c === 'au') for (const [n, k] of [['new south wales', 'nsw'], ['nsw', 'nsw'], ['sydney', 'nsw'], ['victoria', 'vic'], ['vic', 'vic'], ['melbourne', 'vic'], ['queensland', 'qld'], ['qld', 'qld'], ['brisbane', 'qld'], ['western australia', 'wa'], ['perth', 'wa'], ['south australia', 'sa'], ['adelaide', 'sa'], ['tasmania', 'tas'], ['hobart', 'tas'], ['canberra', 'act'], ['australian capital territory', 'act'], ['northern territory', 'nt'], ['darwin', 'nt']]) PLACES.push([n, k]);
  PLACES.sort((a, b) => b[0].length - a[0].length);
  // Short codes that are also normal words count only in capital letters.
  const CODES = c === 'us' ? Object.keys(window.World.WORLD.us.states) : c === 'ca' ? Object.keys(window.World.WORLD.ca.names).map((k) => k.toUpperCase()) : c === 'au' ? ['NSW', 'VIC', 'QLD', 'WA', 'SA', 'TAS', 'ACT', 'NT'] : [];
  const WORDLIKE = new Set('in or me hi ok oh pa ma la de id ms md mo co al ct ar mt nd on nl pe mb sa wa act tas nt ca ne sd wi ia ks va ga il ri vt nh ky'.split(' '));
  const placeNames = new Set(PLACES.flatMap(([n]) => n.split(' ')).filter((w) => w.length > 3));
  // The question on each calculator that a place answers.
  const AT = { us: { 'take-home': 'state', 'self-employed': 'state' }, uk: { 'take-home': 'scot', 'self-employed': 'scot', 'stamp-duty': 'place' }, ca: { 'take-home': 'prov', 'self-employed': 'prov', 'land-transfer-tax': 'place', 'gst-hst': 'p' }, au: { 'stamp-duty': 'state' }, in: {} }[c];
  const placeAs = (id, k) => (AT[id] === 'scot' ? (k === 'scotland' ? 'yes' : 'no') : k);

  /* ---------- what each number can be ---------- */
  // k: the question it fills. is: the kind of number. cue: words next to it. main: it needs no word next to it. per: the amount is for a month or a year.
  const RATE = /^(rate|interest|apr|return|returns|growth|yield|cagr)$/, m = (k, cue, o) => ({ k, is: 'money', cue, ...o }), pc = (k, o) => ({ k, is: 'pct', cue: RATE, main: true, ...o }), yr = (k = 'n', o) => ({ k, is: 'time', main: true, cue: /^(term|tenure|for|over|years)$/, ...o });
  const main = (k, cue, o) => m(k, cue, { main: true, ...o });
  const EXTRA = /^(extra|overpay|overpaying|overpayment|additional)$/, DOWN = /^(down|deposit|downpayment|upfront)$/, DEBT = /^(debt|owe|owed|owing|balance|outstanding|loan|card|hecs|help)$/, EARN = /^(salary|income|earn|earning|earnings|wage|ctc|lpa|package|gross|pay|job|offer|make|paid)$/, PAYING = /^(paying|payment|payments|pay|repay|repaying|emi|instalment)$/;
  const step = { k: 'step', is: 'pct', cue: /^(step|stepup|increase|increasing|raise|hike|topup)$/ }, inf = { k: 'inf', is: 'pct', cue: /^inflation$/ };
  const SPEC = {
    sip: [main('m', /^(sip|invest|investing|investment|save|saving|monthly)$/, { per: 'month' }), pc('r'), yr(), step, inf],
    'step-up-sip': [main('m', /^(sip|invest|monthly)$/, { per: 'month' }), pc('r'), yr(), step],
    lumpsum: [main('p', /^(lump|lumpsum|invest|investment|once|deposit)$/), pc('r'), yr()],
    emi: [main('p', /^(loan|borrow|principal|price|home|house|flat|property|car|bike)$/), pc('r'), yr(), m('fee', /^(fee|fees|charges|processing)$/), m('down', DOWN, { pctOf: 'p' })],
    loan: [main('p', /^(loan|borrow|principal|car)$/), pc('r'), yr(), m('x', EXTRA, { per: 'month' }), m('down', DOWN, { pctOf: 'p' })],
    mortgage: [main('price', /^(home|house|property|flat|apartment|condo|price|mortgage|loan|borrow|costs?|worth)$/), m('down', DOWN, { pctOf: 'price' }), pc('r'), yr('n', c === 'ca' || c === 'uk' ? { cue: /^(amortization|amortisation|amortized|amortised|tenure|over|mortgage)$/ } : {}), ...(c === 'ca' || c === 'uk' ? [{ k: 'fixed', is: 'time', cue: c === 'ca' ? /^(term|renewal|renew|renews|fixed)$/ : /^(fixed|fix|deal|term)$/ }] : []), m('x', EXTRA, { per: 'month' }), ...(c === 'us' ? [{ k: 'tax', is: 'pct', cue: /^tax$/ }, m('ins', /^insurance$/, { per: 'year' }), m('hoa', /^hoa$/, { per: 'month' })] : []), ...(c === 'au' ? [m('offset', /^offset$/)] : [])],
    card: [main('bal', DEBT), pc('rate'), m('pay', PAYING, { per: 'month', monthly: true, need: 'How much do you pay each month?' }), m('more', EXTRA, { per: 'month' }), yr('by')],
    prepay: [main('p', /^(loan|left|outstanding|balance|principal|home|owe)$/), pc('r'), yr(), { k: 'pre', is: 'money', cue: /^(prepay|prepaying|prepayment|extra|part|additional|overpay|bonus|lump|lumpsum)$/ }],
    payday: [main('cash', /^(have|got|balance|account|bank|left)$/), m('bills', /^bills?$/), m('buy', /^(buy|buying|afford|purchase|costs?|costing|phone|shoes|ticket|dress|gift|trip|spend)$/), m('keep', /^(keep|safe|buffer|untouched)$/), { k: 'payday', is: 'time', as: 'days', cue: /^(payday|salary|paycheck|in|days?|next)$/ }],
    'help-debt': [main('debt', DEBT), m('salary', EARN, { per: 'year' }), m('extra', EXTRA, { per: 'year' })],
    'student-loan': [main('balance', DEBT), m('salary', EARN, { per: 'year' }), m('extra', EXTRA, { per: 'month' })],
    salary: [main('ctc', EARN, { per: 'year' }), m('bonus', /^(variable|bonus|incentive|incentives|performance)$/, { per: 'year', pctOf: 'ctc' }), m('fixed', /^fixed$/, { per: 'year' }), { k: 'basic', is: 'pct', cue: /^basic$/ }, m('pt', /^proftax$/, { per: 'year' })],
    'take-home': [main('salary', EARN, { per: 'year' }), { us: { k: 'give', is: 'pct', cue: /^(retire401|contribution|contributing|contribute)$/ }, uk: { k: 'pension', is: 'pct', cue: /^(pension|contribution|contributing|contribute|sacrifice)$/ }, ca: { k: 'give', is: 'pct', cue: /^(rrsp|contribution|contributing|contribute)$/ } }[c], c === 'us' && m('health', /^(health|insurance)$/, { per: 'month' }), c === 'us' && { k: 'local', is: 'pct', cue: /^(city|local|county)$/ }].filter(Boolean),
    'income-tax': [main('income', EARN, { per: 'year' }), m('c80', /^(sec80c|ppf|elss)$/, { per: 'year' }), m('home', /^interest$/, { per: 'year' }), m('hra', /^hra$/, { per: 'year' }), m('nps', /^nps$/, { per: 'year' })],
    goal: [main('goal', /^(goal|target|need|reach)$/), pc('r'), yr(), m('saved', /^(saved|already|have)$/)], 'goal-date': [main('goal', /^(goal|target|need|reach|save|get)$/), pc('r'), m('m', /^(monthly|month|saving|investing)$/, { per: 'month' }), m('saved', /^(saved|already|have)$/)],
    fd: [main('p', /^(fd|deposit)$/), pc('r'), yr('n', { as: 'months' })], rd: [main('m', /^(rd|deposit|monthly)$/, { per: 'month' }), pc('r'), yr('n', { as: 'months' })], ppf: [main('y', /^(ppf|deposit|invest)$/, { per: 'year' }), pc('r'), yr()],
    swp: [main('c', /^(savings|corpus|swp|have|from|pot)$/), m('w', /^(withdraw|withdrawing|withdrawal|take|taking|monthly|month)$/, { per: 'month', monthly: true }), pc('r'), yr()],
    inflation: [main('p', /./), { k: 'inf', is: 'pct', cue: /^inflation$/, main: true }, yr()], 'simple-interest': [main('p', /./), pc('r'), yr()],
    affordability: [main('income', EARN, { per: 'year' }), m('down', DOWN), pc(tool('affordability')?.f.find((f) => /rate/i.test(f.l))?.k || 'r'), yr('years')],
    retirement: [main('expense', /^(expense|expenses|spend|spending|need|month|monthly)$/, { per: 'month' }), m('saved', /^(saved|savings|already|have)$/), { k: 'retire', is: 'age', cue: /^(retire|retiring|retirement)$/ }, { k: 'age', is: 'age', cue: /^(age|aged|old|am|im)$/ }], fire: [main('expense', /^(expense|expenses|spend|spending|need|month|monthly)$/, { per: 'month' }), m('saved', /^(saved|savings|already|have)$/)],
    'pay-rise': [main('pay', EARN, { per: 'year' }), { k: 'x', is: 'pct', cue: /^(rise|raise|hike|increase|increment)$/, main: true }], 'stamp-duty': [main('price', /./)], 'land-transfer-tax': [main('price', /./)], gst: [main('a', /./), { k: 'rate', is: 'pct', main: true, cue: /^(gst|rate)$/ }], vat: [main('a', /./)], 'sales-tax': [main('a', /./), pc('r')], 'gst-hst': [main('a', /./)], 'pay-rate': [main('amount', /./), { k: 'hours', is: 'hours', main: true, cue: /./ }],
    super: [main('balance', /^(super|superannuation|balance|have)$/), m('salary', EARN, { per: 'year' }), { k: 'age', is: 'age', cue: /^(age|aged|old|am|im)$/ }],
    'self-employed': [main('earn', EARN, { per: 'year' }), m('costs', /^(costs?|expenses?)$/, { per: 'year' })], 'education-loan': [main('p', DEBT), pc('r'), yr('years')], maternity: [main('pay', EARN, { per: 'year' })], ei: [main('pay', EARN, { per: 'year' })], rrif: [main('balance', /./)],
  };
  // Conditions that no calculator here can count. With one of these, an answer would be about something else.
  const CANNOT = [[/\bmedicare levy surcharge\b/, 'the Medicare levy surcharge'], [/\broth ira\b.*\b(salary|paycheck|pay)\b|\b(salary|paycheck|pay)\b.*\broth ira\b/, 'a Roth IRA, because it is not taken from your pay'], [/\b(joining|signing|sign on|retention|relocation) bonus\b/, 'a one-time bonus'], [/\binterest[- ]only\b/, 'an interest-only loan'], [/\b(balloon|moratorium|holiday period)\b/, 'a payment break or a balloon payment'], [/\bpart[- ]time\b/, 'part-time work'], [/\b(blind|disabled)\b/, 'extra allowances'], [/\b(compounded|compounding) (daily|weekly|quarterly|continuously)\b/, 'how often interest is added'], [/\b(non ?resident|nri|visa|backpacker|working holiday)\b/, 'tax for people who are not residents'], [/\b(salary|pay|job|jobs|incomes?)\b.*\b(two|second|both) jobs?\b|\bsecond job\b/, 'more than one job']];
  if (!IN) CANNOT.push([/\b(bonus|commission|overtime)\b/, 'a bonus, commission or overtime']);

  /* ---------- reading ---------- */
  const NEAR = new Set('a an the of at is my in per for and on to with i am im be was it will from every each by'.split(' '));
  function read(q) {
    const said = [], facts = {}, issues = [], raw = ` ${q.replace(/[’‘]/g, "'").replace(/[−–—]/g, '-')} `;
    let s = raw.normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/\b1st\b/gi, 'first').replace(/\b2nd\b/gi, 'second');
    const places = [], letters = s.replace(/[^A-Za-z]/g, ''), shout = letters.length > 3 && letters === letters.toUpperCase();
    if (c === 'us') s = s.replace(/\bwashington,?\s+d\.?\s?c\b\.?/gi, ' DC ');
    // Codes first, while capital letters are still there.
    for (const k of CODES) s = s.replace(new RegExp(`(?<![\\w$])(?:${k}${WORDLIKE.has(k.toLowerCase()) ? '' : `|${k.toLowerCase()}`})(?![\\w$])`, 'g'), (w) => (shout && WORDLIKE.has(k.toLowerCase()) ? w : ` @${c === 'us' ? k : k.toLowerCase()} `));
    const HELP = c === 'au' && (!shout || letters === 'HELP') && /\bHELP\b/.test(s);
    s = s.toLowerCase().replace(/@(\w+)/g, (_, k) => '@' + (c === 'us' ? k.toUpperCase() : k));
    // Names that contain a number but are not amounts.
    s = s.replace(/(?<![$\d.,])401\s?\(?k\)?/g, ' retire401 ').replace(/\b(?:section |sec )?80\s?(cc)?[cd]\b/g, ' sec80c ').replace(/\b(1099|w-?2)\b/g, ' ').replace(/\b529\b(?! ?(k|%))/g, ' plan529 ').replace(/\b44\s?ad(a)?\b/g, ' presumptive ').replace(/\b50[ /-]30[ /-]20\b/g, ' budget ').replace(/\b(nifty|sensex|form|class|s&p|asx|ftse)\s?\d+\b/g, ' $1 ');
    if (c === 'uk') s = s.replace(/\bplan\s?-?\s?([1245])\b/g, (_, n) => { facts.plan = facts.plan && facts.plan !== n ? '?' : n; return ' studentplan '; }).replace(/\bpost ?grad(uate)?( loan)?\b/g, () => { facts.pg = true; return ' studentplan '; });
    s = s.replace(/\b(?:every (?:2|two|other) weeks?|bi-?weekly|fortnightly|(?:per|a|each|every) fortnight|fortnight)\b/g, ' freq26 ').replace(/\b(?:semi-?monthly|twice (?:a month|monthly)|two times a month|(?:2|two) times (?:a|per) month)\b/g, ' freq24 ').replace(/\b(?:weekly|(?:per|a|each|every) week)\b/g, ' freq52 ');
    s = s.replace(/\b(?:per|a|an|each|every) (?:month|mth)\b|\/\s?(?:month|mth|mo)\b|\bp\.?m\b|\bmonthly\b/g, ' monthly ').replace(/\b(?:per|a|each) (?:year|annum)\b|\/\s?(?:year|yr)\b|\bp\.?a\b|\b(?:yearly|annually|annual)\b/g, ' yearly ').replace(/\b(?:per|an|each) hour\b|\/\s?(?:hour|hr)\b|\bhourly\b/g, ' hourly ');
    s = s.replace(/\blakhs?\s+yearly\b/g, ' lpa ').replace(/\bl\.?\s?p\.?\s?a\b/g, ' lpa ').replace(/\b(?:interest[- ]free|(?:no|without) interest|no cost)\b/g, ' 0% interest ');
    s = s.replace(new RegExp(`\\b(${Object.keys(COUNT).sort((a, b) => b.length - a.length).join('|')})\\s+(?=(?:lakhs?|crores?|million|thousand|percent|per cent|years?|months?)\\b)`, 'g'), (_, w) => COUNT[w] + ' ');
    // 1,00,000 and 100,000 are fine. 5,0 and 1,2,3 are not numbers.
    s = s.replace(/(?<![\d,.])\d{1,3}(?:,\d{2,3})*,\d{3}(?![\d,])/g, (x) => x.replace(/,/g, ''));
    s = s.replace(/(\d)\s?\+\s?(?=[₹$£\d])/g, '$1 plus ').replace(/\+/g, ' plus ').replace(/\bminus\s+(?=[₹$£]?\d)/g, '-');
    if (/\d\s?(-|to)\s?[₹$£]?\d/.test(s.replace(/\b20\d\d\s?-\s?\d\d(\d\d)?\b/g, ''))) issues.push('Type one number instead of a range, or use “vs” to compare two.');
    s = s.replace(/\b(?:fy|ay|tax year)?\s?(20[2-3]\d)\s?[-/]\s?(?:20)?\d\d\b/g, (_, y) => { facts.year = y; return ' '; });
    const nums = [];
    s = s.replace(NUMBER, (all, neg, cur, neg2, x, u, at) => {
      if (!u && !cur && /^20[2-3]\d$/.test(x) && !/^\s*(monthly|yearly|sip|salary|freq)/.test(s.slice(at + all.length)) && /\d/.test(s.replace(all, ''))) { facts.year = x; return ' '; }
      const lead = /^\s/.test(all) ? ' ' : '';
      if (cur && !OWN.test(cur.trim())) issues.push(`This page works in ${Y}. Choose your country at the top, or type the amount in ${Y}.`);
      const time = TIME[u], pct = u && /^(%|p)/.test(u), v = +x * (SIZE[u] || 1) * (neg || neg2 ? -1 : 1);
      nums.push({ v: Math.round(v * 1e6) / 1e6, is: pct ? 'pct' : time === 'hours' ? 'hours' : time ? 'time' : cur || SIZE[u] ? 'money' : 'plain', time, lpa: u === 'lpa', text: all.trim() });
      return `${lead} #${nums.length - 1} ${u === 'lpa' ? 'lpa ' : ''}`;
    });
    if (/\d/.test(s.replace(/#\d+/g, '').replace(/freq\d+|retire401|sec80c|plan529/g, '')) || /[€]/.test(s)) issues.push('One of the numbers could not be read. Please type it again.');
    // Places, with typing mistakes corrected.
    const words = s.replace(/[^a-z0-9#@A-Z%\s-]/g, ' ').replace(/-/g, ' ').split(/\s+/).filter(Boolean).map((w) => (/^[#@]|\d/.test(w) || w.length < 4 || STOP.has(w) || NEAR.has(w) ? w : fix(w)));
    s = ` ${words.join(' ')} `;
    for (const [n, k, note] of PLACES) { const at = s.indexOf(` ${n} `); if (at >= 0) { s = s.replace(` ${n} `, ` @${k} `); if (note) facts.city = n; } }
    s = s.replace(/ (?:outside|not in|not|excluding|except|outside of|near) (?=@(?:on|qc) )/, () => { if (c !== 'ca' || !facts.city) return ' not '; facts.away = true; return ' '; });
    for (const x of s.matchAll(/ @(\w+)(?= )/g)) { const before = s.slice(0, x.index).trim().split(' ').pop(); if (/^(not|except|excluding|without)$/.test(before)) issues.push('Type the place you want, not the one to leave out.'); else if (!places.includes(x[1])) places.push(x[1]); }
    // Other conditions. What someone says must reach the calculator, or no number is shown.
    const say = ` ${s.replace(/ @\w+/g, '').trim()} `; // the words without places
    const take = (re, k, v) => { if (re.test(s)) { facts[k] = v; s = s.replace(re, ' '); } };
    if (c === 'au') {
      take(/ (?:no|without|not? any) (?:hecs|help)(?: debt| loan)? /, 'help', 'no');
      if (/ hecs | help (?:debt|loan) | student loan | study loan /.test(s) || HELP) facts.help ||= 'yes';
      take(/ (?:plus|and|excl|excluding|exclusive of|without|before|not including|on top of) (?:super|superannuation) /, 'inside', 'no'); if (!facts.inside) take(/ (?:incl|includes?|including|inclusive of|inc) (?:super|superannuation) | (?:super|superannuation) (?:included|inclusive) | total package /, 'inside', 'yes'); else if (/ (incl\w*|inc) super| total package /.test(s)) issues.push('Super cannot be both inside the amount and on top of it. Which one is it?');
    }
    // Homes: who is buying, and what.
    if (AT['stamp-duty'] || AT['land-transfer-tax']) {
      const first = / (?:first time|first (?:home|house|property|flat|apartment|condo|purchase|buyer)|ftb|never owned) /.test(say), live = / (?:replac\w+ (?:my |our |the )?(?:main|current|old|only)|moving (?:home|house)|move (?:home|house)|owner occupie[rd]|to live in|next home|main (?:home|residence)|primary residence) /.test(say), rent = / (?:buy to let|btl|investor|investment|invest|rental|rent out|landlord) /.test(say), extra = / (?:second|another|additional|extra|holiday|third) (?:home|house|property|flat|apartment|dwelling) /.test(say);
      facts.who = [first && 'first', rent && 'rent', extra && !live && 'extra', live && !first && 'live'].filter(Boolean);
      if (/ (?:new build|newly built|brand new|off the plan|new home|new house) /.test(say)) facts.fresh = 'yes'; else if (/ (?:existing|established|resale) /.test(say)) facts.fresh = 'no'; if (/ (?:vacant land|block of land|land only|empty plot) /.test(say)) issues.push('This calculator is for a home, not for land without one.'); if (/ (?:foreign buyer|foreigner|from abroad|overseas buyer) /.test(say)) issues.push('This calculator does not add the extra tax for buyers from abroad.');
    }
    if (c === 'ca' || c === 'au') { if (/ accelerated | rapid /.test(say)) facts.fast = true; s = s.replace(/ (?:regular|normal|standard|non accelerated) (?=freq26)/, ' '); }
    if (c === 'uk') take(/ (?:no|without|without a|zero|not paying) (?:work |workplace |company )?pension(?: contributions?)? | opted out of (?:the )?pension /, 'nopension', true);
    if (c === 'us') { take(/ (?:no|without|zero) retire401(?: contributions?)? /, 'nogive', true); const roth = / roth /.test(say), pre = / (?:traditional|pre tax|pretax|before tax) (?:\S+ )*retire401 | retire401 (?:\S+ )*(?:traditional|pre tax|pretax|before tax) /.test(say); if (roth && pre) issues.push('Is the 401(k) Roth or traditional? Please use one.'); else if (/ retire401 /.test(say)) facts.roth = roth ? 'yes' : pre ? 'no' : undefined; }
    if (c === 'ca') take(/ (?:no|without|zero) rrsp(?: contributions?)? /, 'nogive', true);
    if (c === 'au' && / medicare /.test(say) && / (?:exempt\w*|exemption|no|without|free) /.test(say)) { issues.push('This calculator always takes the Medicare levy off. If you are exempt for the whole year, your pay is higher than it shows.'); }
    if (c === 'us') { take(/ (?:married|jointly|filing jointly|married filing jointly) (?:filing jointly |jointly )?/, 'status', 'joint'); take(/ head of household /, 'status', 'head'); if (/ separately /.test(s)) issues.push('Filing separately is not in this calculator.'); if (/ single /.test(s)) { if (facts.status) issues.push('We found two ways of filing taxes. Please use one.'); take(/ single /, 'status', 'single'); } }
    if (IN) {
      const two = / (?:old|new) (?:tax )?(?:regime )?(?:vs|versus|or|and) (?:old|new) /.test(s), old = two || / old (?:tax )?regime /.test(s), fresh = two || / new (?:tax )?regime /.test(s); if (old !== fresh) facts.regime = old ? 'old' : 'new'; else if (old) facts.regime = 'both';
      take(/ (?:no|without|zero|excluding|0) (?:professional tax|profession tax|p tax) /, 'pt', '0'); s = s.replace(/ (?:professional|profession) tax(?: of)? /, ' proftax ');
      take(/ (?:no|without|zero|excluding|excl|minus) gratuity /, 'grat', 'no'); if (!facts.grat && / (?:lpa|ctc|salary|package) /.test(s)) take(/ (?:with|including|incl|includes) gratuity /, 'grat', 'yes');
      if (/ (?:adjusted for|after|adjusting for|with|considering|including|minus|less) inflation | inflation adjusted | in todays money | todays (?:money|value) | real (?:value|terms|return) /.test(say)) facts.real = true;
      take(/ (?:no|without|excluding) (?:pf|epf|provident fund) /, 'pf', 'none'); take(/ (?:no|without|zero|excluding) (?:bonus|variable)(?: pay)? /, 'nobonus', true);
      if (/ (?:including|includes?|incl|inclusive|inside|within|out of which|of which|has) /.test(s)) facts.inside = 'yes'; if (/ (?:plus|additional|extra|separate|on top|over and above|excluding|excl) /.test(s)) facts.inside = facts.inside ? '?' : 'no';
    }
    for (const [re, n] of CANNOT) if (re.test(s)) issues.push(`This calculator cannot count ${n}.`);
    if (/ (?:not|without|except|excluding|dont|never) /.test(s) && !(IN && facts.inside)) issues.push('We are not sure what you want to leave out.');
    const left = s.trim().split(/\s+/); // words, #0 for a number and @TX for a place
    nums.forEach((n, i) => { n.at = left.indexOf('#' + i); const next = left[n.at + 1] === 'lpa' ? left[n.at + 2] : left[n.at + 1], prev = left[n.at - 1]; n.per = { monthly: 'month', yearly: 'year', hourly: 'hour', freq52: '52', freq26: '26', freq24: '24' }[next] || (prev === 'monthly' ? 'month' : prev === 'yearly' ? 'year' : undefined); if (n.lpa) n.per = 'year'; });
    const freq = left.map((w, i) => [w.match(/^freq(\d+)$/)?.[1], i]).filter(([f, i]) => f && !/^(money|plain)$/.test(nums[(left[i - 1] || '').match(/^#(\d+)$/)?.[1]]?.is)).map(([f]) => f)[0];
    return { words: left, nums, places, facts, issues, freq, plain: left.filter((w) => !/^[#@]|^freq/.test(w)).join(' ') };
  }
  // The words of the calculators, so that “varible” and “salry” are understood.
  const VOCAB = 'salary variable bonus including included package mortgage deposit credit card student loan scotland england monthly paying payment interest years months married single versus house price home regime super professional gratuity roth traditional accelerated biweekly amortization first second buyer investor investment rental prepay prepaying prepayment inflation adjusted pension exemption toronto'.split(' ');
  learn([...VOCAB, ...placeNames]);
  const KEEP = new Set('versus with without including excluding plus paying paid inside extra than into over down over under about have take make makes need work live want give only also just both same more less this that they them then when where from your what will much rate rates term terms cost costs time roth pre todays adjusted outside every each proftax '.trim().split(' '));
  const fix = (w) => (KEEP.has(w) ? w : spell(w));

  /* ---------- which calculator ---------- */
  function choose(r, picks) {
    const t = ` ${r.words.join(' ')} `, is = (re) => re.test(t), money = r.nums.filter((n) => ['money', 'plain'].includes(n.is)), pay = is(/ (salary|lpa|ctc|package|wage|earn|earning|paycheck|income|take home|in hand|net|gross) /) || (is(/ pay /) && !is(/ pay off /) && r.places.length > 0);
    const other = is(/ (income tax|tax slab|loan eligibility|afford|borrowing|borrow|hike|rise|raise|increment|freelancer?|self employed|sole trader|maternity|redundancy|gratuity|budget|gst|vat|hra|epf|nps|retire|retirement|child benefit|pension pot|capital gains|unemployment|sip|invest|emi|insurance|per hour) /);
    if (has('payday') && money.length && is(/ (payday|pay day|salary day|(till|until|before) (my )?(next )?(salary|paycheck|pay)) /) && !is(/ (loan|advance|borrow|tax) /)) return 'payday';
    if (money.length && is(/ (stamp duty|land transfer tax|sdlt|lbtt|property transfer tax|transfer duty) /)) for (const id of ['stamp-duty', 'land-transfer-tax']) if (has(id)) return id;
    if (IN && has('prepay') && money.length && is(/ (prepay|prepaying|prepayment|part payment|part prepayment) /) && is(/ (loan|emi|home|outstanding|left) /)) return 'prepay';
    if (money.some((n) => n.per === 'hour') && has('pay-rate')) return 'pay-rate';
    if (is(/ credit card | card (debt|balance|bill|payoff) /) && !is(/ balance transfer /) && has('card')) return 'card';
    if (c === 'uk' && r.facts.plan && money.length === 2 && is(/ (loan|owe|debt|balance) /)) return 'student-loan';
    if (c === 'uk' && r.facts.plan && !pay && money.length === 1) return picks.role === 'loan' ? 'student-loan' : picks.role === 'pay' ? PAY : (r.role = true, PAY);
    if (c === 'au' && is(/ (super|superannuation) /) && !other && money.length === 1) return picks.super === 'have' ? 'super' : PAY;
    if (c === 'au' && r.facts.inside && !is(/ (retire|balance) /)) return PAY;
    if (c === 'au' && r.facts.help === 'yes' && has('help-debt')) return pay && !money.some((n) => /^(debt|owe|hecs|help|balance|loan)$/.test(r.words[n.at + 1]) || /^(debt|owe|balance)$/.test(r.words[n.at - 1])) ? PAY : 'help-debt';
    if (IN && money.length && (r.facts.grat || r.facts.pt !== undefined || is(/ proftax /))) return PAY;
    if (IN && money.length && is(/ (variable|bonus) /) && !is(/ (tax|share|stock) /)) return PAY;
    if ((pay || is(/ offers? /)) && !other) return PAY;
    if (is(/ (home|house|property|flat|apartment|condo|mortgage) /) && money.length && !is(/ (rent|afford|borrowing|stamp|refinance|remortgage|sell|sale|selling|rental|insurance|transfer|prepay|prepayment|extra|gains|eligibility|repair|tax) /)) return HOME;
    const top = search(r.plain.replace(/\b(monthly|yearly|hourly)\b(?!.*sip)/g, ' ').trim() || r.plain, 1)[0]?.id; if (!top) return null;
    const id = top.split('/')[0], how = is(/ how much | need | needed | required | reach | get | make | become | target /), big = Math.max(0, ...money.map((n) => n.v)) >= (IN ? 5e5 : 2e4);
    // “How much SIP for 1 crore” asks for the monthly amount, not for the result of paying a crore a month.
    return id === 'sip' && how && big && has('goal') ? 'goal' : SPEC[id] && has(id) ? id : null;
  }

  /* ---------- which number is what ---------- */
  function score(r, n, slot) {
    const fits = slot.is === 'money' ? n.is === 'money' || n.is === 'plain' || (n.is === 'pct' && slot.pctOf) : slot.is === 'pct' ? n.is === 'pct' || (n.is === 'plain' && n.v <= 60) : slot.is === 'time' ? n.is === 'time' : slot.is === 'hours' ? n.is === 'hours' : slot.is === 'age' && (n.is === 'plain' || n.time === 'years') && n.v < 100;
    if (!fits) return 0;
    let best = 0;
    for (const way of [1, -1]) for (let i = n.at + way, d = 0; i >= 0 && i < r.words.length && d < 4; i += way) {
      const w = r.words[i]; if (/^#/.test(w)) break; if (/^(vs|versus)$/.test(w)) break; if (slot.cue.test(w) && !(w === 'pay' && r.words[i + 1] === 'off')) { best = Math.max(best, (way > 0 ? 6 : 5.9) - d); break; } d += NEAR.has(w) ? 0.2 : 1;
    }
    if (n.is === 'plain' && slot.is === 'pct') return best >= 4.5 ? best - 1 : 0;
    if (n.is === 'pct' && slot.is === 'money') return best >= 4 ? best : 0;
    if (slot.monthly && n.per === 'month') best = Math.max(best, 5);
    return best || (slot.main ? 1 : 0);
  }
  function place(r, slots, nums) {
    let top = { s: -1, map: [] };
    const go = (i, used, s, map) => {
      if (i === nums.length) { if (s > top.s) top = { s, map: [...map] }; return; }
      slots.forEach((slot, j) => { if (used.has(j)) return; const x = score(r, nums[i], slot); if (x) { used.add(j); map.push([nums[i], slot, x]); go(i + 1, used, s + x + 0.5, map); map.pop(); used.delete(j); } });
      go(i + 1, used, s, map);
    };
    if (nums.length <= 6) go(0, new Set(), 0, []);
    return top.map;
  }
  const clean = (x) => String(Math.round(x * 100) / 100);

  // “What salary do I need to take home 5,000 a month?” The amount is what the person keeps, so the salary is worked out from it.
  const NET = /take ?home|in ?hand|after tax|\bnet\b/, WISH = /\b(need|needed|needs|required|requires?|what (yearly )?(salary|ctc|pay|income)|which salary|to gross|(salary|ctc|gross) for)\b/;
  function wish(q, picks) {
    const small = IN && /in ?hand/.test(q) && !/lpa|ctc|\ba year|per year|yearly|annum|annual|variable|bonus|regime/.test(q); // “50,000 in hand” is what reaches the bank
    if (!has(PAY) || !(small || WISH.test(q)) || !/salary|ctc|pay\b|gross|income|earn|net/.test(q) || !(NET.test(q) || /a month|per month|every month|each month|monthly/.test(q)) || /sip|invest|loan|mortgage|retire|fund|debt|card|house|home\b(?<!take home)(?<!takehome)|car\b|rent/.test(q)) return null;
    const all = [...q.matchAll(/([₹$£€]|rs\.? ?)?\s*(\d[\d,]*(?:\.\d+)?)\s*(k|lakhs?|lacs?|l|crores?|cr)?\b\s*(%?)/g)].filter((m) => !m[4]); if (all.length !== 1) return null;
    const [text, sign, digits, size] = all[0], v = +digits.replace(/,/g, '') * ({ k: 1e3, l: 1e5, c: 1e7 }[size?.[0]] || 1); if (!(v > 0) || (sign && !/rs/.test(sign) && sign !== EE.CO.sym.trim().slice(-1)) || (small && !WISH.test(q) && v > 5e5)) return null;
    const rest = q.replace(text, ' '), gone = /\b(what|which|is|are|do|does|i|you|we|the|my|a|an|to|in|for|of|on|get|have|must|should|can|much|how|need|needed|needs|require|required|requires|yearly|annual|salary|ctc|pay|income|gross|net|take|home|takehome|hand|inhand|after|tax|per|every|each|month|monthly|year|earn|make|keep|calculator|want|if|reverse|equivalent|convert|from|with|about|around)\b/g;
    const base = ask(`${IN ? '12 lakh ctc' : '100000 a year salary'} ${rest.replace(gone, ' ')}`, picks), k = IN ? 'ctc' : 'salary'; if (!base || base.id !== PAY || base.putB) return null; if (base.ask || base.stop) return base;
    const per = /month/.test(q) ? 'month' : /year|annual|annum/.test(rest.replace(/(yearly|annual) (?=salary|pay|ctc)/g, '')) ? 'year' : picks.wish;
    if (!per) return { ...base, ask: { key: 'wish', q: `Do you want to keep ${F.inr(v)} every month, or every year?`, choices: [['Every month', 'month'], ['Every year', 'year']] } };
    const goal = per === 'year' ? v / 12 : v, t = tool(PAY), a = EE.next.backwards(t, { ...FM.defaults(t), ...base.put }, goal); if (!a || a.err || a.none) return { ...base, stop: a?.err || 'Please check the amount.' };
    return { ...base, put: { ...base.put, [k]: String(a.x) }, notes: [`You want to keep ${F.inr(goal)} a month. This is the lowest yearly ${IN ? 'CTC' : 'pay'} that gives it.`, ...base.notes] };
  }

  // → null, or { id, put, putB, ask: { key, q, choices: [[label, value]] }, stop: a reason for not showing a number, notes }
  function ask(q, picks = {}) {
    const asked = q.trim().toLowerCase(), pct = asked.match(/^(?:what is |what's |how much is )?(\d+(?:\.\d+)?)\s*(?:%|percent|per cent)\s*of\s*[₹$£]?\s*(\d[\d,]*(?:\.\d+)?)\s*(k|lakhs?|crores?|million)?\s*\??$/);
    if (pct && has('percentage')) return { id: 'percentage', put: { mode: 'of', a: pct[1], b: String(+pct[2].replace(/,/g, '') * (SIZE[pct[3]] || 1)) }, notes: [] };
    if (q.length > 200) return null;
    const w = wish(asked, picks); if (w) return w; if (WISH.test(asked) && /salary|income|earn/.test(asked) && /buy|house|\bhome\b(?<!take home)|mortgage|loan|\bcar\b|rent|\bflat\b/.test(asked)) return null; // the amount is a price, not pay
    const r = read(q), { nums, facts, issues } = r; if (!nums.length || !(r.plain.replace(/[^a-z]/g, '') || facts.inside || facts.help)) return null;
    if (nums.every((n) => n.is === 'plain') && nums.length === 1 && !issues.length && !/ (sip|loan|salary|debt|deposit|mortgage|pay|invest|rent|income|ctc|earn|hourly|monthly|yearly|vat|gst|tax|card|save|saving|house|home|price|hecs|help|fd|rd|ppf) /.test(` ${r.words.join(' ')} `)) return null;
    let id = choose(r, picks); if (!id) return null;
    const out = { id, put: {}, notes: [] }, stop = (x) => { out.stop ||= x; };
    // “X vs Y”: the second number or place goes to option B.
    const vs = r.words.findIndex((w, i) => /^(vs|versus|or|compared|against)$/.test(w) && i), pair = [];
    let list = nums;
    if (vs > 0) {
      const a = nums.filter((n) => n.at < vs), b = nums.filter((n) => n.at > vs);
      const twin = b.map((n) => { const k = [...a].reverse().find((x) => (x.is === n.is || (['money', 'plain'].includes(x.is) && ['money', 'plain'].includes(n.is))) && x.time === n.time && !pair.some((p) => p[0] === x)); return k && [k, n]; });
      if (b.length && twin[0]) { pair.push(twin[0]); list = nums.filter((n) => n !== twin[0][1]); const [x, y] = twin[0]; if (x.is === 'plain' && y.is === 'money' && x.v < 1000 && y.v >= 1e3) x.v *= y.lpa || /lakh|lac|\bl$/.test(y.text) ? 1e5 : /k$/.test(y.text) ? 1e3 : 1; if (y.lpa) x.lpa = true; if (x.lpa) y.lpa = true; }
    }
    const offers = pair.length && id === PAY && ['money', 'plain'].includes(pair[0][0].is) && has('job-offer');
    const slots = SPEC[id], map = place(r, slots, list), got = Object.fromEntries(map.map(([n, slot, s]) => [slot.k, { n, slot, s }]));
    const used = new Set(map.map(([n]) => n)); pair.forEach(([, n]) => used.add(n));
    // The same number said twice is one number.
    for (const n of nums) if (!used.has(n) && [...used].some((x) => x.is === n.is && x.v === n.v && x.time === n.time)) used.add(n);
    if (issues.length) stop(issues[0]);
    const lost = nums.filter((n) => !used.has(n)); if (lost.length) stop(`We are not sure what ${lost.map((n) => `“${n.text}”`).join(' and ')} ${lost.length > 1 ? 'mean' : 'means'} here.`);
    if (nums.some((n) => Math.abs(n.v) > 1e12)) stop('One of the numbers is too big for this calculator.');
    if (nums.some((n) => n.v < 0 && n.is !== 'pct')) stop('An amount or a time cannot be below zero.');
    // Amounts for another time than the question asks.
    const value = ({ n, slot }) => {
      let v = n.v; const per = n.per;
      if (slot.is !== 'money') return v;
      if (slot.per === 'year') { if (per === 'month') v *= 12; else if (/^\d+$/.test(per || '')) v *= +per; } else if (slot.per === 'month') { if (per === 'year') v /= 12; else if (/^\d+$/.test(per || '')) v = (v * per) / 12; } else if (per && slot.main && per !== 'year' && id !== 'pay-rate' && id !== 'inflation') stop(`We are not sure what “${n.text}” for each ${per === 'month' ? 'month' : 'pay day'} means here.`);
      return v;
    };
    const t = tool(id), put = out.put, bySlot = (k) => got[k] && value(got[k]);
    for (const [k, g] of Object.entries(got)) {
      const { n, slot } = g; if (slot.as === 'days') { const d = { days: 1, weeks: 7 }[n.time]; if (d) put[k] = EE.payday.after(Math.round(n.v * d)); else stop('Choose the date of your next payday in the tool.'); continue; }
      if (slot.is === 'time') {
        if (n.time !== 'years' && n.time !== 'months') { stop('Please give the time in years or months.'); continue; }
        const all = n.time === 'years' ? n.v * 12 : n.v; if (all % 1) { stop('Please give the time in whole months.'); continue; }
        if (slot.as === 'months') put[k] = clean(all); else if (all % 12 === 0) put[k] = clean(all / 12); else if (t.f.some((f) => f.k === 'mo') && k === 'n') { put.n = clean(Math.floor(all / 12)); put.mo = clean(all % 12); } else stop('This calculator works in whole years.');
      } else if (slot.is === 'money' && n.is === 'pct') { const base = got[slot.pctOf]; if (base) put[k] = clean((value(base) * n.v) / 100); else stop(`We are not sure what “${n.text}” is a part of.`); } else put[k] = clean(value(g));
    }
    // An unclear number may be wrong anywhere without a word next to it, so only sure ones are filled in.
    if (lost.length || issues.length) for (const [k, g] of Object.entries(got)) if (g.s <= 1 && lost.some((n) => n.is === g.n.is || n.is === 'plain')) delete put[k];
    const q1 = (key, text, choices) => { if (picks[key] === undefined && !out.ask) out.ask = { key, q: text, choices }; return picks[key]; };

    /* ---- pay ---- */
    if (id === PAY) {
      const n = got[IN ? 'ctc' : 'salary']?.n;
      if (IN) {
        if (n && n.is === 'plain' && n.v < 100 && !n.per) { if (q1('size', `Do you mean ${F.inr(n.v * 1e5)} a year?`, [['Yes', 'lakh'], ['No', 'no']]) === 'lakh') put.ctc = clean(n.v * 1e5); else if (picks.size) stop('Type the full yearly amount, such as 12 lakh.'); }
        const fixed = bySlot('fixed'); let bonus = got.bonus ? +put.bonus : 0;
        if (fixed && !got.ctc) { put.ctc = clean(fixed + bonus); if (bonus) out.notes.push('We added the fixed and the variable pay.'); } else if (fixed && bonus && Math.abs(fixed + bonus - put.ctc) > 1) stop('The fixed and the variable pay do not add up to the CTC.');
        else if (bonus && got.ctc && !fixed) {
          const way = facts.inside && facts.inside !== '?' ? facts.inside : q1('bonus', `Is the ${F.inr(bonus)} of variable pay inside the ${F.inr(+put.ctc)}?`, [['Yes, inside it', 'yes'], ['No, on top of it', 'no']]);
          if (way === 'no') put.ctc = clean(+put.ctc + bonus);
        } else if (!got.bonus && !facts.nobonus && / (variable|bonus) /.test(` ${r.words.join(' ')} `)) stop('How much is the variable pay? Add it to your question, or open the tool.');
        if (got.bonus?.n.per === 'month') stop('Is the variable pay paid every month? Open the tool to enter it.');
        if (facts.pt !== undefined) put.pt = facts.pt; if (facts.grat) put.grat = facts.grat;
        delete put.fixed; if (facts.pf) put.pf = 'none'; if (facts.regime === 'both') { if (!offers) out.compare = { regime: ['new', 'old'] }; } else if (facts.regime) put.regime = facts.regime;
        if (n?.per === 'month' && / in hand | inhand | take home /.test(` ${r.words.join(' ')} `)) { const w = q1('hand', `Is ${F.inr(n.v)} your monthly pay before cuts, or what reaches your bank?`, [['Before cuts', 'gross'], ['It reaches my bank', 'net']]); if (w === 'net') stop('This tool starts from the CTC. Open it and change the CTC until the monthly pay fits.'); }
      } else {
        if (n && n.is !== 'pct' && !n.per && n.v < (n.is === 'money' ? 5000 : 1000)) stop(`Is ${F.inr(n.v)} your yearly pay? Type the full yearly amount.`);
        if (n && /^\d+$/.test(n.per || '') && n.v > 20000) { put.salary = clean(n.v); put.per = n.per; } // “90k biweekly” is how often, not how much
        const freq = r.freq || (n?.v > 20000 && n?.per === 'month' ? '12' : ''); if (n?.per === 'month' && n.v > 20000) { put.salary = clean(n.v); }
        if (freq) { if (t.f.find((f) => f.k === 'per')?.opts[freq]) put.per = freq; else if (c !== 'uk') stop('This tool cannot show that pay day.'); }
      }
      if (r.role) q1('role', `Is ${F.inr(nums[0].v)} your yearly salary, or the loan you owe?`, [['My salary', 'pay'], ['The loan', 'loan']]);
      if (c === 'uk') { if (facts.plan === '?') stop('We found two student loan plans.'); else if (facts.plan) put.loan = facts.plan; else if (/ student loan /.test(` ${r.words.join(' ')} `)) { const p = q1('plan', 'Which student loan plan do you have?', [['Plan 1', '1'], ['Plan 2', '2'], ['Plan 4', '4'], ['Plan 5', '5']]); if (p) put.loan = p; } if (facts.pg) put.pg = 'yes'; if (facts.nopension) put.pension = '0'; if (/ (salary sacrifice) /.test(` ${r.words.join(' ')} `)) put.how = 'sac'; }
      if (c === 'au') {
        if (facts.help) put.debt = facts.help; if (facts.inside) put.inside = facts.inside;
        else if (/ (super|superannuation) /.test(` ${r.words.join(' ')} `)) { const p = q1('super', 'Is super part of this amount, or paid on top?', [['It is part of it', 'yes'], ['Paid on top', 'no'], ['It is my super savings', 'have']]); if (p) put.inside = p; }
      }
      if (facts.nogive) put.give = '0';
      if (c === 'us' && got.give) { if (facts.roth) put.roth = facts.roth; else out.notes.push('We counted the 401(k) as traditional, which means before tax. Change it in the tool if yours is Roth.'); }
      if (c === 'us') { if (facts.status) put.status = facts.status; if (facts.city) out.notes.push('City income tax is not counted. Add it under “More options”.'); }
      if (facts.year && t.f.some((f) => f.k === 'year')) { if (t.f.find((f) => f.k === 'year').opts[facts.year]) put.year = facts.year; else stop(`We do not have pay rates for ${facts.year}.`); }
      const cue = / (retire401|rrsp|pension) /.exec(` ${r.words.join(' ')} `)?.[1]; if (cue && !got.give && !got.pension && !IN) stop(`How much goes into your ${{ retire401: '401(k)', rrsp: 'RRSP', pension: 'pension' }[cue]}? Add a percentage, such as 5%.`);
    } else if (IN && facts.regime && id !== 'income-tax') stop('The tax regime does not belong to this calculator.');

    /* ---- until payday ---- */
    if (id === 'payday') {
      if (!got.cash) stop('Add the money you have now, your unpaid bills and the date of your payday in the tool.'); else if (!put.payday) stop('Choose the date of your next payday in the tool.');
      if (!got.bills) out.notes.push('No bills are counted. Add the ones you still have to pay.');
      put.bills ??= '0'; put.keep ??= ''; put.buy ??= '';
    }

    /* ---- tax on buying a home ---- */
    if (id === 'stamp-duty' || id === 'land-transfer-tax') {
      const who = facts.who || [], CA = c === 'ca', t0 = tool(id), set = (k, v) => { if (t0.f.some((f) => f.k === k)) put[k] = v; };
      if (who.includes('first') && (who.includes('rent') || who.includes('extra'))) stop('Is it your first home, or an extra one? Please use one.');
      else if (who.includes('first')) { const y = q1('first', { uk: 'Has everyone who is buying never owned a home, and will you live in it?', ca: 'Has everyone who is buying never owned a home, and will you live in it as a citizen or permanent resident?', au: 'Has everyone who is buying never owned a home in Australia, and will you live in it?' }[c], [['Yes', 'yes'], ['No', 'no']]); if (y) { if (CA) put.first = y; else put.buyer = y === 'yes' ? 'first' : 'next'; } }
      else if (who.includes('rent')) set('buyer', c === 'uk' ? 'more' : 'invest');
      else if (who.includes('extra')) { if (c === 'uk') { const y = q1('extra', 'Will it replace your main home, which you sell or have just sold?', [['No, it is an extra home', 'no'], ['Yes, it replaces it', 'yes']]); if (y) put.buyer = y === 'no' ? 'more' : 'next'; } else if (c === 'au') { const y = q1('extra', 'Will you live in it, or is it an investment?', [['I will live in it', 'next'], ['An investment', 'invest']]); if (y) put.buyer = y; } } else if (who.includes('live')) set('buyer', 'next');
      if (CA && !who.includes('first')) put.first = 'no';
      if (facts.fresh) set('fresh', facts.fresh);
    }

    /* ---- paying a home loan sooner ---- */
    if (id === 'prepay') {
      const g = got.pre; delete put.pre;
      if (!g) stop('How much extra will you pay? Add it to your question, such as “prepay 1 lakh every year”.');
      else { const x = clean(g.n.v), one = / (?:once|one time|now|today|single) /.test(` ${r.words.join(' ')} `), each = r.words.slice(g.n.at + 1, g.n.at + 3).join(' '), how = g.n.per === 'year' || each === 'every year' ? 'year' : g.n.per === 'month' ? 'month' : one ? 'once' : q1('often', `How often will you pay ${F.inr(g.n.v)} extra?`, [['Once, now', 'once'], ['Every month', 'month'], ['Every year', 'year']]); if (how) Object.assign(put, { extra: '0', once: '0', yearly: '0' }, { [{ year: 'yearly', month: 'extra', once: 'once' }[how]]: x }); }
      if (!put.n || !put.r) stop('Add the years left and the interest rate, such as “20 years 8%”.');
    }

    /* ---- homes ---- */
    if (id === HOME || id === 'loan') {
      const x = ` ${r.words.join(' ')} `, house = / (house|home|property|flat|apartment|condo|price) /.test(x.replace(/ (home|house|property|housing|flat) (?=loan|mortgage)/g, ' ')), k = IN || id === 'loan' ? 'p' : 'price';
      if (id === 'mortgage' && put.price) {
        if (!('down' in put) && !house) put.kind = 'loan';
        else if (!('down' in put)) { const d = q1('down', `How much of the ${F.inr(+put.price)} will you pay yourself?`, [['20%', '20'], ['10%', '10'], [c === 'ca' ? '25%' : '5%', c === 'ca' ? '25' : '5'], ['I borrow all of it', 'all']]); if (d === 'all') put.kind = 'loan'; else if (d) put.down = clean((put.price * d) / 100); } else if (/ (mortgage|loan) /.test(x) && !house && got.price?.slot.cue.test(r.words[got.price.n.at + 1] || '')) { const w = q1('home', `Is ${F.inr(+put.price)} the price of the home, or the loan?`, [['The price', 'price'], ['The loan', 'loan']]); if (w === 'loan') put.price = clean(+put.price + +put.down); }
        if (put.kind === 'loan' && c === 'au') put.fee = '0';
      } else if ('down' in put && put[k]) { if (+put.down >= +put[k]) stop('The down payment covers the whole price.'); put[k] = clean(put[k] - put.down); out.notes.push(`${F.inr(+put.down)} down leaves this loan.`); delete put.down; } else if (IN && house && put.p && !/ loan | emi /.test(x)) { const d = q1('down', `How much of the ${F.inr(+put.p)} will you pay yourself?`, [['20%', '20'], ['10%', '10'], ['I borrow all of it', '0']]); if (d) put.p = clean((put.p * (100 - d)) / 100); }
      // How often you pay, and how long the rate lasts.
      if (id === 'mortgage' && !lost.length) {
        if (r.freq || facts.fast) {
          if (c === 'ca' && (r.freq === '26' || (!r.freq && facts.fast))) { put.half = facts.fast ? 'yes' : 'reg'; if (!facts.fast) out.notes.push('Regular payments cost the same in a year as monthly ones. Accelerated payments are a little bigger and end the mortgage sooner.'); }
          else if (c === 'au' && r.freq === '26') { put.half = 'yes'; out.notes.push('We used half of the monthly payment every fortnight, which most banks do.'); } else stop(`This calculator cannot show payments ${{ 24: 'twice a month', 52: 'every week', 26: 'every 2 weeks' }[r.freq] || 'like that'}. Open it to see the monthly payment.`);
        }
        if (c === 'ca') {
          if (put.fixed && +put.fixed > 10) { stop('A term is at most 10 years. The whole mortgage is the amortization, often 25 years.'); delete put.fixed; }
          if (put.fixed && !put.n) { const y = q1('amort', 'How long is the whole mortgage (the amortization)?', [['20 years', '20'], ['25 years', '25'], ['30 years', '30']]); if (y) put.n = y; }
          else if (put.n && +put.n <= 10 && !put.fixed && !/ amorti/.test(x)) { const y = q1('span', `Is ${put.n} years the term, or the time for the whole mortgage?`, [['The term', 'term'], ['The whole mortgage', 'all']]); if (y === 'term') { put.fixed = put.n; delete put.n; const z = q1('amort', 'How long is the whole mortgage (the amortization)?', [['20 years', '20'], ['25 years', '25'], ['30 years', '30']]); if (z) put.n = z; } }
        } else if (c === 'uk' && put.fixed && !put.n) { if (+put.fixed > 10) { put.n = put.fixed; delete put.fixed; } else { const y = q1('amort', 'How long is the whole mortgage?', [['20 years', '20'], ['25 years', '25'], ['30 years', '30'], ['35 years', '35']]); if (y) put.n = y; } }
        else if (c === 'au' && put.n && +put.n <= 5 && / fixed | fix /.test(x)) stop('This calculator needs the years of the whole loan. The fixed years are only a part of it.');
      } else if (id === 'loan' && r.freq) stop('This calculator shows monthly payments only.');
      if (/ (paying|payment|emi) /.test(x) && lost.length) out.stop = 'This calculator finds the payment. It cannot start from one.';
      if (id === 'loan' && !('x' in put)) put.x = '0';
    }
    // “Clear it in 12 months”: the payment is worked out from the date.
    if (id === 'card' && got.by) {
      const all = +put.by * 12, t0 = tool('card'); delete put.by; put.more = '0';
      if (got.pay) stop('You gave both a payment and a time. Leave one out, and we work it out.');
      else if (put.bal && put.rate === undefined) stop('Add the interest rate of the card, such as 20%.');
      else if (put.bal && !out.stop) { const a = EE.next.backwards(t0, { ...FM.defaults(t0), ...put }, Math.round(all)); if (!a || a.err || a.none) stop(a?.err || 'Please check the amounts.'); else { put.pay = String(a.x); out.lead = { label: 'Pay every month, about', get: () => a.x }; out.notes.push(`${Math.round(all)} payments, the first one a month from now, and nothing new on the card.`); } }
    }
    if (id === 'sip' && facts.real) out.lead = { label: 'In today’s money you would have', get: (r) => r.rows.find((x) => x[0] === 'Worth in today’s money')?.[1], also: 'The amount you will see then' };
    else if (facts.real && ['lumpsum', 'step-up-sip', 'fd', 'rd', 'ppf'].includes(id)) stop('This calculator does not take rising prices off. Use the inflation tool for the answer in today’s money.');
    if (id === 'card' && !('more' in put)) put.more = '0';
    if (id === 'super' && !(put.salary && put.age)) stop('Your age and salary are needed too. Add them in the tool.');
    if (id === 'help-debt' && !put.salary) stop('Add your yearly pay, such as “earning 80k”. The answer depends on it.');
    if (id === 'student-loan') { if (facts.plan && facts.plan !== '?') put.plan = facts.plan; else stop('Add your plan, such as “plan 2”. The answer depends on it.'); if (!put.salary) stop('Add your yearly salary. The answer depends on it.'); }
    if (id === 'pay-rate') { const g = got.amount?.n; put.per = { hour: 'hour', month: 'month', year: 'year', 52: 'week' }[g?.per] || 'hour'; if (r.freq) stop('This calculator cannot use two pay times.'); }
    if (id === 'goal' && !facts.real) put.inf = '0'; // the amount in the question is the amount wanted on that day
    if (id === 'income-tax' && got.income?.n.is === 'plain' && got.income.n.v < 100) put.income = clean(got.income.n.v * 1e5);
    if (['gst', 'vat', 'sales-tax', 'gst-hst'].includes(id) && / (inside|including|inclusive|incl|included|excluding|before|without) /.test(` ${r.words.join(' ')} `)) stop('Open the tool to choose: add the tax, or find it inside the price.');
    for (const s of slots) if (s.need && !(s.k in put)) stop(s.need + ' Add it to your question, or open the tool.');
    if (!slots.some((s) => s.main && s.is === 'money' && s.k in put) && !out.ask && !out.stop) stop('Add the amount to your question, or open the tool.');

    /* ---- places ---- */
    const at = AT[id], P = r.places;
    if (id === 'land-transfer-tax' && P.length === 1 && t.f.find((f) => f.k === at).opts) {
      const near = { on: ['toronto', 'Toronto'], qc: ['montreal', 'Montreal'] }[P[0]], city = facts.city;
      if (near && city === near[0] && !facts.away) P[0] = near[0]; else if (near && !city && !facts.away) { const y = q1('city', `Is the home in the city of ${near[1]}?`, [['Yes', 'yes'], ['No', 'no']]); if (y === 'yes') P[0] = near[0]; }
    }
    if ((id === 'stamp-duty' || id === 'land-transfer-tax') && !P.length) { const y = q1('where', 'Where is the home?', Object.entries(t.f.find((f) => f.k === at).opts).map(([k, l]) => [l, k])); if (y) put[at] = y; }
    if (P.length && !offers) {
      if (!at) stop(`${P.length ? 'The place' : ''} does not belong to this calculator.`);
      else if (P.length > 2) stop('Choose one or two places to compare.');
      else if (t.f.find((f) => f.k === at)?.opts[placeAs(id, P[0])] === undefined) stop('This calculator does not have that place.');
      else { put[at] = placeAs(id, P[0]); if (P[1]) { if (placeAs(id, P[0]) === placeAs(id, P[1])) out.notes.push('Both places have the same income tax.'); else out.putB = { [at]: placeAs(id, P[1]) }; } }
    } else if (at && !offers && id === PAY && c !== 'uk') { // a place we do not know must not become the example state
      const odd = r.words.find((w, i) => w.length > 3 && !/[#@\d]/.test(w) && !WORDS.has(w) && !STOP.has(w) && !KEEP.has(w) && /^(in|at|from|#\d+|salary|vs|versus|or|near)$/.test(r.words[i - 1] || ''));
      if (odd) stop(`We do not know the place “${odd}”. Open the tool to choose your ${c === 'us' ? 'state' : 'province'}.`);
    }

    const odd = r.words.filter((w) => w.length > 3 && !/[#@\d]/.test(w) && !WORDS.has(w) && !STOP.has(w) && !KEEP.has(w) && !NEAR.has(w) && !/^(monthly|yearly|hourly|studentplan|retire401|sec80c|presumptive)$/.test(w)); if (odd.length) out.notes.push(`We did not use ${odd.map((w) => `“${w}”`).join(', ')}.`);

    /* ---- two options ---- */
    if (offers) {
      const [x, y] = pair[0], full = (n) => { let v = n.v * (n.per === 'month' ? 12 : 1); if (IN && n.is === 'plain' && v < 100) v *= 1e5; return v; }, k0 = IN ? 'ctc' : 'salary', base = { ...FM.defaults(tool(PAY)), ...put };
      if (P[0] && c !== 'au') base[at] = placeAs(PAY, P[0]); out.id = 'job-offer'; delete out.ask; delete out.compare;
      out.put = { ...EE.offer.fromPay(base), aPay: clean(full(x)), bPay: clean(full(y)) };
      if (tool('job-offer').f.some((f) => f.k === 'aAt')) { if (P.length) { out.put.aAt = P[0]; out.put.bAt = P[1] || P[0]; } } else if (c === 'uk' && P.length) { out.put.aScot = placeAs(PAY, P[0]); out.put.bScot = placeAs(PAY, P[1] || P[0]); } else if (P.length) stop('The job offer tool does not have that place.');
      if (got.bonus || facts.regime === 'both') stop('Which offer is that for? Both amounts are filled in, so add it in the tool.');
      if (IN && !x.lpa && !/ (ctc|package) /.test(` ${r.words.join(' ')} `)) { const b = q1('basis', 'Are both amounts the yearly CTC?', [['Yes, CTC', 'ctc'], ['No, in-hand pay', 'net']]); if (b === 'net') stop('This tool starts from the CTC in each offer letter.'); }
      out.notes.push('Both offers have the same rules here, and no job costs. Add rent, travel and hours in the tool.');
      return out;
    }
    if (pair.length) { const g = Object.values(got).find((x) => x.n === pair[0][0]); if (g && g.slot.is !== 'time') out.putB = { ...out.putB, [g.slot.k]: clean(value({ n: pair[0][1], slot: g.slot })) }; else if (g && pair[0][1].time === 'years') out.putB = { ...out.putB, [g.slot.k]: clean(pair[0][1].v * (g.slot.as === 'months' ? 12 : 1)) }; else stop('Open the tool and choose “Compare two”.'); if (['p', 'ctc'].includes(g?.slot.k) && (got.down || got.bonus || got.fixed)) stop('Open the tool and choose “Compare two”.'); }
    if (out.compare) { put.regime = 'new'; out.putB = { regime: 'old' }; delete out.compare; }
    if (Object.values(put).some((x) => !/^-?[\w.]*$|^\d{4}-\d\d-\d\d$/.test(x))) stop('One of these numbers could not be read.');
    if (out.ask && out.stop) delete out.ask;
    return Object.keys(put).length || out.stop ? out : null;
  }

  /* ---------- the answer, worked out by the calculator itself ---------- */
  const label = (t, f, st) => (f.lk && t.labelBy ? f.lk[st[t.labelBy]] : f.l).replace(/\?$/, ''), shown = (f, x) => (f.opts ? f.opts[x] : f.type === 'date' ? new Date(x + 'T00:00Z').toLocaleDateString(CO.loc, { day: 'numeric', month: 'long', timeZone: 'UTC' }) : f.u === Y ? F.inr(+x) : f.u === '%' ? `${F.num(+x)}%` : f.u ? `${F.num(+x)} ${+x === 1 ? f.u.replace(/s$/, '') : f.u}` : F.num(+x));
  // → { t, a, state, stateB, r, rB, read, guess }: read is what was in the question, guess is what the tool assumes.
  function answer(a) {
    const t = tool(a.id), state = { ...FM.defaults(t), ...a.put }, stateB = a.putB && { ...state, ...a.putB }, now = t.f.filter((f) => !f.cols && FM.open(f, state));
    const read = now.filter((f) => f.k in a.put && !(f.k === 'mo' && !+a.put.mo) && !(a.id === 'job-offer' && !/Pay$|At$/.test(f.k)) && !(a.put[f.k] === '0' && ['x', 'more', 'fee', 'inf'].includes(f.k))).map((f) => [label(t, f, state), shown(f, state[f.k]) + (a.putB && f.k in a.putB ? ` or ${shown(f, a.putB[f.k])}` : '')]);
    const guess = a.ask ? [] : now.filter((f) => !f.hide && !f.cols && !(f.k in a.put) && state[f.k] !== '' && +state[f.k] !== 0 && !(f.opts && f.k !== AT[a.id] && ['no', 'none'].includes(state[f.k]))).map((f) => [label(t, f, state), shown(f, state[f.k])]);
    if (a.id === 'job-offer') guess.length = 0;
    let one = a.stop || a.ask ? null : FM.solve(t, state); const nominal = one?.r?.main;
    if (one?.r && a.lead) { const x = a.lead.get(one.r); if (Number.isFinite(x)) one = { ...one, r: { ...one.r, main: [a.lead.label, x, 'inr'], rows: a.lead.also ? [[a.lead.also, nominal[1], nominal[2]], ...one.r.rows] : [nominal, ...one.r.rows] } }; }
    const two = stateB && one ? FM.solve(t, stateB) : null;
    // Lines that explain the big number.
    const KEY = { sip: ['You put in', 'Growth'], lumpsum: ['Growth'], mortgage: ['Loan and interest', 'You borrow', ...(one?.r?.rows || []).map((x) => x[0]).filter((x) => /^Still owed after/.test(x))], salary: ['Bonus after tax, once a year'], card: ['Number of payments', 'Interest you pay'], prepay: ['Loan ends in', 'Sooner by'], 'land-transfer-tax': ['Ontario tax', 'Toronto tax', 'Taken off for you'], 'stamp-duty': ['You save'], emi: ['Total interest'], loan: ['Total interest'], 'take-home': ['Take-home pay each year', 'Study loan repayment', 'Your employer pays into super'] }[a.id] || [];
    const lines = one?.r && !stateB ? one.r.rows.filter((x, i) => KEY.includes(x[0]) || (a.lead && !i)) : [];
    return { t, state, stateB, read, guess, lines, r: one?.r, err: one?.err || two?.err, rB: two?.r };
  }
  function find(q, picks) {
    const a = ask(q, picks); if (!a) return { ask: null, list: search(q) };
    const t = tool(a.id), rest = search(read(q).plain);
    return { ask: a, list: [{ id: t.id, n: t.name, d: t.q }, ...rest.filter((e) => e.id !== t.id)].slice(0, 6) };
  }
  Object.assign(EE.find, { find, ask, read, answer });
})();
