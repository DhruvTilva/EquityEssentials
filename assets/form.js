/* The rules for what is typed in a calculator: starting numbers, checks and links that carry the numbers.
   The page, the search and the tests all use these, so they cannot give different answers. No DOM access. */
(function (EE) {
  const { F, words, CO } = EE, Y = CO.sym, IN = CO.id === 'in';
  // Some questions are asked only after another answer: only: [question, answer].
  const open = (f, state) => !f.only || state[f.only[0]] === f.only[1];
  const defaults = (t) => Object.fromEntries(t.f.map((f) => [f.k, f.cols ? f.d.map((r) => [...r]) : f.d]));
  // Turns what was typed into numbers, or says which field needs attention.
  function parse(t, raw) {
    const v = {}, bad = (k, m) => ({ k, err: m });
    const num = (x) => (x === '' || x === null ? NaN : Number(x));
    for (const f of t.f) {
      if (!open(f, raw)) { v[f.k] = f.opts ? raw[f.k] : 0; continue; }
      const name = f.lk && t.labelBy ? f.lk[raw[t.labelBy]] : f.l, x = raw[f.k];
      if (f.opts) v[f.k] = x;
      else if (f.type === 'date') { if (!Date.parse(x)) return bad(f.k, `Enter a date for “${name}”.`); v[f.k] = x; }
      else if (f.cols) {
        const rows = x.filter((r) => r.some((c) => c !== '')); if (f.opt && !rows.length) { v[f.k] = []; continue; }
        v[f.k] = rows.map((r) => Object.fromEntries(f.cols.map(([k], i) => [k, k === 'date' ? r[i] : num(r[i])])));
        if (!rows.length || v[f.k].some((r) => f.cols.some(([k,, o]) => (typeof r[k] === 'number' ? !(o?.zero ? r[k] >= 0 : r[k] > 0) : !Date.parse(r[k]))))) return bad(f.k, `Fill in every line under “${name}”, or remove the empty one.`);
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

  // A shared link keeps the numbers after the # sign, which browsers never send to a server.
  const pack = (t, state, b) => { const q = new URLSearchParams(), put = (s, at) => { for (const f of t.f) q.set(at + f.k, f.cols ? JSON.stringify(s[f.k]) : s[f.k]); }; put(state, ''); if (b) put(b, 'b.'); return q.toString(); };
  function unpack(t, hash, at = '') {
    if (!hash.includes('=')) return null;
    const q = new URLSearchParams(hash), out = {}, ok = (x, date) => typeof x === 'string' && x.length < 25 && (x === '' || (date ? /^\d{4}-\d\d-\d\d$/ : /^-?\d*\.?\d+$/).test(x));
    for (const f of t.f) {
      const x = q.get(at + f.k); if (x === null) continue;
      if (f.opts) { if (Object.hasOwn(f.opts, x)) out[f.k] = x; }
      else if (f.cols) { try { const rows = JSON.parse(x).map((r) => r.map(String)); if (rows.length && rows.length <= 100 && rows.every((r) => r.length === f.cols.length && r.every((c, j) => ok(c, f.cols[j][0] === 'date')))) out[f.k] = rows; } catch { /* not a link from here */ } }
      else if (ok(x, f.type === 'date')) out[f.k] = x;
    }
    return Object.keys(out).length ? out : null;
  }
  // The answer for a set of typed numbers: { r, v } or { err, k }.
  function solve(t, raw) {
    const p = parse(t, raw); if (!p.v) return p;
    const r = t.run(p.v); if (r.err) return { err: r.err, v: p.v };
    return r.main[2] !== 'x' && !Number.isFinite(r.main[1]) ? { err: 'These numbers do not give a sensible answer. Check them and try again.', v: p.v } : { r, v: p.v };
  }
  // The short answer that a guide shows for the numbers in its own boxes. tools/learn.js writes the first one into the page, and assets/learn.js the next ones.
  const brief = (t, raw) => {
    const s = solve(t, raw), safe = (x) => String(x).replace(/[&<>"]/g, (k) => `&#${k.charCodeAt(0)};`); if (s.err) return { k: s.k, html: `<p class="err">${safe(s.err)}</p>` };
    const [l, v, f] = s.r.main; return { html: `<p class="ans"><span>${safe(l)}</span><b>${safe(F[f](v))}</b></p><p>${safe(s.r.say)}</p>` };
  };
  EE.form = { brief, defaults, parse, readable, pack, unpack, open, solve };
})(window.EE);
