// The same questions in a real browser. Not part of “node --test”, because it needs Playwright and a local server:
//   python3 -m http.server 8123      (in the folder of the site)
//   node tests/browser.js [address]  (default http://localhost:8123/)
const { chromium, devices } = require('playwright'), QUESTIONS = require('./questions.js');
const L = process.argv[2] || 'http://localhost:8123/', bad = [], ok = (x, m) => { n++; if (!x) bad.push(m); }; let n = 0;
(async () => {
  const b = await chromium.launch(), open = async (o = {}) => { const x = await b.newContext({ serviceWorkers: 'block', viewport: { width: 390, height: 844 }, ...o }), p = await x.newPage(); p.on('pageerror', (e) => bad.push('error: ' + e.message)); return p; };
  const go = (p, u) => p.goto(L + u, { waitUntil: 'load' }), type = async (p, q) => { await p.fill('#q', q); await p.waitForTimeout(30); };
  const boxes = (p) => p.evaluate(() => Object.fromEntries([...document.querySelectorAll('.calc [data-k][data-s="0"]')].map((e) => [e.dataset.k, e.value]))), big = (p) => p.locator('.out .big').first().innerText();
  // 1. Preview → open → boxes → answer, for a new visitor and for someone with other saved numbers.
  const run = async (c) => {
    const p = await open(); 
    for (const mine of [false, true]) for (const [, q, w] of QUESTIONS.filter((x) => x[0] === c)) {
      const at = `${c} “${q}”${mine ? ' (returning)' : ''}`; await go(p, c + '/');
      const other = await p.evaluate(([on, id]) => { localStorage.clear(); if (!on || !id) return null; const E = window.EE, t = E.TOOLS.find((x) => x.id === id), d = E.form.defaults(t), f = t.f.find((x) => !x.opts && !x.cols && !x.more && x.type !== 'date'); if (f) d[f.k] = '777'; for (const x of t.f) if (x.opts) d[x.k] = Object.keys(x.opts).at(-1); const k = (E.CO.id === 'in' ? 'ee.' : `ee.${E.CO.id}.`) + 'in.' + id, s = JSON.stringify(d); localStorage.setItem(k, s); return [k, s]; }, [mine, w.id]);
      await type(p, q); const ans = p.locator('.hits .ans').first(); ok(await ans.count(), at + ': nothing shown'); if (!(await ans.count())) continue;
      if (w.stop || w.ask || w.err) ok(!(await ans.locator('b').count()), at + ': a number is shown');
      if (w.stop) continue;
      if (w.ask) { ok(await ans.locator('button').count() > 1, at + ': no choices'); await ans.locator('button').first().click(); }
      const link = p.locator('.hits a.ans').first(); if (!(await link.count())) { bad.push(at + ': no link after the choice'); continue; }
      const shown = await link.locator('b').allInnerTexts(); await link.click(); await p.waitForSelector('.calc [data-k]');
      const v = await boxes(p); if (!w.ask) for (const [k, x] of Object.entries(w.put || w.has || {})) ok(v[k] === undefined ? k === 'mo' || x === '0' : v[k] === x, `${at}: ${k} is ${v[k]}`);
      ok(!/[?#]/.test(p.url()), at + ': numbers left in the address');
      if (w.err) { ok(await p.locator('.out .err').count(), at + ': no message'); continue; }
      if (shown.length === 1) ok((await big(p)) === shown[0], `${at}: ${shown[0]} became ${await big(p)}`); else ok(await p.locator('.calc.duel').count(), at + ': not side by side');
      if (other) ok((await p.evaluate((k) => localStorage.getItem(k), other[0])) === other[1], at + ': saved numbers were replaced');
      else ok(!(await p.evaluate(() => Object.keys(localStorage).some((k) => /in\./.test(k)))), at + ': something was saved');
    }
    await p.context().close();
  };
  // 2. Reload, back, edit, save, no-save, share and start again.
  const life = async () => {
    const p = await open(); await go(p, 'uk/'); await type(p, '60k salary Scotland'); await p.locator('a.ans').click(); await p.waitForSelector('.from'); const a = await big(p);
    ok(/from your search/.test(await p.innerText('.from')), 'life: the search line'); await p.reload(); await p.waitForSelector('.from'); ok((await big(p)) === a, 'life: reload changed the answer');
    await p.goBack(); await p.waitForSelector('#q'); ok((await p.inputValue('#q')) === '60k salary Scotland' && (await p.locator('a.ans').count()), 'life: back lost the question');
    await type(p, '60k salary England'); await p.locator('a.ans').click(); await p.waitForSelector('.from'); ok((await boxes(p)).scot === 'no' && (await big(p)) !== a, 'life: Scotland was kept');
    await p.fill('[data-k="salary"]', '61000'); ok(!(await p.evaluate(() => localStorage.getItem('ee.uk.in.take-home'))), 'life: an edit of borrowed numbers was saved'); await p.reload(); await p.waitForSelector('.from'); ok((await boxes(p)).salary === '61000', 'life: the edit was lost on reload');
    await p.click('[data-own]'); ok(/61000/.test(await p.evaluate(() => localStorage.getItem('ee.uk.in.take-home'))), 'life: not saved on request');
    await p.click('[data-quiet]'); await p.fill('[data-k="salary"]', '62000'); ok(/61000/.test(await p.evaluate(() => localStorage.getItem('ee.uk.in.take-home'))), 'life: saved in no-save mode'); ok(/not being saved/.test(await p.innerText('.from')), 'life: no-save is not shown'); await p.click('[data-quiet]');
    await p.evaluate(() => { window.sent = []; Object.defineProperty(navigator, 'clipboard', { value: { writeText: async (x) => { window.sent.push(x); } }, configurable: true }); });
    await p.click('[data-share]'); await p.click('[data-send]'); await p.check('.share input'); await p.click('[data-send]'); const [clean, full] = await p.evaluate(() => window.sent); ok(!clean.includes('#') && /salary=62000/.test(full), 'life: share links are wrong');
    await p.evaluate(() => { navigator.clipboard.writeText = async () => { throw 0; }; document.execCommand = () => false; }); await p.click('[data-send]'); ok(/blocked copying/.test(await p.innerText('#toast')), 'life: a failed copy is silent');
    { const q = await open(), src = () => q.getAttribute('.pic img', 'src'); await go(q, 'in/emi/'); await q.click('[data-share]'); await q.click('.share > [data-pic]'); await q.waitForSelector('.pic img'); const one = await src();
      ok(await q.isChecked('.pic input'), 'picture: numbers are in it from the start'); ok(!(await q.isChecked('.share > .tick input')), 'picture: the link stays without numbers'); ok(!/#/.test(decodeURIComponent(await q.getAttribute('.pic a', 'href'))), 'picture: WhatsApp link has no numbers');
      await q.click('.pic input'); await q.waitForFunction((o) => document.querySelector('.pic img').getAttribute('src') !== o, one); ok(!(await q.isChecked('.pic input')) && /without your numbers/.test(await q.getAttribute('.pic img', 'alt')), 'picture: numbers can be taken out'); ok(await q.locator('[data-sendpic]').count() === 0 && await q.locator('.pic a').count() === 1, 'picture: a computer gets the WhatsApp link'); await q.context().close();
      const cx = await b.newContext({ ...devices['iPhone 13'], defaultBrowserType: undefined, serviceWorkers: 'block' }), m = await cx.newPage(); await m.addInitScript(() => { navigator.canShare = () => true; navigator.share = async (x) => { window.gave = { n: x.files?.[0]?.name, k: x.files?.[0]?.type, s: x.files?.[0]?.size, t: x.text }; }; }); await go(m, 'in/emi/'); await m.click('[data-share]'); await m.click('.share > [data-pic]'); await m.click('[data-sendpic]'); const g = await m.evaluate(() => window.gave);
      ok(g.k === 'image/png' && g.s > 9000 && /in\/emi\/$/.test(g.t), 'picture: a phone shares the picture itself, and a link without numbers'); ok(await m.locator('.pic a').count() === 0, 'picture: a phone has one share button'); await cx.close(); }
    const p2 = await open(); await go(p2, 'uk/take-home/'); await p2.waitForSelector('.from'); ok(/example numbers/.test(await p2.innerText('.from')), 'life: the example line'); await p2.fill('[data-k="salary"]', '45000'); await p2.goto('about:blank'); await p2.goto(full); await p2.waitForSelector('.from'); ok((await boxes(p2)).salary === '62000' && /came with the link/.test(await p2.innerText('.from')), 'life: the shared link'); await p2.click('[data-back]'); ok((await boxes(p2)).salary === '45000', 'life: own numbers did not come back');
    await p2.click('[data-reset]'); ok(/example/.test(await p2.innerText('.from')), 'life: start again'); await p2.click('#toast button'); ok((await boxes(p2)).salary === '45000', 'life: undo'); await go(p2, 'ca/take-home/'); await p2.waitForSelector('.from'); ok(/example/.test(await p2.innerText('.from')), 'life: another country has numbers');
    await p.context().close(); await p2.context().close();
  };
  // 3. Keyboard only, at every width: no sideways scrolling and results that can be reached.
  const wide = async (w) => {
    const p = await open({ viewport: { width: w, height: 800 }, colorScheme: w % 3 ? 'light' : 'dark' });
    for (const [c, q] of [['in', '12 lpa with 2 lakh variable'], ['us', '100k salary California vs Texas'], ['uk', '60k salary student loan'], ['au', '600k mortgage 6% 30 years']]) {
      await go(p, c + '/'); await p.focus('#q'); await p.keyboard.type(q); const over = () => p.evaluate(() => document.documentElement.scrollWidth - innerWidth); ok((await over()) <= 0, `${w}px ${c} home is too wide`);
      await p.keyboard.press('ArrowDown'); ok(await p.evaluate(() => !!document.activeElement.closest('.hits')), `${w}px ${c}: arrow down`); await p.keyboard.press('Escape'); ok((await p.inputValue('#q')) === '' && (await p.evaluate(() => document.activeElement.id)) === 'q', `${w}px ${c}: escape`);
      await p.locator('[data-try]').first().click(); ok(await p.locator('.hits .ans').count(), `${w}px ${c}: example question`); for (let i = 0; i < 4 && !(await p.locator('.calc').count()); i++) { await p.locator('.hits .ans button, .hits a.ans').first().focus(); await p.keyboard.press('Enter'); await p.waitForTimeout(60); }
      await p.waitForSelector('.calc [data-k]'); await p.click('[data-share]'); ok((await over()) <= 0, `${w}px ${c} tool is too wide`);
      const small = await p.evaluate(() => [...document.querySelectorAll('.calc input:not([type=checkbox]),.calc select')].filter((e) => e.offsetParent && !e.labels?.length && !e.getAttribute('aria-label')).length); ok(!small, `${w}px ${c}: ${small} boxes without a label`);
    }
    await p.context().close();
  };
  const pool = [...['in', 'us', 'uk', 'ca', 'au'].map((c) => () => run(c)), life, ...[320, 360, 390, 768, 1440].map((w) => () => wide(w))];
  await Promise.all(Array.from({ length: 4 }, async () => { while (pool.length) await pool.shift()().catch((e) => bad.push('stopped: ' + e.message.slice(0, 200))); }));
  await b.close(); console.log(`${n} browser checks, ${bad.length} failed`); bad.slice(0, 40).forEach((x) => console.log(' - ' + x)); process.exit(bad.length ? 1 : 0);
})();
