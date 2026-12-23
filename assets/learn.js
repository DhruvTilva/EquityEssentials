/* The Learn pages are complete without this file. It adds the search, the light and dark switch and the country menu. */
(function () {
  const $ = (s) => document.querySelector(s), root = document.documentElement;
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
  if (!q) return;
  const esc = (s) => s.replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`), at = (id) => `../../in/${id}/`;
  // Topics first, then guides, calculators and words.
  const list = [...document.querySelectorAll('.qs a')].map((a) => ({ n: a.querySelector('b').textContent, d: a.querySelector('span').textContent, u: a.getAttribute('href'), f: a.dataset.find || '', up: 3 }))
    .concat(JSON.parse($('#more').textContent).map(([n, d, id, kind]) => ({ n, d, u: at(id), f: '', kind, up: kind === 'Tool' ? 1 : 0 })));
  const skip = ['the', 'is', 'my', 'to', 'of', 'in', 'how', 'what', 'do', 'should', 'on', 'for', 'and', 'an', 'it', 'can', 'are', 'does', 'why'];
  function find(text) {
    const all = text.toLowerCase().trim(), ws = all.split(/[^a-z0-9&%]+/).filter((w) => w.length > 1 && !skip.includes(w));
    if (!ws.length) return [];
    const score = (e) => {
      const n = ' ' + e.n.toLowerCase(), f = ' ' + e.f, d = ' ' + e.d.toLowerCase(); let s = 0, found = 0;
      for (const w of ws) { const v = n.includes(' ' + w) ? 6 : f.includes(' ' + w) ? 5 : n.includes(w) ? 3 : d.includes(' ' + w) ? 2 : 0; if (v) found++; s += v; }
      return s ? s + (found === ws.length ? 6 : 0) + e.up : 0;
    };
    return list.map((e) => [score(e), e]).filter((x) => x[0]).sort((a, b) => b[0] - a[0]).slice(0, 8).map((x) => x[1]);
  }
  q.oninput = () => {
    hits.innerHTML = find(q.value).map((e) => `<a href="${esc(e.u)}">${esc(e.n)}<span>${e.kind === 'Word' ? 'Dictionary: ' : ''}${esc(e.d)}</span></a>`).join('') || (q.value.trim().length > 1 ? '<p>Nothing found. Try one word, such as “loan” or “insurance”.</p>' : '');
  };
  q.onkeydown = (e) => { if (e.key === 'Enter') hits.querySelector('a')?.click(); if (e.key === 'Escape') { q.value = ''; hits.innerHTML = ''; } };
  if (q.value) q.oninput();
})();
