/* Things that happen every year and can change numbers on the site. The admin page shows them in “Coming up”.
   [country, name, dates (month-day), groups from big-boss/values.js that may change, true if the date is only expected]
   A group that is in no event is shown as a regular check. tests/values.test.js checks the group names. */
(function (root) {
  const EVENTS = [
    ['in', 'Union Budget', ['02-01'], ['in-new-tax', 'in-old-tax', 'in-surcharge', 'in-gains', 'in-tds', 'in-job-end', 'in-simple', 'in-property', 'in-stt', 'in-formulas', 'learn-saving-tax', 'learn-gains', 'learn-business', 'learn-abroad']],
    ['in', 'New financial year starts', ['04-01'], ['in-new-tax', 'in-old-tax', 'in-surcharge', 'in-gains', 'in-tds', 'in-job-end', 'in-simple', 'in-property', 'in-stt', 'in-nse', 'in-stamp', 'in-epf-rules', 'learn-filing', 'learn-insurance', 'learn-demat', 'learn-papers', 'learn-gst']],
    ['in', 'Small savings rates for the next quarter (PPF, post office)', ['03-31', '06-30', '09-30', '12-31'], ['in-ppf', 'in-post', 'learn-saving-schemes']],
    ['in', 'EPF interest rate for the year', ['03-05'], ['in-epf-rate', 'learn-pf'], true],
    ['in', 'Cost inflation index for the new year', ['06-30'], ['in-cii'], true],
    ['in', 'Last day for most tax returns', ['07-31'], ['learn-filing']],
    ['in', 'New exchange charges, if any', ['10-01'], ['in-nse', 'learn-demat']],
    ['in', 'NSE and BSE holiday list for next year', ['12-15'], ['in-holidays'], true],
    ['us', 'New year: tax, Social Security and state changes', ['01-01'], ['us-tax-year', 'us-rules', 'us-business', 'us-state-tax', 'us-state-pay', 'us-state-rules', 'us-ages', 'learn-us-retire', 'learn-us-family', 'learn-us-filing', 'learn-us-help']],
    ['us', 'Tax Day', ['04-15'], ['learn-us-filing']],
    ['us', 'State changes in the middle of the year, student loan rates', ['07-01'], ['us-state-tax', 'learn-us-student', 'learn-us-bank']],
    ['us', 'New SNAP year', ['10-01'], ['learn-us-help']],
    ['us', 'Social Security raise is announced', ['10-14'], ['us-wage', 'us-rules', 'learn-us-retire'], true],
    ['us', 'IRS limits for next year (tax, 401(k), IRA)', ['11-01'], ['us-tax-year', 'us-rates', 'us-limits', 'us-roth', 'learn-us-filing', 'learn-us-family'], true],
    ['us', 'Marketplace sign-up and Medicare costs', ['11-01'], ['learn-us-health'], true],
    ['uk', 'New energy price cap starts', ['01-01', '04-01', '07-01', '10-01'], ['learn-uk-energy']],
    ['uk', 'Ofgem announces the next price cap', ['02-25', '05-27', '08-26', '11-25'], ['learn-uk-energy'], true],
    ['uk', 'New minimum wage, council tax and bills', ['04-01'], ['learn-uk-pay', 'learn-uk-bills', 'uk-scotland', 'uk-wales']],
    ['uk', 'New tax year', ['04-06'], ['uk-income', 'uk-income-rates', 'uk-scot', 'uk-ni', 'uk-loans', 'uk-loan-share', 'uk-gains', 'uk-isa', 'uk-lisa-over', 'uk-lisa-home', 'uk-savings', 'uk-savings-tax', 'uk-pension', 'uk-home', 'uk-family', 'uk-leave', 'uk-baby', 'uk-state-pension', 'uk-self', 'uk-formulas', 'learn-uk-benefits', 'learn-uk-state-pension', 'learn-uk-tax', 'learn-uk-fees', 'learn-uk-protect', 'learn-uk-students']],
    ['uk', 'New student year', ['08-01'], ['learn-uk-students', 'uk-loans']],
    ['uk', 'Autumn Budget', ['11-25'], ['uk-income-rates', 'uk-savings-tax', 'uk-pension', 'uk-home', 'uk-scotland', 'uk-wales', 'learn-uk-tax', 'learn-uk-fees'], true],
    ['ca', 'New year: tax, CPP, EI, TFSA and RRSP', ['01-01'], ['ca-tax-year', 'ca-rules', 'ca-pay-year', 'ca-provinces', 'ca-cpp-rule', 'ca-ei-pay', 'ca-resp', 'ca-formulas', 'ca-deed', 'learn-ca-cpp', 'learn-ca-ei', 'learn-ca-tfsa', 'learn-ca-rent', 'learn-ca-tax']],
    ['ca', 'New OAS and GIS amounts', ['01-01', '04-01', '07-01', '10-01'], ['learn-ca-oas']],
    ['ca', 'New minimum wage in some places', ['04-01', '06-01', '10-01'], ['learn-ca-wage']],
    ['ca', 'Last day for most tax returns', ['04-30'], ['learn-ca-tax']],
    ['ca', 'New benefit year (child, grocery and disability benefits)', ['07-01'], ['ca-child', 'ca-provinces', 'ca-sales', 'learn-ca-grocery', 'learn-ca-disability']],
    ['ca', 'New student loan limits', ['08-01'], ['learn-ca-students']],
    ['ca', 'Tax and TFSA limits for next year', ['11-15'], ['ca-tax-year', 'ca-pay-year', 'ca-provinces', 'learn-ca-tfsa'], true],
    ['au', 'Super limits for next year', ['02-25'], ['au-super'], true],
    ['au', 'Federal Budget', ['05-11'], ['au-income', 'au-gains', 'au-reform'], true],
    ['au', 'Study loans grow with prices', ['06-01'], ['au-help', 'au-help-grow']],
    ['au', 'New pension, JobSeeker and rent help amounts', ['03-20', '09-20'], ['learn-au-pension', 'learn-au-jobseeker', 'learn-au-cards', 'learn-au-care', 'learn-au-bankrupt']],
    ['au', 'New medicine, student and carer amounts', ['01-01'], ['learn-au-medicine', 'learn-au-students', 'learn-au-carer', 'learn-au-dental']],
    ['au', 'Last day to do your own tax return', ['10-31'], ['learn-au-tax']],
    ['au', 'New financial year starts', ['07-01'], ['au-small', 'au-income', 'au-gains', 'au-super', 'au-help', 'au-leave', 'au-duty', 'au-buffer', 'au-formulas', 'au-offset', 'au-redundancy', 'au-reform', 'learn-au-wage', 'learn-au-family', 'learn-au-leave', 'learn-au-tax', 'learn-au-surcharge', 'learn-au-home', 'learn-au-super', 'learn-au-violence', 'learn-au-fairwork', 'learn-au-energy']],
  ].map(([c, n, when, g, near = false]) => ({ c, n, when, g, near }));
  // The next day that an event comes. A date that is only expected is kept for a week, because it can be late.
  function nextDay(e, now = new Date()) {
    const from = new Date(Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate() - (e.near ? 7 : 0)));
    return [0, 1].flatMap((i) => e.when.map((d) => new Date(`${from.getUTCFullYear() + i}-${d}T00:00Z`))).filter((d) => d >= from).sort((a, b) => a - b)[0];
  }
  // Every date in the next year, in order: events, and the regular checks that no event covers.
  function coming(G, nextCheck, now = new Date()) {
    const by = Object.fromEntries(G.map((g) => [g.id, g])), seen = new Set(EVENTS.flatMap((e) => e.g)), rest = {};
    for (const g of G) if (!seen.has(g.id) && (g.how === 'hand' || g.how === 'code')) { const d = nextCheck(g); if (d) (rest[g.c + +d] ??= { c: g.c, n: 'Regular check', d, near: false, g: [] }).g.push(g); }
    return [...EVENTS.map((e) => ({ c: e.c, n: e.n, d: nextDay(e, now), near: e.near, g: e.g.map((id) => by[id]) })), ...Object.values(rest)].sort((a, b) => a.d - b.d || (a.c < b.c ? -1 : 1));
  }
  const api = { EVENTS, nextDay, coming };
  if (typeof module !== 'undefined') module.exports = api; else root.Events = api;
})(this);
