/* “Why is my payslip different?” Puts a payslip next to the estimate of the pay calculator, line by line, and says which line makes the difference.
   It has no tax rules of its own: the estimate comes from the pay tool. Nothing is uploaded, people type the totals.
   To take this tool out: remove this file, its script line in the five country pages, and run tools/stamp.py. */
(function () {
  const EE = window.EE, { CO, F, add, H, TOOLS } = EE, { money } = H, c = CO.id, IN = c === 'in', only = (x) => x[c], PAY = TOOLS.find((t) => t.id === (IN ? 'salary' : 'take-home'));
  const sum = (r, ...names) => r.rows.filter((x) => names.some((n) => x[0].startsWith(n))).reduce((a, x) => a + x[1], 0);
  const SLIP = only({ in: 'salary slip', us: 'pay stub', uk: 'payslip', ca: 'pay stub', au: 'payslip' });
  // Each line of a payslip: [box, name, yearly estimate, why it may be more, why it may be less].
  const LINES = only({
    in: [
      ['tax', 'TDS (income tax)', (r) => sum(r, 'Income tax'), 'Your employer may be using the other tax regime, or has not counted your investment proofs yet. Late proofs often mean more TDS from January to March.', 'Your employer may have counted more tax savings, or will cut the rest later in the year.'],
      ['soc', 'PF', (r) => sum(r, 'Your PF'), 'Your PF may be cut on more than half of the CTC, or you give extra PF (VPF).', 'Your PF may be cut only up to the legal limit. Change “PF is cut on”.'],
      ['ret', 'Professional tax', (r) => sum(r, 'Professional tax'), 'It depends on the state, and some states cut more in one month.', 'Some states have no professional tax.'],
    ],
    us: [
      ['tax', 'Federal income tax', (r) => sum(r, 'Federal income tax'), 'Look at your W-4. “Single” with no other entries takes the most, and a bonus often has a flat 22% taken.', 'Your W-4 may list children or deductions, or you file jointly.'],
      ['soc', 'Social Security and Medicare', (r) => sum(r, 'Social Security', 'Medicare'), 'This is a fixed share of pay, so more here usually means a bonus or overtime.', 'Health insurance and some other benefits are taken out before this tax.'],
      ['state', 'State and local tax', (r) => sum(r, 'State insurance', 'City or county') + r.rows.filter((x) => / income tax$/.test(x[0]) && x[0] !== 'Federal income tax').reduce((a, x) => a + x[1], 0), 'A city, county or paid leave tax may be missing here. Add it under “More options”.', 'You may live in one state and work in another.'],
      ['ret', '401(k)', (r) => sum(r, 'Goes into your 401'), 'Check the share you chose. Some employers raise it every year by themselves.', 'Your 401(k) may start after a few months in the job.'],
    ],
    uk: [
      ['tax', 'Income Tax', (r) => sum(r, 'Income tax'), 'Check your tax code. Codes ending in W1, M1 or X, or the code BR, are often temporary and take more. HMRC can correct it.', 'Your tax code may give back tax from earlier in the year, or your pension is taken before tax.'],
      ['soc', 'National Insurance', (r) => sum(r, 'National Insurance'), 'It is worked out for each payday alone, so a bonus or overtime raises it that month.', 'You may pay your pension by salary sacrifice, which also lowers National Insurance.'],
      ['ret', 'Pension', (r, v) => sum(r, 'Goes into your pension') * (v.how === 'ras' ? 0.8 : 1), 'Your scheme may take a share of all your pay, or a higher share than you typed.', 'Many schemes take a share of only a part of your pay.'],
      ['loan', 'Student loan repayment', (r) => sum(r, 'Student loan', 'Postgraduate'), 'Check that your employer has the right plan type.', 'Repayments can start in the April after you leave your course.'],
    ],
    ca: [
      ['tax', 'Income tax, federal and provincial', (r) => r.rows.filter((x) => / tax$/.test(x[0])).reduce((a, x) => a + x[1], 0), 'Check your TD1 forms. Extra tax, benefits at work and a bonus all raise it.', 'Your TD1 forms may claim more credits, or your RRSP is taken before tax.'],
      ['soc', c === 'ca' ? 'CPP or QPP' : '', (r) => sum(r, 'Canada Pension Plan', 'Quebec Pension Plan'), 'CPP stops for the year once you reach the maximum, so it is higher early in the year on a good salary.', 'You may have reached the maximum for this year already.'],
      ['state', 'EI', (r) => sum(r, 'EI ', 'Employment Insurance'), 'EI stops for the year once you reach the maximum, so it is higher early in the year.', 'You may have reached the maximum for this year already.'],
      ['ret', 'RRSP or pension at work', (r) => sum(r, 'Goes into your RRSP'), 'Many pensions at work are not in our estimate. Add your share under “More options”.', 'Check the share you chose.'],
    ],
    au: [
      ['tax', 'Tax (PAYG)', (r) => sum(r, 'Income tax', 'Medicare levy', 'Study loan'), 'Check that you claimed the tax-free threshold with this job, gave your tax file number, and that a study loan is right.', 'Your employer may not know about your study loan. You would then owe it at tax time.'],
      ['ret', 'Salary sacrifice or extra super', () => 0, 'We do not count money that you add to super yourself. It lowers your tax too.', ''],
    ],
  });
  const times = (v) => +(v.per || 12);
  const est = (v) => { const p = PAY.run(v); if (p.err) return p; const n = times(v), lines = LINES.map(([k, , get]) => [k, get(p, v) / n]), other = only({ in: (v.cuts || 0) / n, us: v.health ? (v.health * 12) / n : 0, uk: 0, ca: 0, au: 0 }), net = IN ? p.main[1] : sum(p, 'Take-home pay each year') / n; return { net, other, lines: Object.fromEntries(lines), gross: net + other + lines.reduce((a, x) => a + x[1], 0) }; };
  // The example: a payslip where too much tax was taken.
  const start = Object.fromEntries(PAY.f.map((f) => [f.k, f.opts ? f.d : +f.d || 0])), E0 = est(start), r0 = (x) => Math.round(x), EX = { gross: r0(E0.gross), ...Object.fromEntries(LINES.map(([k]) => [k, r0(E0.lines[k])])) };
  EX.tax = r0(E0.lines.tax + E0.gross * 0.04); EX.net = EX.gross - LINES.reduce((a, [k]) => a + EX[k], 0);
  const box = (k, l, d, o) => money('s' + k, l, d, { opt: true, zero: true, ...o }), show = (x) => F.inr(Math.round(x));
  function run(v) {
    const e = est(v); if (e.err) return e; if (!v.snet) return { err: `Type the money that reached your bank from your ${SLIP}. The other lines are optional, but they help to find the reason.` };
    const gap = v.snet - e.net, near = (d, x) => Math.abs(d) <= Math.max(1, Math.abs(x) * 0.01), typed = (k) => v['s' + k] > 0 || e.lines[k] < 0.5, rows = [], why = [];
    const line = (n, mine, ours, sign, more, less) => { const d = mine - ours; rows.push([n, show(mine), show(ours), near(d, ours) ? 'Same' : `${d > 0 ? '+' : '−'}${show(Math.abs(d))}`]); if (!near(d, ours)) why.push({ n, d, part: d * sign, text: d > 0 ? more : less }); return d * sign; };
    let known = 0;
    if (v.sgross) known += line('Pay before tax', v.sgross, e.gross, 1, 'You may have a bonus, overtime or money owed from before in it.', 'You may have unpaid days, a late start in the month, or a variable part that is not paid now.'); else rows.push(['Pay before tax', '–', show(e.gross), 'Not typed']);
    for (const [k, n, , more, less] of LINES) { const ours = e.lines[k]; if (!v['s' + k] && ours < 0.5) continue; if (!typed(k)) { rows.push([n, '–', show(ours), 'Not typed']); continue; } known += line(n, v['s' + k], ours, -1, more, less); }
    if (v.sother || e.other) known += line('Other money taken', v.sother, e.other, -1, `Look for meals, insurance, a loan, union fees or an advance on your ${SLIP}.`, 'A deduction that you typed is not on it this time.');
    rows.push(['Reached your bank', show(v.snet), show(e.net), near(gap, e.net) ? 'Same' : `${gap > 0 ? '+' : '−'}${show(Math.abs(gap))}`]);
    const rest = gap - known, left = !near(rest, e.net), same = near(gap, e.net); why.sort((a, b) => (gap < 0 ? a.part - b.part : b.part - a.part)); const top = why.find((w) => w.part * gap > 0);
    return {
      gap, rest, main: [same ? 'Your payslip and our estimate agree' : gap < 0 ? 'You got less than our estimate by' : 'You got more than our estimate by', same ? 'Yes' : Math.abs(gap), same ? 'x' : 'inr2'], ...(same ? { tone: 1 } : {}),
      rows: left ? [['Not explained by the lines you typed', Math.abs(rest), 'inr2']] : [],
      table: { head: ['Line', 'Yours', 'Estimate', 'Difference'], rows },
      say: `${same ? 'The total is right, within 1%.' : top ? `The biggest reason is “${top.n}”. ${top.text}` : left ? `The lines you typed do not explain it. Add the other lines from your ${SLIP}, or check the numbers.` : ''}${left && top && !same ? ' A part is still not explained, so look for a line that is missing here.' : ''}`,
    };
  }
  const fields = PAY.f.map((f) => ({ ...f, more: false })), hidden = PAY.f.filter((f) => f.more).map((f) => f.k);
  add([{
    id: 'payslip', cat: 'tax', alone: true, stepSay: `Your pay is filled in. Now type the numbers from your ${SLIP}.`, wipe: () => EE.payslip.blank, name: only({ in: 'Salary slip check', us: 'Pay stub check', uk: 'Payslip check', ca: 'Pay stub check', au: 'Payslip check' }), d: `Find the line that makes your pay different.`, q: `Why is my ${only({ in: 'in-hand salary', us: 'paycheck', uk: 'take-home pay', ca: 'paycheque', au: 'pay' })} different from what I expected?`,
    icon: '<path d="M6 3h12v18l-3-2-3 2-3-2-3 2z"/><path d="M9 8h6M9 12h3"/><path d="M13 14.500l1.500 1.500 3-3"/>',
    f: [...fields, box('net', `Money that reached your bank, on one ${SLIP}`, EX.net, { must: true }), box('gross', `Pay before tax, on the ${SLIP}`, EX.gross), ...LINES.map(([k, n]) => box(k, n, EX[k] || '')), box('other', 'Other money taken', '', { help: 'Meals, insurance, a loan or union fees.' })], run,
    about: `Type your pay and the totals from one ${SLIP}. You see each line next to our estimate, and which one makes the difference. No upload, and nothing leaves your device.`,
    how: 'The estimate comes from our pay calculator, for one normal payday. Each line is compared with yours. What the typed lines cannot explain is shown on its own, so nothing is hidden.',
    watch: `Use a ${SLIP} from a normal month. A first or last month, a bonus or unpaid days always look different. Your employer’s payroll team can tell you why a line is there, and only the tax office can correct your tax.`,
    rel: [PAY.id, 'job-offer', 'budget'],
  }], { payslip: hidden });
  EE.payslip = { run, est, blank: { snet: '', sgross: '', sother: '', ...Object.fromEntries(LINES.map(([k]) => ['s' + k, ''])) }, keys: PAY.f.map((f) => f.k) };
  (EE.lead ||= []).push([PAY.id, 'payslip']);
})();
