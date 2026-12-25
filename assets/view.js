/* © Friendly Penny. All rights reserved. Copying or rebuilding this website, by hand or with an AI tool, is not allowed without written permission: https://dhruvtilva.github.io/EquityEssentials/terms/#copying */
/* The HTML of every page that needs no input: used by app.js in the browser and by tools/pages.js to write the real pages. */
(function () {
  const { TOOLS, CATS, F, words, CO } = window.EE, T = window.EE_TEXT, RATES = window.Calc.RATES, IN = CO.id === 'in', Y = CO.sym;
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);
  const byId = (id) => TOOLS.find((t) => t.id === id);
  const PLACE = CO.short || CO.name, SITE = IN ? 'Friendly Penny' : `Friendly Penny ${PLACE}`;
  // `base` is the country's home page. tools/pages.js replaces it with a relative one.
  // Countries with topics of their own, written by tools/learn.js.
  const OWN = { in: '../learn/india/', us: '../learn/us/', uk: '../learn/uk/', ca: '../learn/ca/', au: '../learn/au/' }[CO.id];
  const V = window.EE.V = { base: '', OWN, url: (id) => V.base + (id === 'home' ? '' : OWN && id === 'learn' ? OWN : id + '/') };
  const LEARN = window.EE_LEARN || [];
  const icon = (path, cat) => `<svg class="ic ${cat}" viewBox="0 0 24 24" aria-hidden="true">${path.replace(/<path d="([^z"]*)"/g, '<path fill="none" d="$1"')}</svg>`; // only closed shapes get the light tint
  // Tools on the home page that are not calculators: [id, name, card text, category, icon]
  let OTHER = [
    ['portfolio', 'Portfolio tracker', 'Track your holdings, profit and biggest risk.', 'stocks', '<circle cx="12" cy="12" r="8.5"/><path d="M12 3.5V12l6 6"/>'],
    ['actions', 'Dividends, bonuses, splits', 'See upcoming dates and what companies paid before.', 'stocks', '<path d="M5 3h10l4 4v14H5z"/><path d="M9 11h6M9 15h6"/>'],
    ['results', 'Results calendar', 'See which companies announce results soon.', 'stocks', '<rect x="4" y="5" width="16" height="15" rx="2"/><path d="M4 10h16M8 3v4M16 3v4M8 16v-2M12 16v-3M16 16v-1"/>'],
    ['insider', 'Insider trading', 'See when owners and officers buy or sell.', 'stocks', '<circle cx="12" cy="8" r="3.5"/><path d="M5 20c0-4 3-6 7-6s7 2 7 6"/>'],
    ['watchlist', 'Risky share check', 'Check if a share is on the ASM or GSM list.', 'stocks', '<path d="M12 3l8 3v6c0 5-3.500 7.500-8 9-4.500-1.500-8-4-8-9V6z"/><path d="M12 8v5M12 16h.01"/>'],
    ['plans', 'My plans', 'Your saved answers, goals and reminders.', 'daily', '<path d="M6 3h12v18l-6-4-6 4z"/>'],
    ['holidays', 'Market holidays', 'See if the market is open and when it closes next.', 'stocks', '<circle cx="12" cy="12" r="8.5"/><path d="M12 7v5l3.500 2"/>'],
    ['scam-check', 'Scam checker', 'Check a tip, app or group before you pay.', 'learn', '<path d="M12 4l9 16H3z"/><path d="M12 10v4M12 17h.01"/>'],
    ['first-share', 'Buy your first share', 'Eight simple steps for complete beginners.', 'learn', '<path d="M5 21V4M5 5h13l-3 4 3 4H5"/>'],
    ['glossary', 'Dictionary', 'Market words explained in simple language.', 'learn', '<path d="M12 6c-2-2-5-2-8-2v14c3 0 6 0 8 2 2-2 5-2 8-2V4c-3 0-6 0-8 2zM12 6v14"/>'],
    ['rates', 'Tax and charge rates', 'All current charges, tax and savings rates.', 'learn', '<path d="M4 5h16v14H4zM4 10h16M10 10v9"/>'],
    ['mutual-funds', 'Choose a mutual fund', 'What to check before you invest in a fund.', 'learn', '<circle cx="11" cy="11" r="6.5"/><path d="M16 16l5 5M8.5 12l2-2 1.5 1.5 2-2"/>'],
  ];
  let PAGES = [
    ['first-share', 'How to buy your first share', 'Eight steps, from opening an account to checking results.'],
    ['scam-check', 'Is this tip a scam?', 'Tick what applies to a tip, app or group and see how risky it looks.'],
    ['rates', 'Tax and charge rates', 'Charges on trades, income tax and government savings rates in one place.'],
    ['principles', 'Ten principles of investing', 'The habits that matter more than picking the perfect share.'],
    ['mutual-funds', 'Choosing a mutual fund', 'What to check before you put money in a fund.'],
    ['books', 'Books worth reading', 'Well-known books on money and investing.'],
  ];
  if (!IN) {
    // The other pages use Indian data or Indian rules.
    const keep = ['portfolio', 'plans', 'holidays', 'scam-check', 'first-share', 'glossary', 'rates', 'principles'];
    OTHER = OTHER.filter((o) => keep.includes(o[0])); PAGES = PAGES.filter((o) => keep.includes(o[0]));
    OTHER.find((o) => o[0] === 'rates').splice(1, 2, 'Tax rates and limits', 'This year’s tax rates and account limits.');
    PAGES.find((o) => o[0] === 'rates').splice(1, 2, 'Tax rates and limits', `Tax on shares and account limits in ${CO.the}.`);
  }
  const table = (head, rows, cls = '') => `<table class="${cls}"><thead><tr>${head.map((h, i) => `<th${i ? ' class="n"' : ''}>${esc(h)}</th>`).join('')}</tr></thead><tbody>${rows.map((r) => `<tr>${r.map((c, i) => `<td data-l="${esc(head[i])}"${i ? ' class="n"' : ''}>${esc(c)}</td>`).join('')}</tr>`).join('')}</tbody></table>`;
  const pages = (list) => `<ul class="ask">${list.map(([id, n, d]) => `<li><a href="${V.url(id)}"><b>${esc(n)}</b><span>${esc(d)}</span></a></li>`).join('')}</ul>`;
  const back = (to = 'learn', label = to === 'home' ? 'All tools' : 'Learn') => `<p class="crumb"><a href="${V.url(to)}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M19 12H5m6-6-6 6 6 6"/></svg>${label}</a></p>`;
  const open = (id) => (id ? ` <a href="${V.url(id)}">${esc(byId(id) ? byId(id).name + ' calculator' : (OTHER.find((o) => o[0] === id && ['portfolio', 'actions', 'results', 'insider', 'watchlist', 'holidays'].includes(id)) || PAGES.find((o) => o[0] === id))?.[1] || 'Read more')}</a>` : '');
  // Links to the official website, on pages with numbers that change.
  const official = (id) => { const l = EE.SRC?.[id]; return l ? `<div class="src"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3l7 3v5c0 4.6-2.9 8.2-7 10-4.1-1.8-7-5.4-7-10V6z"/><path d="M9 12l2.2 2.2L15.2 10"/></svg><p><b>Official source${l.length > 1 ? 's' : ''}</b>${l.map(([n, u]) => `<a href="${esc(u)}" target="_blank" rel="noopener">${esc(n.replace(', ', ': '))}</a>`).join('')}${EE.SRC_NOTE?.[id] ? `<span>${esc(EE.SRC_NOTE[id])}</span>` : ''}</p></div>` : ''; };
  const steps = (title, intro, list) => `<section class="band">${back()}<h1>${title}</h1><p style="margin-top:12px">${intro}</p><ol class="steps">${list.map(([h, d, id]) => `<li><h2>${esc(h)}</h2><p>${esc(d)}${open(id)}</p></li>`).join('')}</ol></section>`;
  function rates() {
    if (CO.rates) {
      const q = CO.rates();
      return `<section class="band">${back()}<h1>Tax rates and limits</h1><p style="margin-top:12px">${esc(q.intro)}</p>${q.tables.map(([h, head, rows]) => `<h2 style="margin:36px 0 12px">${esc(h)}</h2>${table(head, rows, 'stack')}`).join('')}<p style="margin-top:24px">${esc(q.after)}</p><p class="hint" style="margin-top:12px">${esc(q.source)}</p>${official('rates')}<p style="margin-top:20px"><a class="b main" href="${V.url('capital-gains')}">Work out my tax</a></p></section>`;
    }
    const p = (n) => (n ? n + '%' : 'None'), g = Object.values(RATES.seg);
    return `<section class="band">${back()}<h1>Tax and charge rates</h1><p style="margin:12px 0 28px">As of ${RATES.asOf}, for NSE. The calculators here use these same numbers.</p><h2 style="margin-bottom:12px">On every trade</h2>${table(['Type of trade', 'STT when you buy', 'STT when you sell', 'NSE transaction charge', 'Stamp duty when you buy'], g.map((s) => [s.name, p(s.sttBuy), p(s.sttSell), p(s.txn), p(s.stamp)]), 'stack')}
      <p style="margin:14px 0 40px">Also: SEBI fee of ${F.inr(RATES.sebi * 1e5)} per crore, and ${RATES.gst}% GST on brokerage, transaction charge and SEBI fee. If you hold an option that ends in profit at expiry, STT is ${RATES.sttExercise}% of its settlement value.</p>
      <h2 style="margin-bottom:12px">On your profit</h2>${table(['What you earned', 'Tax', 'Good to know'], [['Shares held 12 months or less', RATES.stcg + '%', `Plus ${RATES.cess}% cess`], ['Shares held more than 12 months', RATES.ltcg + '%', `First ${words(RATES.ltcgExempt)} a year is tax-free`], ['Dividends', 'Your income slab', `${RATES.tds.rate}% TDS above ${F.inr(RATES.tds.above)} a year from one company`], ['Intraday trading', 'Your income slab', 'Treated as speculative business income'], ['Futures and options', 'Your income slab', 'Treated as business income'], ['Buybacks', 'As capital gains', 'Since 1 April 2026']], 'stack')}${CO.rateTables().map(([h, head, rows]) => `<h2 style="margin:36px 0 12px">${esc(h)}</h2>${table(head, rows, 'stack')}`).join('')}<p style="margin-top:20px">Rates often change with the Union Budget.</p>${official('rates')}<p style="margin-top:20px"><a class="b main" href="${V.url('brokerage')}">Work out my charges</a></p></section>`;
  }
  const books = () => `<section class="band">${back()}<h1>Books worth reading</h1><p style="margin:12px 0 28px">Links go to Amazon. We earn nothing from them.</p><div class="three">${T.books.map(([n, d, u]) => `<div><h2>${esc(n)}</h2><p class="soft">${esc(d.length > 230 ? d.slice(0, d.lastIndexOf('. ', 330) + 1 || 230) : d)}</p><a href="${esc(u)}" target="_blank" rel="noopener">See on Amazon</a></div>`).join('')}</div></section>`;
  const about = () => `<section class="band text">${back('home')}<h1>About Friendly Penny</h1>
<p class="lead">You shouldn’t need an expert, or a whole afternoon, to answer a simple money question.</p>
<p>Can I afford this loan? How much of my salary will I really get? Am I saving enough? Friendly Penny is for questions like these. Type in your numbers and you get an answer in plain words.</p>
<h2>Who it is for</h2>
<p>Anyone who finds money confusing, which is most of us. There are calculators and short guides for India, the United States, the United Kingdom, Canada and Australia.</p>
<p>Tax, loans and savings work differently in each place. Pick your country and you will see its own rules, in its own currency.</p>
<h2>What it costs</h2>
<p>Nothing. You don’t sign up, and there is no paid version hiding behind a button.</p>
<h2>Where the numbers come from</h2>
<p>We take tax rates and limits from official websites where we can, and link to them so you can look for yourself. Some rates update on their own. The rest we change by hand.</p>
<p>Rates change a lot, and we will sometimes miss one. We round only the final answer, so adding up the lines on a page can be out by one. When a page says “Rates matched with the official website”, the date is the day we really found those numbers there. No date means we haven’t matched all of them yet. Treat every answer as a good estimate. Before a big decision, check the official website or talk to someone qualified.</p>
<h2>What we don’t do</h2>
<p>We don’t tell you which share, fund or bank to choose. We show you the sums, and the choice stays yours.</p>
<h2>Your numbers stay with you</h2>
<p>What you type is saved in your own browser and nowhere else. We never see it. The <a href="${V.base}../privacy/">privacy policy</a> has the details.</p>
<h2>Talk to us</h2>
<p>Spotted a mistake? Wish there was a tool for something? <a href="${V.base}../contact/">Tell us</a>. It really helps.</p>
<p><strong>Email:</strong> <a href="mailto:gencore.ai.labs@gmail.com">gencore.ai.labs@gmail.com</a></p></section>`;
  const terms = (find = '') => { const s = find.trim().toLowerCase(); return [...T.glossary].sort((a, b) => a[0].localeCompare(b[0])).filter((g) => (g[0] + g[1]).toLowerCase().includes(s)).map(([n, d, id]) => `<div><dt>${esc(n)}</dt><dd>${esc(d)}${open(id)}</dd></div>`).join('') || '<div><dd>That term is not here yet.</dd></div>'; };
  const dictionary = () => `<section class="band" id="gl">${back()}<h1>Dictionary</h1><p style="margin-top:12px">${IN ? 'Market' : 'Money'} words explained in simple language.</p><div style="max-width:420px;margin-top:20px"><label for="gl-q">Find a term</label><input id="gl-q" type="search" autocomplete="off" placeholder="For example, ${IN ? 'ex-date' : 'APR'}"></div><dl class="terms">${terms()}</dl></section>`;
  // Topic pages about the same thing as a tool.
  const topics = (id) => { const l = LEARN.filter((t) => t[4].split(' ').includes(id)).sort((a, b) => a[4].split(' ').indexOf(id) - b[4].split(' ').indexOf(id)).slice(0, 3); return l.length ? `<h2 class="next">Understand it better</h2><ul class="qs three-up">${l.map(([t, n, d]) => `<li><a href="${V.base}${OWN}${t}/"><b>${esc(n)}</b><span>${esc(d)}</span></a></li>`).join('')}</ul>` : ''; };
  const learn = () => `<section class="band"><p class="crumb"><a href="${V.base}../learn/"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M19 12H5m6-6-6 6 6 6"/></svg>All countries</a></p><h1>Learn</h1><p style="margin-top:12px">Short, practical guides. No jargon without an explanation.</p><div style="margin-top:20px">${pages(PAGES)}</div></section>
      <section class="band" style="background:var(--panel)" id="gl"><h2>Dictionary</h2><div style="max-width:420px;margin-top:16px"><label for="gl-q">Find a term</label><input id="gl-q" type="search" autocomplete="off" placeholder="For example, ex-date"></div><dl class="terms">${terms()}</dl></section>`;
  // Cards on the home page: [id, name, card text, category, icon], most useful first.
  const cards = () => {
    const order = [...CO.home, 'average', 'target-average', 'portfolio', 'position-size', 'ratios'], rank = (c) => (order.indexOf(c[0]) + 1 || 99);
    return [...TOOLS.map((t) => [t.id, t.name, t.d, t.cat, t.icon]), ...OTHER].sort((x, y) => rank(x) - rank(y));
  };
  const sheet = (l) => `<ul class="cards">${l.map(([id, n, d, c, i]) => `<li><a href="${V.url(id)}">${icon(i, c)}<b>${esc(n)}</b><span>${esc(d)}</span></a></li>`).join('')}</ul>`;
  const groups = () => {
    const small = (list) => { const few = IN ? [] : list.filter(([, l]) => l.length < 3); return [...list.filter((g) => !few.includes(g)), ['More tools', few.flatMap(([, l]) => l)]]; };
    const hit = cards(), local = (c) => CO.home.includes(c[0]), learnt = (c) => c[3] === 'learn';
    return [[`Popular in ${CO.the}`, hit.filter(local)], ...small(Object.entries(CATS).map(([k, n]) => [n, hit.filter((c) => !local(c) && c[3] === k)])), ['Learn and stay safe', hit.filter((c) => !local(c) && learnt(c))]].filter(([, l]) => l.length).map(([h, l]) => `<h2 class="group">${h}</h2>${sheet(l)}`).join('');
  };
  const homeTop = `<h1>Simple money tools for ${CO.short ? 'the ' + CO.short : CO.name}</h1><p>Pick a tool, enter your numbers and get a clear answer. Free, no account needed.</p>`;
  // Only things that are true and that anyone can check. Never a badge of a body that has not checked this site.
  const mark = (path, h, p) => `<li><svg viewBox="0 0 24 24" aria-hidden="true">${path}</svg><b>${h}</b><span>${p}</span></li>`;
  const trust = `<section class="band trust"><h2>Your numbers stay safe and private</h2><ul>${mark('<path d="M5 11h14v9H5zM8 11V8a4 4 0 0 1 8 0v3M12 14.500v2"/>', 'Secure connection', 'Every page is encrypted (HTTPS)')}${mark('<path d="M7 3h10v18H7zM10.500 18h3M10 9.500l1.500 1.500L14.500 8"/>', 'Stays with you', 'What you type is not sent to us')}${mark('<path d="M4 9l8-5 8 5zM4 20h16M6 9v8M10 9v8M14 9v8M18 9v8"/>', 'Official sources', 'Rate tools link to the official page')}${mark('<circle cx="12" cy="8" r="4"/><path d="M4.500 20c.6-4 3.700-6 7.500-6s6.900 2 7.500 6"/>', 'No account needed', 'Open any tool and use it for free')}</ul></section>`;
  // A related tool may not exist in this country, so the gap is filled from its home page.
  const related = (t) => [...new Set([...t.rel, ...CO.home, 'average', 'lumpsum'])].filter((id) => id !== t.id).map(byId).filter(Boolean).slice(0, 3);
  // The heading of a tool's page: its name as people search for it.
  const H1 = { payday: 'Can I afford this before payday?', payslip: `Why is my ${IN ? 'salary slip' : ['us', 'ca'].includes(CO.id) ? 'pay stub' : 'payslip'} different?`, goal: 'Savings goal calculator', transfer: 'Money transfer calculator', budget: 'Budget planner', cpp: 'CPP calculator: when to start', 'share-costs': 'Share dealing cost calculator', ...(IN ? { fire: 'FIRE calculator: retire early', dcf: 'Fair value (DCF) calculator' } : { sip: 'Monthly investment calculator', 'stamp-duty': 'Stamp duty calculator', swp: 'Retirement withdrawal calculator' }) };
  const h1 = (t) => H1[t.id] || (/calculator|planner|\?$/i.test(t.name) ? t.name : `${t.name} calculator`);
  const tool = (t) => `<section class="band tool">${t.of ? back(t.of, 'All states') : back('home')}<div class="head">${icon(t.icon, t.cat)}<div><h1>${esc(h1(t))}</h1><p>${esc(t.d)}</p></div></div><p class="about">${esc(t.about)}</p>
      ${t.id === 'job-offer' || t.alone ? '' : '<div class="mode" role="group" aria-label="How to use this tool"><button type="button" data-mode="one" aria-pressed="true">Calculate</button><button type="button" data-mode="two" aria-pressed="false">Compare two</button></div>'}<div class="calc"><form class="form" autocomplete="off"></form><div class="out"></div></div><div class="then"></div>${official(t.id)}<div data-at="by"></div>${V.quick(t)}${V.after?.(t) || ''}
      <div class="notes"><div><h2>Watch out</h2><p>${esc(t.watch)}</p></div><div><h2>How it is worked out</h2><p>${esc(t.how)}</p></div></div>
      <div data-at="faq"></div>
      <h2 class="next">Try next</h2><ul class="cards three-up">${related(t).map((r) => `<li><a href="${V.url(r.id)}">${icon(r.icon, r.cat)}<b>${esc(r.name)}</b><span>${esc(r.d)}</span></a></li>`).join('')}</ul>${topics(t.id)}</section>`;
  // The first lines of the lists from BSE.
  const LISTS = IN ? { results: { h: 'Results calendar', p: 'Companies share their sales and profit every three months. These companies will announce theirs soon. Prices can move sharply on that day.' }, insider: { h: 'Insider trading', p: 'Insiders are a company’s owners (promoters), officers and employees. They must report when they buy or sell its shares. Legal trades like these are different from illegal trading on secret news.' }, watchlist: { h: 'Risky share check', p: 'Exchanges keep watch lists to protect investors. ASM is for shares with unusual price or volume moves. GSM is for shares whose price looks too high for the company’s weak finances. Search before you buy.' }, actions: { h: 'Dividends, bonuses and splits', p: 'See what companies have announced and what they paid before. To receive a benefit, buy the share before its ex-date.' } } : {};
  const SC = CO.scam || { look: 'Look up the adviser or broker on SEBI’s website, by registration number, before paying anything.', help: 'Call the national cyber fraud helpline on <strong>1930</strong> straight away and report it at <strong>cybercrime.gov.in</strong>. Tell your bank too. The first few hours matter most. Complaints about registered brokers and advisers go to SEBI at <strong>scores.sebi.gov.in</strong>.' };
  // Pages that are only text: id → HTML.
  const TEXT = {
    'scam-check': () => `<section class="band">${back()}<h1>Is this tip a scam?</h1><p style="margin-top:12px">Think of the investment tip, app, group or adviser. Tick everything that is true.</p><div class="calc"><fieldset class="checks" style="margin:0" aria-label="Warning signs">${T.scam.map(([s], i) => `<label><input type="checkbox" id="sc-${i}" value="${i}">${esc(s)}</label>`).join('')}</fieldset><div class="out" role="status"></div></div></section>
      <section class="band sun"><h2>Already sent money?</h2><p style="margin-top:12px;font-size:18px">${SC.help}</p></section>`,
    ...(OWN ? { glossary: dictionary } : { learn, glossary: learn }), rates, about,
    plans: () => `<section class="band">${back('home')}<h1>My plans</h1><p style="margin-top:12px">Press “Save” under any answer to keep it here. You can come back later, change a number and see how far you are. Plans stay on this device.</p></section>`,
    'first-share': () => steps('How to buy your first share', 'Take these in order. Nothing here needs to be done in a hurry.', T.firstShare),
    principles: () => steps('Ten principles of investing', 'Simple habits that protect you from most expensive mistakes.', T.principles),
    ...(IN ? { books, 'mutual-funds': () => steps('Choosing a mutual fund', 'Work through these before you put money in a fund.', T.mutualFunds) } : {}),
  };
  // Every page of this country, with its heading and a short description.
  const INFO = {
    ...Object.fromEntries(OTHER.map(([id, n, d]) => [id, [n, d]])), ...Object.fromEntries(PAGES.map(([id, n, d]) => [id, [n, d]])),
    learn: ['Learn', 'Short, practical guides and a dictionary of market words in plain language.'], about: ['About', 'Who builds Friendly Penny, and how it treats your numbers.'],
  };
  if (OWN) delete INFO.learn;
  const title = (id) => { const t = byId(id); return t ? `${t.name} calculator ${PLACE} | Friendly Penny` : INFO[id] ? `${INFO[id][0]} | ${SITE}` : `Simple money tools for ${CO.the} | Friendly Penny`; };
  Object.assign(V, { PLACE, esc, icon, table, OTHER, PAGES, INFO, TEXT, cards, sheet, groups, homeTop, trust, LISTS, SC, tool, h1, terms, back, official, open, title });
})();
