module.exports = (x) => ({
  id: 'protect', name: 'Insurance and family', text: 'Protect the people and the money you already have.',
  topics: [
    {
      id: 'term-insurance', t: 'What is term insurance, and how much do you need?', d: 'Simple life cover for people who depend on your income.', find: 'life insurance cover amount 1 crore term plan family who needs',
      short: 'You pay a small amount each year. If you die during the term, your family gets a large sum. If you live, you usually get nothing back, and that is why it is cheap.',
      fig: x.bars([['Family expenses, 15 years', 6300000, x.inr(6300000)], ['Home loan left', 2500000, x.inr(2500000)], ['Children’s education', 2000000, x.inr(2000000)], ['Already saved', -800000, `minus ${x.inr(800000)}`]], `An example that adds up to ${x.inr(10000000)} of cover`),
      body: [
        ['Do you need it?', 'Ask one question: if my income stopped tomorrow, would anyone be in trouble? If yes, you need it. If nobody depends on you and nobody shares your loans, you can wait.'],
        ['How much cover?', `Add up what your family would need: yearly expenses for as many years as they need them, plus all loans, plus big goals. Then take away what you have already saved. A quick guide is 10 to 15 times your yearly income. For ${x.inr(800000)} a year, that is ${x.inr(8000000)} to ${x.inr(12000000)}.`],
        ['How long?', 'Until your loans are paid and your children earn, often up to about age 60. Longer cover costs more, and later on you may not need it.'],
        ['Tell the truth in the form', 'Write down smoking, illnesses and other policies honestly. The price may go up a little, but a hidden fact can stop your family’s claim.'],
      ],
      avoid: ['Buying cover that is too small because the premium looks nice.', 'Mixing life cover with investment.', 'Not telling your family that the policy exists and where it is kept.'],
      tools: ['emi', 'inflation', 'percentage'], next: ['insurance-or-investment', 'nominee', 'health-insurance'], src: [['IRDAI, policyholder site', 'https://policyholder.gov.in/']],
    },
    {
      id: 'health-insurance', t: 'Why are health insurance claims rejected?', d: 'The common reasons, and what to check before you buy.', find: 'mediclaim cashless claim denied waiting period pre-existing disease room rent co-pay',
      short: 'Most trouble comes from four things: an illness not told at the start, a waiting period, missing papers, or a limit hidden in the policy. You can check all four before you buy.',
      fig: x.flow([['Before you buy', 'Tell every illness'], ['First 30 days', 'Read it. You can return it'], ['Waiting period', 'Old illnesses, up to 3 years'], ['After 5 years', 'Harder to refuse a claim']], 'What happens over time'),
      body: [
        ['Check these before you buy', ['<b>Waiting period:</b> illnesses you already have may not be covered for up to three years.', '<b>Room rent limit:</b> if your room costs more than the limit, the whole claim can be cut, not only the room.', '<b>Co-pay:</b> the part you must always pay yourself.', '<b>Hospitals near you</b> where the insurer pays directly.']],
        ['An example of the room rent trap', `Your policy allows ${x.inr(5000)} a day and you take a room for ${x.inr(10000)}. The insurer may pay only half of many other charges too. A ${x.inr(200000)} bill could leave you paying close to ${x.inr(100000)}.`],
        ['Is office cover enough?', 'It is useful, but it usually ends when you leave the job. A small policy of your own keeps you covered, and your waiting period starts now, not when you are older.'],
        ['If a claim is refused', ['Ask for the reason in writing, with the policy clause.', 'Complain to the insurer’s grievance officer.', 'If that does not help, complain on IRDAI’s Bima Bharosa website.', 'Then go to the Insurance Ombudsman. It is free.']],
      ],
      avoid: ['Letting an agent fill in the health form for you without reading it.', 'Hiding diabetes, blood pressure or an old surgery.', 'Letting the policy lapse. Waiting periods can start again.'],
      tools: ['emergency', 'inflation', 'percentage'], next: ['term-insurance', 'emergency-fund', 'insurance-or-investment'], src: [['IRDAI, health insurance', 'https://irdai.gov.in/health-dept'], ['Bima Bharosa, complaints', 'https://bimabharosa.irdai.gov.in/']],
    },
    {
      id: 'insurance-or-investment', t: 'Insurance or investment: why not both in one plan?', d: 'How to judge an endowment, money-back or ULIP plan yourself.', find: 'endowment money back lic ulip return guaranteed plan surrender',
      short: 'Plans that mix insurance and investment often give too little of both. Buying simple term cover and investing the rest separately is usually clearer and cheaper.',
      fig: (() => { const a = x.run('sip', { m: 5000, r: 5.5, n: 20 }).main, b = x.run('sip', { m: 4000, r: 10, n: 20 }).main; return x.bars([['One mixed plan', a, x.inr(a)], ['Term cover and a fund', b, x.inr(b)]], `${x.inr(5000)} a month for 20 years. Example: 5.5% in the plan, or ${x.inr(1000)} for term cover and ${x.inr(4000)} in a fund at 10%`); })(),
      body: [
        ['How to check a plan in two minutes', ['Write down what you pay each year, and for how many years.', 'Write down the <b>guaranteed</b> amount and the date you get it. Ignore the “expected bonus”.', 'Put the dates and amounts in our [[xirr|XIRR calculator]]. It shows the real yearly return.', 'Compare that with a bank deposit.']],
        ['Is the cover enough?', `A plan that costs ${x.inr(60000)} a year may pay only about ${x.inr(600000)} if you die. Ask yourself how long your family could live on that.`],
        ['Already bought one?', 'You can return a new policy within 30 days of getting it. After that, leaving early can mean losing a large part of your money. Ask the insurer in writing for the surrender value and the paid-up value before you decide.'],
      ],
      avoid: ['Buying in March only to save tax.', 'Trusting a number that is not written in the policy.', 'Stopping an old plan before the new term cover has started.'],
      tools: ['xirr', 'sip', 'fd'], next: ['term-insurance', 'what-is-sip', 'compounding'], src: [['IRDAI, policyholder site', 'https://policyholder.gov.in/']],
    },
    {
      id: 'nominee', t: 'What is a nominee, and why do you need one?', d: 'Help your family reach your money without months of running around.', find: 'nomination legal heir will death claim bank demat pf unclaimed money',
      short: 'A nominee is the person who can receive your money if you die. Without one, your family may need court papers. It takes a few minutes and is free.',
      fig: x.vs('With a nominee', ['Death certificate and identity proof', 'A claim form', 'Usually a simple process'], 'Without a nominee', ['Proof of who the heirs are', 'Often court or legal papers', 'Can take months']),
      body: [
        ['Is the nominee the owner?', 'Not always. For bank deposits, shares and funds, the nominee usually receives the money on behalf of the legal heirs. Who finally owns it depends on your will or on inheritance law. So a simple will is useful too.'],
        ['Check these today', ['Bank accounts and deposits: up to four nominees.', 'Demat account and mutual funds: up to three nominees.', 'PF and pension: add your family on the EPFO member site.', 'Life insurance: check that the nominee is still the right person.']],
        ['Update it when life changes', 'After a marriage, a birth, a divorce or a death in the family, check every nominee again. Many people still have a parent who has passed away as the nominee.'],
        ['Make one list', 'Write down your banks, policies, demat account and loans on one page, without passwords. Tell one person you trust where it is. For old bank accounts that a family has forgotten, the RBI’s UDGAM website can search many banks at once.'],
      ],
      avoid: ['Thinking a joint account solves everything.', 'Naming a small child without naming a guardian.', 'Writing passwords or PINs on the list.'],
      tools: ['epf', 'fd', 'nps'], next: ['term-insurance', 'demat-account', 'emergency-fund'], src: [['RBI, UDGAM search', 'https://udgam.rbi.org.in/'], ['EPFO member site', 'https://unifiedportal-mem.epfindia.gov.in/memberinterface/']],
    },
  ],
});
