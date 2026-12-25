/* The Learn pages are complete without this file. It adds the search, the light and dark switch, the country menu,
   the boxes with numbers inside a topic, and what a reader keeps: saved topics, ticks and the last pages. All of it stays on the device. */
(function () {
  const $ = (s, el = document) => el.querySelector(s), $$ = (s, el = document) => [...el.querySelectorAll(s)], root = document.documentElement, C = root.dataset.country;
  const button = $('#theme'), menu = $('.country'), q = $('#lq'), hits = $('#lh');
  if (button) button.onclick = () => {
    const dark = root.dataset.theme ? root.dataset.theme === 'dark' : matchMedia('(prefers-color-scheme: dark)').matches;
    root.dataset.theme = dark ? 'light' : 'dark'; try { localStorage.setItem('ee.theme', root.dataset.theme); } catch { /* not saved */ }
  };
  document.addEventListener('click', (e) => {
    const a = e.target.closest('[data-to]');
    if (a) try { localStorage.setItem('ee.country', a.dataset.to); } catch { /* not saved */ }
    if (menu?.open && !e.target.closest('.country')) menu.open = false;
  });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && menu?.open) { menu.open = false; menu.querySelector('summary').focus(); } });
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`), self = $('script[src*="learn.js"]').src, ASSETS = self.slice(0, self.lastIndexOf('/') + 1), V = self.split('?')[1] || '';

  /* ---------- what a reader keeps, for each country ---------- */
  const PRE = C === 'in' ? 'ee.' : `ee.${C}.`, read = (k, d) => { try { return JSON.parse(localStorage.getItem(PRE + k)) ?? d; } catch { return d; } };
  const mine = () => { const m = read('learn', {}), l = (k) => (Array.isArray(m?.[k]) ? m[k].filter((x) => typeof x === 'string').slice(0, 300) : []); return { last: l('last'), saved: l('saved'), done: l('done'), ticks: m?.ticks && typeof m.ticks === 'object' ? m.ticks : {} }; };
  const keep = (m) => { try { localStorage.setItem(PRE + 'learn', JSON.stringify(m)); return true; } catch { return false; } }, can = (() => { try { localStorage.setItem('ee.try', '1'); localStorage.removeItem('ee.try'); return true; } catch { return false; } })();
  const flip = (k, id) => { const m = mine(), on = !m[k].includes(id); m[k] = on ? [id, ...m[k]] : m[k].filter((x) => x !== id); keep(m); return on; };

  /* ---------- the country's own scripts, only when a reader needs them ---------- */
  const load = (f) => new Promise((ok, no) => { const s = document.createElement('script'); s.src = ASSETS + f + (V && !/^(rates-set|world-live)\.js/.test(f) ? '?' + V : ''); s.async = false; s.onload = ok; s.onerror = () => no(new Error(f)); document.head.append(s); });
  let kit; const ready = () => (kit ??= load('kit.js').then(() => Promise.all(window.EE_KIT[C].map(load))).then(() => window.EE).catch((e) => { kit = null; throw e; }));

  /* ---------- a topic ---------- */
  const acts = $('.acts'), id = acts?.dataset.id || ($('[data-plan]') && 'plan/' + $('[data-plan]').dataset.plan);
  if (id && !read('nosave', false)) { const m = mine(); m.last = [id, ...m.last.filter((x) => x !== id)].slice(0, 6); keep(m); }
  if (acts) {
    const draw = () => { const m = mine(), b = (k, on, off) => `<button class="b" type="button" data-do="${k}" aria-pressed="${m[k].includes(id)}">${m[k].includes(id) ? on : off}</button>`; acts.innerHTML = (can ? b('saved', 'Saved', 'Save for later') + b('done', '✓ Understood', 'I understand this') : '') + '<button class="b" type="button" data-do="send">Share</button><span class="hint" role="status"></span>'; };
    draw(); acts.hidden = false;
    acts.onclick = async (e) => {
      const k = e.target.closest('[data-do]')?.dataset.do; if (!k) return; const say = (t) => { $('.hint', acts).textContent = t; };
      if (k !== 'send') { const on = flip(k, id); draw(); $(`[data-do="${k}"]`, acts).focus(); if (on) say(k === 'saved' ? 'You find it at the top of the Learn page.' : ''); return; }
      const url = location.href.split('#')[0]; try { if (navigator.share) await navigator.share({ title: $('h1').textContent, url }); else { await navigator.clipboard.writeText(url); say('Link copied.'); } } catch (x) { if (x.name !== 'AbortError') say('Copy the address of this page to share it.'); }
    };
  }

  /* ---------- numbers inside a topic ---------- */
  const box = $('.try');
  if (box) {
    const res = $('.res', box), link = $('.to a', box), more = box.dataset.with ? JSON.parse(box.dataset.with) : {}; let n = 0, wait;
    const first = $$('[data-k]', box).map((i) => i.value);
    const run = async () => {
      const mark = ++n; let EE; try { EE = await ready(); } catch { if (mark === n) res.innerHTML = '<p class="err">The calculator did not load. Check your connection, or open the full calculator.</p>'; return; }
      if (mark !== n) return;
      const t = EE.TOOLS.find((x) => x.id === box.dataset.tool), st = { ...EE.form.defaults(t), ...more, ...Object.fromEntries($$('[data-k]', box).map((i) => [i.dataset.k, i.value])) }, r = EE.form.brief(t, st);
      $$('[data-k]', box).forEach((i) => (i.dataset.k === r.k ? i.setAttribute('aria-invalid', 'true') : i.removeAttribute('aria-invalid')));
      res.innerHTML = r.html; const base = link.href.split('#')[0]; link.href = r.k ? base : `${base}#from=guide&${EE.form.pack(t, st)}`;
    };
    // The scripts start to load when a reader goes to a box, so the first answer is quick.
    box.addEventListener('focusin', (e) => { if (e.target.dataset.k) ready().catch(() => {}); });
    box.addEventListener('input', () => { clearTimeout(wait); wait = setTimeout(run, 150); });
    // The browser may bring back typed numbers after “back”.
    if ($$('[data-k]', box).some((i, j) => i.value !== first[j])) run();
    addEventListener('pageshow', (e) => { if (!e.persisted && $$('[data-k]', box).some((i, j) => i.value !== first[j])) run(); });
  }

  /* ---------- a plan ---------- */
  const plan = $('[data-plan]');
  if (plan && can) {
    const key = plan.dataset.plan, bs = $$('.steps input', plan), far = $('.far', plan), show = () => { const k = bs.filter((b) => b.checked).length; far.textContent = k === bs.length ? 'All done. Well done!' : k ? `${k} of ${bs.length} done` : `${bs.length} steps. Tick each one when it is done.`; };
    const was = mine().ticks[key] || []; bs.forEach((b, i) => { b.hidden = false; b.checked = was.includes(i); b.onchange = () => { const m = mine(); m.ticks[key] = bs.map((x, j) => (x.checked ? j : -1)).filter((j) => j >= 0); keep(m); show(); }; });
    far.hidden = false; $('.tick', plan).hidden = false; plan.classList.add('live'); show();
  }

  if (!q) return;
  /* ---------- the country's page ---------- */
  // Long groups start with six topics, or four on a phone. The button, or a link to the group, shows the rest.
  $$('.topic').forEach((g) => {
    const l = $('.qs', g), n = l.children.length; if (n < 9) return;
    const b = document.createElement('button'); b.type = 'button'; b.className = 'all'; b.textContent = `Show all ${n} topics`;
    const open = () => { l.classList.remove('few'); b.remove(); };
    l.classList.add('few'); l.after(b); b.onclick = () => { const shown = [...l.children].find((i) => !i.offsetHeight) || l.children[0]; open(); shown.firstChild.focus({ preventScroll: true }); }; g.open = open;
  });
  const go = () => { const g = document.getElementById(location.hash.slice(1)); if (g?.open) { g.open(); g.scrollIntoView(); } };
  addEventListener('hashchange', go); go();
  const link = (i) => $(`.qs a[href="${CSS.escape(i)}/"], .goals a[href="${CSS.escape(i).replaceAll('\\/', '/')}/"]`), title = (a) => $('b', a).textContent;
  const own = () => {
    const el = $('#mine'), m = mine(), l = (h, ids) => { const as = ids.map(link).filter(Boolean); return as.length ? `<h2>${h}</h2><ul>${as.map((a) => `<li><a href="${esc(a.getAttribute('href'))}">${esc(title(a))}</a></li>`).join('')}</ul>` : ''; };
    const last = m.last.filter((i) => !m.saved.includes(i) && !m.done.includes(i)).slice(0, 3);
    const lists = l('Carry on reading', last) + l('Saved', m.saved.slice(0, 12)); el.innerHTML = lists && lists + '<button type="button" class="clear">Clear this list</button>'; el.hidden = !lists;
    const c = $('.clear', el); if (c) c.onclick = () => { const x = mine(); x.last = []; x.saved = []; keep(x); own(); q.focus({ preventScroll: true }); };
    for (const i of m.done) link(i)?.classList.add('done');
  };
  own(); addEventListener('pageshow', (e) => { if (e.persisted) own(); });

  const at = (i) => `../../${C}/${i}/`;
  // Until the full search is there, a simple one looks through this page: topics first, then guides, calculators and words.
  const list = $$('.qs a, .goals a').map((a) => ({ n: title(a), d: $('span', a).textContent, u: a.getAttribute('href'), f: a.dataset.find || '', kind: 'Topic', up: 3 }))
    .concat(JSON.parse($('#more').textContent).map(([n, d, i, kind]) => ({ n, d, u: at(i), f: '', kind, up: kind === 'Tool' ? 1 : 0 })));
  const skip = ['the', 'is', 'my', 'to', 'of', 'in', 'how', 'what', 'do', 'should', 'on', 'for', 'and', 'an', 'it', 'can', 'are', 'does', 'why', 'year', 'years'];
  function simple(text) {
    const all = text.toLowerCase().trim(), ws = all.split(/[^a-z0-9&%]+/).filter((w) => w.length > 1 && !skip.includes(w));
    if (!ws.length) return [];
    const score = (e) => {
      const n = ' ' + e.n.toLowerCase(), f = ' ' + e.f, d = ' ' + e.d.toLowerCase(); let s = 0, found = 0;
      for (const w of ws) { const v = n.includes(' ' + w) ? 6 : f.includes(' ' + w) ? 5 : n.includes(w) ? 3 : d.includes(' ' + w) ? 2 : 0; if (v) found++; s += v + (v > 4 && (n + ' ' + f + ' ').split(/[^a-z0-9&%]+/).includes(w) ? 2 : 0); }
      return s ? s + (found === ws.length ? 6 : 0) + ((e.f + ' ').startsWith(all + ' ') ? 8 : 0) + e.up : 0;
    };
    return list.map((e) => [score(e), e]).filter((x) => x[0]).sort((a, b) => b[0] - a[0]).slice(0, 16).map((x) => x[1]);
  }
  // The same search as on the country's home page, which knows other names and corrects spelling.
  const full = (EE, text) => { const O = EE.V.OWN; return EE.find.search(text, 16).map((e) => ({ n: e.n, d: e.d, u: e.id.startsWith(O) ? e.id.slice(O.length) + '/' : at(e.id), kind: e.id.startsWith(O) || e.k === 'page' ? 'Topic' : e.k === 'word' || e.id === 'glossary' ? 'Word' : 'Tool' })); };
  const KIND = { Topic: 'Topics', Tool: 'Calculators', Word: 'Words' }; let only = '', EE = null;
  const draw = () => {
    const text = q.value.trim(), found = text.length < 2 ? [] : (EE ? full(EE, text) : simple(text)), kinds = Object.keys(KIND).filter((k) => found.some((e) => e.kind === k)); if (!kinds.includes(only)) only = '';
    hits.innerHTML = !found.length ? (text.length > 1 ? `<p>Nothing found for “${esc(text)}”. Try one or two words, such as “loan” or “rent”, or begin here:</p>${$$('.goals a').slice(0, 3).map((a) => `<a href="${a.getAttribute('href')}">${esc(title(a))}<span>${esc($('span', a).textContent)}</span></a>`).join('')}` : '')
      : (kinds.length > 1 ? `<div class="kinds" role="group" aria-label="Show only">${['', ...kinds].map((k) => `<button type="button" data-kind="${k}" aria-pressed="${k === only}">${k ? KIND[k] : 'All'}</button>`).join('')}</div>` : '')
      + found.filter((e) => !only || e.kind === only).slice(0, 8).map((e) => `<a href="${esc(e.u)}">${esc(e.n)}<span>${e.kind === 'Topic' ? '' : `<em>${e.kind === 'Tool' ? 'Calculator' : 'Dictionary'}</em> `}${esc(e.d)}</span></a>`).join('');
  };
  hits.onclick = (e) => { const b = e.target.closest('[data-kind]'); if (!b) return; only = b.dataset.kind; draw(); $(`[data-kind="${only}"]`, hits)?.focus(); };
  q.onfocus = () => ready().then((x) => { if (!EE) { EE = x; if (q.value) draw(); } }).catch(() => {});
  q.oninput = draw;
  q.onkeydown = (e) => { if (e.key === 'Enter') { e.preventDefault(); $('a', hits)?.click(); } if (e.key === 'Escape') { q.value = ''; draw(); } };
  if (q.value) { q.onfocus(); draw(); }
})();
