/* Pages, routing and forms. Each page is chosen by the address after #, e.g. #sip. */
{
  const { TOOLS, CATS, F, words, CO, COUNTRIES } = window.EE, T = window.EE_TEXT, RATES = window.Calc.RATES, IN = CO.id === 'in', Y = CO.sym;
  const $ = (s, el = document) => el.querySelector(s), $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);
  const main = $('#main');
  const PRE = IN ? 'ee.' : `ee.${CO.id}.`; // each country keeps its own numbers
  const store = {
    get(k, d) { try { const v = JSON.parse(localStorage.getItem(PRE + k)); return v ?? d; } catch { return d; } },
    set(k, v) { try { localStorage.setItem(PRE + k, JSON.stringify(v)); } catch { /* private mode: work without saving */ } },
  };
  const byId = (id) => TOOLS.find((t) => t.id === id);

  let toastTimer;
  function toast(text, label, act) {
    const el = $('#toast'); clearTimeout(toastTimer); el.textContent = text;
    if (label) { const b = document.createElement('button'); b.textContent = label; b.onclick = () => { act(); el.textContent = ''; }; el.append(b); }
    toastTimer = setTimeout(() => { el.textContent = ''; }, label ? 8000 : 3000);
  }
  async function copy(text) {
    try { await navigator.clipboard.writeText(text); toast('Copied'); } catch { toast('Your browser blocked copying'); }
  }

  /* ---------- shared pieces ---------- */
  const icon = (path, cat) => `<svg class="ic ${cat}" viewBox="0 0 24 24" aria-hidden="true">${path.replace(/<path d="([^z"]*)"/g, '<path fill="none" d="$1"')}</svg>`; // only closed shapes get the light tint
  // Tools on the home page that are not calculators: [id, name, card text, category, icon]
  let OTHER = [
    ['portfolio', 'Portfolio tracker', 'Track your holdings, profit and biggest risk.', 'stocks', '<circle cx="12" cy="12" r="8.5"/><path d="M12 3.5V12l6 6"/>'],
    ['actions', 'Dividends, bonuses, splits', 'See upcoming dates and what companies paid before.', 'stocks', '<path d="M5 3h10l4 4v14H5z"/><path d="M9 11h6M9 15h6"/>'],
    ['results', 'Results calendar', 'See which companies announce results soon.', 'stocks', '<rect x="4" y="5" width="16" height="15" rx="2"/><path d="M4 10h16M8 3v4M16 3v4M8 16v-2M12 16v-3M16 16v-1"/>'],
    ['insider', 'Insider trading', 'See when owners and officers buy or sell.', 'stocks', '<circle cx="12" cy="8" r="3.5"/><path d="M5 20c0-4 3-6 7-6s7 2 7 6"/>'],
    ['watchlist', 'Risky share check', 'Check if a share is on the ASM or GSM list.', 'stocks', '<path d="M12 3l8 3v6c0 5-3.500 7.500-8 9-4.500-1.500-8-4-8-9V6z"/><path d="M12 8v5M12 16h.01"/>'],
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
    const keep = ['portfolio', 'holidays', 'scam-check', 'first-share', 'glossary', 'rates', 'principles'];
    OTHER = OTHER.filter((o) => keep.includes(o[0])); PAGES = PAGES.filter((o) => keep.includes(o[0]));
    OTHER.find((o) => o[0] === 'rates').splice(1, 2, 'Tax rates and limits', 'This year’s tax rates and account limits.');
    PAGES.find((o) => o[0] === 'rates').splice(1, 2, 'Tax rates and limits', `Tax on shares and account limits in ${CO.the}.`);
  }
  const starred = () => store.get('stars', []);
  const star = (t) => `<button class="star" type="button" data-star="${t.id}" aria-pressed="${starred().includes(t.id)}" aria-label="Save ${esc(t.name)} to your favourites"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3l2.8 5.8 6.2.9-4.5 4.4 1.1 6.3L12 17.4l-5.6 3 1.1-6.3L3 9.7l6.2-.9z"/></svg><span>Favourite</span></button>`;
  const pages = (list) => `<ul class="ask">${list.map(([id, n, d]) => `<li><a href="#${id}"><b>${esc(n)}</b><span>${esc(d)}</span></a></li>`).join('')}</ul>`;
  const table = (head, rows, cls = '') => `<table class="${cls}"><thead><tr>${head.map((h, i) => `<th${i ? ' class="n"' : ''}>${esc(h)}</th>`).join('')}</tr></thead><tbody>${rows.map((r) => `<tr>${r.map((c, i) => `<td data-l="${esc(head[i])}"${i ? ' class="n"' : ''}>${esc(c)}</td>`).join('')}</tr>`).join('')}</tbody></table>`;
  document.addEventListener('click', (e) => {
    const b = e.target.closest('[data-star]'); if (!b) return;
    const s = starred(), id = b.dataset.star, on = !s.includes(id);
    store.set('stars', on ? [...s, id] : s.filter((x) => x !== id));
    $$(`[data-star="${id}"]`).forEach((x) => x.setAttribute('aria-pressed', on));
    toast(on ? 'Saved to your favourites' : 'Removed from favourites');
  });

  /* ---------- line chart ---------- */
  let observer;
  function drawChart(box, ch) {
    const col = ['var(--s1)', 'var(--s2)'], fx = (v) => (ch.xf ? F[ch.xf](v) : F.num(v));
    box.innerHTML = `${ch.series.length > 1 ? `<div class="keys">${ch.series.map((s, i) => `<span><i style="background:${col[i]}"></i>${s.n}</span>`).join('')}</div>` : `<div class="keys"><span>${ch.series[0].n}</span></div>`}<svg tabindex="0" role="img" aria-label="${ch.series.map((s) => s.n).join(' and ')} by ${ch.xl.toLowerCase()}. Use the arrow keys to read values."></svg><div class="tip" hidden></div>`;
    const svg = $('svg', box), tip = $('.tip', box);
    let pos = [], at = ch.x.length - 1, line;
    const draw = () => {
      const W = svg.clientWidth, H = 240; if (!W) return;
      const all = ch.series.flatMap((s) => s.d), rawMin = Math.min(0, ...all), rawMax = Math.max(0, ...all) || 1;
      const rough = (rawMax - rawMin) / 4, mag = 10 ** Math.floor(Math.log10(rough)), step = [1, 2, 2.5, 5, 10].find((m) => m * mag >= rough) * mag;
      const lo = Math.floor(rawMin / step) * step, hi = Math.ceil(rawMax / step - 1e-9) * step;
      const L = 74, x0 = ch.x[0], x1 = ch.x.at(-1), X = (v) => L + ((v - x0) / (x1 - x0 || 1)) * (W - L - 16), Y = (v) => 10 + ((hi - v) / (hi - lo)) * (H - 44);
      pos = ch.x.map(X);
      const short = (v) => words(v).replace(' crore', ' Cr').replace(' lakh', ' L').replace(' million', 'M').replace(' billion', 'B');
      let g = '';
      for (let v = lo; v <= hi + step / 2; v += step) g += `<line x1="${L}" x2="${W - 16}" y1="${Y(v)}" y2="${Y(v)}" stroke="var(--line)"${Math.abs(v) < step / 1e6 ? ' stroke-width="2"' : ''}/><text x="${L - 8}" y="${Y(v) + 4}" text-anchor="end">${short(Math.abs(v) < step / 1e6 ? 0 : v)}</text>`;
      const n = W < 420 ? 2 : 4, last = ch.x.length - 1, ticks = [...new Set([...Array(n + 1)].map((_, i) => Math.round((i * last) / n)))];
      g += ticks.map((i) => `<text x="${pos[i]}" y="${H - 14}" text-anchor="${i === last ? 'end' : 'middle'}">${ch.xf ? fx(ch.x[i]) : (i ? '' : ch.xl + ' ') + fx(ch.x[i])}</text>`).join('');
      g += [...ch.series].map((s, i) => `<path d="M${s.d.map((v, j) => `${pos[j].toFixed(1)},${Y(v).toFixed(1)}`).join('L')}" fill="none" stroke="${col[i]}" stroke-width="2.5" stroke-linejoin="round"/>`).reverse().join('');
      svg.innerHTML = g + '<g></g>'; line = $('g', svg);
      svg.show = (i) => {
        at = Math.max(0, Math.min(last, i));
        line.innerHTML = `<line x1="${pos[at]}" x2="${pos[at]}" y1="10" y2="${H - 34}" stroke="var(--soft)"/>` + ch.series.map((s, k) => `<circle cx="${pos[at]}" cy="${Y(s.d[at])}" r="5" fill="${col[k]}" stroke="var(--panel)" stroke-width="2"/>`).join('');
        tip.innerHTML = `${ch.xl} ${fx(ch.x[at])}${ch.series.map((s, k) => `<br><i style="background:${col[k]}"></i><b>${F.inr(s.d[at])}</b> ${s.n}`).join('')}`;
        tip.hidden = false; tip.style.left = Math.max(0, pos[at] > W / 2 ? pos[at] - tip.offsetWidth - 12 : pos[at] + 12) + 'px';
      };
      tip.hidden = true;
    };
    const hide = () => { tip.hidden = true; if (line) line.innerHTML = ''; };
    svg.onpointermove = svg.onpointerdown = (e) => { const x = e.clientX - svg.getBoundingClientRect().left; svg.show(pos.reduce((b, p, i) => (Math.abs(p - x) < Math.abs(pos[b] - x) ? i : b), 0)); };
    svg.onpointerleave = hide; svg.onblur = hide; svg.onfocus = () => svg.matches(':focus-visible') && svg.show(at);
    svg.onkeydown = (e) => { const d = { ArrowLeft: -1, ArrowRight: 1 }[e.key]; if (d) { e.preventDefault(); svg.show(at + d); } };
    observer?.disconnect(); observer = new ResizeObserver(draw); observer.observe(svg);
  }

  /* ---------- calculators ---------- */
  const defaults = (t) => Object.fromEntries(t.f.map((f) => [f.k, f.cols ? f.d.map((r) => [...r]) : f.d]));
  const saved = (t) => {
    const d = defaults(t), s = store.get('in.' + t.id, {});
    for (const f of t.f) if (s[f.k] !== undefined && (!f.cols || (Array.isArray(s[f.k]) && s[f.k].length)) && (!f.opts || s[f.k] in f.opts)) d[f.k] = s[f.k];
    return d;
  };
  // Turns what was typed into numbers, or says which field needs attention.
  function parse(t, raw) {
    const v = {}, bad = (k, m) => ({ k, err: m });
    const num = (x) => (x === '' || x === null ? NaN : Number(x));
    for (const f of t.f) {
      const name = f.lk && t.labelBy ? f.lk[raw[t.labelBy]] : f.l, x = raw[f.k];
      if (f.opts) v[f.k] = x;
      else if (f.type === 'date') { if (!Date.parse(x)) return bad(f.k, `Enter a date for “${name}”.`); v[f.k] = x; }
      else if (f.cols) {
        const rows = x.filter((r) => r.some((c) => c !== ''));
        v[f.k] = rows.map((r) => Object.fromEntries(f.cols.map(([k], i) => [k, k === 'date' ? r[i] : num(r[i])])));
        if (!rows.length || v[f.k].some((r) => Object.values(r).some((c) => (typeof c === 'number' ? !(c > 0) : !Date.parse(c))))) return bad(f.k, `Fill in every line under “${name}”, or remove the empty one.`);
      } else {
        const n = num(x);
        if (f.opt && x === '') { v[f.k] = 0; continue; }
        if (Number.isNaN(n)) return bad(f.k, `Enter a number for “${name}”.`);
        if (!f.neg && (f.zero ? n < 0 : n <= 0)) return bad(f.k, `“${name}” has to be ${f.zero ? 'zero or more' : 'more than zero'}.`);
        if (f.int && n % 1) return bad(f.k, `“${name}” has to be a whole number.`);
        if (f.min !== undefined && n < f.min) return bad(f.k, `“${name}” has to be at least ${F.num(f.min)}.`);
        if (f.max !== undefined && n > f.max) return bad(f.k, `“${name}” can be at most ${F.num(f.max)}.`);
        v[f.k] = n;
      }
    }
    return { v };
  }
  const readable = (f, x) => (f.u === Y && Math.abs(x) >= (IN ? 1e5 : 1e6) ? words(+x) : '');

  // Draws one calculator's form and live result.
  function mountTool(t, formEl, outEl) {
    const state = saved(t);
    const field = (f) => {
      const id = `${t.id}-${f.k}`, name = f.lk && t.labelBy ? f.lk[state[t.labelBy]] : f.l;
      if (f.cols) return `<div><span class="lab">${esc(f.l)}</span><div class="lines"><div class="soft hint" aria-hidden="true">${f.cols.map(([, l]) => `<span>${esc(l)}</span>`).join('')}</div>${state[f.k].map((r, i) => `<div>${f.cols.map(([k, l], j) => `<input id="${id}-${i}-${k}" data-k="${f.k}" data-i="${i}" data-j="${j}" type="${k === 'date' ? 'date' : 'number'}" step="any" inputmode="decimal" placeholder="${esc(l)}" aria-label="${esc(l)}, line ${i + 1}" value="${esc(r[j])}">`).join('')}<button class="x" type="button" data-del="${i}" data-k="${f.k}" aria-label="Remove line ${i + 1}"${state[f.k].length < 2 ? ' hidden' : ''}>×</button></div>`).join('')}</div><button class="b" type="button" data-more="${f.k}" style="margin-top:10px">Add a line</button></div>`;
      if (f.opts) return `<div><label for="${id}">${esc(f.l)}</label><select id="${id}" data-k="${f.k}">${Object.entries(f.opts).map(([k, l]) => `<option value="${k}"${String(state[f.k]) === k ? ' selected' : ''}>${esc(l)}</option>`).join('')}</select></div>`;
      if (f.type === 'date') return `<div><label for="${id}">${esc(f.l)}</label><input type="date" id="${id}" data-k="${f.k}" value="${esc(state[f.k])}"></div>`;
      return `<div><label for="${id}">${esc(name)}${f.opt ? ' <span class="soft">(optional)</span>' : ''}</label><div class="in${f.u === Y ? ' pre' : ''}"><input type="number" step="any" inputmode="decimal" id="${id}" data-k="${f.k}" value="${esc(state[f.k])}">${f.u ? `<i>${f.u}</i>` : ''}</div><div class="hint">${esc(f.help || readable(f, state[f.k]))}</div></div>`;
    };
    const fields = () => { 
      const more = t.f.filter((f) => f.more), open = $('details', formEl)?.open;
      formEl.innerHTML = t.f.filter((f) => !f.more).map(field).join('') + (more.length ? `<details class="more"${open ? ' open' : ''}><summary>More options</summary><div class="form">${more.map(field).join('')}</div></details>` : '');
    };
    let result;
    const update = () => {
      const p = parse(t, state); result = p.v ? t.run(p.v) : p;
      $$('[aria-invalid]', formEl).forEach((e) => e.removeAttribute('aria-invalid'));
      if (p.k) { const el = $(`[data-k="${p.k}"]`, formEl); el.setAttribute('aria-invalid', 'true'); const d = el.closest('details'); if (d) d.open = true; }
      if (!result.err && (!Number.isFinite(result.main[1]) && result.main[2] !== 'x')) result = { err: 'These numbers do not give a sensible answer. Check them and try again.' };
      if (result.err) { outEl.innerHTML = `<p class="err" role="status">${esc(result.err)}</p>`; return; }
      const [l, val, f] = result.main, cls = result.tone > 0 ? 'up' : result.tone < 0 ? 'down' : '';
      outEl.innerHTML = `<div role="status"><span class="soft">${esc(l)}</span><div class="big ${cls}">${esc(F[f](val))}</div><p class="say">${esc(result.say)}</p></div>`
        + `<dl>${result.rows.map(([a, b, c]) => `<div><dt>${esc(a)}</dt><dd>${esc(F[c](b))}</dd></div>`).join('')}</dl><div class="chart"></div>`
          + (result.chart ? `<details><summary>See the numbers ${result.chart.xf ? 'as a table' : 'year by year'}</summary><div class="scroll">${table([result.chart.xl, ...result.chart.series.map((s) => s.n)], result.chart.x.map((x, i) => [result.chart.xf ? F[result.chart.xf](x) : F.num(x), ...result.chart.series.map((s) => F.inr(s.d[i]))]))}</div></details>` : '')
          + (result.table ? `<div class="scroll" style="margin-top:18px">${table(result.table.head, result.table.rows)}</div>` : '')
          + '<div class="row" style="margin-top:20px"><button class="b" type="button" data-copy>Copy result</button><button class="b" type="button" data-reset>Start again</button></div>';
      if (result.chart) drawChart($('.chart', outEl), result.chart);
    };
    formEl.oninput = (e) => {
      const el = e.target, k = el.dataset.k; if (!k) return;
      const f = t.f.find((q) => q.k === k);
      if (f.cols) state[k][+el.dataset.i][+el.dataset.j] = el.value; else state[k] = el.value;
      if (t.preset?.k === k) Object.assign(state, t.preset.map[el.value]);
      if (f.opts && (t.preset?.k === k || t.labelBy === k)) { fields(); $(`#${t.id}-${k}`, formEl).focus(); }
      else if (!f.help && el.closest('.in')) el.closest('.in').nextElementSibling.textContent = readable(f, el.value);
      store.set('in.' + t.id, state); update();
    };
    formEl.onclick = (e) => {
      const more = e.target.dataset.more, del = e.target.dataset.del;
      if (more) { state[more].push(['', '']); fields(); $$(`[data-k="${more}"][data-j="0"]`, formEl).at(-1).focus(); }
      else if (del) { state[e.target.dataset.k].splice(+del, 1); fields(); $('input', formEl).focus(); } else return;
      store.set('in.' + t.id, state); update();
    };
    outEl.onclick = (e) => {
      if ('copy' in e.target.dataset) copy(`${t.name}\n${result.main[0]}: ${F[result.main[2]](result.main[1])}\n${result.rows.map(([a, b, c]) => `${a}: ${F[c](b)}`).join('\n')}\n\n${result.say}`);
      if ('reset' in e.target.dataset) { const old = structuredClone(state); Object.assign(state, defaults(t)); store.set('in.' + t.id, state); fields(); update(); toast('Back to the example numbers', 'Undo', () => { Object.assign(state, old); store.set('in.' + t.id, state); if (formEl.isConnected) { fields(); update(); } }); }
    };
    fields(); update();
  }
  // A related tool may not exist in this country, so the gap is filled from its home page.
  const related = (t) => [...new Set([...t.rel, ...CO.home, 'average', 'lumpsum'])].filter((id) => id !== t.id).map(byId).filter(Boolean).slice(0, 3);
  function toolPage(t) {
    main.innerHTML = `<section class="band tool"><div class="head">${icon(t.icon, t.cat)}<div><h1>${esc(t.name)}</h1><p>${esc(t.d)}</p></div></div><p class="about">${esc(t.about)}</p>
      <div class="calc"><form class="form" autocomplete="off"></form><div class="out"></div></div>
      <div class="notes"><div><h2>Watch out</h2><p>${esc(t.watch)}</p></div><div><h2>How it is worked out</h2><p>${esc(t.how)}</p></div></div>
      <h2 class="next">Try next</h2><ul class="cards three-up">${related(t).map((r) => `<li><a href="#${r.id}">${icon(r.icon, r.cat)}<b>${esc(r.name)}</b><span>${esc(r.d)}</span></a></li>`).join('')}</ul></section>`;
    $('.head', main).insertAdjacentHTML('beforeend', star(t));
    const form = $('form', main); form.onsubmit = () => false;
    mountTool(t, form, $('.out', main));
  }

  /* ---------- home and search ---------- */
  const EXTRA = { brokerage: 'zerodha groww charges stt gst', 'capital-gains': 'ltcg stcg income tax', goal: 'child education house', retirement: 'fire pension', 'option-price': 'delta theta vega black scholes', 'option-payoff': 'call put f&o', emi: 'home car loan', lumpsum: 'fd fixed deposit mutual fund', ratios: 'pe pb roe valuation', 'position-size': 'risk reward stop loss', portfolio: 'holdings profit loss tracker', actions: 'dividend bonus split buyback rights', results: 'quarterly earnings profit q3', insider: 'promoter sebi pit', watchlist: 'asm gsm surveillance', holidays: 'closed open today timing trading hours', 'step-up-sip': 'top up increase', 'fd-or-fund': 'fixed deposit versus tax', reinvest: 'drip', transfer: 'remittance currency exchange wire', mortgage: 'home loan house car', ...CO.terms };
  const INDEX = [
    ...TOOLS.map((t) => ({ id: t.id, n: t.name, d: t.q })),
    { id: 'portfolio', n: 'Portfolio tracker', d: 'See all your holdings, profit and risk together.' }, ...(IN ? [{ id: 'actions', n: 'Dividends, bonuses, splits', d: 'Upcoming and past dividends, bonuses, splits, rights and buybacks.' }] : []),
    ...OTHER.filter(([id]) => ['results', 'insider', 'watchlist', 'holidays'].includes(id)).map(([id, n, d]) => ({ id, n, d })),
    ...PAGES.map(([id, n, d]) => ({ id, n, d })), ...T.glossary.map(([n, d, id]) => ({ id: id || 'glossary', n, d, w: 1 })),
  ];
  const search = (q) => {
    const ws = q.toLowerCase().split(/[^a-z0-9&/%]+/).filter((w) => w.length > 1 && !['the', 'is', 'my', 'to', 'of', 'in', 'how', 'what', 'do', 'should', 'on', 'for', 'and'].includes(w));
    if (!ws.length) return [];
    return INDEX.map((e) => ({ e, s: ws.reduce((s, w) => s + (e.n.toLowerCase().includes(w) ? 5 : 0) + ((e.d + ' ' + (e.w ? '' : EXTRA[e.id] || '')).toLowerCase().includes(w) ? 2 : 0), 0) - (e.w || 0) })).filter((r) => r.s > 0).sort((a, b) => b.s - a.s).map((r) => r.e).filter((e, i, l) => e.id === 'glossary' || l.findIndex((x) => x.id === e.id) === i).slice(0, 7);
  };
  let cat = 'all';
  /* ---------- countries ---------- */
  const chosen = () => { try { return localStorage.getItem('ee.country'); } catch { return null; } };
  const up = CO.path ? '../' : '';
  // Offers another country once, from the device's time zone. Nothing is looked up or sent.
  function suggest() {
    if (chosen()) return '';
    const z = Intl.DateTimeFormat().resolvedOptions().timeZone || '';
    const g = /^Asia\/(Kolkata|Calcutta)$/.test(z) ? 'in' : z === 'Europe/London' ? 'uk' : z.startsWith('Australia/') ? 'au' : /^America\/(Toronto|Vancouver|Edmonton|Winnipeg|Halifax|St_Johns|Regina|Moncton|Montreal|Whitehorse)$/.test(z) ? 'ca' : /^America\/(New_York|Chicago|Denver|Los_Angeles|Phoenix|Detroit|Anchorage|Boise|Indiana|Kentucky)|^Pacific\/Honolulu/.test(z) ? 'us' : CO.id;
    return g === CO.id ? '' : `<p class="suggest">Are you in ${COUNTRIES[g].the}? <a href="${up + COUNTRIES[g].path || './'}" data-to="${g}">See the tools made for you</a></p>`;
  }
  document.addEventListener('click', (e) => {
    const a = e.target.closest('[data-to]'), menu = $('.country');
    if (a) { try { localStorage.setItem('ee.country', a.dataset.to); } catch { /* not saved */ } }
    if (menu.open && !e.target.closest('.country')) menu.open = false;
  });
  document.addEventListener('keydown', (e) => { const menu = $('.country'); if (e.key === 'Escape' && menu.open) { menu.open = false; $('summary', menu).focus(); } });
  function home() {
    const cards = [...TOOLS.map((t) => [t.id, t.name, t.d, t.cat, t.icon]), ...OTHER];
    const order = [...CO.home, 'average', 'target-average', 'portfolio', 'position-size', 'ratios'];
    const rank = (c) => (order.indexOf(c[0]) + 1 || 99);
    cards.sort((x, y) => rank(x) - rank(y));
    const tabs = { all: 'All', fav: 'Favourites', ...CATS, learn: 'Learn' };
    main.innerHTML = `<section class="band home"><h1>Simple money tools for ${CO.short ? 'the ' + CO.short : CO.name}</h1><p>Pick a tool, enter your numbers and get a clear answer. Free, no account needed.</p>${suggest()}
      <div class="find"><input id="q" type="search" autocomplete="off" aria-label="Search tools and market words" placeholder="Search: ${CO.find}…"><div class="hits" id="hits"></div></div>
      <div class="tabs" role="group" aria-label="Filter tools">${Object.entries(tabs).map(([k, n]) => `<button type="button" data-cat="${k}">${esc(n)}</button>`).join('')}</div>
      <div id="list"></div></section>`;
    const list = $('#list'), sheet = (l) => `<ul class="cards">${l.map(([id, n, d, c, i]) => `<li><a href="#${id}">${icon(i, c)}<b>${esc(n)}</b><span>${esc(d)}</span></a></li>`).join('')}</ul>`;
    const show = () => {
      const fav = starred(), hit = cards.filter((c) => cat === 'all' || (cat === 'fav' ? fav.includes(c[0]) : c[3] === cat));
      $$('[data-cat]').forEach((b) => b.setAttribute('aria-pressed', b.dataset.cat === cat));
      const local = (c) => CO.home.includes(c[0]), learnt = (c) => c[3] === 'learn';
      list.innerHTML = cat === 'all' ? [[`Popular in ${CO.the}`, hit.filter(local)], ...(IN ? Object.entries(CATS).map(([k, n]) => [n, hit.filter((c) => !local(c) && c[3] === k)]) : [[`Useful everywhere, shown in ${Y}`, hit.filter((c) => !local(c) && !learnt(c))]]), ['Learn and stay safe', hit.filter((c) => !local(c) && learnt(c))]].map(([h, l]) => `<h2 class="group">${h}</h2>${sheet(l)}`).join('')
        : hit.length ? sheet(hit) : '<ul class="cards"><li class="none">Open a calculator and tap its star to keep it here.</li></ul>';
    };
    $('.tabs').onclick = (e) => { if (e.target.dataset.cat) { cat = e.target.dataset.cat; show(); } };
    show();
    const q = $('#q'), hits = $('#hits');
    q.oninput = () => {
      const r = search(q.value);
      hits.innerHTML = r.map((e) => `<a href="#${e.id}">${esc(e.n)}<span>${esc(e.d)}</span></a>`).join('') || (q.value.trim().length > 1 ? '<p>Nothing found. Try one word, such as “dividend” or “loan”.</p>' : '');
    };
    q.onkeydown = (e) => { if (e.key === 'Enter') { const a = $('a', hits); if (a) location.hash = a.hash; } if (e.key === 'Escape') { q.value = ''; hits.innerHTML = ''; } };
  }

  /* ---------- portfolio ---------- */
  function portfolio() {
    let list = store.get('folio', []), edit = null;
    const save = () => { store.set('folio', list); draw(); };
    main.innerHTML = `<section class="band"><h1>Portfolio</h1><p style="margin-top:12px">Add what you own to see your real profit and where your risk is. Prices are the ones you type in, not live. Everything stays on this device.</p>
      <form class="add"><div><label for="pf-name">Company</label><input id="pf-name" maxlength="60" autocomplete="off"></div><div><label for="pf-qty">Quantity</label><input id="pf-qty" type="number" step="any" min="0" inputmode="decimal"></div><div><label for="pf-avg">Average price ${Y}</label><input id="pf-avg" type="number" step="any" min="0" inputmode="decimal"></div><div><label for="pf-now">Price now ${Y}</label><input id="pf-now" type="number" step="any" min="0" inputmode="decimal"></div><button class="b main" style="min-height:48px">Add</button></form><p class="hint down" id="pf-err" role="alert"></p><div id="pf"></div></section>`;
    const form = $('form', main), box = $('#pf'), I = ['name', 'qty', 'avg', 'now'].map((k) => $('#pf-' + k));
    const valid = (r) => r.name && r.qty > 0 && r.avg > 0 && r.now >= 0 && [r.qty, r.avg, r.now].every(Number.isFinite);
    function draw() {
      $('button', form).textContent = edit === null ? 'Add' : 'Save';
      const tools = `<details><summary>Back up or move to another device</summary><p>Copy your holdings as text, then paste them here on the other device. One holding per line: company, quantity, average price, price now.</p><label for="pf-csv" style="margin-top:12px">Holdings</label><textarea id="pf-csv" rows="4" placeholder="Example Ltd, 50, 1200, 1350"></textarea><div class="row" style="margin-top:10px"><button class="b" data-a="in">Add these holdings</button>${list.length ? '<button class="b" data-a="out">Copy my holdings</button>' : ''}</div></details>`;
      if (!list.length) { box.innerHTML = `<div class="note"><p>Nothing here yet. Add your first holding above, or load made-up numbers to see how it works.</p><button class="b" data-a="demo" style="margin-top:12px">Load an example</button></div>${tools}`; return; }
      const cost = list.reduce((s, r) => s + r.qty * r.avg, 0), val = list.reduce((s, r) => s + r.qty * r.now, 0), pl = val - cost;
      const rows = list.map((r, i) => ({ ...r, i, v: r.qty * r.now, pl: r.qty * (r.now - r.avg) })).sort((a, b) => b.v - a.v), top = rows[0], share = val ? (top.v / val) * 100 : 0, worst = [...rows].sort((a, b) => a.pl - b.pl)[0];
      const tone = (n) => (n >= 0 ? 'up' : 'down'), sg = (n) => (n > 0 ? '+' : '');
      box.innerHTML = `<div class="sum"><div>Worth now<b>${F.inr(val)}</b></div><div>You invested<b>${F.inr(cost)}</b></div><div>Profit or loss<b class="${tone(pl)}">${sg(pl)}${F.inr(pl)}</b></div><div>Return<b class="${tone(pl)}">${sg(pl)}${F.pct((pl / cost) * 100)}</b></div></div>
        <p class="say">${list.length === 1 ? 'All of this money is in one company. If it does badly, there is nothing to soften the fall.' : share > 25 ? `${esc(top.name)} is ${F.pct(share)} of your portfolio. If it fell 30%, you would lose ${F.inr(top.v * 0.3)}, or ${F.pct(share * 0.3)} of everything here.` : `No single company is more than ${F.pct(share)} of your portfolio, so one bad result will not sink you.`}${worst.pl < 0 ? ` ${esc(worst.name)} is your biggest loss, at ${F.inr(worst.pl)}.` : ''}</p>
        <table class="stack" style="margin-top:20px"><thead><tr><th>Company</th><th class="n">Quantity</th><th class="n">Average</th><th class="n">Now</th><th class="n">Worth</th><th class="n">Profit or loss</th><th>Share of total</th><th></th></tr></thead><tbody>${rows.map((r) => `<tr><td>${esc(r.name)}</td><td class="n" data-l="Quantity">${F.num(r.qty)}</td><td class="n" data-l="Average">${F.inr2(r.avg)}</td><td class="n" data-l="Now">${F.inr2(r.now)}</td><td class="n" data-l="Worth">${F.inr(r.v)}</td><td class="n ${tone(r.pl)}" data-l="Profit or loss">${sg(r.pl)}${F.inr(r.pl)} (${sg(r.pl)}${F.pct((r.now / r.avg - 1) * 100)})</td><td data-l="Share of total"><div style="min-width:90px">${F.pct(val ? (r.v / val) * 100 : 0)}<div class="bar"><i style="width:${val ? (r.v / val) * 100 : 0}%"></i></div></div></td><td data-l=""><div class="row" style="flex-wrap:nowrap"><button class="b" data-a="edit" data-i="${r.i}" aria-label="Edit ${esc(r.name)}">Edit</button><button class="b" data-a="del" data-i="${r.i}" aria-label="Remove ${esc(r.name)}">Remove</button></div></td></tr>`).join('')}</tbody></table>${tools}`;
    }
    form.onsubmit = (e) => {
      e.preventDefault();
      const r = { name: I[0].value.trim(), qty: +I[1].value, avg: +I[2].value, now: I[3].value === '' ? NaN : +I[3].value };
      if (!valid(r)) { $('#pf-err').textContent = 'Fill in the company, quantity, average price and price now.'; return; }
      $('#pf-err').textContent = ''; if (edit === null) list.push(r); else list[edit] = r;
      edit = null; form.reset(); save(); I[0].focus();
    };
    box.onclick = (e) => {
      const { a, i } = e.target.dataset; if (!a) return;
      if (a === 'demo') { list = [['Example Bank', 60, 1500, 1720], ['Example Motors', 40, 820, 690], ['Example Foods', 25, 2300, 2510], ['Example Software', 30, 1400, 1465]].map(([n, q, ...p]) => [n, q, ...p.map((x) => (IN ? x : x / 10))]).map(([name, qty, avg, now]) => ({ name, qty, avg, now })); save(); toast('Example loaded', 'Clear it', () => { list = []; save(); }); }
      if (a === 'edit') { edit = +i; const r = list[edit]; I.forEach((el, k) => { el.value = [r.name, r.qty, r.avg, r.now][k]; }); draw(); I[3].focus(); I[3].select(); }
      if (a === 'del') { const before = [...list], [r] = list.splice(+i, 1); edit = null; form.reset(); save(); toast(`Removed ${r.name}`, 'Undo', () => { list = before; store.set('folio', list); if (box.isConnected) draw(); }); }
      if (a === 'out') copy(list.map((r) => [r.name.replace(/,/g, ' '), r.qty, r.avg, r.now].join(', ')).join('\n'));
      if (a === 'in') {
        const add = $('#pf-csv').value.split('\n').filter((l) => l.trim()).map((l) => { const c = l.split(/[,\t]/).map((x) => x.trim()); return { name: c[0].slice(0, 60), qty: parseFloat(c[1]), avg: parseFloat(c[2]), now: parseFloat(c[3]) }; });
        if (!add.length || !add.every(valid)) { toast('Each line needs a company and three numbers'); return; }
        edit = null; list.push(...add); save(); toast(`Added ${add.length}`);
      }
    };
    draw();
  }

  /* ---------- corporate actions ---------- */
  const dataFiles = {};
  const loadData = (name) => (dataFiles[name] ??= fetch(`assets/${name}.json`).then((r) => { if (!r.ok) throw 0; return r.json(); }).catch((e) => { delete dataFiles[name]; throw e; }));
  let shown = [];
  const day = (d) => new Date(d + 'T00:00').toLocaleDateString(CO.loc, { day: 'numeric', month: 'short', year: 'numeric' });
  const MEAN = { Dividend: 'Cash paid to shareholders for each share they hold.', Bonus: 'Free extra shares. 1:2 means one free share for every two held. The price adjusts down.', Split: 'Each share is divided into smaller ones. The price adjusts down.', Buyback: 'The company offers to buy back its own shares.', Rights: 'Existing shareholders may buy new shares at a set price.', Demerger: 'A business is separated into its own company.', Meeting: 'A shareholders’ meeting. No payout by itself.', Other: 'Changes such as mergers and reductions of capital.' };
  // Says in one sentence what an entry means for someone who owns the share.
  function meaning(r) {
    const p = r.p, ratio = p.match(/(\d+)\s*:\s*(\d+)/), rs = p.match(/from\s+r[se]\.?\s*([\d.]+).*?to\s+r[se]\.?\s*([\d.]+)/i);
    if (r.v) return `You get ${F.inr2(r.v).replace(/\.00$/, '')} for every share you own.`;
    if (r.t === 'Bonus' && ratio) return `You get ${ratio[1]} free share${ratio[1] === '1' ? '' : 's'} for every ${ratio[2]} you own. The price adjusts down.`;
    if (r.t === 'Split' && rs && +rs[1] % +rs[2] === 0) return `Each share becomes ${+rs[1] / +rs[2]} shares. The price adjusts down.`;
    if (/income distribution/i.test(p)) return 'The trust pays out income for every unit you own.';
    if (/consolidation/i.test(p)) return 'Several shares are combined into one. The price adjusts up.';
    if (/amalgamation/i.test(p)) return 'The company is merging with another one.';
    if (/reduction of capital/i.test(p)) return 'The company is cancelling some of its share capital. Read its notice.';
    if (/suspension/i.test(p)) return 'Trading is suspended under a rescue plan. Read the company’s notice.';
    return MEAN[r.t];
  }
  const until = (d) => { const n = Math.round((Date.parse(d) - Date.parse(new Date(Date.now() - new Date().getTimezoneOffset() * 6e4).toISOString().slice(0, 10))) / 864e5); return n === 0 ? 'Today' : n === 1 ? 'Tomorrow' : n > 1 ? `In ${n} days` : ''; };
  async function actions() {
    main.innerHTML = '<section class="band"><h1>Dividends, bonuses and splits</h1><p style="margin-top:12px">Loading the records…</p></section>';
    let recent;
    try { recent = await loadData('actions-recent'); } catch { if (route() === 'actions') $('p', main).textContent = 'The records could not be loaded. Check your connection and open this page again.'; return; }
    if (route() !== 'actions') return;
    const iso = (d) => new Date(d - new Date().getTimezoneOffset() * 6e4).toISOString().slice(0, 10), today = iso(Date.now()), back = iso(Date.now() - 30 * 864e5);
    // The archive is a much larger file, so it is only fetched when someone picks older dates.
    let all = recent.rows, whole = false;
    const up = all.filter((r) => r.d >= today).reverse(), years = [];
    for (let n = +today.slice(0, 4); n >= 2023; n--) years.push(n);
    const { updated } = recent, age = updated ? (Date.now() - Date.parse(updated)) / 864e5 : Infinity;
    let page = 0;
    main.innerHTML = `<section class="band"><h1>Dividends, bonuses and splits</h1><p style="margin-top:12px">See what companies have announced and what they paid before. To receive a benefit, buy the share before its ex-date.</p>
      <p class="hint" style="margin-top:10px">${updated ? `Updated ${new Date(updated).toLocaleString(CO.loc, { day: 'numeric', month: 'short', year: 'numeric', hour: 'numeric', minute: '2-digit' })}. ` : ''}Source: BSE. Checked twice a day.</p>${age > 4 ? `<p class="note"><strong>These records may be out of date.</strong> Check the exchange website before you act.</p>` : ''}
      <div class="filters"><div><label for="ca-q">Company or symbol</label><input id="ca-q" type="search" autocomplete="off" placeholder="For example, TCS"></div><div><label for="ca-t">Type</label><select id="ca-t"><option value="">All types</option>${Object.keys(MEAN).map((t) => `<option>${t}</option>`).join('')}</select></div><div><label for="ca-y">When</label><select id="ca-y">${up.length ? '<option value="up">Upcoming</option><option value="30">Last 30 days</option>' : ''}<option value="">All dates</option>${years.map((y) => `<option>${y}</option>`).join('')}</select></div></div><div id="ca"></div></section>`;
    const q = $('#ca-q'), t = $('#ca-t'), y = $('#ca-y'), box = $('#ca');
    const draw = async () => {
      if (!whole && y.value !== 'up' && y.value !== '30') {
        box.innerHTML = '<p role="status">Loading older records…</p>';
        try { all = [...recent.rows, ...(await loadData('actions-archive')).rows]; whole = true; } catch { box.innerHTML = '<p class="note">Older records could not be loaded. Check your connection and choose the dates again.</p>'; return; }
        if (!box.isConnected) return;
      }
      const s = q.value.trim().toLowerCase();
      const w = y.value, pool = w === 'up' ? up : w === '30' ? all.filter((r) => r.d < today && r.d >= back) : all.filter((r) => r.d.startsWith(w));
      let hit = pool.filter((r) => (t.value ? r.t === t.value : r.t !== 'Meeting' && r.t !== 'Other'));
      if (s) { const exact = hit.filter((r) => r.s.toLowerCase() === s); hit = exact.length ? exact : hit.filter((r) => (r.s + ' ' + r.c).toLowerCase().includes(s)); }
      shown = hit;
      const pages = Math.ceil(hit.length / 25); page = Math.max(0, Math.min(page, pages - 1));
      const div = hit.filter((r) => r.v), one = s && hit.length && new Set(hit.map((r) => r.s)).size === 1;
      box.innerHTML = `<p>${one && div.length ? `<strong>${esc(hit[0].c)}</strong> ${w === 'up' ? 'has announced' : 'has'} ${div.length} dividend${div.length > 1 ? 's' : ''} in this list, ${F.inr2(div.reduce((a, r) => a + r.v, 0))} a share in total.` : `${F.num(hit.length)} record${hit.length === 1 ? '' : 's'}.`} ${t.value ? esc(MEAN[t.value]) : ''}</p>`
        + (hit.length ? `<table class="stack" id="ca-table" style="margin-top:12px"><thead><tr><th>Company</th><th>Type</th><th>What it means</th><th class="n">Ex-date</th></tr></thead><tbody>${hit.slice(page * 25, page * 25 + 25).map((r) => `<tr><td>${esc(r.c)}<br><span class="soft">${esc(r.s)}</span></td><td data-l="Type">${r.t}</td><td data-l="What it means"><span>${esc(meaning(r))}<br><span class="soft">${esc(r.p)}</span></span></td><td class="n" data-l="Ex-date" style="white-space:nowrap"><span>${day(r.d)}${until(r.d) ? `<br><strong>${until(r.d).replace('Today', 'Today: too late to qualify')}</strong>` : ''}</span></td></tr>`).join('')}</tbody></table><div class="row" style="margin-top:16px"><button class="b" data-p="-1"${page ? '' : ' disabled'}>Previous</button><span>Page ${page + 1} of ${pages}</span><button class="b" data-p="1"${page < pages - 1 ? '' : ' disabled'}>Next</button></div>` : (w === 'up' && s ? '<p class="note">Nothing upcoming for that company. Choose “All dates” to see its history.</p>' : '<p class="note">No match. Try part of the company name, or change the type or dates.</p>'));
    };
    q.oninput = t.onchange = y.onchange = () => { page = 0; draw(); };
    box.onclick = (e) => { const p = +e.target.dataset.p; if (p) { page += p; draw(); $('.filters').scrollIntoView(); } };
    draw();
  }
  addEventListener('claude:export', (e) => { if ($('#ca-table')) e.detail.setRows('#ca-table', shown.map((r) => ({ Company: `${r.c} (${r.s})`, Type: r.t, Details: r.p, 'Ex-date': r.d }))); });

  /* ---------- results, insider trades, watch lists ---------- */
  // Each page loads only its own small file. filter: [label, { key: name }, test(row, key)].
  const side = (b) => (b === 'B' ? 'Bought' : 'Sold');
  const STAGE = (list, stage) => `${list}, stage ${stage}`;
  const MARKET = {
    results: {
      h: 'Results calendar', p: 'Companies share their sales and profit every three months. These companies will announce theirs soon. Prices can move sharply on that day.',
      head: ['Company', 'Results on'], src: 'Dates can change, so check again a day before.',
      keep: (r, today) => r.d >= today, row: (r) => [`<span>${day(r.d)}<br><strong>${until(r.d)}</strong></span>`],
    },
    insider: {
      h: 'Insider trading', p: 'Insiders are a company’s owners (promoters), officers and employees. They must report when they buy or sell its shares. Legal trades like these are different from illegal trading on secret news.',
      head: ['Company', 'Who', 'What they did', 'Date'], src: 'Covers the 100 biggest companies, last 60 days, trades of ₹1 crore or more. Checked once a day.',
      filter: ['Show', { '': 'All trades', p: 'Promoters only', B: 'Bought', S: 'Sold' }, (r, k) => (k === 'p' ? r.p : r.b === k)],
      row: (r) => [r.p ? `<span>${esc(r.w)}<br><span class="soft">Promoter group</span></span>` : 'Officer or employee', `<span><strong>${side(r.b)}</strong> ${F.num(r.q)} shares<br><span class="soft">Worth ${words(r.v)}</span></span>`, day(r.d)],
      note: 'Buying by promoters can show confidence. Selling is harder to read, because people also sell to pay tax, buy a house or use shares they got as salary.',
    },
    watchlist: {
      file: 'watch', h: 'Risky share check', p: 'Exchanges keep watch lists to protect investors. ASM is for shares with unusual price or volume moves. GSM is for shares whose price looks too high for the company’s weak finances. Search before you buy.',
      head: ['Company', 'On which list', 'What it means'], src: 'A higher stage means stricter rules.',
      filter: ['List', { '': 'All lists', L: 'ASM, long term', S: 'ASM, short term', G: 'GSM' }, (r, k) => k in r],
      row: (r) => [`<span>${[r.L && STAGE('ASM long term', r.L), r.S && STAGE('ASM short term', r.S), r.G && STAGE('GSM', r.G)].filter(Boolean).join('<br>')}</span>`, r.G && r.G !== '0' ? 'The exchange has put limits on trading it. Selling later may be hard.' : r.L || r.S ? 'You may need to pay the full price upfront, and daily price moves may be limited.' : 'The exchange is watching this share. Read about the company’s finances first.'],
      none: 'Not on these lists. That does not mean the share is safe, only that the exchange has not flagged it. Check the spelling too.',
      note: 'Being on a list does not prove that a company did something wrong. It means you should be extra careful.',
    },
  };
  async function market(id) {
    const m = MARKET[id], title = `<h1>${m.h}</h1><p style="margin-top:12px;max-width:760px">${m.p}</p>`;
    main.innerHTML = `<section class="band">${title}<p class="hint" role="status">Loading…</p></section>`;
    let data;
    try { data = await loadData('market-' + (m.file || id)); } catch { if (route() === id) $('.hint', main).textContent = 'This list could not be loaded. Check your connection and open this page again.'; return; }
    if (route() !== id) return;
    const today = new Date(Date.now() - new Date().getTimezoneOffset() * 6e4).toISOString().slice(0, 10), rows = m.keep ? data.rows.filter((r) => m.keep(r, today)) : data.rows;
    let page = 0;
    main.innerHTML = `<section class="band">${title}<p class="hint" style="margin-top:10px">Updated ${new Date(data.updated).toLocaleString(CO.loc, { day: 'numeric', month: 'short', year: 'numeric', hour: 'numeric', minute: '2-digit' })}. Source: BSE. ${m.src}</p>${Date.now() - Date.parse(data.updated) > 4 * 864e5 ? '<p class="note"><strong>This list may be out of date.</strong> Check the exchange website before you act.</p>' : ''}
      <div class="filters"><div><label for="mk-q">Company or symbol</label><input id="mk-q" type="search" autocomplete="off" placeholder="Type a name"></div>${m.filter ? `<div><label for="mk-f">${m.filter[0]}</label><select id="mk-f">${Object.entries(m.filter[1]).map(([k, n]) => `<option value="${k}">${n}</option>`).join('')}</select></div>` : ''}</div><div id="mk"></div>${m.note ? `<p class="note">${m.note}</p>` : ''}</section>`;
    const q = $('#mk-q'), f = $('#mk-f'), box = $('#mk');
    const draw = () => {
      const s = q.value.trim().toLowerCase(), hit = rows.filter((r) => (!s || (r.s + ' ' + r.c + ' ' + (r.w || '')).toLowerCase().includes(s)) && (!f?.value || m.filter[2](r, f.value)));
      const pages = Math.ceil(hit.length / 25); page = Math.max(0, Math.min(page, pages - 1));
      box.innerHTML = `<p role="status">${F.num(hit.length)} ${hit.length === 1 ? 'result' : 'results'}.</p>` + (hit.length ? `<table class="stack" style="margin-top:12px"><thead><tr>${m.head.map((h) => `<th>${h}</th>`).join('')}</tr></thead><tbody>${hit.slice(page * 25, page * 25 + 25).map((r) => `<tr><td>${esc(r.c)}${r.s !== r.c ? `<br><span class="soft">${esc(r.s)}</span>` : ''}</td>${m.row(r).map((c, i) => `<td data-l="${m.head[i + 1]}">${c}</td>`).join('')}</tr>`).join('')}</tbody></table>${pages > 1 ? `<div class="row" style="margin-top:16px"><button class="b" data-p="-1"${page ? '' : ' disabled'}>Previous</button><span>Page ${page + 1} of ${pages}</span><button class="b" data-p="1"${page < pages - 1 ? '' : ' disabled'}>Next</button></div>` : ''}` : `<p class="note">${s && m.none ? m.none : 'Nothing found. Try part of the company name.'}</p>`);
    };
    q.oninput = () => { page = 0; draw(); };
    if (f) f.onchange = q.oninput;
    box.onclick = (e) => { const p = +e.target.dataset.p; if (p) { page += p; draw(); $('.filters').scrollIntoView(); } };
    draw();
  }

  /* ---------- market holidays ---------- */
  function holidays() {
    // The exchange's own clock, wherever the visitor is. K.open, close and early are minutes after midnight.
    const K = CO.clock, days = CO.holidays || T.holidays, iso = (d) => d.toISOString().slice(0, 10);
    const part = Object.fromEntries(new Intl.DateTimeFormat('en-GB', { timeZone: K.zone, year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit', hourCycle: 'h23' }).formatToParts(new Date()).map((p) => [p.type, p.value]));
    const now = new Date(`${part.year}-${part.month}-${part.day}T00:00Z`), today = iso(now), mins = +part.hour * 60 + +part.minute;
    const at = (n) => `${Math.floor(n / 60) % 12 || 12}:${String(n % 60).padStart(2, '0')} ${n < 720 ? 'am' : 'pm'}`;
    const off = {}, short = {}; for (const [d, n, x] of days) (x === 'early' ? short : off)[d] = n;
    const last = days.at(-1)[0].slice(0, 4), known = today.slice(0, 4) <= last, end = short[today] ? K.early : K.close;
    const trades = (d) => d.getUTCDay() % 6 && !off[iso(d)], weekday = (s) => new Date(s + 'T00:00Z').toLocaleDateString(CO.loc, { weekday: 'long', timeZone: 'UTC' });
    const next = new Date(now); do next.setUTCDate(next.getUTCDate() + 1); while (!trades(next));
    const opens = `It opens next on ${weekday(iso(next))}, ${day(iso(next))} at ${at(K.open)}.`, runs = short[today] ? `It closes early today, at ${at(end)}.` : `Normal trading runs until ${at(end)}.`;
    const [title, text] = !known ? ['The holiday list needs an update', `This list covers dates up to ${last}. Check ${K.check} for newer dates.`]
      : !trades(now) ? ['The market is closed today', `${off[today] ? `Today is a holiday for ${off[today]}.` : 'It does not open on Saturdays and Sundays.'} ${opens}`]
        : mins < K.open ? [`The market opens at ${at(K.open)} today`, runs] : mins < end ? ['The market is open now', runs] : ['The market is closed for today', opens];
    const list = days.filter((h) => h[0] >= today);
    main.innerHTML = `<section class="band"><h1>Market holidays</h1><p style="margin-top:12px;max-width:760px">Shares trade from Monday to Friday, ${at(K.open)} to ${at(K.close)} ${K.name}. On these days the market stays closed${K.early ? ' or closes early' : ''}, so you cannot buy or sell${K.early ? ' as usual' : ''}.</p>
      <div class="note"><strong style="font-size:21px">${title}</strong><p style="margin-top:4px">${esc(text)}</p></div>
      ${list.length ? `<table class="stack" style="margin-top:28px"><thead><tr><th>Holiday</th><th>Date</th><th>Day</th></tr></thead><tbody>${list.map(([d, n, x]) => `<tr><td>${esc(n)}${x ? `<br><span class="soft">${esc(x === 'early' ? `Closes early, at ${at(K.early)}` : x)}</span>` : ''}</td><td data-l="Date">${day(d)}</td><td data-l="Day">${weekday(d)}</td></tr>`).join('')}</tbody></table>` : ''}
      <p class="hint" style="margin-top:14px">${IN ? `Source: ${K.source} for ${last}.` : `Worked out from the usual rules of ${K.source}.`} ${K.also ? K.also + ' ' : ''}Exchanges sometimes change a date${IN ? ' or open on a weekend for a special session' : ''}. Holidays on Saturdays and Sundays are not listed.</p></section>`;
  }

  /* ---------- learn ---------- */
  const back = '<p class="crumb"><a href="#learn">Learn</a></p>';
  const open = (id) => (id ? ` <a href="#${id}">${esc(byId(id) ? byId(id).name + ' calculator' : INDEX.find((e) => e.id === id && !e.w)?.n || 'Read more')}</a>` : '');
  function learn(focus) {
    main.innerHTML = `<section class="band"><h1>Learn</h1><p style="margin-top:12px">Short, practical guides. No jargon without an explanation.</p><div style="margin-top:20px">${pages(PAGES)}</div></section>
      <section class="band" style="background:var(--panel)" id="gl"><h2>Dictionary</h2><div style="max-width:420px;margin-top:16px"><label for="gl-q">Find a term</label><input id="gl-q" type="search" autocomplete="off" placeholder="For example, ex-date"></div><dl class="terms"></dl></section>`;
    const q = $('#gl-q'), box = $('.terms', main), list = [...T.glossary].sort((a, b) => a[0].localeCompare(b[0]));
    q.oninput = () => { const s = q.value.trim().toLowerCase(), m = list.filter((g) => (g[0] + g[1]).toLowerCase().includes(s)); box.innerHTML = m.map(([n, d, id]) => `<div><dt>${esc(n)}</dt><dd>${esc(d)}${open(id)}</dd></div>`).join('') || '<div><dd>That term is not here yet.</dd></div>'; };
    q.oninput(); if (focus) $('#gl').scrollIntoView();
  }
  const steps = (title, intro, list) => { main.innerHTML = `<section class="band">${back}<h1>${title}</h1><p style="margin-top:12px">${intro}</p><ol class="steps">${list.map(([h, d, id]) => `<li><h3>${esc(h)}</h3><p>${esc(d)}${open(id)}</p></li>`).join('')}</ol></section>`; };
  const SC = CO.scam || { look: 'Look up the adviser or broker on SEBI’s website, by registration number, before paying anything.', help: 'Call the national cyber fraud helpline on <strong>1930</strong> straight away and report it at <strong>cybercrime.gov.in</strong>. Tell your bank too. The first few hours matter most. Complaints about registered brokers and advisers go to SEBI at <strong>scores.sebi.gov.in</strong>.' };
  const REG = IN ? 'SEBI registration' : 'official register';
  function scam() {
    main.innerHTML = `<section class="band">${back}<h1>Is this tip a scam?</h1><p style="margin-top:12px">Think of the tip, app, group or adviser. Tick everything that is true.</p><div class="calc"><fieldset class="checks" style="margin:0" aria-label="Warning signs">${T.scam.map(([s], i) => `<label><input type="checkbox" id="sc-${i}" value="${i}">${esc(s)}</label>`).join('')}</fieldset><div class="out" role="status"></div></div></section>
      <section class="band sun"><h2>Already sent money?</h2><p style="margin-top:12px;font-size:18px">${SC.help}</p></section>`;
    const out = $('.out', main), box = $('.checks', main);
    const draw = () => {
      const on = $$('input:checked', box).map((e) => T.scam[e.value]), top = Math.max(0, ...on.map((s) => s[1])), sum = on.reduce((a, s) => a + s[1], 0);
      const [h, p, c] = !on.length ? ['No warning signs ticked', 'That does not prove it is safe. ' + SC.look, ''] : top === 3 ? ['Very likely a scam', 'At least one thing you ticked is something genuine brokers and advisers do not do. Do not send money or share any code. Leave the group.', 'down'] : sum >= 4 ? ['Strong warning signs', 'Several common tricks appear together. Do not pay until you have checked the ' + REG + ' yourself.', 'down'] : ['Be careful', 'One warning sign is enough to slow down. Wait a day, and check the ' + REG + ' yourself.', ''];
      out.innerHTML = `<div class="big ${c}" style="font-size:clamp(28px,4vw,40px)">${h}</div><p class="say">${p}</p>`;
    };
    box.onchange = draw; draw();
  }
  function rates() {
    if (CO.rates) {
      const q = CO.rates();
      main.innerHTML = `<section class="band">${back}<h1>Tax rates and limits</h1><p style="margin-top:12px">${esc(q.intro)}</p>${q.tables.map(([h, head, rows]) => `<h2 style="margin:36px 0 12px">${esc(h)}</h2>${table(head, rows, 'stack')}`).join('')}<p style="margin-top:24px">${esc(q.after)}</p><p class="hint" style="margin-top:12px">${esc(q.source)} Rates change, so check the official website before you rely on them.</p><p style="margin-top:20px"><a class="b main" href="#capital-gains">Work out my tax</a></p></section>`;
      return;
    }
    const p = (n) => (n ? n + '%' : 'None'), g = Object.values(RATES.seg);
    main.innerHTML = `<section class="band">${back}<h1>Tax and charge rates</h1><p style="margin:12px 0 28px">As of ${RATES.asOf}, for NSE. The calculators here use these same numbers.</p><h2 style="margin-bottom:12px">On every trade</h2>${table(['Type of trade', 'STT when you buy', 'STT when you sell', 'NSE transaction charge', 'Stamp duty when you buy'], g.map((s) => [s.name, p(s.sttBuy), p(s.sttSell), p(s.txn), p(s.stamp)]), 'stack')}
      <p style="margin:14px 0 40px">Also: SEBI fee of ${F.inr(RATES.sebi * 1e5)} per crore, and ${RATES.gst}% GST on brokerage, transaction charge and SEBI fee. If you hold an option that ends in profit at expiry, STT is ${RATES.sttExercise}% of its settlement value.</p>
      <h2 style="margin-bottom:12px">On your profit</h2>${table(['What you earned', 'Tax', 'Good to know'], [['Shares held 12 months or less', RATES.stcg + '%', `Plus ${RATES.cess}% cess`], ['Shares held more than 12 months', RATES.ltcg + '%', `First ${words(RATES.ltcgExempt)} a year is tax-free`], ['Dividends', 'Your income slab', `${RATES.tds.rate}% TDS above ${F.inr(RATES.tds.above)} a year from one company`], ['Intraday trading', 'Your income slab', 'Treated as speculative business income'], ['Futures and options', 'Your income slab', 'Treated as business income'], ['Buybacks', 'As capital gains', 'Since 1 April 2026']], 'stack')}${CO.rateTables().map(([h, head, rows]) => `<h2 style="margin:36px 0 12px">${esc(h)}</h2>${table(head, rows, 'stack')}`).join('')}<p style="margin-top:20px">Rates change, often with the Union Budget. Confirm with your broker or a tax adviser before you rely on them.</p><p style="margin-top:20px"><a class="b main" href="#brokerage">Work out my charges</a></p></section>`;
  }
  const books = () => { main.innerHTML = `<section class="band">${back}<h1>Books worth reading</h1><p style="margin:12px 0 28px">Links go to Amazon. We earn nothing from them.</p><div class="three">${T.books.map(([n, d, u]) => `<div><h3>${esc(n)}</h3><p class="soft">${esc(d.length > 230 ? d.slice(0, d.lastIndexOf('. ', 330) + 1 || 230) : d)}</p><a href="${esc(u)}" target="_blank" rel="noopener">See on Amazon</a></div>`).join('')}</div></section>`; };
  const about = () => { main.innerHTML = `<section class="band"><h1>About</h1><div style="display:grid;gap:16px;margin-top:20px;font-size:18px"><p>Equity Essentials is built by Dhruv for people who want to understand the stock market, not just follow tips.</p><p>Each calculator starts from a question people really ask, shows the answer, says what it means and points out the common mistake.</p><p>What you type is saved only in your own browser. There is no account and nothing is sent to a server.</p><p>Found a mistake, or need a calculator that is missing? Write to <a href="mailto:mr.perfect@gmail.com">mr.perfect@gmail.com</a>.</p></div></section>`; };

  /* ---------- routing ---------- */
  const VIEWS = {
    ...(IN ? { ...Object.fromEntries(Object.keys(MARKET).map((id) => [id, () => market(id)])), actions, books, 'mutual-funds': () => steps('Choosing a mutual fund', 'Work through these before you put money in a fund.', T.mutualFunds) } : {}),
    home, calculators: home, portfolio, holidays, learn: () => learn(), glossary: () => learn(true), rates, about, 'scam-check': scam,
    'first-share': () => steps('How to buy your first share', 'Take these in order. Nothing here needs to be done in a hurry.', T.firstShare),
    principles: () => steps('Ten principles of investing', 'Simple habits that protect you from most expensive mistakes.', T.principles),
  };
  const route = () => location.hash.slice(1) || 'home';
  let first = true;
  const SITE = IN ? 'Equity Essentials' : `Equity Essentials ${CO.short || CO.name}`;
  function go() {
    const id = route(), t = byId(id);
    if (id === 'main') { main.focus(); return; }
    $('#toast').textContent = '';
    scrollTo({ top: 0, behavior: 'instant' });
    observer?.disconnect();
    if (t) toolPage(t); else (VIEWS[id] || home)();
    const h = $('h1', main).textContent; document.title = id === 'home' || id === 'calculators' || (!t && !VIEWS[id]) ? SITE : `${h} | ${SITE}`;
    const sec = t || id === 'calculators' ? 'home' : PAGES.some((p) => p[0] === id) || id === 'glossary' ? 'learn' : id;
    $$('.top nav a').forEach((a) => (a.hash === '#' + sec ? a.setAttribute('aria-current', 'page') : a.removeAttribute('aria-current')));
    if (!first) main.focus({ preventScroll: true }); first = false;
  }
  addEventListener('hashchange', go);
  $('#skip').onclick = (e) => { e.preventDefault(); main.focus(); };
  $('#theme').onclick = () => {
    const r = document.documentElement, dark = r.dataset.theme ? r.dataset.theme === 'dark' : matchMedia('(prefers-color-scheme: dark)').matches;
    r.dataset.theme = dark ? 'light' : 'dark'; try { localStorage.setItem('ee.theme', r.dataset.theme); } catch { /* not saved */ }
  };
  go();
  window.EE_READY = true; // read by the check at the end of each page
  if ('serviceWorker' in navigator && location.protocol === 'https:') navigator.serviceWorker.register(up + 'sw.js').catch(() => {});
}
