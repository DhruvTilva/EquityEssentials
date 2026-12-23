module.exports = (x) => {
  const m = x.inr;
  return {
    id: 'later', name: 'Wills and when someone dies', text: 'Calm steps for a hard time.',
    topics: [
      {
        id: 'when-someone-dies', t: 'Someone has died. What do I do about the money?', d: 'You do not have to do it all this week.', find: 'what to do when parent dies canada checklist death certificate cancel cpp oas bank account funeral executor',
        short: 'Get several copies of the proof of death, find the will, and tell Service Canada so that CPP and OAS stop. Tell the bank. It can often pay the funeral bill straight from the account.',
        fig: x.flow([['Proof of death', 'From the funeral home'], ['The will', 'Who is the executor?'], ['Tell them', 'Service Canada, bank, CRA'], ['Apply', 'CPP death and survivor money']], 'In the first weeks'),
        body: [
          ['Money that may come', ['[[/survivor-benefits|CPP death benefit and survivor’s pension]].', 'Life insurance, also through work or a credit card.', 'The month of the death: CPP and OAS are paid for that month.']],
          ['Are you now responsible for the debts?', 'No, not from your own money, unless you signed too. The estate pays them first.'],
        ],
        avoid: ['Using their card or account yourself.', 'Giving things away before the debts and tax are paid.'],
        tools: [], next: ['survivor-benefits', 'executor-duties', 'pay-for-funeral'], src: [['CPP death benefit', 'https://www.canada.ca/en/services/benefits/publicpensions/cpp/cpp-death-benefit.html']],
      },
      {
        id: 'survivor-benefits', t: 'What does CPP pay when someone dies?', d: 'You must ask for it.', find: 'cpp survivor pension amount death benefit 2500 5000 apply widow children benefit common law',
        short: 'There is a one-time death benefit of {{ca-death}}, with a possible extra {{ca-death}} in some cases. A husband, wife or common-law partner can get a monthly pension, and children under 18, or up to 25 in full-time study, can get money too.',
        fig: x.scale([['Death benefit', 'Once', '{{ca-death}}, sometimes $5,000'], ['Survivor’s pension', 'Every month', 'Depends on age and CPP paid'], ['Children', 'Every month', 'Until 18, or 25 in school']], 'Three kinds of money'),
        body: [
          ['When to apply', 'The person who handles the estate should ask for the death benefit within 60 days. Ask for the pension soon too, because back pay is limited to 12 months.'],
          ['You have your own CPP?', 'The two are joined, and there is a limit. You may not get both in full.'],
        ],
        avoid: ['Thinking that it comes by itself.', 'Paying a company to apply for you.'],
        tools: ['cpp'], next: ['when-someone-dies', 'gis-explained', 'pay-for-funeral'], src: [['CPP survivor’s pension', 'https://www.canada.ca/en/services/benefits/publicpensions/cpp/cpp-survivor-pension.html']],
      },
      {
        id: 'pay-for-funeral', t: 'How do I pay for a funeral?', d: 'You may choose something simple.', find: 'funeral cost canada cheap cremation cannot afford help social assistance bank release funds prepaid',
        short: 'Ask for a price list and compare two or three places. A simple cremation often costs ' + m(1500) + ' to ' + m(4000) + '. A full funeral can be over ' + m(10000) + '. If there is no money, ask the province or city for help before you sign.',
        fig: x.bars([['Simple cremation', 2500, m(2500)], ['Cremation with service', 6000, m(6000)], ['Burial with service', 12000, m(12000)]], 'Example prices. They differ by city'),
        body: [
          ['Who can pay?', ['Their bank account. The bank can pay the funeral home directly.', 'The CPP death benefit.', 'Veterans: the Last Post Fund.', 'Social assistance, if there is no money.']],
        ],
        avoid: ['Choosing in a hurry the first evening.', 'Paying on a credit card that you cannot clear.'],
        tools: ['budget'], next: ['when-someone-dies', 'survivor-benefits', 'wills-explained'],
      },
      {
        id: 'wills-explained', t: 'Do I need a will?', d: 'Yes, if you have a child, a partner or a home.', find: 'will canada cost online willful lawyer notary die without a will intestate common law partner gets nothing',
        short: 'Without a will, your province decides who gets what. In some provinces, a common-law partner gets nothing by law. A simple will can be made online for about ' + m(100) + ' to ' + m(200) + ', or with a lawyer for more.',
        fig: x.vs('With a will', ['You choose who gets what', 'You name someone for your children', 'Faster for the family'], 'Without', ['The law decides', 'A court chooses', 'More cost and delay']),
        body: [
          ['Go to a lawyer if', ['You have children from different partners.', 'You own a business or property abroad.', 'Someone in the family needs care for life.']],
          ['Make it valid', 'In most provinces, two witnesses who get nothing must see you sign. Marriage or divorce can change a will, so check it after big events.'],
        ],
        avoid: ['Hiding it so well that nobody finds it.', 'Forgetting the names on your accounts.'],
        tools: [], next: ['name-beneficiaries', 'power-of-attorney', 'no-inheritance-tax'],
      },
      {
        id: 'name-beneficiaries', t: 'Who gets my TFSA, RRSP and insurance?', d: 'The name on the form, not the will.', find: 'beneficiary successor holder tfsa rrsp ex spouse still named change beneficiary life insurance quebec',
        short: 'In most provinces, these go to the person you named on the form, even if your will says something else. Check them today. An ex-partner may still be there.',
        fig: x.flow([['Make a list', 'TFSA, RRSP, FHSA, insurance'], ['Look', 'Who is named?'], ['Change', 'Online or with a form'], ['Again', 'After each big event']], 'Ten minutes that matter'),
        body: [
          ['For a partner', 'For a TFSA, choose “successor holder”. The account simply becomes theirs, still tax-free.'],
          ['Quebec is different', 'There, for most bank accounts, you do it in the will.'],
          ['Children under 18', 'They cannot get the money directly. Name a trustee, or do it in the will.'],
        ],
        avoid: ['Naming one child and hoping that they will share.', 'Forgetting the pension at work.'],
        tools: ['tfsa'], next: ['wills-explained', 'no-inheritance-tax', 'separation-money'],
      },
      {
        id: 'power-of-attorney', t: 'What is a power of attorney?', d: 'Someone who can act if you cannot.', find: 'power of attorney property personal care enduring representation agreement mandate quebec parent dementia cost bank',
        short: 'It is a paper that lets a person you trust handle your money if you cannot. A second one is for health choices. You must sign it while you can still decide, so do it early.',
        fig: x.vs('For money', ['Pays bills', 'Deals with the bank', 'Can sell a home, if you allow it'], 'For health', ['Talks to doctors', 'Decides on care']),
        body: [
          ['Is it only for older people?', 'No. An accident can happen at 30.'],
          ['The word matters', 'It must say that it goes on if you lose capacity (“continuing” or “enduring”). In Quebec, it is a protection mandate.'],
          ['No paper, and it is too late?', 'The family must go to court. It is slow and costly.'],
        ],
        avoid: ['Choosing someone who is bad with their own money.', 'Making a joint account instead. It gives the other person ownership.'],
        tools: [], next: ['wills-explained', 'caring-for-parent', 'family-scam-help'],
      },
      {
        id: 'executor-duties', t: 'I am the executor. What do I have to do?', d: 'Collect, pay, then share.', find: 'executor duties canada checklist probate how long final tax return clearance certificate fee estate account liable',
        short: 'Find everything they owned and owed, pay the bills and the last taxes, and only then share the rest. Keep a list of every dollar. Many estates take about a year.',
        fig: x.flow([['Collect', 'Accounts, papers'], ['Probate', 'If a bank asks for it'], ['Pay', 'Debts and final tax return'], ['Clearance', 'From the CRA'], ['Share', 'And get signatures']], 'The order protects you'),
        body: [
          ['The clearance certificate', 'Ask the CRA for it before you share everything. Without it, you may have to pay their tax yourself.'],
          ['May I say no?', 'Yes, if you have not started. You can also hire a lawyer, and the estate pays.'],
        ],
        avoid: ['Paying the family first because they are in a hurry.', 'Mixing their money with yours. Open an estate account.'],
        tools: [], next: ['probate-explained', 'no-inheritance-tax', 'when-someone-dies'], src: [['CRA: Doing taxes for someone who died', 'https://www.canada.ca/en/revenue-agency/services/tax/individuals/life-events/doing-taxes-someone-died.html']],
      },
      {
        id: 'probate-explained', t: 'What is probate, and what does it cost?', d: 'A court paper that proves the will.', find: 'probate fees ontario 1.5% bc alberta manitoba quebec avoid probate joint account small estate',
        short: 'It is the court’s proof that the will is valid and who may act. Banks and land offices often ask for it. In Ontario, the tax is about {{ca-probate-rate}} of the part above {{ca-probate-from}}. Alberta has a small fixed fee.',
        fig: x.bars([['Ontario', 6750, m(6750)], ['Alberta', 525, m(525)], ['Manitoba', 0, m(0)]], `About what it costs for an estate of ${m(500000)}`),
        body: [
          ['Do I always need it?', 'No. Many banks pay out smaller sums without it. Joint accounts, and TFSAs or insurance with a named person, often do not need it.'],
          ['Quebec', 'A will made by a notary needs no probate.'],
        ],
        avoid: ['Putting a child on the title of your home only to save this tax. It can cost more in tax and trouble.', 'Paying for a costly plan to save a small fee.'],
        tools: ['percentage'], next: ['executor-duties', 'name-beneficiaries', 'wills-explained'],
      },
      {
        id: 'no-inheritance-tax', t: 'Is there an inheritance tax in Canada?', d: 'Not for you. But the estate pays.', find: 'inheritance tax canada inherit house cottage rrsp taxed at death deemed disposition gift money children',
        short: 'You pay no tax on money that you inherit. But the person’s last tax return can be large: their RRSP counts as income, and a cottage or shares are taxed as if they were sold that day.',
        fig: x.vs('Usually no tax', ['Money you inherit', 'The family’s main home', 'A TFSA, up to the day of death'], 'Taxed on the last return', ['RRSP or RRIF', 'A cottage or rental', 'Shares with a profit']),
        body: [
          ['Partner to partner', 'Most of it can pass to a husband, wife or common-law partner without tax at that time.'],
          ['Money from abroad', 'Usually not taxed here, but what it earns afterwards is.'],
          ['Gifts while alive', 'Cash is not taxed. A cottage or shares count as sold on that day.'],
        ],
        avoid: ['Spending the inheritance before the estate has paid its tax.', 'Calls about a “tax” that you must pay to receive an inheritance. It is a scam.'],
        tools: ['capital-gains'], next: ['executor-duties', 'tax-on-investments', 'sudden-money'],
      },
      {
        id: 'sudden-money', t: 'I got a large sum of money. What should I do?', d: 'First, nothing.', find: 'inheritance lottery windfall settlement what to do with 50000 100000 invest pay debt advice',
        short: 'Put it in a savings account and wait three months. Tell few people. Then clear costly debt, fill your emergency savings, use your TFSA, RRSP or FHSA room, and enjoy a small part.',
        fig: x.flow([['Park it', 'A safe savings account'], ['Clear debt', 'Highest rate first'], ['Safety', '3 to 6 months'], ['Future', 'TFSA, RRSP, mortgage']], 'A calm order'),
        body: [
          ['More than ' + m(100000) + '?', 'Spread it over more than one bank, so that all of it is [[/is-my-money-safe|protected]]. Pay a planner by the hour.'],
        ],
        avoid: ['Lending to everyone who asks.', 'An advisor who appears the same week.'],
        tools: ['lumpsum', 'loan'], next: ['which-goal-first', 'is-my-money-safe', 'financial-advisor'],
      },
    ],
  };
};
