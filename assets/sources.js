/* The official page behind each tool, by country. Shown under the calculator so anyone can check the numbers. */
(function () {
  const G = 'https://www.gov.uk/', I = 'https://www.irs.gov/', A = 'https://www.ato.gov.au/', C = 'https://www.canada.ca/en/revenue-agency/services/', T = 'https://www.incometax.gov.in/iec/foportal/', P = 'https://www.nsiindia.gov.in/';
  const T4127 = C + 'forms-publications/payroll/t4127-payroll-deductions-formulas.html';
  const ALL = {
    us: {
      'take-home': [['IRS, tax rates', I + 'filing/federal-income-tax-rates-and-brackets'], ['IRS, Social Security and Medicare', I + 'taxtopics/tc751']], 'social-security': [['Social Security Administration', 'https://www.ssa.gov/benefits/retirement/planner/agereduction.html']],
      '401k': [['IRS, 401(k) limits', I + 'retirement-plans/plan-participant-employee/retirement-topics-401k-and-profit-sharing-plan-contribution-limits']], ira: [['IRS, IRA limits', I + 'retirement-plans/plan-participant-employee/retirement-topics-ira-contribution-limits']],
      'capital-gains': [['IRS, capital gains', I + 'taxtopics/tc409']], rmd: [['IRS, required withdrawals', I + 'publications/p590b']], mortgage: [['CFPB, mortgage insurance', 'https://www.consumerfinance.gov/ask-cfpb/when-can-i-remove-private-mortgage-insurance-pmi-from-my-loan-en-202/']],
    },
    uk: {
      'take-home': [['GOV.UK, Income Tax', G + 'income-tax-rates'], ['GOV.UK, National Insurance', G + 'national-insurance-rates-letters']], 'stamp-duty': [['GOV.UK, Stamp Duty', G + 'stamp-duty-land-tax'], ['Revenue Scotland', 'https://revenue.scot/taxes/land-buildings-transaction-tax'], ['GOV.WALES', 'https://www.gov.wales/land-transaction-tax-rates-and-bands']],
      isa: [['GOV.UK, ISAs', G + 'individual-savings-accounts']], lisa: [['GOV.UK, Lifetime ISA', G + 'lifetime-isa']], 'student-loan': [['GOV.UK, student loans', G + 'repaying-your-student-loan']], 'capital-gains': [['GOV.UK, Capital Gains Tax', G + 'capital-gains-tax']], 'savings-tax': [['GOV.UK, savings interest', G + 'apply-tax-free-interest-on-savings']],
      pension: [['GOV.UK, pension tax', G + 'tax-on-your-private-pension']], 'premium-bonds': [['NS&I, Premium Bonds', 'https://www.nsandi.com/products/premium-bonds']], 'dividend-tax': [['GOV.UK, dividends', G + 'tax-on-dividends']], 'share-costs': [['GOV.UK, tax on shares', G + 'tax-buy-shares']], 'child-benefit': [['GOV.UK, Child Benefit', G + 'child-benefit'], ['GOV.UK, high income charge', G + 'child-benefit-tax-charge']],
      'inheritance-tax': [['GOV.UK, Inheritance Tax', G + 'inheritance-tax']], redundancy: [['GOV.UK, redundancy', G + 'redundancy-your-rights']], vat: [['GOV.UK, VAT rates', G + 'vat-rates']],
    },
    ca: {
      'take-home': [['CRA, payroll formulas', T4127]], tfsa: [['CRA, TFSA', C + 'tax/individuals/topics/tax-free-savings-account.html']], rrsp: [['CRA, RRSP', C + 'tax/individuals/topics/rrsps-related-plans.html']], fhsa: [['CRA, FHSA', C + 'tax/individuals/topics/first-home-savings-account.html']], 'child-benefit': [['CRA, Canada Child Benefit', C + 'child-family-benefits/canada-child-benefit/how-much.html']],
      'gst-hst': [['CRA, GST/HST rates', C + 'tax/businesses/topics/gst-hst-businesses/charge-collect-which-rate/calculator.html']], cpp: [['Government of Canada, CPP', 'https://www.canada.ca/en/services/benefits/publicpensions/cpp.html']], mortgage: [['CMHC, mortgage insurance', 'https://www.cmhc-schl.gc.ca/consumers/home-buying/mortgage-loan-insurance-for-consumers/cmhc-mortgage-loan-insurance-cost']],
      'land-transfer-tax': [['Ontario', 'https://www.ontario.ca/document/land-transfer-tax/calculating-land-transfer-tax'], ['Toronto', 'https://www.toronto.ca/services-payments/property-taxes-utilities/municipal-land-transfer-tax-mltt/municipal-land-transfer-tax-mltt-rates-and-fees/'], ['British Columbia', 'https://www2.gov.bc.ca/gov/content/taxes/property-taxes/property-transfer-tax']],
    },
    au: {
      'take-home': [['ATO, tax rates', A + 'tax-rates-and-codes/tax-rates-australian-residents'], ['ATO, study loans', A + 'tax-rates-and-codes/study-and-training-support-loans-rates-and-repayment-thresholds']], super: [['ATO, super rates', A + 'tax-rates-and-codes/key-superannuation-rates-and-thresholds/super-guarantee']], 'salary-sacrifice': [['ATO, super limits', A + 'tax-rates-and-codes/key-superannuation-rates-and-thresholds/contributions-caps']],
      'capital-gains': [['ATO, capital gains tax', A + 'individuals-and-families/investments-and-assets/capital-gains-tax']], redundancy: [['Fair Work Ombudsman', 'https://www.fairwork.gov.au/ending-employment/redundancy/redundancy-pay'], ['ATO, tax-free limit', A + 'tax-rates-and-codes/key-superannuation-rates-and-thresholds/employment-termination-payments']],
      'stamp-duty': [['NSW', 'https://www.revenue.nsw.gov.au/taxes-duties-levies-royalties/transfer-duty'], ['Victoria', 'https://www.sro.vic.gov.au/about-us/rates-and-statistics/current-rates/land-transfer-duty-non-principal-place-residence-current-rates'], ['Queensland', 'https://qro.qld.gov.au/duties/transfer-duty/calculate/rates/'], ['WA', 'https://www.wa.gov.au/organisation/department-of-treasury-and-finance/transfer-duty-assessment']],
    },
    in: {
      'income-tax': [['Income Tax Department', T + 'income-tax-calculator']], epf: [['EPFO', 'https://www.epfindia.gov.in/']], ppf: [['National Savings Institute', P]], ssy: [['National Savings Institute', P]], 'post-office': [['National Savings Institute', P]], 'capital-gains': [['Income Tax Department', 'https://www.incometax.gov.in/']], gst: [['CBIC', 'https://www.cbic.gov.in/']], tds: [['Income Tax Department', 'https://www.incometax.gov.in/']],
    },
  };
  const E = window.EE; E.SRC = ALL[E.CO.id] || {};
})();
