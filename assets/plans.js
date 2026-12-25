/* © Friendly Penny. All rights reserved. */
/* Saved plans, calendar reminders and pictures of a result. app.js loads this file only when one of them is opened. Nothing leaves the device. */
(function (EE) {
  const { F, V, CO, form } = EE, { store, toast, byId, esc, $, ROOT } = EE.app, row = (r, l) => r.rows.find((x) => x[0] === l)?.[1], day = (d) => new Date(d + 'T12:00').toLocaleDateString(CO.loc, { day: 'numeric', month: 'long', year: 'numeric' });
  /* ---------- plans ---------- */
  // The box that moves as time passes, and the amount it moves towards. A debt moves to zero from the day it was saved.
  const SAVED = { l: 'You have now', k: 'saved' }, OWED = { l: 'You still owe', k: 'p', down: true };
  const TRACK = { goal: { ...SAVED, aim: (s) => +s.goal }, 'goal-date': { ...SAVED, aim: (s) => +s.goal }, emergency: { ...SAVED, aim: (s, r) => r.main[1] }, fire: { ...SAVED, aim: (s, r) => row(r, 'The same in today’s money') }, card: { ...OWED, k: 'bal' }, prepay: OWED, 'student-loan': null };
  function progress(p, t, got) {
    const T = TRACK[t.id]; if (!T || p.b) return null; const now = +p.a[T.k] || 0, aim = T.down ? p.o : got.r ? T.aim(p.a, got.r) : 0; if (!(aim > 0)) return null;
    const part = Math.max(0, Math.min(1, T.down ? 1 - now / aim : now / aim)), pct = Math.floor(part * 100), next = [25, 50, 75, 100].find((x) => part < x / 100 - 1e-9), left = next ? (T.down ? now - aim * (1 - next / 100) : aim * (next / 100) - now) : 0;
    return { T, now, pct, say: !next ? (T.down ? 'You have cleared it. Well done.' : 'You have reached it. Well done.') : `${pct}% done. ${F.inr(left)} more ${T.down ? 'to pay' : ''} to reach ${next === 100 ? 'the end' : next + '%'}.`.replace('  ', ' ') };
  }
  function page() {
    const main = $('#main'); let list = store.get('plans', []);
    const save = () => store.set('plans', list), box = () => $('#plans');
    main.innerHTML = `<section class="band">${V.back('home')}<h1>My plans</h1><p style="margin-top:12px">The answers you saved, in one place. Come back to change a number or see how far you are. They stay on this device, so keep a <a href="${ROOT}privacy/#backup">backup file</a> if they matter to you.</p><div id="plans"></div></section>`;
    const show = (p) => { const t = byId(p.t), got = t && form.solve(t, { ...form.defaults(t), ...p.a }), two = p.b && t && form.solve(t, { ...form.defaults(t), ...p.b }); return { t, got, two, fig: (g) => (g?.r ? F[g.r.main[2]](g.r.main[1]) : 'Please check the numbers') }; };
    const card = (p) => {
      const { t, got, two, fig } = show(p); if (!t) return ''; const g = progress(p, t, got), now = fig(got), link = `${V.url(p.t)}#from=plan&plan=${p.i}&${form.pack(t, { ...form.defaults(t), ...p.a }, p.b && { ...form.defaults(t), ...p.b })}`;
      return `<li data-i="${p.i}"><label class="sr" for="n-${p.i}">Name of this plan</label><input class="name" id="n-${p.i}" maxlength="60" value="${esc(p.n)}"><p class="soft">${esc(t.name)}, saved on ${day(p.on)}</p>
        <p class="fig" data-fig>${two ? `<span>Option A: <b>${esc(now)}</b></span><span>Option B: <b>${esc(fig(two))}</b></span>` : `${got.r ? `<span>${esc(got.r.main[0])}</span>` : ''}<b>${esc(now)}</b>`}</p>${!two && p.v && p.v !== now ? `<p class="hint">It was ${esc(p.v)} when you saved it.</p>` : ''}
        ${g ? `<div class="prog"><label for="g-${p.i}">${g.T.l}</label><div class="in pre"><input type="number" step="any" min="0" inputmode="decimal" id="g-${p.i}" data-now value="${esc(p.a[g.T.k])}"><i>${CO.sym}</i></div><div class="bar" role="img" aria-label="${g.pct}% done"><i style="width:${g.pct}%"></i></div><p class="hint" role="status">${esc(g.say)}</p></div>` : ''}
        <div class="row"><a class="b main" href="${esc(link)}">Open</a><button class="b" type="button" data-remind aria-expanded="false">Remind me</button><button class="b" type="button" data-drop>Remove</button></div>
        <div class="note" hidden><p>Get a calendar file. It holds the name of this plan and a link, but none of your numbers.</p><label for="r-${p.i}" style="margin-top:10px">When?</label><select id="r-${p.i}"><option value="1m">Every month</option><option value="1">Once, in 1 month</option><option value="3">Once, in 3 months</option><option value="12">Once, in 1 year</option></select><button class="b main" type="button" data-ics style="margin-top:12px">Add to my calendar</button></div></li>`;
    };
    const draw = () => { const ok = list.filter((p) => byId(p.t)); box().innerHTML = ok.length ? `<ul class="plans">${ok.map(card).join('')}</ul>` : `<p class="note">Nothing saved yet. Open any calculator, enter your numbers and press “Save”. <a href="${V.url('home')}">See all tools</a></p>`; };
    const at = (e) => { const li = e.target.closest('[data-i]'); return [li, li && list.find((p) => p.i === li.dataset.i)]; };
    box().onchange = (e) => {
      const [li, p] = at(e); if (!p) return;
      if (e.target.matches('.name')) { p.n = e.target.value.trim().slice(0, 60) || byId(p.t).name; e.target.value = p.n; save(); }
      if ('now' in e.target.dataset) { const T = TRACK[p.t], x = e.target.value; if (x === '' || !(+x >= 0)) { e.target.setAttribute('aria-invalid', 'true'); $('[role=status]', li).textContent = 'Enter zero or more.'; return; } p.a[T.k] = x; save(); const h = document.createElement('ul'); h.innerHTML = card(p); li.replaceWith(h.firstChild); $(`#g-${p.i}`)?.focus(); }
    };
    box().onclick = (e) => {
      const [li, p] = at(e); if (!p) return; const d = e.target.dataset;
      if ('drop' in d) { const old = [...list]; list = list.filter((x) => x !== p); save(); draw(); ($('[data-drop]', box()) || $('#main')).focus(); toast('Plan removed', 'Undo', () => { list = old; save(); if (box()) draw(); }); }
      if ('remind' in d) { const n = $('.note', li); n.hidden = !n.hidden; e.target.setAttribute('aria-expanded', !n.hidden); if (!n.hidden) $('select', n).focus(); }
      if ('ics' in d) { remind(p.n, V.url('plans'), $('select', li).value); }
    };
    draw();
  }
  function file(blob, name) { const a = document.createElement('a'), u = URL.createObjectURL(blob); a.href = u; a.download = name; document.body.append(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(u), 5000); }
  // One all-day entry, in the format every calendar app reads. when: 1m for every month, or a number of months from today.
  // when can also be a date, such as 2027-01-31.
  function ics(name, url, when, now = new Date()) {
    const fixed = /^\d{4}-\d\d-\d\d$/.test(when) ? when.split('-').map(Number) : null; if (fixed) when = '0';
    const each = String(when).endsWith('m'), m = parseInt(when, 10), two = (x) => String(x).padStart(2, '0'), ymd = (d) => `${d.getFullYear()}${two(d.getMonth() + 1)}${two(d.getDate())}`;
    // The 31st becomes the last day of a shorter month.
    const last = new Date(now.getFullYear(), now.getMonth() + m + 1, 0).getDate(), d = new Date(now.getFullYear(), now.getMonth() + m, Math.min(now.getDate(), last)); if (fixed) d.setFullYear(fixed[0], fixed[1] - 1, fixed[2]); const end = new Date(d.getFullYear(), d.getMonth(), d.getDate() + 1);
    const safe = (x) => x.replace(/[\\;,]/g, (c) => '\\' + c).replace(/[\r\n]+/g, ' '), fold = (l) => { const out = []; let cur = '', size = 0; for (const ch of l) { const b = new TextEncoder().encode(ch).length; if (size + b > 73) { out.push(cur); cur = ' '; size = 1; } cur += ch; size += b; } return [...out, cur].join('\r\n'); };
    return ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//Friendly Penny//Plans//EN', 'BEGIN:VEVENT', `UID:${now.getTime()}-${Math.random().toString(36).slice(2, 8)}@friendly-penny`, `DTSTAMP:${now.toISOString().replace(/[-:]|\.\d+/g, '')}`, `DTSTART;VALUE=DATE:${ymd(d)}`, `DTEND;VALUE=DATE:${ymd(end)}`, ...(each ? [`RRULE:FREQ=MONTHLY;${m > 1 ? `INTERVAL=${m};` : ''}BYMONTHDAY=${Math.min(now.getDate(), 28)}`] : []), `SUMMARY:${safe('Money check: ' + name)}`, `DESCRIPTION:${safe('Open this page and update your numbers: ' + url)}`, `URL:${url}`, 'BEGIN:VALARM', 'ACTION:DISPLAY', 'DESCRIPTION:Money check', 'TRIGGER:PT9H', 'END:VALARM', 'END:VEVENT', 'END:VCALENDAR', ''].map(fold).join('\r\n');
  }

  /* ---------- a picture of the result ---------- */
  // card: { tool, q, names, rows, asks, typed }. `typed` is what the person entered, in words. Without rows there are no numbers in the picture, only the question and what the tool asks.
  async function picture({ tool, q, main, rows, names, asks, typed = [] }) {
    const W = 1080, H = 1350, c = document.createElement('canvas'), x = c.getContext('2d'); c.width = W; c.height = H;
    await Promise.all(['400 34px Figtree', '600 34px Figtree', '700 34px Figtree'].map((f) => document.fonts.load(f, 'Ag₹£$').catch(() => {})));
    const font = (s, w = 400) => { x.font = `${w} ${s}px Figtree, system-ui, sans-serif`; };
    const wrap = (text, max) => { const out = []; let line = ''; for (const w of String(text).split(' ')) { const n = line ? line + ' ' + w : w; if (x.measureText(n).width > max && line) { out.push(line); line = w; } else line = n; } return [...out, line]; };
    // Writes a text, smaller if it needs more than `most` lines. Returns the next free line.
    const write = (text, px, y, max, size, { w = 400, color = '#14161a', most = 2, end = false } = {}) => { let l; for (;; size -= 2) { font(size, w); l = wrap(text, max); if (size < 24 || (l.length <= most && l.every((s) => x.measureText(s).width <= max))) break; } x.fillStyle = color; x.textAlign = end ? 'right' : 'left'; l.slice(0, most).forEach((s, i) => x.fillText(s, px, y + size + i * size * 1.2)); return y + Math.min(l.length, most) * size * 1.2 + size * 0.1; };
    const box = (px, y, w, h, r, fill, line) => { x.beginPath(); x.roundRect(px, y, w, h, r); if (fill) { x.fillStyle = fill; x.fill(); } if (line) { x.strokeStyle = line; x.lineWidth = 3; x.stroke(); } };
    x.fillStyle = '#0b45d9'; x.fillRect(0, 0, W, H); box(48, 48, W - 96, H - 226, 28, '#fff');
    const L = 104, R = W - 104, room = R - L; let y = write(tool, L, 100, room, 60, { w: 700 }) + 14;
    // As many of the typed numbers as fit in three lines. The main ones come first.
    if (rows && typed.length) { font(32); let n = typed.length; while (n > 1 && wrap(typed.slice(0, n).join('\u00a0· '), room).length > 3) n--; y = write(typed.slice(0, n).join('\u00a0· '), L, y, room, 32, { color: '#565b63', most: 3 }) + 14; }
    if (!rows) {
      y = write(q, L, y, room, 40, { color: '#565b63', most: 3 }) + 44; font(34, 600);
      y = write('Fill in your own numbers:', L, y, room, 34, { w: 600 }) + 22;
      for (const a of asks.slice(0, 4)) { box(L, y, room, 118, 12, '#f3f5fa', '#c9cdd6'); write(a, L + 32, y + 36, room - 64, 36, { most: 1, color: '#565b63' }); y += 146; }
    } else if (names) {
      const col = room * 0.29, a = R - col - 24, bAt = R; y += 16; write(names[0], a, y, col, 32, { w: 700, end: true, color: '#0b45d9' }); y = Math.max(y + 84, write(names[1], bAt, y, col, 32, { w: 700, end: true, color: '#b3470f' }) + 14);
      for (const [l, p, s] of rows.slice(0, 8)) { if (y > 985) break; x.fillStyle = '#d9dad7'; x.fillRect(L, y, room, 2); const e = write(l, L, y + 22, room * 0.38, 32, { color: '#565b63' }); write(p, a, y + 22, col, 36, { w: 600, end: true }); write(s, bAt, y + 22, col, 36, { w: 600, end: true }); y = Math.max(e, y + 76) + 18; }
    } else {
      y = write(main[0], L, y + 6, room, 38, { color: '#565b63' }) + 4; y = write(main[1], L, y, room, 112, { w: 700, color: '#0b45d9', most: 1 }) + 40;
      for (const [l, v] of rows.slice(0, 7)) { if (y > 985) break; x.fillStyle = '#d9dad7'; x.fillRect(L, y, room, 2); const e = write(l, L, y + 22, room * 0.6, 34, { color: '#565b63' }); write(v, R, y + 22, room * 0.38, 38, { w: 600, end: true }); y = Math.max(e, y + 78) + 16; }
    }
    write(rows ? 'An estimate. Check important numbers yourself.' : 'Free. No account needed.', L, 1100, room, 28, { color: '#565b63', most: 1 });
    const im = new Image(); im.src = ROOT + 'assets/icon-192.png'; await im.decode().catch(() => {}); if (im.width) x.drawImage(im, 60, 1214, 92, 92); write('Friendly Penny', 176, 1218, 460, 46, { w: 700, color: '#fff', most: 1 }); write('Simple money tools', 176, 1270, 460, 28, { color: '#dfe7ff', most: 1 });
    return new Promise((ok) => c.toBlob(ok, 'image/png'));
  }
  const remind = (name, url, when) => { file(new Blob([ics(name, url, when)], { type: 'text/calendar' }), 'friendly-penny-reminder.ics'); toast('Open the downloaded file to add it to your calendar.'); };
  EE.plans = { remind, page, picture, file, ics, progress, TRACK };
})(window.EE);
