/* © Friendly Penny. All rights reserved. Copying or rebuilding this website, by hand or with an AI tool, is not allowed without written permission: https://dhruvtilva.github.io/EquityEssentials/terms/#copying */
/* Forms, charts and moving between pages. Every page has its own address, e.g. in/sip/. Old addresses such as #sip still work. */
{
  const { TOOLS, CATS, F, words, CO, COUNTRIES, V } = window.EE, T = window.EE_TEXT, RATES = window.Calc.RATES, IN = CO.id === 'in', Y = CO.sym;
  const $ = (s, el = document) => el.querySelector(s), $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const { esc, icon, table, OTHER, PAGES, sheet, back, official } = V;
  const SRC = document.currentScript.src, ROOT = new URL('../', SRC).href; // the folder that holds every country
  V.base = ROOT + CO.path;
  const main = $('#main');
  const PRE = IN ? 'ee.' : `ee.${CO.id}.`; // each country keeps its own numbers
  const store = {
    get(k, d) { try { const v = JSON.parse(localStorage.getItem(PRE + k)); return v ?? d; } catch { return d; } },
    set(k, v) { try { localStorage.setItem(PRE + k, JSON.stringify(v)); } catch { /* private mode: work without saving */ } },
  };
  const byId = (id) => TOOLS.find((t) => t.id === id) || V.states?.[id];
  // A state's page shares what was typed with the main tool, apart from the state.
  // “Do not save” stops new numbers from being stored. What was saved before stays until it is deleted.
  const quiet = () => store.get('nosave', false);
  const keep = (t, state) => !quiet() && store.set('in.' + (t.of || t.id), t.of ? { ...store.get('in.' + t.of, {}), ...state } : state);

  let toastTimer;
  function toast(text, label, act) {
    const el = $('#toast'); clearTimeout(toastTimer); el.textContent = text;
    if (label) { const b = document.createElement('button'); b.textContent = label; b.onclick = () => { act(); el.textContent = ''; }; el.append(b); }
    toastTimer = setTimeout(() => { el.textContent = ''; }, label ? 8000 : 3000);
  }
  async function copy(text, done = 'Copied') {
    try { await navigator.clipboard.writeText(text); toast(done); return true; } catch { /* blocked, or an old browser */ }
    const box = document.createElement('textarea'), was = document.activeElement; box.value = text; box.setAttribute('aria-hidden', 'true'); box.style.cssText = 'position:fixed;top:0;opacity:0'; document.body.append(box); box.select();
    let ok = false; try { ok = document.execCommand('copy'); } catch { /* not allowed */ } box.remove(); was?.focus({ preventScroll: true });
    toast(ok ? done : 'Your browser blocked copying. Select the text and copy it yourself.'); return ok;
  }

  // Plans and pictures are in a file of their own, which is fetched when someone first needs it.
  let late; const plansFile = () => (late ??= new Promise((ok, no) => { const el = document.createElement('script'); el.src = SRC.replace('app.js', 'plans.js'); el.onload = () => ok(window.EE.plans); el.onerror = () => { late = null; el.remove(); no(new Error('offline')); }; document.head.append(el); }));
  const offline = () => toast('This part could not be loaded. Check your connection and try again.');
  window.EE.app = { store, toast, byId, esc, $, ROOT };

  /* ---------- shared pieces ---------- */
  const starred = () => store.get('stars', []);
  const star = (t) => `<button class="star" type="button" data-star="${t.id}" aria-pressed="${starred().includes(t.id)}" aria-label="Save ${esc(t.name)} to your favourites"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3l2.8 5.8 6.2.9-4.5 4.4 1.1 6.3L12 17.4l-5.6 3 1.1-6.3L3 9.7l6.2-.9z"/></svg><span>Favourite</span></button>`;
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
      const all = ch.series.flatMap((s) => s.d).filter((v) => v !== null), rawMin = Math.min(0, ...all), rawMax = Math.max(0, ...all) || 1;
      const rough = (rawMax - rawMin) / 4, mag = 10 ** Math.floor(Math.log10(rough)), step = [1, 2, 2.5, 5, 10].find((m) => m * mag >= rough) * mag;
      const lo = Math.floor(rawMin / step) * step, hi = Math.ceil(rawMax / step - 1e-9) * step;
      const L = 74, x0 = ch.x[0], x1 = ch.x.at(-1), X = (v) => L + ((v - x0) / (x1 - x0 || 1)) * (W - L - 16), Y = (v) => 10 + ((hi - v) / (hi - lo)) * (H - 44);
      pos = ch.x.map(X);
      const short = (v) => words(v).replace(' crore', ' Cr').replace(' lakh', ' L').replace(' million', 'M').replace(' billion', 'B');
      let g = '';
      for (let v = lo; v <= hi + step / 2; v += step) g += `<line x1="${L}" x2="${W - 16}" y1="${Y(v)}" y2="${Y(v)}" stroke="var(--line)"${Math.abs(v) < step / 1e6 ? ' stroke-width="2"' : ''}/><text x="${L - 8}" y="${Y(v) + 4}" text-anchor="end">${short(Math.abs(v) < step / 1e6 ? 0 : v)}</text>`;
      const n = W < 420 ? 2 : 4, last = ch.x.length - 1, ticks = [...new Set([...Array(n + 1)].map((_, i) => Math.round((i * last) / n)))];
      g += ticks.map((i) => `<text x="${pos[i]}" y="${H - 14}" text-anchor="${i === last ? 'end' : 'middle'}">${ch.xf ? fx(ch.x[i]) : (i ? '' : ch.xl + ' ') + fx(ch.x[i])}</text>`).join('');
      g += [...ch.series].map((s, i) => `<path d="M${s.d.map((v, j) => (v === null ? '' : `${pos[j].toFixed(1)},${Y(v).toFixed(1)}`)).filter(Boolean).join('L')}" fill="none" stroke="${col[i]}" stroke-width="2.5" stroke-linejoin="round"/>`).reverse().join('');
      svg.innerHTML = g + '<g></g>'; line = $('g', svg);
      svg.show = (i) => {
        at = Math.max(0, Math.min(last, i));
        line.innerHTML = `<line x1="${pos[at]}" x2="${pos[at]}" y1="10" y2="${H - 34}" stroke="var(--soft)"/>` + ch.series.map((s, k) => s.d[at] === null ? '' : `<circle cx="${pos[at]}" cy="${Y(s.d[at])}" r="5" fill="${col[k]}" stroke="var(--panel)" stroke-width="2"/>`).join('');
        tip.innerHTML = `${ch.xl} ${fx(ch.x[at])}${ch.series.map((s, k) => s.d[at] === null ? '' : `<br><i style="background:${col[k]}"></i><b>${F.inr(s.d[at])}</b> ${s.n}`).join('')}`;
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
  const { defaults, parse, readable, pack, unpack, open: asked } = window.EE.form;
  const saved = (t) => {
    const d = defaults(t), s = store.get('in.' + (t.of || t.id), {});
    for (const f of t.f) if (s[f.k] !== undefined && (!f.cols || (Array.isArray(s[f.k]) && s[f.k].length)) && (!f.opts || s[f.k] in f.opts)) d[f.k] = s[f.k];
    return d;
  };
  // Draws one calculator's form and live result. In “Compare two”, every question has a box for option A and one for option B.
  const AB = ['Option A', 'Option B'], PR = window.EE.pair;
  function mountTool(t, formEl, outEl) {
    const hash = location.hash.slice(1), A = saved(t), sent = unpack(t, hash), sentB = sent && unpack(t, hash, 'b.'), calc = formEl.parentElement, mode = $('.mode', main), sides = [A, null];
    let two = false, note = '', from = Object.keys(store.get('in.' + (t.of || t.id), {})).length ? 'mine' : 'example';
    // Numbers from a search or a shared link are only shown. They live in this page's history entry, so reload and back keep them,
    // and they never replace what was typed here before.
    const was = history.state?.calc, brief = () => history.replaceState({ ...history.state, calc: { id: t.id, from, plan, a: A, b: two ? sides[1] : null } }, '');
    const lent = () => ['search', 'part', 'offer', 'shared', 'step', 'plan', 'guide'].includes(from), next = window.EE.next, then = $('.then', main); let plan = null, had = false;
    if (!sent && was?.id === t.id) { from = was.from; plan = was.plan; Object.assign(A, defaults(t), was.a); if (was.b && mode) { sides[1] = { ...defaults(t), ...was.b }; two = true; } }
    if (sent) { from = hash.startsWith('from=search&') ? 'search' : /^from=(part|offer|step|plan|guide)&/.test(hash) ? hash.slice(5).split('&')[0] : 'shared'; if (from === 'plan') plan = new URLSearchParams(hash).get('plan'); had = from === 'step' && Object.keys(store.get('in.' + (t.of || t.id), {})).length > 0; Object.assign(A, had ? saved(t) : defaults(t), sent); if (sentB && mode) { sides[1] = { ...(from === 'step' ? A : defaults(t)), ...sentB }; two = true; } history.replaceState(history.state, '', location.pathname + location.search); brief(); }
    // Says where the numbers in the boxes come from.
    const line = document.createElement('div'); line.className = 'from'; line.setAttribute('role', 'status'); calc.before(line);
    const tell = () => {
      const off = quiet(), say = { example: 'These are example numbers. Type your own.', mine: 'These are your numbers from last time.', typed: off ? 'Your numbers are not being saved.' : 'Your numbers are saved on this device only.', search: 'These numbers come from your search. Anything you did not say is an example.', offer: `Offer A is from your ${IN ? 'salary' : 'take-home pay'} calculation, and offer B starts as a copy. Change what is different in offer B.${IN ? '' : ' Add the employer’s retirement money and the job costs if you know them.'}`, part: 'We filled in only the parts we were sure about. Please check every box.', guide: 'This is the example from the guide. Type your own numbers.', shared: 'These numbers came with the link. Your own are not changed.', step: t.stepSay || (had ? 'We carried over your numbers from the last tool. The other boxes hold what you typed here before.' : 'We carried over your numbers from the last tool. Please check the other boxes, which are examples.'), plan: 'These numbers are from your saved plan. Press “Update plan” to keep a change.' }[from];
      const html = `<span>${say}</span>${lent() && !off ? '<button type="button" data-own>Save as mine</button>' : ''}${t.wipe && from !== 'step' ? '<button type="button" data-wipe>Clear the boxes</button>' : ''}${lent() ? `<button type="button" data-back>${Object.keys(store.get('in.' + (t.of || t.id), {})).length ? 'Go back to mine' : 'Show the example'}</button>` : ''}<button type="button" data-quiet aria-pressed="${off}">${off ? 'Start saving again' : 'Do not save'}</button>`;
      if (line.innerHTML !== html) line.innerHTML = html;
    };
    line.onclick = (e) => {
      const d = e.target.dataset;
      if ('own' in d) { from = 'typed'; keep(t, A); history.replaceState({ ...history.state, calc: null }, ''); }
      else if ('back' in d) { history.replaceState({ ...history.state, calc: null }, ''); Object.assign(A, saved(t)); sides[1] = null; two = false; from = Object.keys(store.get('in.' + (t.of || t.id), {})).length ? 'mine' : 'example'; show(); }
      else if ('wipe' in d) { const old = structuredClone(A), had = from; Object.assign(A, t.wipe()); store1(); fields(); update(); $('input', formEl)?.focus(); return toast('The boxes are empty', 'Undo', () => { Object.assign(A, old); from = had; if (lent()) brief(); else keep(t, A); if (formEl.isConnected) { fields(); update(); tell(); } }); }
      else if ('quiet' in d) { const on = !quiet(); store.set('nosave', on); if (from === 'typed' && !on) keep(t, A); toast(on ? 'New numbers will not be saved. To delete old ones, use the Privacy page.' : 'Your numbers will be saved on this device again.'); }
      else return;
      tell(); $('button', line)?.focus();
    };
    // Every change goes here: borrowed numbers stay borrowed, your own are saved.
    const store1 = () => { if (lent()) brief(); else { from = 'typed'; keep(t, A); } tell(); };
    const nameOf = (f, st) => (f.lk && t.labelBy ? f.lk[st[t.labelBy]] : f.l);
    const shown = (f, x) => (f.opts ? f.opts[x] : x === '' ? 'empty' : f.u === Y ? F.inr(+x) : f.u === '%' ? F.pct(+x) : f.u ? `${x} ${f.u}` : x);
    // One box. s: 0 for option A, 1 for option B.
    const control = (f, s) => {
      const st = sides[s], id = `${t.id}-${f.k}${s ? '-b' : ''}`, at = `data-k="${f.k}" data-s="${s}"`, say = two ? ` aria-label="${esc(`${AB[s]}: ${nameOf(f, st)}`)}"` : '';
      if (f.cols) return `<div class="lines n${f.cols.length}"><div class="soft hint" aria-hidden="true">${f.cols.map(([, l]) => `<span>${esc(l)}</span>`).join('')}</div>${st[f.k].map((r, i) => `<div>${f.cols.map(([k, l], j) => `<input id="${id}-${i}-${k}" ${at} data-i="${i}" data-j="${j}" type="${k === 'date' ? 'date' : 'number'}" step="any" inputmode="decimal" placeholder="${esc(l)}" aria-label="${two ? AB[s] + ': ' : ''}${esc(l)}, line ${i + 1}" value="${esc(r[j])}">`).join('')}<button class="x" type="button" data-del="${i}" ${at} aria-label="Remove line ${i + 1}"${st[f.k].length < 2 ? ' hidden' : ''}>×</button></div>`).join('')}</div><button class="b" type="button" data-more="${f.k}" data-s="${s}" style="margin-top:10px">Add a line</button>${f.paid && !two ? ` <button class="b" type="button" data-paid="${f.k}" style="margin-top:10px"${st[f.k].some((r) => +r[1] > 0) ? '' : ' hidden'}>I paid the next one</button>` : ''}`;
      if (f.opts) return `<select id="${id}" ${at}${say}>${Object.entries(f.opts).map(([k, l]) => `<option value="${k}"${String(st[f.k]) === k ? ' selected' : ''}>${esc(l)}</option>`).join('')}</select>`;
      if (f.type === 'date') return `<input type="date" id="${id}" ${at}${say} value="${esc(st[f.k])}">`;
      return `<div class="in${f.u === Y ? ' pre' : ''}"><input type="number" step="any" inputmode="decimal" id="${id}" ${at}${say} value="${esc(st[f.k])}">${f.u ? `<i>${f.u}</i>` : ''}</div><div class="hint near">${esc(readable(f, st[f.k]))}</div>`;
    };
    const opt = (f) => (f.opt && !f.must ? ' <span class="soft">(optional)</span>' : ''), help = (f) => { const h = PR.hint(f); return h ? `<div class="hint">${esc(h)}</div>` : ''; };
    const field = (f) => {
      if (two) return `<div class="two${f.cols ? ' full' : ''}" data-row="${f.k}"><div><span class="lab">${esc([...new Set(sides.map((st) => nameOf(f, st)))].join(' / '))}${opt(f)}</span>${help(f)}</div>${[0, 1].map((s) => `<div>${f.cols ? `<b class="only">${AB[s]}</b>` : ''}${control(f, s)}</div>`).join('')}</div>`;
      return `<div>${f.cols ? `<span class="lab">${esc(f.l)}</span>` : `<label for="${t.id}-${f.k}">${esc(nameOf(f, A))}${opt(f)}</label>`}${control(f, 0)}${help(f)}</div>`;
    };
    // A form about two things at once, such as two job offers: one line for each question, with a box for A and one for B.
    const twins = (more, was) => {
      const seen = $$('details', formEl).map((d) => d.open), base = (f) => /^[ab][A-Z]/.test(f.k);
      const pair = (f) => { if (!base(f)) return field(f); if (f.k[0] === 'b') return ''; const q = t.f.find((x) => x.k === 'b' + f.k.slice(1)); return `<div class="two"><div><span class="lab">${esc(t.twin.bare(f.l))}${opt(f)}</span>${help(f)}</div>${[f, q].map((x) => `<div>${control(x, 0).replace(' data-s="0"', ` data-s="0" aria-label="${esc(x.l)}"`)}</div>`).join('')}</div>`; };
      const names = `<div class="two names"><span></span>${t.twin.names.map((n) => `<b>${n}</b>`).join('')}</div>`, sets = {}; for (const f of more) (sets[t.groups(f)] ??= []).push(f);
      formEl.innerHTML = names + t.f.filter((f) => !f.more).map(pair).join('') + Object.entries(sets).map(([n, l], i) => `<details class="more"${was && seen[i] ? ' open' : ''}><summary>${esc(n)}</summary><div class="form">${l.map(pair).join('')}</div></details>`).join('');
      $$('[data-k]', formEl).forEach(mark);
    };
    // A line that is not the same for both offers gets a coloured edge.
    const mark = (el) => { if (!t.twin || !/^[ab][A-Z]/.test(el.dataset.k)) return; const k = el.dataset.k.slice(1); el.closest('.two')?.classList.toggle('diff', String(A['a' + k]) !== String(A['b' + k])); };
    const fields = () => {
      const on = (f) => !f.hide && sides.some((st) => st && asked(f, st)), more = t.f.filter((f) => f.more && on(f)), was = $('details', formEl), filled = more.some((f) => f.opt && sides.some((st) => st && (f.cols ? st[f.k].some((r) => r.some((x) => x !== '')) : st[f.k] !== '')));
      if (t.twin) { twins(more, was); return; }
      formEl.innerHTML = (two ? `<p class="tell">Type your numbers for both options. The answers are below, side by side.</p><div class="two names"><span></span><b>${AB[0]}</b><b>${AB[1]}</b></div>` : '') + t.f.filter((f) => !f.more && on(f)).map(field).join('')
        + (more.length ? `<details class="more"${(was ? was.open : (t.moreOpen && innerWidth > 860) || filled) ? ' open' : ''}><summary>${esc(t.moreName || 'More options')}</summary>${t.moreNote ? `<p class="hint">${esc(t.moreNote)}</p>` : ''}<div class="form">${more.map(field).join('')}</div></details>` : '');
    };
    // The answer for one set of numbers. Marks the box that needs attention.
    const solve = (s) => {
      const p = parse(t, sides[s]); let r = p.v ? t.run(p.v) : p;
      if (p.k) { const el = $(`[data-k="${p.k}"][data-s="${s}"]`, formEl); el.setAttribute('aria-invalid', 'true'); const d = el.closest('details'); if (d) d.open = true; }
      if (!r.err && !Number.isFinite(r.main[1]) && r.main[2] !== 'x') r = { err: 'These numbers do not give a sensible answer. Check them and try again.' };
      return { ...r, v: p.v };
    };
    const button = (k, l) => `<button class="b" type="button" data-${k}>${l}</button>`, numbers = (ch, open) => `<details${open ? ' open' : ''}><summary>See the numbers ${ch.xf ? 'as a table' : 'year by year'}</summary><div class="scroll">${table([ch.xl, ...ch.series.map((s) => s.n)], ch.x.map((x, i) => [ch.xf ? F[ch.xf](x) : F.num(x), ...ch.series.map((s) => (s.d[i] === null ? '–' : F.inr(s.d[i])))]))}</div></details>`;
    // What was typed, in words: “Loan amount ₹30,00,000”. With two options, both values.
    const typed = (all = true) => t.f.filter((f) => !f.cols && !f.hide && asked(f, A) && A[f.k] !== '' && (all || !f.more || +A[f.k] !== 0 || (two && +sides[1][f.k] !== 0))).map((f) => `${nameOf(f, A)} ${shown(f, A[f.k])}${two && String(sides[1][f.k]) !== String(A[f.k]) ? ` or ${shown(f, sides[1][f.k])}` : ''}`);
    const share = () => { const list = [...typed(), ...t.f.filter((f) => f.cols && A[f.k].some((r) => r.some((x) => x !== ''))).map((f) => `every line under “${f.l}”`)]; return `<div class="share note" hidden><p>The link opens this tool, without your numbers.</p><label class="tick"><input type="checkbox"> Put my numbers in the link too</label><p class="hint">Then anyone who gets the link can see: ${esc(list.join('; ') || 'every line you typed')}.</p><button class="b main" type="button" data-send>Send the link</button> <button class="b" type="button" data-pic>Make a picture</button><div class="pic"></div></div>`; };
    // Carries the pay to the job offer tool, only when someone chooses to.
    const offer = () => { if (!['salary', 'take-home'].includes(t.of || t.id) || !byId('job-offer')) return ''; const q = window.EE.offer.fromPay({ ...A, ...(t.code ? { state: t.code } : {}) }); return `<p class="carry"><a href="${V.url('job-offer')}#from=offer&${new URLSearchParams(q)}">Compare this pay with another offer</a></p>`; };
    const check = () => {
      if (!window.EE.SRC?.[t.of || t.id]) return ''; const d = defaults(t), list = t.f.filter((f) => !f.cols && !f.hide && asked(f, A)), row = (f) => `<li>${esc(nameOf(f, A).replace(/\?$/, ''))}: <b>${esc(shown(f, A[f.k]))}</b></li>`, own = list.filter((f) => String(A[f.k]) !== String(d[f.k])), rest = list.filter((f) => !own.includes(f) && A[f.k] !== '');
      const ver = ($('script[src*="view.js"]')?.src.match(/v=(\w+)/) || [])[1] || '', mail = `mailto:gencore.ai.labs@gmail.com?subject=${encodeURIComponent(`Please check: ${t.name}, ${CO.name}`)}&body=${encodeURIComponent(`Page: ${V.url(t.id)}\nVersion: ${ver}\n\nWhat looks wrong:\n`)}`;
      return `<details class="check"><summary>Check this answer</summary>${own.length ? `<p><b>You typed</b></p><ul>${own.map(row).join('')}</ul>` : ''}${rest.length ? `<p><b>Not changed by you</b></p><ul>${rest.map(row).join('')}</ul>` : ''}<p>What is not counted is under “Watch out” below. The official source is linked under the calculator.</p><p><a href="${mail}">Report a wrong answer</a></p><p class="hint">This opens an email that you can read first. It holds the page and its version, not your numbers.</p></details>`;
    };
    let result, text = '', pairs = [], checking = false;
    const one = () => {
      result = solve(0);
      if (result.err) { outEl.innerHTML = `<p class="err" role="status">${esc(result.err)}</p>${result.fix ? `<button class="b" type="button" data-set="${esc(JSON.stringify(result.fix[1]))}">${esc(result.fix[0])}</button>` : ''}`; return; }
      const [l, val, f] = result.main, cls = result.tone > 0 ? 'up' : result.tone < 0 ? 'down' : '';
      text = `${t.name}\n${l}: ${F[f](val)}\n${result.rows.map(([a, b, c]) => `${a}: ${F[c](b)}`).join('\n')}\n\n${result.say}`;
      outEl.innerHTML = `<div role="status"><span class="soft">${esc(l)}</span><div class="big ${cls}">${esc(F[f](val))}</div><p class="say">${esc(result.say)}</p></div>${result.html || ''}${PR.body(t, result, result.v)}<div class="chart"></div>${result.chart ? numbers(result.chart) : ''}`
        + (result.table ? `<div class="scroll" style="margin-top:18px">${table(result.table.head, result.table.rows)}</div>` : '') + check() + `<div class="row acts">${button('share aria-expanded="false"', 'Share')}${button('copy', 'Copy result')}${button('save', plan ? 'Update plan' : 'Save')}${button('reset', 'Start again')}${t.remindOn ? button('remindon', t.remindOn[1]) : ''}</div>${share()}`;
      if (result.chart) drawChart($('.chart', outEl), result.chart);
      const more = $('.check', outEl); if (more) { more.open = checking; more.ontoggle = () => { checking = more.open; }; }
    };
    const both = () => {
      const [a, b] = [0, 1].map(solve), wrong = [a, b].map((r, i) => (r.err ? `<p class="err" role="status">${AB[i]}: ${esc(r.err)}</p>` : '')).join('');
      t.f.forEach((f) => $(`[data-row="${f.k}"]`, formEl)?.classList.toggle('diff', JSON.stringify(sides[0][f.k]) !== JSON.stringify(sides[1][f.k])));
      if (wrong) { outEl.innerHTML = wrong; return; }
      const { rows, lead } = PR.versus(a, b), pick = t.f.filter((f) => f.opts && sides[0][f.k] !== sides[1][f.k]), names = AB.map((n, i) => (pick.length === 1 ? `${n}: ${pick[0].opts[sides[i][pick[0].k]]}` : n)), ch = PR.lines(t, a, b, names);
      text = `${t.name}\n${names.join(' | ')}\n${rows.map(([l, x, y]) => `${l}: ${F[x[1]](x[0])} | ${F[y[1]](y[0])}`).join('\n')}\n\n${lead}`;
      outEl.innerHTML = `<p class="say tell" role="status">${esc(lead)}</p>${note ? `<p class="hint">${esc(note)}</p>` : ''}${PR.sheet(names, rows)}${ch ? `<h2 class="line">${esc(ch.title)}</h2><div class="chart"></div>${numbers(ch)}` : ''}<div class="row acts">${button('share aria-expanded="false"', 'Share')}${button('copy', 'Copy result')}${button('save', plan ? 'Update plan' : 'Save')}${button('use="0"', 'Keep option A')}${button('use="1"', 'Keep option B')}</div>${share()}`;
      pairs = rows.map(([l, x, y]) => [l, String(F[x[1]](x[0])), String(F[y[1]](y[0]))]);
      if (ch) drawChart($('.chart', outEl), ch);
    };
    // What comes after the answer: “What if?”, working backwards and the next tool. The form for working backwards is drawn once, so typing in it is not lost.
    let goal = null, found = null;
    const B = next.spec(t), until = () => { const now = new Date(); return [...Array(60)].map((_, i) => [i + 1, new Date(now.getFullYear(), now.getMonth() + i + 1, 1).toLocaleDateString(CO.loc, { month: 'long', year: 'numeric' })]); };
    const answer = () => {
      const out = $('[data-found]', then); if (!out) return; if (goal === null) { goal = next.wish(t, A); const el = $('[data-goal]', then); if (goal !== null) el.value = goal; }
      found = goal === null ? null : next.backwards(t, A, goal); const h = !found ? '' : found.err ? `<p class="err">${esc(found.err)}</p>` : found.none ? '<p class="say">You are there already. Nothing more is needed.</p>' : `<span class="soft">${esc(found.say)}</span><b>${esc(F.inr(found.x))}</b><button class="b" type="button" data-put>Put this in the calculator</button>`;
      if (out.innerHTML !== h) out.innerHTML = h;
    };
    function after() {
      if (!then) return; then.hidden = two || !!result?.err; if (then.hidden) return;
      if (!then.firstChild) then.innerHTML = `<div class="if"></div><div>${B ? `<details class="back"><summary>${esc(B.title)}</summary><label for="${t.id}-goal">${esc(B.ask)}</label>${B.months ? `<select id="${t.id}-goal" data-goal>${until().map(([k, n]) => `<option value="${k}">${n} (${k === 1 ? '1 payment' : k + ' payments'})</option>`).join('')}</select>` : `<div class="in${B.whole ? '' : ' pre'}"><input id="${t.id}-goal" data-goal type="number" inputmode="decimal" min="0" step="any"><i>${B.whole ? 'years' : Y}</i></div>`}<div class="found" data-found role="status"></div><p class="hint">The other boxes above stay as you typed them.</p></details>` : ''}<div class="go"></div></div>`;
      const list = next.whatIf(t, A), box = $('.if', then), more = next.steps(t, A, result), last = offer();
      box.innerHTML = list.length ? `<h2>What if?</h2><table><thead class="sr"><tr><th>Change</th><th>New answer</th></tr></thead><tbody>${list.map((w, i) => `<tr><td><button type="button" data-if="${i}">${esc(w.say)}</button></td><td class="n"><b>${esc(w.main)}</b>${w.note ? `<span>${esc(w.note)}</span>` : ''}</td></tr>`).join('')}</tbody></table><p class="hint">Press a line to see it side by side with your numbers.</p>` : '';
      $('.go', then).innerHTML = more.length || last ? `<h2>Next step</h2>${more.map((x) => `<p class="carry"><a href="${V.url(x.id)}#from=step&${pack({ f: byId(x.id).f.filter((f) => f.k in x.put) }, x.put)}${x.putB ? '&' + pack({ f: byId(x.id).f.filter((f) => f.k in x.putB) }, x.putB).replace(/(^|&)/g, '$1b.') : ''}">${esc(x.say)}</a></p>`).join('')}${last}<p class="hint">Your numbers are filled in for you.</p>` : '';
      then.hidden = !list.length && !B && !more.length && !last; then.list = list;
      if ($('.back', then)?.open) answer();
    }
    if (then) {
      then.oninput = (e) => { if ('goal' in e.target.dataset) { goal = e.target.value; answer(); } };
      then.addEventListener('toggle', (e) => { if (e.target.matches('.back') && e.target.open) answer(); }, true);
      then.onclick = (e) => {
        const d = e.target.dataset;
        if (d.if) { const w = then.list[+d.if]; sides[1] = { ...structuredClone(A), ...w.put }; two = true; note = `Option B: ${w.say}.`; show(); calc.scrollIntoView({ block: 'start' }); $('.mode [aria-pressed=true]', main)?.focus({ preventScroll: true }); }
        if ('put' in d && found?.put) { Object.assign(A, found.put); store1(); fields(); update(); toast('Done. The calculator uses this number now.'); calc.scrollIntoView({ block: 'start' }); $(`[data-k="${B.k}"]`, formEl)?.focus({ preventScroll: true }); }
      };
    }
    const update = () => { $$('[aria-invalid]', formEl).forEach((e) => e.removeAttribute('aria-invalid')); if (two) both(); else one(); after(); };
    const change = (s, k, x) => { sides[s][k] = x; if (t.stamp?.[k]) sides[s][t.stamp[k]] = window.EE.payday.today(); if (t.preset?.k === k) Object.assign(sides[s], t.preset.map[x]); };
    const show = () => {
      calc.classList.toggle('duel', two || !!t.twin); if (mode) $$('button', mode).forEach((x) => x.setAttribute('aria-pressed', (x.dataset.mode === 'two') === two));
      fields(); update(); tell();
    };
    if (mode) mode.onclick = (e) => {
      const to = e.target.dataset.mode; if (!to || (to === 'two') === two) return;
      two = to === 'two'; note = '';
      if (two && !sides[1]) {
        sides[1] = structuredClone(A); const x = PR.start(t, A);
        if (x) { change(1, x.k, x.x); const f = t.f.find((q) => q.k === x.k); note = `To show you how it works, we changed “${nameOf(f, A)}” in option B. Now enter your own numbers.`; }
      }
      show();
    };
    formEl.oninput = (e) => {
      const el = e.target, { k, s } = el.dataset; if (!k) return;
      const f = t.f.find((q) => q.k === k); note = '';
      if (f.cols) { sides[s][k][+el.dataset.i][+el.dataset.j] = el.value; const paid = $(`[data-paid="${k}"]`, formEl); if (paid) paid.hidden = !A[k].some((r) => +r[1] > 0); } else change(+s, k, el.value);
      if (f.opts && (t.preset?.k === k || t.labelBy === k)) { fields(); $(`[data-k="${k}"][data-s="${s}"]`, formEl).focus(); }
      else if (el.closest('.in')) el.closest('.in').nextElementSibling.textContent = readable(f, el.value);
      mark(el); if (s === '0' || lent()) store1(); update();
    };
    formEl.onclick = (e) => {
      const { more, del, paid, s, k } = e.target.dataset;
      // A paid bill leaves the list and the money at the same time, so the answer does not change.
      if (paid) {
        const rows = A[paid].filter((r) => r[1] !== '' && +r[1] > 0).sort((x, y) => (x[0] < y[0] ? -1 : 1)), was = structuredClone(A); if (!rows.length) { toast('Add a bill with its date and amount first.'); return; }
        A[paid].splice(A[paid].indexOf(rows[0]), 1); if (!A[paid].length) A[paid].push(['', '']); change(0, 'cash', String(Math.round((+A.cash - +rows[0][1]) * 100) / 100)); fields(); store1(); update(); $(`[data-paid]`, formEl)?.focus();
        toast(`${F.inr(+rows[0][1])} is off the list and off your money.`, 'Undo', () => { Object.assign(A, was); fields(); store1(); update(); }); return;
      }
      if (more) { sides[s][more].push(t.f.find((f) => f.k === more).cols.map(() => '')); fields(); $$(`[data-k="${more}"][data-s="${s}"][data-j="0"]`, formEl).at(-1).focus(); }
      else if (del) { sides[s][k].splice(+del, 1); fields(); $(`input[data-s="${s}"]`, formEl).focus(); } else return;
      if (s === '0' || lent()) store1(); update();
    };
    outEl.onclick = (e) => {
      const d = e.target.dataset;
      if ('copy' in d) copy(text);
      if (d.set) { Object.assign(A, JSON.parse(d.set)); store1(); fields(); update(); calc.scrollIntoView({ block: 'nearest' }); const k = Object.keys(JSON.parse(d.set))[0], el = $(`[data-k="${k}"]`, formEl) || $('[data-k]', formEl); el.focus({ preventScroll: true }); }
      if ('remindon' in d) plansFile().then((P) => P.remind(t.name, V.url(t.id), A[t.remindOn[0]])).catch(offline);
      if ('save' in d) {
        if (quiet()) { toast('Saving is off. Press “Start saving again” above first.'); return; }
        const list = store.get('plans', []), old = plan && list.find((p) => p.i === plan), now = new Date(), T = { card: 'bal', prepay: 'p' }[t.id], r = two ? null : result;
        const p = { i: old?.i || now.getTime().toString(36), t: t.id, n: old?.n || t.name, a: structuredClone(A), b: two ? structuredClone(sides[1]) : null, on: new Date(now - now.getTimezoneOffset() * 6e4).toISOString().slice(0, 10), v: r ? F[r.main[2]](r.main[1]) : '', ...(T ? { o: Math.max(old?.o || 0, +A[T] || 0) } : {}) };
        if (!old && list.length >= 50) { toast('You have 50 plans, which is the most. Remove one first.', 'My plans', () => open(V.url('plans'), '_self')); return; }
        store.set('plans', old ? list.map((x) => (x === old ? p : x)) : [p, ...list]); if (!store.get('plans', []).some((x) => x.i === p.i)) { toast('Your browser did not allow saving.'); return; }
        toast(old ? 'Plan updated' : 'Saved on this device', 'My plans', () => { history.pushState({ from: location.href }, '', V.url('plans')); go(); });
      }
      if ('pic' in d) {
        const paste = !!(window.ClipboardItem && navigator.clipboard?.write) && !matchMedia('(pointer:coarse)').matches, back = e.target.type === 'checkbox', spot = $('.pic', outEl), old = $('input', spot), mine = old ? old.checked : !t.blankPicture, url = V.url(t.id), diff = two && t.f.filter((f) => f.opts && A[f.k] !== sides[1][f.k]);
        const what = { tool: V.h1(t), q: t.q, asks: t.f.filter((f) => !f.more && !f.cols && asked(f, A)).map((f) => nameOf(f, A)), ...(mine ? { typed: typed(false), ...(two ? { names: diff.length === 1 ? [A, sides[1]].map((s) => diff[0].opts[s[diff[0].k]]) : AB, rows: pairs } : { main: [result.main[0], F[result.main[2]](result.main[1])], rows: result.rows.map(([l, x, f]) => [l, String(F[f](x))]) }) } : {}) };
        e.target.disabled = true; spot.dataset.at = +(spot.dataset.at || 0) + 1; const turn = spot.dataset.at;
        plansFile().then(async (P) => {
          const blob = await P.picture(what), file = new File([blob], `friendly-penny-${t.id.replace('/', '-')}.png`, { type: 'image/png' }), src = URL.createObjectURL(blob), phone = navigator.canShare?.({ files: [file] }) && matchMedia('(pointer:coarse)').matches; if (!spot.isConnected || spot.dataset.at !== turn) return;
          spot.innerHTML = `<label class="tick"><input type="checkbox" data-pic${mine ? ' checked' : ''}> Show my numbers in the picture</label><img src="${src}" width="1080" height="1350" alt="${mine ? 'Picture of your result' : 'Picture of this tool, without your numbers'}"><div class="row">${phone ? '<button class="b main" type="button" data-sendpic>Share picture</button>' : ''}${button('getpic', 'Download')}${phone ? '' : `${paste ? button('copypic', 'Copy picture') : ''}<a class="b" target="_blank" rel="noopener noreferrer" href="https://wa.me/?text=${encodeURIComponent(`${t.q || t.name} ${url}`)}">WhatsApp</a>`}</div><p class="hint">${`${mine ? 'Anyone who gets this picture can see your numbers. ' : ''}${phone ? 'Press “Share picture”, then choose WhatsApp or another app.' : `The WhatsApp button sends a link to the tool. To send the picture, ${paste ? 'copy it and paste it in the chat' : 'download it and add it to the chat'}.`}`}</p>`;
          spot.onclick = (ev) => { if ('getpic' in ev.target.dataset) P.file(blob, file.name); if ('copypic' in ev.target.dataset) navigator.clipboard.write([new ClipboardItem({ 'image/png': blob })]).then(() => toast('Picture copied. Paste it in the chat.'), () => toast('Your browser did not allow copying. Please download the picture.')); if ('sendpic' in ev.target.dataset) navigator.share({ files: [file], text: `${t.q || t.name} ${url}` }).catch((x) => { if (x.name !== 'AbortError') { P.file(blob, file.name); toast('Sharing did not open, so the picture was downloaded.'); } }); };
          if (back) $('input', spot).focus({ preventScroll: true }); spot.scrollIntoView({ block: 'nearest' });
        }).catch(offline).finally(() => { e.target.disabled = false; });
      }
      if ('use' in d) { Object.assign(A, structuredClone(sides[d.use])); sides[1] = null; two = false; store1(); show(); toast(`${AB[d.use]} is kept`); calc.scrollIntoView({ block: 'center' }); }
      if ('share' in d) { const p = $('.share', outEl); p.hidden = !p.hidden; e.target.setAttribute('aria-expanded', !p.hidden); if (!p.hidden) $('button', p).focus(); }
      if ('send' in d) {
        const mine = $('.share input', outEl).checked, url = V.url(t.id) + (mine ? `#${pack(t, A, two && sides[1])}` : '');
        if (navigator.share && matchMedia('(pointer:coarse)').matches) navigator.share({ title: t.name, url }).catch((x) => { if (x.name !== 'AbortError') copy(url, 'Link copied'); }); else copy(url, mine ? 'Link copied. It opens with your numbers.' : 'Link copied. It does not hold your numbers.');
      }
      if ('reset' in d) { sides[1] = null; const old = structuredClone(A), had = from; Object.assign(A, defaults(t)); if (!lent()) keep(t, A); from = 'example'; history.replaceState({ ...history.state, calc: null }, ''); fields(); update(); tell(); toast('Back to the example numbers', 'Undo', () => { Object.assign(A, old); from = had; if (lent()) brief(); else keep(t, A); if (formEl.isConnected) { fields(); update(); tell(); } }); }
    };
    show();
  }
  function toolPage(t) {
    main.innerHTML = V.tool(t);
    store.set('recent', [t.of || t.id, ...store.get('recent', []).filter((x) => x !== (t.of || t.id))].slice(0, 4));
    if (!t.of) $('.head', main).insertAdjacentHTML('beforeend', star(t));
    const form = $('form', main); form.onsubmit = () => false;
    mountTool(t, form, $('.out', main));
  }

  /* ---------- home and search ---------- */
  const { find } = window.EE.find;
  // The answer to a question with numbers, worked out by the same calculator, or one short question when something is unclear.
  function reply(a) {
    if (!a) return '';
    const w = window.EE.find.answer(a), t = w.t, open = (sure) => `${V.url(t.id)}#from=${sure ? 'search' : 'part'}&${pack(t, w.state, w.stateB)}`, list = (l, n) => (l.length ? `<span>${n}: ${esc(l.map(([k, x]) => `${k} ${x}`).join(' · '))}</span>` : '');
    const notes = a.notes.length ? `<span>${esc(a.notes.join(' '))}</span>` : '';
    if (a.ask) return `<div class="ans" role="group" aria-label="${esc(a.ask.q)}"><strong>${esc(a.ask.q)}</strong><div class="row">${a.ask.choices.map(([l, x]) => `<button class="b" type="button" data-pick="${a.ask.key}" data-v="${x}">${esc(l)}</button>`).join('')}</div>${list(w.read, 'We read')}</div>`;
    if (a.stop || !w.r) return `<a class="ans" href="${open(false)}"><strong>${esc(a.stop || w.err)}</strong>${list(w.read, 'We read')}<span>Open ${esc(t.name)} to check the numbers.</span></a>`;
    const fig = (r) => esc(F[r.main[2]](r.main[1])), names = w.rB ? [0, 1].map((i) => esc(Object.keys(a.putB).map((k) => { const f = t.f.find((x) => x.k === k), x = (i ? w.stateB : w.state)[k]; return f.opts ? f.opts[x] : f.u === Y ? F.inr(+x) : f.u === '%' ? `${F.num(+x)}%` : `${F.num(+x)} ${f.u || ''}`; }).join(', '))) : [];
    return `<a class="ans" href="${open(true)}">${list(w.read, 'We read')}${list(w.guess, 'We assumed')}${notes}<span>${esc(t.name)}: ${esc(w.r.main[0].charAt(0).toLowerCase() + w.r.main[0].slice(1))}</span>${w.rB ? `<b>${names[0]}: ${fig(w.r)}</b><b>${names[1]}: ${fig(w.rB)}</b>` : `<b>${fig(w.r)}</b>`}${w.lines.map(([n, x, f]) => `<span>${esc(n)}: ${esc(F[f](x))}</span>`).join('')}<span>Open to change the numbers.</span></a>`;
  }
  let cat = 'all';
  /* ---------- countries ---------- */
  const chosen = () => { try { return localStorage.getItem('ee.country'); } catch { return null; } };
  // Offers another country once, from the device's time zone. Nothing is looked up or sent.
  function suggest() {
    if (chosen()) return '';
    const z = Intl.DateTimeFormat().resolvedOptions().timeZone || '';
    const g = /^Asia\/(Kolkata|Calcutta)$/.test(z) ? 'in' : z === 'Europe/London' ? 'uk' : z.startsWith('Australia/') ? 'au' : /^America\/(Toronto|Vancouver|Edmonton|Winnipeg|Halifax|St_Johns|Regina|Moncton|Montreal|Whitehorse)$/.test(z) ? 'ca' : /^America\/(New_York|Chicago|Denver|Los_Angeles|Phoenix|Detroit|Anchorage|Boise|Indiana|Kentucky)|^Pacific\/Honolulu/.test(z) ? 'us' : CO.id;
    return g === CO.id ? '' : `<p class="suggest">Are you in ${COUNTRIES[g].the}? <a href="${ROOT + COUNTRIES[g].path}" data-to="${g}">See the tools made for you</a></p>`;
  }
  document.addEventListener('click', (e) => {
    const a = e.target.closest('[data-to]'), menu = $('.country');
    if (a) { try { localStorage.setItem('ee.country', a.dataset.to); } catch { /* not saved */ } }
    if (menu.open && !e.target.closest('.country')) menu.open = false;
  });
  document.addEventListener('keydown', (e) => { const menu = $('.country'); if (e.key === 'Escape' && menu.open) { menu.open = false; $('summary', menu).focus(); } });
  function home() {
    const cards = V.cards();
    const tabs = { all: 'All', fav: 'Favourites', ...CATS, learn: 'Learn' };
    main.innerHTML = `<section class="band home">${V.homeTop}${suggest()}
      <div class="find"><label for="q">Ask a money question, or find a tool</label><input id="q" type="search" autocomplete="off" autocapitalize="off" aria-describedby="q-how" aria-controls="hits" placeholder="Type a question or the name of a tool"><div class="hits" id="hits" role="region" aria-label="Search results"></div></div><p class="hint sr" id="q-how">Results appear as you type. Use the down arrow to reach them, and Escape to clear.</p><p class="sr" id="q-say" role="status"></p>
      <p class="tries"><span>Try:</span><span>${CO.tries.map((x) => `<button type="button" data-try>${esc(x)}</button>`).join(' ')}</span></p>
      <div class="tabs" role="group" aria-label="Filter tools">${Object.entries(tabs).map(([k, n]) => `<button type="button" data-cat="${k}">${esc(n)}</button>`).join('')}</div>
      <div id="list"></div></section>${V.trust}`;
    const list = $('#list');
    const show = () => {
      const fav = starred(), hit = cards.filter((c) => cat === 'all' || (cat === 'fav' ? fav.includes(c[0]) : c[3] === cat));
      $$('[data-cat]').forEach((b) => b.setAttribute('aria-pressed', b.dataset.cat === cat));
      const used = store.get('recent', []).map((id) => cards.find((c) => c[0] === id)).filter(Boolean);
      const plans = store.get('plans', []).length;
      list.innerHTML = cat === 'all' ? (plans ? `<p class="mine"><a href="${V.url('plans')}">My plans (${plans})</a></p>` : '') + (used.length ? `<h2 class="group">Used recently</h2>${sheet(used)}` : '') + V.groups()
        : hit.length ? sheet(hit) : '<ul class="cards"><li class="none">Open a calculator and tap its star to keep it here.</li></ul>';
    };
    $('.tabs').onclick = (e) => { if (e.target.dataset.cat) { cat = e.target.dataset.cat; show(); } };
    show();
    const q = $('#q'), hits = $('#hits');
    let picks = {}, wait;
    const draw = () => {
      const { ask: a, list: r } = find(q.value, picks), ans = reply(a);
      hits.innerHTML = ans + (ans ? r.slice(1) : r).map((e) => `<a href="${V.url(e.id)}">${esc(e.n)}<span>${esc(e.d)}</span></a>`).join('') || (q.value.trim().length > 1 ? `<p>Nothing found. Try one word, such as “loan” or “tax”.</p><a href="${ROOT}learn/">Look through the guides</a><a href="${ROOT}contact/">Ask us to add a tool</a>` : '');
      // Kept with this page only, so that going back shows the same results.
      history.replaceState({ ...history.state, q: q.value, picks }, '');
      clearTimeout(wait); wait = setTimeout(() => { const el = $('.ans', hits), n = $$('a', hits).length; if ($('#q-say')) $('#q-say').textContent = !q.value.trim() ? '' : el ? el.innerText.replace(/\n+/g, '. ') : n ? `${n} results` : 'Nothing found'; }, 700);
    };
    const clear = () => { q.value = ''; picks = {}; draw(); q.focus(); };
    q.oninput = () => { picks = {}; draw(); };
    $('.tries').onclick = (e) => { if ('try' in e.target.dataset) { q.value = e.target.textContent; picks = {}; draw(); q.focus(); } };
    q.onkeydown = (e) => { if (e.key === 'Enter') { const a = $('a, button', hits); if (a) { e.preventDefault(); if (a.matches('button')) a.focus(); else a.click(); } } if (e.key === 'Escape') clear(); if (e.key === 'ArrowDown') { const a = $('a, button', hits); if (a) { e.preventDefault(); a.focus(); } } };
    hits.onclick = (e) => { const { pick, v } = e.target.dataset; if (!pick) return; picks = { ...picks, [pick]: v }; draw(); $('a, button', hits)?.focus(); };
    hits.onkeydown = (e) => {
      const l = $$('a, button', hits), i = l.indexOf(document.activeElement);
      if (e.key === 'ArrowDown') { e.preventDefault(); l[Math.min(i + 1, l.length - 1)].focus(); } else if (e.key === 'ArrowUp') { e.preventDefault(); (l[i - 1] || q).focus(); } else if (e.key === 'Escape') clear();
    };
    if (history.state?.q) { q.value = history.state.q; picks = history.state.picks || {}; draw(); }
  }

  /* ---------- portfolio ---------- */
  function portfolio() {
    let list = store.get('folio', []), edit = null;
    const save = () => { store.set('folio', list); draw(); };
    main.innerHTML = `<section class="band">${back('home')}<h1>Portfolio</h1><p style="margin-top:12px">Add what you own to see your real profit and where your risk is. Prices are the ones you type in, not live. Everything stays on this device.</p>
      <form class="add"><div><label for="pf-name">Company</label><input id="pf-name" maxlength="60" autocomplete="off"></div><div><label for="pf-qty">Quantity</label><input id="pf-qty" type="number" step="any" min="0" inputmode="decimal"></div><div><label for="pf-avg">Average price ${Y}</label><input id="pf-avg" type="number" step="any" min="0" inputmode="decimal"></div><div><label for="pf-now">Price now ${Y}</label><input id="pf-now" type="number" step="any" min="0" inputmode="decimal"></div><div><label for="pf-on">Date of that price</label><input id="pf-on" type="date"></div><button class="b main" style="min-height:48px">Add</button></form><p class="hint down" id="pf-err" role="alert"></p><div id="pf"></div></section>`;
    const form = $('form', main), box = $('#pf'), I = ['name', 'qty', 'avg', 'now', 'on'].map((k) => $('#pf-' + k)), today = () => new Date(Date.now() - new Date().getTimezoneOffset() * 6e4).toISOString().slice(0, 10), date = (x) => (/^\d{4}-\d\d-\d\d$/.test(x || '') && Date.parse(x) && x <= today() ? x : ''); I[4].value = I[4].max = today();
    const valid = (r) => r.name && r.qty > 0 && r.avg > 0 && r.now >= 0 && [r.qty, r.avg, r.now].every(Number.isFinite);
    function draw() {
      $('button', form).textContent = edit === null ? 'Add' : 'Save';
      const tools = `<details><summary>Back up or move to another device</summary><p>Copy your holdings as text, then paste them here on the other device. One holding per line: company, quantity, average price, price now and the date of that price. To move everything at once, use the backup file on the <a href="${ROOT}privacy/#backup">Privacy page</a>.</p><label for="pf-csv" style="margin-top:12px">Holdings</label><textarea id="pf-csv" rows="4" placeholder="Example Ltd, 50, 1200, 1350"></textarea><div class="row" style="margin-top:10px"><button class="b" data-a="in">Add these holdings</button>${list.length ? '<button class="b" data-a="out">Copy my holdings</button><button class="b" data-a="remind">Remind me every 3 months</button>' : ''}</div></details>`;
      if (!list.length) { box.innerHTML = `<div class="note"><p>Nothing here yet. Add your first holding above, or load made-up numbers to see how it works.</p><button class="b" data-a="demo" style="margin-top:12px">Load an example</button></div>${tools}`; return; }
      const cost = list.reduce((s, r) => s + r.qty * r.avg, 0), val = list.reduce((s, r) => s + r.qty * r.now, 0), pl = val - cost;
      const rows = list.map((r, i) => ({ ...r, i, v: r.qty * r.now, pl: r.qty * (r.now - r.avg) })).sort((a, b) => b.v - a.v), top = rows[0], share = val ? (top.v / val) * 100 : 0, worst = [...rows].sort((a, b) => a.pl - b.pl)[0];
      const tone = (n) => (n >= 0 ? 'up' : 'down'), sg = (n) => (n > 0 ? '+' : '');
      const late = list.filter((r) => !date(r.on) || Date.parse(today()) - Date.parse(r.on) > 30 * 864e5).length, dated = late ? `<p class="note">${late === 1 ? 'One price has' : `${late} prices have`} no date or ${late === 1 ? 'is' : 'are'} more than a month old. Press Edit to update, or the totals may be wrong.</p>` : '';
      box.innerHTML = `<div class="sum"><div>Worth now<b>${F.inr(val)}</b></div><div>You invested<b>${F.inr(cost)}</b></div><div>Profit or loss<b class="${tone(pl)}">${sg(pl)}${F.inr(pl)}</b></div><div>Return<b class="${tone(pl)}">${sg(pl)}${F.pct((pl / cost) * 100)}</b></div></div>
        <p class="say">${list.length === 1 ? 'All of this money is in one company. If it does badly, there is nothing to soften the fall.' : share > 25 ? `${esc(top.name)} is ${F.pct(share)} of your portfolio. If it fell 30%, you would lose ${F.inr(top.v * 0.3)}, or ${F.pct(share * 0.3)} of everything here.` : `No single company is more than ${F.pct(share)} of your portfolio, so one bad result will not sink you.`}${worst.pl < 0 ? ` ${esc(worst.name)} is your biggest loss, at ${F.inr(worst.pl)}.` : ''}</p>${dated}
        <table class="stack" style="margin-top:20px"><thead><tr><th>Company</th><th class="n">Quantity</th><th class="n">Average</th><th class="n">Now</th><th class="n">Worth</th><th class="n">Profit or loss</th><th>Share of total</th><th></th></tr></thead><tbody>${rows.map((r) => `<tr><td>${esc(r.name)}</td><td class="n" data-l="Quantity">${F.num(r.qty)}</td><td class="n" data-l="Average">${F.inr2(r.avg)}</td><td class="n" data-l="Now"><span>${F.inr2(r.now)}<br><span class="soft">${date(r.on) ? day(r.on) : 'No date'}</span></span></td><td class="n" data-l="Worth">${F.inr(r.v)}</td><td class="n ${tone(r.pl)}" data-l="Profit or loss">${sg(r.pl)}${F.inr(r.pl)} (${sg(r.pl)}${F.pct((r.now / r.avg - 1) * 100)})</td><td data-l="Share of total"><div style="min-width:90px">${F.pct(val ? (r.v / val) * 100 : 0)}<div class="bar"><i style="width:${val ? (r.v / val) * 100 : 0}%"></i></div></div></td><td data-l=""><div class="row" style="flex-wrap:nowrap"><button class="b" data-a="edit" data-i="${r.i}" aria-label="Edit ${esc(r.name)}">Edit</button><button class="b" data-a="del" data-i="${r.i}" aria-label="Remove ${esc(r.name)}">Remove</button></div></td></tr>`).join('')}</tbody></table>${tools}`;
    }
    form.onsubmit = (e) => {
      e.preventDefault();
      const r = { name: I[0].value.trim(), qty: +I[1].value, avg: +I[2].value, now: I[3].value === '' ? NaN : +I[3].value, on: date(I[4].value) || today() };
      if (!valid(r)) { $('#pf-err').textContent = 'Fill in the company, quantity, average price and price now.'; return; }
      $('#pf-err').textContent = ''; if (edit === null) list.push(r); else list[edit] = r;
      edit = null; form.reset(); I[4].value = today(); save(); I[0].focus();
    };
    box.onclick = (e) => {
      const { a, i } = e.target.dataset; if (!a) return;
      if (a === 'demo') { list = [['Example Bank', 60, 1500, 1720], ['Example Motors', 40, 820, 690], ['Example Foods', 25, 2300, 2510], ['Example Software', 30, 1400, 1465]].map(([n, q, ...p]) => [n, q, ...p.map((x) => (IN ? x : x / 10))]).map(([name, qty, avg, now]) => ({ name, qty, avg, now, on: today() })); save(); toast('Example loaded', 'Clear it', () => { list = []; save(); }); }
      if (a === 'edit') { edit = +i; const r = list[edit]; I.forEach((el, k) => { el.value = [r.name, r.qty, r.avg, r.now, today()][k]; }); draw(); I[3].focus(); I[3].select(); }
      if (a === 'del') { const before = [...list], [r] = list.splice(+i, 1); edit = null; form.reset(); I[4].value = today(); save(); toast(`Removed ${r.name}`, 'Undo', () => { list = before; store.set('folio', list); if (box.isConnected) draw(); }); }
      if (a === 'remind') plansFile().then((P) => P.remind('Update the prices in my portfolio', V.url('portfolio'), '3m')).catch(offline);
      if (a === 'out') copy(list.map((r) => [r.name.replace(/,/g, ' '), r.qty, r.avg, r.now, ...(r.on ? [r.on] : [])].join(', ')).join('\n'));
      if (a === 'in') {
        const add = $('#pf-csv').value.split('\n').filter((l) => l.trim()).map((l) => { const c = l.split(/[,\t]/).map((x) => x.trim()); return { name: c[0].slice(0, 60), qty: parseFloat(c[1]), avg: parseFloat(c[2]), now: parseFloat(c[3]), on: date(c[4]) }; });
        if (!add.length || !add.every(valid)) { toast('Each line needs a company and three numbers'); return; }
        edit = null; list.push(...add); save(); toast(`Added ${add.length}`);
      }
    };
    draw();
  }

  /* ---------- corporate actions ---------- */
  const dataFiles = {};
  const loadData = (name) => (dataFiles[name] ??= fetch(`${ROOT}assets/${name}.json`).then((r) => { if (!r.ok) throw 0; return r.json(); }).catch((e) => { delete dataFiles[name]; throw e; }));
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
    main.innerHTML = `<section class="band wait">${back('home')}<h1>Dividends, bonuses and splits</h1><p style="margin-top:12px">Loading the records…</p></section>`;
    let recent;
    try { recent = await loadData('actions-recent'); } catch { if (route() === 'actions') $('p', main).textContent = 'The records could not be loaded. Check your connection and open this page again.'; return; }
    if (route() !== 'actions') return;
    const iso = (d) => new Date(d - new Date().getTimezoneOffset() * 6e4).toISOString().slice(0, 10), today = iso(Date.now()), month = iso(Date.now() - 30 * 864e5);
    // The archive is a much larger file, so it is only fetched when someone picks older dates.
    let all = recent.rows, whole = false;
    const up = all.filter((r) => r.d >= today).reverse(), years = [];
    for (let n = +today.slice(0, 4); n >= 2023; n--) years.push(n);
    const { updated } = recent, age = updated ? (Date.now() - Date.parse(updated)) / 864e5 : Infinity;
    let page = 0;
    main.innerHTML = `<section class="band">${back('home')}<h1>Dividends, bonuses and splits</h1><p style="margin-top:12px">See what companies have announced and what they paid before. To receive a benefit, buy the share before its ex-date.</p>
      <p class="hint" style="margin-top:10px">${updated ? `Updated ${new Date(updated).toLocaleString(CO.loc, { day: 'numeric', month: 'short', year: 'numeric', hour: 'numeric', minute: '2-digit' })}. ` : ''}Source: BSE. Checked twice a day.</p>${official('actions')}${age > 4 ? `<p class="note"><strong>These records may be out of date.</strong> Check the exchange website before you act.</p>` : ''}
      <div class="filters"><div><label for="ca-q">Company or symbol</label><input id="ca-q" type="search" autocomplete="off" placeholder="For example, TCS"></div><div><label for="ca-t">Type</label><select id="ca-t"><option value="">All types</option>${Object.keys(MEAN).map((t) => `<option>${t}</option>`).join('')}</select></div><div><label for="ca-y">When</label><select id="ca-y">${up.length ? '<option value="up">Upcoming</option><option value="30">Last 30 days</option>' : ''}<option value="">All dates</option>${years.map((y) => `<option>${y}</option>`).join('')}</select></div></div><div id="ca"></div></section>`;
    extra('actions');
    const q = $('#ca-q'), t = $('#ca-t'), y = $('#ca-y'), box = $('#ca');
    const draw = async () => {
      if (!whole && y.value !== 'up' && y.value !== '30') {
        box.innerHTML = '<p role="status">Loading older records…</p>';
        try { all = [...recent.rows, ...(await loadData('actions-archive')).rows]; whole = true; } catch { box.innerHTML = '<p class="note">Older records could not be loaded. Check your connection and choose the dates again.</p>'; return; }
        if (!box.isConnected) return;
      }
      const s = q.value.trim().toLowerCase();
      const w = y.value, pool = w === 'up' ? up : w === '30' ? all.filter((r) => r.d < today && r.d >= month) : all.filter((r) => r.d.startsWith(w));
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
      ...V.LISTS.results,
      head: ['Company', 'Results on'], src: 'Dates can change, so check again a day before.',
      keep: (r, today) => r.d >= today, row: (r) => [`<span>${day(r.d)}<br><strong>${until(r.d)}</strong></span>`],
    },
    insider: {
      ...V.LISTS.insider,
      head: ['Company', 'Who', 'What they did', 'Date'], src: 'Covers the 100 biggest companies, last 60 days, trades of ₹1 crore or more. Checked once a day.',
      filter: ['Show', { '': 'All trades', p: 'Promoters only', B: 'Bought', S: 'Sold' }, (r, k) => (k === 'p' ? r.p : r.b === k)],
      row: (r) => [r.p ? `<span>${esc(r.w)}<br><span class="soft">Promoter group</span></span>` : 'Officer or employee', `<span><strong>${side(r.b)}</strong> ${F.num(r.q)} shares<br><span class="soft">Worth ${words(r.v)}</span></span>`, day(r.d)],
      note: 'Buying by promoters can show confidence. Selling is harder to read, because people also sell to pay tax, buy a house or use shares they got as salary.',
    },
    watchlist: {
      file: 'watch', ...V.LISTS.watchlist,
      head: ['Company', 'On which list', 'What it means'], src: 'A higher stage means stricter rules.',
      filter: ['List', { '': 'All lists', L: 'ASM, long term', S: 'ASM, short term', G: 'GSM' }, (r, k) => k in r],
      row: (r) => [`<span>${[r.L && STAGE('ASM long term', r.L), r.S && STAGE('ASM short term', r.S), r.G && STAGE('GSM', r.G)].filter(Boolean).join('<br>')}</span>`, r.G && r.G !== '0' ? 'The exchange has put limits on trading it. Selling later may be hard.' : r.L || r.S ? 'You may need to pay the full price upfront, and daily price moves may be limited.' : 'The exchange is watching this share. Read about the company’s finances first.'],
      none: 'Not on these lists. That does not mean the share is safe, only that the exchange has not flagged it. Check the spelling too.',
      note: 'Being on a list does not prove that a company did something wrong. It means you should be extra careful.',
    },
  };
  async function market(id) {
    const m = MARKET[id], title = `${back('home')}<h1>${m.h}</h1><p style="margin-top:12px;max-width:760px">${m.p}</p>`;
    main.innerHTML = `<section class="band wait">${title}<p class="hint" role="status">Loading…</p></section>`;
    let data;
    try { data = await loadData('market-' + (m.file || id)); } catch { if (route() === id) $('.hint', main).textContent = 'This list could not be loaded. Check your connection and open this page again.'; return; }
    if (route() !== id) return;
    const today = new Date(Date.now() - new Date().getTimezoneOffset() * 6e4).toISOString().slice(0, 10), rows = m.keep ? data.rows.filter((r) => m.keep(r, today)) : data.rows;
    let page = 0; const old = !(Date.now() - Date.parse(data.updated) <= 4 * 864e5);
    main.innerHTML = `<section class="band">${title}<p class="hint" style="margin-top:10px">Updated ${new Date(data.updated).toLocaleString(CO.loc, { day: 'numeric', month: 'short', year: 'numeric', hour: 'numeric', minute: '2-digit' })}. Source: BSE. ${m.src}</p>${official(id)}${old ? '<p class="note"><strong>This list may be out of date.</strong> Check the exchange website before you act.</p>' : ''}
      <div class="filters"><div><label for="mk-q">Company or symbol</label><input id="mk-q" type="search" autocomplete="off" placeholder="Type a name"></div>${m.filter ? `<div><label for="mk-f">${m.filter[0]}</label><select id="mk-f">${Object.entries(m.filter[1]).map(([k, n]) => `<option value="${k}">${n}</option>`).join('')}</select></div>` : ''}</div><div id="mk"></div>${m.note ? `<p class="note">${m.note}</p>` : ''}</section>`;
    extra(id);
    const q = $('#mk-q'), f = $('#mk-f'), box = $('#mk');
    const draw = () => {
      const s = q.value.trim().toLowerCase(), hit = rows.filter((r) => (!s || (r.s + ' ' + r.c + ' ' + (r.w || '')).toLowerCase().includes(s)) && (!f?.value || m.filter[2](r, f.value)));
      const pages = Math.ceil(hit.length / 25); page = Math.max(0, Math.min(page, pages - 1));
      box.innerHTML = `<p role="status">${F.num(hit.length)} ${hit.length === 1 ? 'result' : 'results'}.</p>` + (hit.length ? `<table class="stack" style="margin-top:12px"><thead><tr>${m.head.map((h) => `<th>${h}</th>`).join('')}</tr></thead><tbody>${hit.slice(page * 25, page * 25 + 25).map((r) => `<tr><td>${esc(r.c)}${r.s !== r.c ? `<br><span class="soft">${esc(r.s)}</span>` : ''}</td>${m.row(r).map((c, i) => `<td data-l="${m.head[i + 1]}">${c}</td>`).join('')}</tr>`).join('')}</tbody></table>${pages > 1 ? `<div class="row" style="margin-top:16px"><button class="b" data-p="-1"${page ? '' : ' disabled'}>Previous</button><span>Page ${page + 1} of ${pages}</span><button class="b" data-p="1"${page < pages - 1 ? '' : ' disabled'}>Next</button></div>` : ''}` : `<p class="note">${!data.rows.length ? 'This list came back empty, so it cannot tell you anything today. Check the exchange website.' : s && m.none ? (old ? 'Not found, but this list is old. Check the exchange website before you rely on it.' : m.none) : 'Nothing found. Try part of the company name.'}</p>`);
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
    main.innerHTML = `<section class="band">${back('home')}<h1>Market holidays</h1><p style="margin-top:12px;max-width:760px">Shares trade from Monday to Friday, ${at(K.open)} to ${at(K.close)} ${K.name}. On these days the market stays closed${K.early ? ' or closes early' : ''}, so you cannot buy or sell${K.early ? ' as usual' : ''}.</p>
      <div class="note"><strong style="font-size:21px">${title}</strong><p style="margin-top:4px">${esc(text)}</p></div>
      ${list.length ? `<table class="stack" style="margin-top:28px"><thead><tr><th>Holiday</th><th>Date</th><th>Day</th></tr></thead><tbody>${list.map(([d, n, x]) => `<tr><td>${esc(n)}${x ? `<br><span class="soft">${esc(x === 'early' ? `Closes early, at ${at(K.early)}` : x)}</span>` : ''}</td><td data-l="Date">${day(d)}</td><td data-l="Day">${weekday(d)}</td></tr>`).join('')}</tbody></table>` : ''}
      <p class="hint" style="margin-top:14px">${IN ? `Source: ${K.source} for ${last}.` : `Worked out from the usual rules of ${K.source}.`} ${K.also ? K.also + ' ' : ''}Exchanges sometimes change a date${IN ? ' or open on a weekend for a special session' : ''}. Holidays on Saturdays and Sundays are not listed.</p>${official('holidays')}</section>`;
  }

  /* ---------- learn ---------- */
  function learn(focus) {
    main.innerHTML = V.TEXT.glossary();
    const q = $('#gl-q'), box = $('.terms', main);
    q.oninput = () => { box.innerHTML = V.terms(q.value); };
    if (focus) $('#gl').scrollIntoView();
  }
  const SC = V.SC;
  const REG = IN ? 'SEBI registration' : 'official register';
  function scam() {
    main.innerHTML = V.TEXT['scam-check']();
    const out = $('.out', main), box = $('.checks', main);
    const draw = () => {
      const on = $$('input:checked', box).map((e) => T.scam[e.value]), top = Math.max(0, ...on.map((s) => s[1])), sum = on.reduce((a, s) => a + s[1], 0);
      const [h, p, c] = !on.length ? ['No warning signs ticked', 'That does not prove it is safe. ' + SC.look, ''] : top === 3 ? ['Very likely a scam', 'At least one thing you ticked is something genuine brokers and advisers do not do. Do not send money or share any code. Leave the group.', 'down'] : sum >= 4 ? ['Strong warning signs', 'Several common tricks appear together. Do not pay until you have checked the ' + REG + ' yourself.', 'down'] : ['Be careful', 'One warning sign is enough to slow down. Wait a day, and check the ' + REG + ' yourself.', ''];
      out.innerHTML = `<div class="big ${c}" style="font-size:clamp(28px,4vw,40px)">${h}</div><p class="say">${p}</p>`;
    };
    box.onchange = draw; draw();
  }

  /* ---------- routing ---------- */
  const VIEWS = {
    ...Object.fromEntries(Object.entries(V.TEXT).map(([id, html]) => [id, () => { main.innerHTML = html(); }])),
    ...(IN ? { ...Object.fromEntries(Object.keys(MARKET).map((id) => [id, () => market(id)])), actions } : {}),
    home, portfolio, holidays, plans: () => { main.innerHTML = V.TEXT.plans(); plansFile().then((P) => { if (route() === 'plans') P.page(); }).catch(offline); }, learn: () => (V.OWN ? location.replace(V.url('learn')) : learn()), glossary: () => learn(!V.OWN), 'scam-check': scam,
  };
  // The page's id is the folder after the country. An old address such as #sip is changed to the new one.
  const route = () => {
    const h = location.hash.slice(1), old = h === 'calculators' ? 'home' : h;
    if (byId(old) || VIEWS[old]) { history.replaceState(null, '', V.url(old)); return old; }
    const id = location.href.startsWith(V.base) ? location.href.slice(V.base.length).split(/[?#]/)[0].replace(/\/?(index\.html)?$/, '') : '';
    return byId(id) || VIEWS[id] ? id : 'home';
  };
  // The questions and the line about who wrote a page are in the page itself. After a click inside the site, they are read from there.
  const parts = {}, take = (doc) => ['by', 'faq'].map((k) => doc.querySelector('.' + k)?.outerHTML || '');
  if (!location.hash) parts[route()] = take(main);
  async function extra(id) {
    if (id === 'home' || id === 'about') return;
    try { parts[id] ??= take(new DOMParser().parseFromString(await fetch(V.url(id)).then((r) => (r.ok ? r.text() : '')), 'text/html')); } catch { return; }
    if (route() !== id || !(parts[id][0] || parts[id][1])) return;
    const [by, faq] = parts[id], at = (k) => $(`[data-at=${k}]`, main);
    if (at('by')) { at('by').outerHTML = by; at('faq').outerHTML = faq; }
    else if (!byId(id) && !$('.end', main)) main.insertAdjacentHTML('beforeend', `<section class="band end">${faq}${by}</section>`);
  }
  let first = true;
  function go() {
    if (location.hash === '#main') { main.focus(); return; }
    const id = route(), t = byId(id);
    $('#toast').textContent = '';
    scrollTo({ top: 0, behavior: 'instant' });
    observer?.disconnect();
    if (t) toolPage(t); else VIEWS[id]();
    extra(id);
    document.title = V.title(id); $('link[rel=canonical]').href = V.url(id === 'glossary' && !V.OWN ? 'learn' : id);
    const sec = t ? 'home' : PAGES.some((p) => p[0] === id) || id === 'glossary' ? 'learn' : id;
    // Tax rates are in the top bar outside India, and under Learn in India.
    $$('.top nav a').forEach((a) => (a.href === (sec === 'learn' ? ROOT + 'learn/' : V.url(sec)) ? a.setAttribute('aria-current', 'page') : a.removeAttribute('aria-current')));
    if (!first) main.focus({ preventScroll: true }); first = false;
    dispatchEvent(new Event('ee:page')); // ads.js, when the site has ads
  }
  // Fix the menu's links first, because the address changes without loading a new page.
  $$('.top a[href], footer a[href]').forEach((a) => { a.href = a.href; });
  // Going back returns to the same place on the page.
  const twins = (href) => $$('a[href]', main).filter((x) => x.href === href);
  addEventListener('popstate', (e) => {
    go(); const { y = 0, to, end, gap } = e.state || {}; scrollTo({ top: y, behavior: 'instant' });
    // The link that was used may have moved, because "Used recently" was added above it.
    const a = to && twins(to).at(-end); if (a) scrollBy({ top: a.getBoundingClientRect().top - gap, behavior: 'instant' });
  });
  // Links within a country open at once. Opening one in a new tab works as usual.
  document.addEventListener('click', (e) => {
    const a = e.target.closest('a[href]');
    if (!a || a.dataset.to || a.target || e.defaultPrevented || e.button || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || !a.href.startsWith(V.base)) return;
    e.preventDefault();
    if (a.closest('.crumb') && history.state?.from === a.href) { history.back(); return; }
    if (a.href !== location.href) { const from = location.href; const same = twins(a.href), i = same.indexOf(a); history.scrollRestoration = 'manual'; history.replaceState({ ...history.state, y: scrollY, to: i < 0 ? '' : a.href, end: same.length - i, gap: a.getBoundingClientRect().top }, ''); history.pushState({ from }, '', a.href); } go();
  });
  $('#skip').onclick = (e) => { e.preventDefault(); main.focus(); };
  $('#theme').onclick = () => {
    const r = document.documentElement, dark = r.dataset.theme ? r.dataset.theme === 'dark' : matchMedia('(prefers-color-scheme: dark)').matches;
    r.dataset.theme = dark ? 'light' : 'dark'; try { localStorage.setItem('ee.theme', r.dataset.theme); } catch { /* not saved */ }
  };
  go();
  window.EE_READY = true; // read by the check at the end of each page
  if ('serviceWorker' in navigator && location.protocol === 'https:') navigator.serviceWorker.register(ROOT + 'sw.js').catch(() => {});
}
