module.exports = (x) => {
  const m = x.inr, E = 'https://www.canada.ca/en/services/benefits/';
  return {
    id: 'family', name: 'Family and relationships', text: 'Babies, childcare, partners and parents.',
    topics: [
      {
        id: 'having-a-baby', t: 'We are having a baby. What money can we get?', d: 'Leave, monthly money and savings.', find: 'maternity parental leave ei how much weeks standard extended sharing father quebec qpip baby cost apply',
        short: 'EI pays 15 weeks to the mother. Then parents can share up to 40 weeks at {{ca-ei-share}} of pay, or up to 69 weeks at {{ca-ei-long}}. After the birth, apply for the child benefit. In Quebec, QPIP pays more.',
        fig: x.vs('Standard', ['Up to 35 weeks for one, 40 shared', '{{ca-ei-share}} of your pay'], 'Extended', ['Up to 61 weeks for one, 69 shared', '{{ca-ei-long}} of your pay']),
        body: [
          ['Good to know', ['If both parents take some, you get five or eight extra weeks.', 'You cannot change from standard to extended after the first payment.', 'Ask at work for a “top-up”.']],
          ['Do these after the birth', ['Register the birth, and tick the box for the child benefit.', 'Get a SIN for the baby, and open an [[/education-savings|RESP]].', 'Add the baby to your health plan at work.']],
        ],
        avoid: ['Waiting to apply. After four weeks, you can lose money.', 'Buying everything new.'],
        tools: ['ei', 'child-benefit', 'budget'], next: ['child-benefit-explained', 'childcare-costs', 'education-savings'], src: [['EI maternity and parental benefits', E + 'ei/ei-maternity-parental.html']],
      },
      {
        id: 'childcare-costs', t: 'How do I find $10-a-day childcare?', d: 'Join many lists, early.', find: '$10 a day daycare canada waitlist subsidy fee reduction cwelcc licensed childcare tax deduction 8000',
        short: 'Only licensed places in the federal and provincial program have the lower fee, and there are not enough. Put your name on several lists as early as pregnancy, and ask your city for a subsidy too.',
        fig: x.flow([['Search', 'Your province’s list'], ['Ask', '“Are you in the program?”'], ['Join lists', 'Five or more'], ['Apply', 'For a subsidy']], 'What to do'),
        body: [
          ['Tax help', 'You can take childcare costs off income: usually up to {{ca-care-young}} for a child under 7, and {{ca-care-older}} from 7 to 16. The partner with the lower income normally claims it.'],
          ['Quebec', 'It has its own low-fee places and a tax credit.'],
        ],
        avoid: ['Paying a large fee only to join a list. Ask if it is allowed.', 'A carer who gives no receipts. You lose the tax claim.'],
        tools: ['budget', 'child-benefit'], next: ['having-a-baby', 'child-benefit-explained', 'lower-my-tax'], src: [['CRA: Childcare expenses', 'https://www.canada.ca/en/revenue-agency/services/tax/individuals/topics/about-your-tax-return/tax-return/completing-a-tax-return/deductions-credits-expenses/line-21400-child-care-expenses.html']],
      },
      {
        id: 'education-savings', t: 'What is an RESP, and what free money does it get?', d: 'The government adds {{ca.resp.share}}.', find: 'resp cesg 20% grant 500 per year 7200 learning bond low income clb open account child university max',
        short: `For each dollar you save for a child’s studies, the government adds ${x.P.resp.share} cents, on up to {{ca-resp-saved}} a year. That is up to {{ca-resp-year}} a year, and {{ca-resp-life}} in total. With a low income, a child can get up to $2,000 even if you put in nothing.`,
        fig: x.bars([['You put in', x.fact('ca-resp-saved'), '{{ca-resp-saved}}'], ['Grant', x.P.resp.year, '{{ca-resp-year}}']], 'In one year'),
        body: [
          ['The Canada Learning Bond', 'It is for children born in 2004 or later in families with a low income. You only have to open the account. They can also ask for it themselves from 18 until the day before 21.'],
          ['Started late?', 'You can catch up one missed year at a time, so up to $1,000 of grant in a year.'],
          ['The child does not study?', 'You get your own money back. The grant goes back, and the growth can move to your RRSP if you have room, or is taxed.'],
        ],
        avoid: ['“Group plans” with high fees that punish you for stopping.', 'Waiting until you have a lot. ' + m(25) + ' a month already gets the grant.'],
        tools: ['resp', 'sip', 'goal'], next: ['having-a-baby', 'student-loans', 'kids-and-money'], src: [['Education savings', E + 'education/education-savings.html']],
      },
      {
        id: 'money-as-a-couple', t: 'How should a couple share money?', d: 'Fair does not always mean half.', find: 'couple joint account split bills income proportion common law money fight separate finances partner debt',
        short: 'Many couples use three pots: one together for home and food, and one for each person. If one earns more, pay by share of income and not half each.',
        fig: x.split([['Earns ' + m(6000) + ': pays 60%', 60], ['Earns ' + m(4000) + ': pays 40%', 40]], 'Sharing the home costs by income'),
        body: [
          ['Common-law', 'For tax, you are common-law after 12 months of living together, or at once if you have a child. You must tell the CRA. Rights to a home or pension are different in each province.'],
          ['Talk once a month', 'Twenty minutes: what came in, what is coming up, one goal.'],
        ],
        avoid: ['Hiding debts. They come out when you ask for a mortgage.', 'A joint account with someone you do not fully trust. They can take all of it.'],
        tools: ['budget', 'percentage'], next: ['separation-money', 'money-abuse', 'make-a-budget'],
      },
      {
        id: 'separation-money', t: 'We are separating. What about the money?', d: 'Protect the basics first.', find: 'divorce separation canada house child support table spousal support pension splitting joint account ccb common law',
        short: 'Make a list of what you both own and owe, tell the bank about joint accounts, and get legal advice before you sign or move out for good. Child support follows a table and is not a favour.',
        fig: x.flow([['List', 'Accounts, home, debts'], ['Close the risk', 'Joint cards and lines'], ['Advice', 'Lawyer or legal clinic'], ['Agreement', 'In writing']], 'The first weeks'),
        body: [
          ['Tell the CRA', 'After 90 days apart, change your marital status. Your child benefit and grocery benefit may go up.'],
          ['CPP can be divided', 'What you both paid in during the years together can be shared. You or your former partner must ask for it.'],
          ['Common-law?', 'In many provinces, the home is not shared by itself. Get advice early.'],
        ],
        avoid: ['Emptying the joint account. A judge will not like it.', 'Agreeing only by talking.'],
        tools: ['budget', 'child-benefit'], next: ['child-support', 'money-abuse', 'wills-explained'], src: [['Department of Justice: Divorce and separation', 'https://www.justice.gc.ca/eng/fl-df/divorce/index.html']],
      },
      {
        id: 'child-support', t: 'How is child support worked out, and what if it is not paid?', d: 'There is a table, and an office that collects.', find: 'child support calculator table income federal guidelines not paying maintenance enforcement fro ontario taxable',
        short: 'It depends on the income of the parent who pays, the number of children and the province. If it is not paid, a free office in your province can take it from pay, bank accounts and tax refunds.',
        fig: x.flow([['Look it up', 'Free federal tool'], ['Order or agreement', 'In writing'], ['Register', 'With the collection office'], ['They collect', 'You do not have to ask']], 'How it works'),
        body: [
          ['Is it taxed?', 'No, for agreements made after April 1997. The parent who pays cannot take it off income either.'],
          ['Income changed?', 'Ask to change the order quickly. The old amount goes on until it is changed.'],
        ],
        avoid: ['Stopping payment because you do not see the child. They are two separate things.', 'Cash without a receipt.'],
        tools: ['budget'], next: ['separation-money', 'child-benefit-explained', 'wages-taken'], src: [['Child Support Look-up', 'https://www.justice.gc.ca/eng/fl-df/child-enfant/2017/look-rech.html']],
      },
      {
        id: 'money-abuse', t: 'My partner controls all my money. What can I do?', d: 'It is a kind of abuse, and there is help.', find: 'financial abuse partner controls money escape plan shelter help line account immigrant spouse',
        short: 'You are not to blame. If it is safe, open an account in your own name at another bank with paperless mail, and keep copies of your papers with someone you trust. A shelter can help you plan, even if you do not need a bed.',
        fig: x.flow([['Safe phone', 'Not a shared one'], ['Papers', 'ID, SIN, children’s papers'], ['Own account', 'At another bank'], ['Talk', 'Shelter or 211']], 'Small, safe steps'),
        body: [
          ['Signs', ['You must show every receipt.', 'You are not allowed to work or see the accounts.', 'Loans are taken in your name.']],
          ['Money that helps', 'After you separate, benefits are counted on your income only. If your immigration status depends on your partner, ask about help for victims of family violence.'],
          ['In danger now?', 'Call 911.'],
        ],
        avoid: ['Searching for help on a device that they can check.', 'Telling them about your plan.'],
        tools: [], next: ['separation-money', 'open-bank-account', 'social-assistance'], src: [['ShelterSafe', 'https://sheltersafe.ca/']],
      },
      {
        id: 'caring-for-parent', t: 'I care for my parent. What money can I get?', d: 'Paid weeks off, and less tax.', find: 'caregiver benefit ei compassionate care 26 weeks 15 35 canada caregiver credit elderly parent power of attorney',
        short: 'EI can pay you to care for someone: up to 15 weeks for an adult who is very ill, 35 for a child, and 26 at the end of life. At tax time, look at the Canada caregiver credit.',
        fig: x.bars([['Very ill adult', 15, '15 weeks'], ['End of life', 26, '26 weeks'], ['Very ill child', 35, '35 weeks']], 'The most EI pays for'),
        body: [
          ['More that people miss', ['Your parent’s [[/disability-tax-credit|disability tax credit]]. You may be able to use it.', '[[/gis-explained|GIS]] for them.', 'Home care through the province. It is often free or cheap.', 'A tax credit for ramps and safe bathrooms.']],
          ['Get papers in order', 'A [[/power-of-attorney|power of attorney]] must be signed while they can still decide.'],
        ],
        avoid: ['Leaving your job before you ask about protected leave.', 'Mixing their money with yours.'],
        tools: ['budget'], next: ['power-of-attorney', 'care-home-costs', 'disability-tax-credit'], src: [['EI caregiving benefits', E + 'ei/caregiving.html']],
      },
      {
        id: 'care-home-costs', t: 'What does a care home cost, and who pays?', d: 'Public and private are very different.', find: 'long term care cost ontario co-payment retirement home price nursing home subsidy waitlist sell house parent',
        short: 'In a public long-term care home, the province pays for the care, and the person pays for room and food by income. A private retirement home is mostly paid by you, and can cost several thousand dollars a month.',
        fig: x.vs('Long-term care', ['For people who need a lot of help', 'Price set by the province', 'Often a long wait'], 'Retirement home', ['For people who need less help', 'You pay the full price', 'Often faster']),
        body: [
          ['First step', 'Call the home care office of your province or health region. They decide who can get a place.'],
          ['Do we have to sell the house?', 'Usually not for public care. Most provinces look at income, but some also look at savings.'],
          ['Tax', 'A part of the cost can often be claimed as [[/medical-expenses-tax|medical expenses]].'],
        ],
        avoid: ['Choosing in a crisis. Visit two homes early.', 'Not asking for a lower rate if the income is low.'],
        tools: ['budget'], next: ['caring-for-parent', 'medical-expenses-tax', 'power-of-attorney'],
      },
      {
        id: 'kids-and-money', t: 'How do I teach my child about money?', d: 'Let them make small mistakes.', find: 'allowance how much kids bank account teen debit card teach saving canada age',
        short: 'Give a small, regular amount and let them decide. Use three jars: spend, save and give. A mistake with $10 at age nine is cheaper than one with $10,000 at age twenty.',
        fig: x.scale([['5 to 8', 'Jars and coins', 'See it'], ['9 to 12', 'Weekly amount, own choices', 'Try it'], ['13 to 17', 'Bank account and card', 'Use it'], ['18+', 'TFSA and credit', 'Grow it']], 'What fits each age'),
        body: [
          ['Talk about real things', 'Show them the power bill or the price of the weekly shop. It is more useful than a lesson.'],
          ['A teen with a job', 'Help them file a tax return. It builds RRSP room, and they may get tax back.'],
        ],
        avoid: ['Paying each time they ask.', 'Fighting about money in front of them.'],
        tools: ['goal', 'sip'], next: ['education-savings', 'first-job-money', 'student-money'],
      },
    ],
  };
};
