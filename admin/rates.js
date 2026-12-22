/* The one list of rates that change. The admin page, the reminders and the before/now tables all use it.
   v(P) gives the value on the site as text. auto: read from an official page by a GitHub Action.
   form: the name of the choice in the "Change a rate" form. The limits for each choice are in tools/set_rate.py. */
(function (root) {
  const n = (x) => x.toLocaleString('en-US'), $ = (s) => (x) => s + n(x), rs = $('₹'), us = $('US$'), gb = $('£'), ca = $('C$'), au = $('A$');
  const NEW_YEAR = new Date().getFullYear() + (new Date().getMonth() > 9 ? 1 : 0);
  const G = 'https://www.gov.uk/', TAX = 'https://www.incometax.gov.in/', NSE = 'https://www.nseindia.com/', ATO = 'https://www.ato.gov.au/', CRA = 'https://www.canada.ca/en/revenue-agency.html', EMP = G + 'government/collections/rates-and-thresholds-for-employers';
  const years = (o, f) => Object.entries(o).slice(-2).map(([y, v]) => `${y}: ${f(v)}`).join(', ');
  const seg = (k, f) => (P) => P.R.seg[k][f] + '%', roth = (r) => `${us(r.single[0])} to ${us(r.single[1])} single, ${us(r.joint[0])} to ${us(r.joint[1])} couple`;
  const hint = 'Number only', rows = [];
  const add = (c, list) => list.forEach((r) => rows.push({ c, hint, ...r }));

  add('India', [
    { n: 'PPF interest rate', v: (P) => `${P.R.ppf.rate}% (${P.R.ppf.quarter})`, form: 'India: PPF interest rate', page: 'https://www.nsiindia.gov.in/', due: [1, 4, 7, 10], note: 'Enter it every quarter, even if it is the same.' },
    { n: 'SSY, SCSS, NSC, MIS, KVP', v: (P) => ['ssy', 'scss', 'nsc', 'mis', 'kvp'].map((k) => P.R.post[k] + '%').join(', ') + ` (${P.R.post.quarter})`, form: 'India: small savings rates (SSY; SCSS; NSC; MIS; KVP)', page: 'https://www.nsiindia.gov.in/', hint: '8.2; 8.2; 7.7; 7.4; 7.5', due: [1, 4, 7, 10], note: 'Type all five in this order: SSY; SCSS; NSC; MIS; KVP. Enter them every quarter, even if they are the same.' },
    { n: 'EPF interest rate', v: (P) => `${P.R.epf.rate}% (${P.R.epf.year})`, form: 'India: EPF interest rate', page: 'https://www.epfindia.gov.in/', due: [4, 7] },
    { n: 'EPF monthly pay limit', v: (P) => rs(P.R.epf.limit), form: 'India: EPF monthly pay limit (rupees)', page: 'https://www.epfindia.gov.in/', due: [4] },
    { n: 'Income tax, new regime', v: (P) => `${P.R.tax.tops.map((x) => n(x / 1e5)).join(', ')} lakh; tax-free up to ${n(P.R.tax.free / 1e5)} lakh; standard deduction ${rs(P.R.tax.std)}`, form: 'India: income tax, new regime (6 band limits; tax-free up to; standard deduction)', page: TAX, long: true, hint: '400000; 800000; 1200000; 1600000; 2000000; 2400000; 1200000; 75000', note: 'If the rates themselves change (0, 5, 10, 15, 20, 25 and 30%), the calculator needs a code change.', due: [2, 4] },
    { n: 'Tax, shares held up to 12 months', v: (P) => P.R.stcg + '%', form: 'India: tax on shares held up to 12 months', page: TAX, due: [2, 4] },
    { n: 'Tax, shares held over 12 months', v: (P) => P.R.ltcg + '%', form: 'India: tax on shares held over 12 months', page: TAX, due: [2, 4] },
    { n: 'Tax-free gain each year', v: (P) => rs(P.R.ltcgExempt), form: 'India: tax-free gain each year (rupees)', page: TAX, due: [2, 4] },
    { n: 'STT on delivery', v: seg('delivery', 'sttBuy'), form: 'India: STT on delivery (percent)', page: TAX, due: [2, 4] },
    { n: 'STT on intraday sell', v: seg('intraday', 'sttSell'), form: 'India: STT on intraday sell (percent)', page: TAX, due: [2, 4] },
    { n: 'STT on futures sell', v: seg('futures', 'sttSell'), form: 'India: STT on futures sell (percent)', page: TAX, due: [2, 4] },
    { n: 'STT on options sell', v: seg('options', 'sttSell'), form: 'India: STT on options sell (percent)', page: TAX, due: [2, 4] },
    { n: 'NSE charge on shares', v: seg('delivery', 'txn'), form: 'India: NSE charge on shares (percent)', page: NSE, due: [4] },
    { n: 'NSE charge on futures', v: seg('futures', 'txn'), form: 'India: NSE charge on futures (percent)', page: NSE, due: [4] },
    { n: 'NSE charge on options', v: seg('options', 'txn'), form: 'India: NSE charge on options (percent)', page: NSE, due: [4] },
    { n: 'GST', v: (P) => P.R.gst + '%', form: 'India: GST (percent)', page: 'https://www.cbic.gov.in/', due: [4] },
    { n: 'Market holidays', v: (P) => { const y = {}; for (const h of P.holidays) (y[h[0].slice(0, 4)] ??= []).push(h); return Object.entries(y).map(([k, l]) => `${k}: ${l.length} ${l.length === 1 ? 'day' : 'days'}`).join(', '); }, form: 'India: market holidays for a year', page: 'https://www.bseindia.com/static/markets/marketinfo/listholi.aspx', year: true, long: true, hint: '2028-01-26 Republic Day; 2028-03-13 Holi; …', due: [12], done: (P) => P.holidays.some((h) => h[0] > String(NEW_YEAR)) },
  ]);
  const K = (P) => P.W.uk.work, uk = (P) => P.W.uk;
  add('United Kingdom', [
    { n: 'Tax year', v: (P) => uk(P).year, auto: 1, page: G + 'income-tax-rates' },
    { n: 'Tax-free income', v: (P) => gb(uk(P).allowance), auto: 1, page: G + 'income-tax-rates' },
    { n: 'Basic tax rate up to', v: (P) => gb(uk(P).allowance + uk(P).basic), auto: 1, page: G + 'income-tax-rates' },
    { n: 'Higher tax rate up to', v: (P) => gb(uk(P).additional), auto: 1, page: G + 'income-tax-rates' },
    { n: 'Scottish tax bands', v: (P) => K(P).scot.map(([t, r]) => `${r}%${t === Infinity ? '' : ' to ' + gb(t)}`).join(', '), auto: 1, page: G + 'scottish-income-tax' },
    { n: 'Tax on profit from shares', v: (P) => uk(P).cgt.join('% / ') + '%', auto: 1, page: G + 'capital-gains-tax' },
    { n: 'Tax-free profit', v: (P) => gb(uk(P).cgtFree), auto: 1, page: G + 'capital-gains-tax' },
    { n: 'Tax on dividends', v: (P) => uk(P).dividend.join('% / ') + '%', auto: 1, page: G + 'tax-on-dividends' },
    { n: 'Tax-free dividends', v: (P) => gb(uk(P).dividendFree), auto: 1, page: G + 'tax-on-dividends' },
    { n: 'ISA limit', v: (P) => gb(uk(P).isa), auto: 1, page: G + 'individual-savings-accounts' },
    { n: 'Lifetime ISA', v: (P) => `${gb(uk(P).lisa.max)}, ${uk(P).lisa.bonus}% bonus, ${uk(P).lisa.exit}% charge`, auto: 1, page: G + 'lifetime-isa' },
    { n: 'Stamp duty on shares', v: (P) => uk(P).stamp + '%', auto: 1, page: G + 'tax-buy-shares' },
    { n: 'National Insurance', v: (P) => `${K(P).ni[2]}% from ${gb(K(P).ni[0])} to ${gb(K(P).ni[1])}, then ${K(P).ni[3]}%`, auto: 1, page: EMP },
    { n: 'Student loan limits', v: (P) => Object.entries(K(P).loans).map(([p, x]) => `${p === 'pg' ? 'Postgraduate' : 'Plan ' + p} ${gb(x)}`).join(', '), auto: 1, page: G + 'repaying-your-student-loan' },
    { n: 'Student loan interest', v: (P) => `${[1, 2, 4, 5].map((p) => `Plan ${p} ${K(P).interest[p]}%`).join(', ')}, Postgraduate ${K(P).interest.pg}%, highest for Plan 2 ${K(P).plan2.top}%`, auto: 1, page: G + 'repaying-your-student-loan' },
    { n: 'Tax-free savings interest', v: (P) => `${gb(K(P).psa[0])} basic, ${gb(K(P).psa[1])} higher, ${gb(K(P).starter)} starting rate`, auto: 1, page: G + 'apply-tax-free-interest-on-savings' },
    { n: 'Bank holidays', v: (P) => { const d = (P.live.ukHolidays || []).filter((h) => h[0] >= String(new Date().getFullYear())); return d.length ? `${d.length} days, up to ${d.at(-1)[0]}` : 'worked out by rules'; }, auto: 1, page: G + 'bank-holidays' },
    { n: 'Premium Bonds', v: (P) => `${K(P).bonds.rate}%, ${n(K(P).bonds.odds)} to 1`, form: 'UK: Premium Bonds (prize rate; odds)', page: 'https://www.nsandi.com/products/premium-bonds', hint: '4.35; 21000', due: [1, 4, 7, 10] },
    { n: 'Pension yearly limit', v: (P) => gb(uk(P).pension), form: 'UK: pension yearly limit', page: G + 'tax-on-your-private-pension/annual-allowance', due: [4] },
  ]);
  add('United States', [
    { n: '401(k) limit', v: (P) => years(P.W.us.years, (y) => us(y.k401)), auto: 1, page: 'https://www.irs.gov/retirement-plans' },
    { n: '401(k) extra from age 50', v: (P) => years(P.W.us.years, (y) => us(y.k401at50)), auto: 1, page: 'https://www.irs.gov/retirement-plans' },
    { n: '401(k) extra at 60 to 63', v: (P) => years(P.W.us.years, (y) => us(y.k401at60)), auto: 1, page: 'https://www.irs.gov/retirement-plans' },
    { n: 'IRA limit', v: (P) => years(P.W.us.years, (y) => `${us(y.ira)} (+${us(y.iraAt50)} from age 50)`), auto: 1, page: 'https://www.irs.gov/retirement-plans' },
    { n: 'Tax bands, first band up to', v: (P) => years(P.W.us.years, (y) => us(y.income.single[0])), form: 'US: new tax year (link to the IRS PDF)', page: 'https://www.irs.gov/newsroom', long: true, hint: 'https://www.irs.gov/pub/irs-drop/rp-26-35.pdf', note: 'Search the web for “IRS Rev. Proc. inflation adjusted items” with the new year. Paste the irs.gov PDF link. All the bands are read for you.', due: [12, 1], done: (P) => P.W.us.years[NEW_YEAR] },
    { n: 'Roth IRA income limits', v: (P) => years(P.W.us.years, (y) => roth(y.roth)), form: 'US: Roth IRA income limits for a year', page: 'https://www.irs.gov/retirement-plans', year: true, hint: '158000; 173000; 250000; 260000', due: [12, 1], done: (P) => P.W.us.years[NEW_YEAR] },
  ]);
  add('Canada', [
    { n: 'TFSA, RRSP and first tax band', v: (P) => Object.keys(P.W.ca.tfsa).slice(-2).map((y) => `${y}: ${ca(P.W.ca.tfsa[y])}, ${ca(P.W.ca.rrsp[y])}, ${ca(P.W.ca.income[y][0][0])}`).join(' | '), form: 'Canada: new tax year', page: CRA, year: true, hint: 'TFSA; RRSP; band 1; band 2; band 3; band 4', due: [12, 1], done: (P) => P.W.ca.tfsa[NEW_YEAR] },
    { n: 'Taxed part of a profit', v: (P) => P.W.ca.inclusion + '%', form: 'Canada: taxed part of a profit (percent)', page: CRA, due: [1] },
  ]);
  add('Australia', [
    { n: 'Employer super', v: (P) => P.W.au.sg + '%', form: 'Australia: employer super (percent)', page: ATO, due: [7] },
    { n: 'Super limit before tax', v: (P) => au(P.W.au.cap), form: 'Australia: super yearly limit before tax', page: ATO, due: [7] },
    { n: 'Super limit after tax', v: (P) => au(P.W.au.afterTaxCap), form: 'Australia: super yearly limit after tax', page: ATO, due: [7] },
    { n: 'Lowest income tax rate', v: (P) => P.W.au.income[1][1] + '%', form: 'Australia: lowest income tax rate (percent)', page: ATO, due: [7] },
  ]);
  add('All countries', [
    { n: 'Exchange rates', v: (P) => (P.live.fx ? `European Central Bank, ${P.live.fx.day}` : 'none'), auto: 1, daily: 1, page: 'https://www.ecb.europa.eu/stats/eurofxref/' },
  ]);

  // Everything the rows read, from a window that has loaded the site's rate files.
  const facts = (w) => { const set = w.RATES_SET.holidays || {}; return { R: w.Calc.RATES, W: w.World.WORLD, live: w.WORLD_LIVE || {}, holidays: [...w.EE_TEXT.holidays.filter((h) => !set[h[0].slice(0, 4)]), ...Object.values(set).flat()].sort((a, b) => (a[0] < b[0] ? -1 : 1)) }; };
  const api = { rows, facts, FILES: ['rates-set.js', 'world-live.js', 'calc.js', 'in-calc.js', 'world-calc.js', 'content.js'] };
  if (typeof module !== 'undefined') module.exports = api; else root.Rates = api;
})(this);
