module.exports = (x) => {
  const m = x.inr, U = x.P, I = 'https://www.canada.ca/en/revenue-agency/services/', y = Object.keys(U.income)[0], B = U.income[y], th = (s, p) => x.run('take-home', { salary: s, prov: p, per: 12, give: 0, year: y }), r = x.run('rrsp', { income: 80000, a: 5000, t: 30, n: 10, r: 5 }), cg = x.run('capital-gains', { buy: 10000, sell: 15000, t: 30, cost: 0 });
  return {
    id: 'tax', name: 'Tax', text: 'Your return, your refund and letters from the CRA.',
    topics: [
      {
        id: 'how-tax-works', t: 'How do tax brackets work in Canada?', d: 'A raise never makes you poorer.', find: 'tax brackets marginal rate federal provincial how much tax do i pay raise overtime higher bracket',
        short: `You pay a low rate on the first part of your income and a higher rate only on the part above. Federal tax starts at ${B[0][1]}%, up to ${m(B[0][0])} in ${y}. Your province adds its own tax.`,
        fig: x.bars([['First ' + m(B[0][0]), B[0][1], B[0][1] + '%'], ['Next, up to ' + m(B[1][0]), B[1][1], B[1][1] + '%'], ['Next, up to ' + m(B[2][0]), B[2][1], B[2][1] + '%'], ['The top part', B[4][1], B[4][1] + '%']], `Main federal rates in ${y}, before your province`),
        body: [
          ['The first part is free', `Because of the basic amount, you pay no federal tax on about the first ${m(U.pay[y].free[0])}.`],
          ['Why is overtime taxed so much?', 'It is taken from that one paycheque as if you earned it all year. You get the extra back when you file.'],
        ],
        avoid: ['Saying no to a raise because of “the next bracket”.', 'Forgetting that some benefits fall when income rises.'],
        tools: ['take-home', 'rrsp'], next: ['read-pay-stub', 'lower-my-tax', 'do-i-need-to-file'], src: [['CRA: Income tax rates', I + 'tax/individuals/frequently-asked-questions-individuals/canadian-income-tax-rates-individuals-current-previous-years.html']],
      },
      {
        id: 'do-i-need-to-file', t: 'Do I have to file a tax return?', d: 'Even when you do not have to, you should.', find: 'file taxes deadline april 30 2027 no income student netfile when can i file self employed june 15 t4',
        short: 'You must file if you owe tax or the CRA asks you. But file every year anyway, because benefits depend on it. For 2026, most people must file and pay by April 30, 2027.',
        fig: x.scale([['Late February', 'T4 slips arrive', 'Online filing opens'], ['March 1, 2027', 'Last day for an RRSP', 'For the 2026 return'], ['April 30', 'File and pay', 'Most people'], ['June 15', 'Self-employed file', 'But pay by April 30']], 'Dates for your 2026 return'),
        body: [
          ['In Quebec', 'You file two returns: one to the CRA and one to Revenu Québec.'],
          ['May the CRA do it for me?', 'It invites some people with simple, low incomes to file by phone or online in a few minutes. Look for the letter, or check your account.'],
          ['It may change', 'The 2026 budget proposed one new date, May 15, for later years. Check before you rely on it.'],
        ],
        avoid: ['Waiting because you cannot pay. The late fee is separate, and larger.', 'Filing in February before all slips have arrived.'],
        tools: ['take-home'], next: ['file-tax-free', 'late-tax-return', 'tax-refund'], src: [['CRA: Important dates', I + 'tax/individuals/topics/important-dates-individuals.html']],
      },
      {
        id: 'file-tax-free', t: 'How do I file my taxes for free?', d: 'Good software, or a person at a free clinic.', find: 'free tax software wealthsimple tax turbotax free netfile community volunteer clinic cvitp auto-fill',
        short: 'Use a free program from the CRA’s certified list. With “Auto-fill my return”, it takes your slips from the CRA. If your income is modest and simple, volunteers can do it for you at a free tax clinic.',
        fig: x.flow([['CRA account', 'Sign up early'], ['Free software', 'From the CRA list'], ['Auto-fill', 'Then check every line'], ['Send', 'Refund in about 8 days']], 'Easier than you think'),
        body: [
          ['Is my case simple?', 'A job, a pension, benefits, rent, tuition, RRSP: software can do all of it. For a business, rental or property abroad, pay for good advice.'],
          ['Keep your papers', 'For six years. The CRA may ask to see them.'],
        ],
        avoid: ['Shops that give your refund today and keep a part of it.', 'Sending it without looking. Auto-fill can miss a slip.'],
        tools: ['take-home'], next: ['do-i-need-to-file', 'lower-my-tax', 'tax-refund'], src: [['CRA: Certified tax software', I + 'e-services/digital-services-individuals/netfile-overview/certified-software-netfile-program.html'], ['CRA: Free tax clinics', I + 'tax/individuals/community-volunteer-income-tax-program.html']],
      },
      {
        id: 'tax-refund', t: 'Where is my tax refund?', d: 'Look in your account before you call.', find: 'refund status how long cra direct deposit two weeks eight weeks delayed review',
        short: 'If you filed online and use direct deposit, it often comes in about eight business days. On paper, allow eight weeks or more. Your CRA account shows if it is being reviewed.',
        fig: x.bars([['Online, direct deposit', 8, 'About 8 business days'], ['Online, by cheque', 14, 'About 2 weeks or more'], ['On paper', 56, '8 weeks or more']], 'How long it usually takes'),
        body: [
          ['Reasons for a delay', ['The CRA wants to see a receipt. Answer in your account.', 'You owe money for tax, a benefit or child support.', 'Your address or bank is old.']],
          ['A big refund every year?', 'You are lending money for free. Ask for less tax on your pay with form T1213, for example for RRSP payments.'],
        ],
        avoid: ['Links in emails or texts about your refund. The CRA does not send refunds by e-Transfer.', 'Spending it before it arrives.'],
        tools: ['take-home', 'rrsp'], next: ['cra-scams', 'cra-letter', 'file-tax-free'], src: [['CRA: Refunds', I + 'tax/individuals/topics/about-your-tax-return/refunds.html']],
      },
      {
        id: 'late-tax-return', t: 'I did not file my taxes for years. What should I do?', d: 'Start with the newest year.', find: 'unfiled taxes years late penalty 5% 1% month voluntary disclosure cra behind back taxes',
        short: 'File now, one year at a time. If you are owed money, there is no late fee. If you owe, the fee is 5% of it, plus 1% for each full month, up to 12 months. Interest is added too.',
        fig: x.bars([['1 day late', 100, m(100)], ['6 months late', 220, m(220)], ['12 months or more', 340, m(340)]], `Late fee if you owe ${m(2000)}`),
        body: [
          ['Lost your slips?', 'Your CRA account has T4 and other slips for about ten years.'],
          ['Afraid of the penalty?', 'If the CRA has not contacted you, ask about the Voluntary Disclosures Program. You can also ask them to cancel fees for illness, a death or other serious trouble.'],
          ['You could be owed money', 'Years of child benefit and grocery payments may be waiting.'],
        ],
        avoid: ['Waiting for them to find you. If they ask first, the fee can be double.', 'Guessing numbers.'],
        tools: ['take-home'], next: ['cannot-pay-cra', 'missing-benefits', 'file-tax-free'], src: [['CRA: Interest and penalties', I + 'tax/individuals/topics/about-your-tax-return/interest-penalties/late-filing-penalty.html']],
      },
      {
        id: 'cannot-pay-cra', t: 'I owe the CRA and cannot pay. What happens?', d: 'File on time, then ask for a plan.', find: 'owe taxes payment arrangement cra collections freeze account garnish interest rate instalments',
        short: 'File on time anyway. Then pay what you can and set up a payment plan in your CRA account or by phone. Interest is added every day, but a plan usually stops them from taking your pay.',
        fig: x.flow([['File', 'No late fee'], ['Pay a part', 'Even a little'], ['Ask for a plan', 'Show your budget'], ['Keep it', 'And pay next year on time']], 'What to do'),
        body: [
          ['If you do nothing', 'The CRA can take money from your pay or account, or put a claim on your home, without going to court.'],
          ['Too much to ever pay?', 'A [[/consumer-proposal|consumer proposal]] can include tax debt.'],
        ],
        avoid: ['Using a credit card for it at 21%, if a plan is possible.', 'Promising more than you can pay.'],
        tools: ['budget', 'loan'], next: ['wages-taken', 'late-tax-return', 'consumer-proposal'], src: [['CRA: Payment arrangements', 'https://www.canada.ca/en/revenue-agency/services/payments/payments-cra/payment-arrangements.html']],
      },
      {
        id: 'cra-letter', t: 'I got a letter from the CRA. What do I do?', d: 'Most letters only ask for a receipt.', find: 'cra review letter audit notice of reassessment pre-assessment receipts objection 90 days',
        short: 'Do not panic. Sign in to your CRA account and see if the same letter is there. Most are a simple check: send the papers they ask for before the date. If you do not agree with a decision, you can object for free.',
        fig: x.flow([['Is it real?', 'Look in your account'], ['Read the date', 'Often 30 days'], ['Send papers', 'Online'], ['Not fair?', 'Object, usually in 90 days']], 'Step by step'),
        body: [
          ['Need more time?', 'Call before the date. They often say yes.'],
          ['A check is not an accusation', 'Common ones are medical costs, childcare, donations and moving.'],
          ['You found your own mistake', 'Change it online with “Change my return”. You can go back ten years.'],
        ],
        avoid: ['Ignoring it. They will simply refuse your claim.', 'Sending the only original. Send copies.'],
        tools: [], next: ['cra-scams', 'cannot-pay-cra', 'overpaid-benefits'], src: [['CRA: Reviews', I + 'tax/individuals/topics/about-your-tax-return/review-your-tax-return-cra.html'], ['CRA: File an objection', I + 'about-canada-revenue-agency-cra/complaints-disputes.html']],
      },
      {
        id: 'lower-my-tax', t: 'What can I claim to pay less tax?', d: 'Seven things people forget.', find: 'tax deductions credits canada claim list rrsp childcare moving medical donations union dues student loan interest',
        short: `The biggest one is usually an RRSP. Then look at childcare, medical costs, moving for work or school, union dues, donations and tuition. ${m(5000)} in an RRSP can save about ${m(r.main)} if your rate is 30%.`,
        fig: x.vs('Lowers your income', ['RRSP and FHSA', 'Childcare', 'Moving 40 km or more', 'Union dues'], 'Lowers your tax', ['Medical costs', 'Donations', 'Tuition', 'Interest on student loans']),
        body: [
          ['Couples', 'One person can often claim all medical costs and all donations. Try both ways in the software.'],
          ['Rent and property tax', 'There is no federal claim, but some provinces give help. Ontario has the Trillium Benefit.'],
          ['Your province matters', 'Look for local credits, for example for sports, seniors or home repairs.'],
        ],
        avoid: ['Claiming without a receipt.', '“Tax schemes” that return more than you give.'],
        tools: ['rrsp', 'take-home'], next: ['what-is-rrsp', 'medical-expenses-tax', 'work-from-home-tax'], src: [['CRA: All deductions and credits', I + 'tax/individuals/topics/about-your-tax-return/tax-return/completing-a-tax-return/deductions-credits-expenses.html']],
      },
      {
        id: 'medical-expenses-tax', t: 'Can I claim medical expenses?', d: 'More things count than you think.', find: 'claim medical expenses 3% net income dental glasses prescriptions travel insurance premium line 33099 spouse',
        short: 'Yes, for the part above {{ca-medical-floor}} of your net income (or a fixed limit, if that is lower). Add up the dentist, glasses, prescriptions, therapy and health insurance you paid yourself, for the whole family.',
        fig: x.bars([['You paid', 3000, m(3000)], ['{{ca-medical-floor}} of ' + m(40000), 400 * x.fact('ca-medical-floor'), '– ' + m(400 * x.fact('ca-medical-floor'))], ['You can claim', 3000 - 400 * x.fact('ca-medical-floor'), m(3000 - 400 * x.fact('ca-medical-floor'))]], 'An example. You get back a part of the last number'),
        body: [
          ['Tricks that are allowed', ['Claim on the return of the partner with the lower income.', 'Choose any 12 months that end in the tax year.', 'Add travel if you go 40 km or more for care that is not near you.']],
          ['What does not count?', 'Vitamins, gym, and whatever your insurance paid back.'],
        ],
        avoid: ['Forgetting the health premiums on your pay stub.', 'Throwing away receipts. The CRA often asks.'],
        tools: ['take-home', 'percentage'], next: ['lower-my-tax', 'dental-and-drugs', 'disability-tax-credit'], src: [['CRA: Medical expenses', I + 'tax/individuals/topics/about-your-tax-return/tax-return/completing-a-tax-return/deductions-credits-expenses/lines-33099-33199-eligible-medical-expenses-you-claim-on-your-tax-return.html']],
      },
      {
        id: 'side-job-tax', t: 'Do I pay tax on Uber, Etsy or a side job?', d: 'Yes, but only on what is left after costs.', find: 'side hustle tax gig uber doordash etsy gst number 30000 self employed t2125 cash tips cpp',
        short: 'Yes. Report what you earn, take off your costs, and pay tax on the rest. You also pay both parts of CPP. Put aside about 25% to 30% of the profit, so April is not a shock.',
        fig: x.split([['Yours', 72], ['Put aside for tax and CPP', 28]], 'From each dollar of profit, as a rough rule'),
        body: [
          ['GST/HST number', `You need one when you sell more than {{ca-gst-from}} in four quarters in a row. Drivers for Uber or Lyft need one from the first ride.`],
          ['What can I take off?', 'The work part of your car, phone, supplies, fees of the app and advertising. Keep a kilometre log.'],
          ['Selling old things', 'Old clothes and furniture sold for less than you paid are not income.'],
        ],
        avoid: ['Thinking the CRA does not know. Platforms must report what sellers and drivers earn.', 'Forgetting that tips and cash count.'],
        tools: ['self-employed', 'take-home', 'pay-rate'], next: ['lower-my-tax', 'work-from-home-tax', 'cannot-pay-cra'], src: [['CRA: Platform economy', 'https://www.canada.ca/en/revenue-agency/programs/about-canada-revenue-agency-cra/compliance/platform-economy.html']],
      },
      {
        id: 'work-from-home-tax', t: 'Can I claim my home office?', d: 'Only with a form from your employer.', find: 'work from home tax t2200 t777 home office expenses employee rent internet percentage',
        short: 'If you must work from home more than half the time for at least four weeks, yes. You need form T2200 signed by your employer. Then you claim a part of rent, power and internet.',
        fig: x.split([['Your desk area', 10], ['Rest of the home', 90]], 'You claim the part of the home that you use for work'),
        body: [
          ['How much is it?', `With ${m(24000)} of rent and power and a 10% work space, you take ${m(2400)} off your income. That saves about ${m(720)} at a 30% rate.`],
          ['Self-employed?', 'You do not need the form. You can also claim a part of mortgage interest and property tax.'],
        ],
        avoid: ['The old $2 a day. It ended after 2022.', 'Claiming your mortgage payment as an employee.'],
        tools: ['percentage', 'take-home'], next: ['lower-my-tax', 'side-job-tax', 'read-pay-stub'], src: [['CRA: Home office expenses', I + 'tax/individuals/topics/about-your-tax-return/tax-return/completing-a-tax-return/deductions-credits-expenses/line-22900-other-employment-expenses/work-space-home-expenses.html']],
      },
      {
        id: 'tax-on-investments', t: 'Do I pay tax when I sell shares or a cottage?', d: 'On half of the profit.', find: 'capital gains tax canada 50% inclusion cottage second home shares sell profit loss superficial principal residence',
        short: `You add half of the profit to your income. If you make ${m(5000)} and your rate is 30%, the tax is ${m(cg.main)}. In a TFSA, RRSP or FHSA there is no tax when you sell.`,
        fig: x.flow([['Profit', m(5000)], ['Half counts', m(2500)], ['Your rate', '30%'], ['Tax', m(cg.main)]], 'How it is worked out'),
        body: [
          ['Your own home', 'Usually no tax, but you must report the sale. If you sell within a year of buying, the profit can be taxed as business income, with exceptions such as a job move or illness.'],
          ['A loss', 'You can use it against profits of the last three years or any later year. If you or your partner buy the same share within 30 days, it does not count.'],
          ['Crypto counts too', 'Also when you change one coin for another.'],
        ],
        avoid: ['Forgetting costs such as repairs to the cottage. They lower the profit.', 'Giving the cottage to your children and thinking there is no tax.'],
        tools: ['capital-gains', 'tfsa'], next: ['lower-my-tax', 'start-investing', 'no-inheritance-tax'], src: [['CRA: Capital gains', I + 'tax/individuals/topics/about-your-tax-return/tax-return/completing-a-tax-return/personal-income/line-12700-capital-gains.html']],
      },
    ],
  };
};
