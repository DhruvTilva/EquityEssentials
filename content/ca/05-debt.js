module.exports = (x) => {
  const m = x.inr, F = 'https://www.canada.ca/en/financial-consumer-agency/services/', O = 'https://ised-isde.canada.ca/site/office-superintendent-bankruptcy/en';
  return {
    id: 'debt', name: 'Debt', text: 'Clear it, make it smaller, or get real help.',
    topics: [
      {
        id: 'pay-off-credit-cards', t: 'I have several debts. Which should I pay first?', d: 'The highest rate, or the smallest one.', find: 'snowball avalanche pay off credit card debt which first plan canada',
        short: 'Pay the minimum on all of them, and put every extra dollar on the one with the highest interest. If you need a quick win to keep going, start with the smallest. Both work.',
        fig: x.vs('Highest rate first', ['Costs the least', 'Best with one costly card'], 'Smallest first', ['Quick wins', 'Best if you often give up']),
        body: [
          ['When one is gone', 'Add its payment to the next one. That is why it goes faster and faster.'],
          ['Find extra money', 'A tax refund, a cheaper phone plan or selling things you do not use can end a debt months earlier.'],
        ],
        avoid: ['Closing the card the day it is paid. Keep a free one for your score.', 'Paying everyone a bit extra, and nobody enough.'],
        tools: ['debt-order', 'card', 'loan'], next: ['balance-transfer', 'help-with-debt', 'which-goal-first'], src: [['FCAC: Paying off debt', F + 'debt.html']],
      },
      {
        id: 'help-with-debt', t: 'I cannot pay my debts. Who can really help?', d: 'Two kinds of helpers. The rest are sellers.', find: 'debt help canada credit counselling non profit licensed insolvency trustee free consultation overwhelmed',
        short: 'Talk to a non-profit credit counsellor or a Licensed Insolvency Trustee. The first talk is free with both. Only a trustee can file a consumer proposal or a bankruptcy.',
        fig: x.scale([['A bit tight', 'Budget, lower rate', 'You alone'], ['Cannot catch up', 'Credit counsellor', 'One payment'], ['Cannot pay it all', 'Insolvency trustee', 'Pay a part']], 'What fits your situation'),
        body: [
          ['Signs that you need help', ['You pay one card with another.', 'You only pay the minimum.', 'You are afraid to open letters or answer the phone.']],
          ['Take with you', 'A list of all debts, your last pay stubs, and what you own. That is enough.'],
        ],
        avoid: ['Adverts for a “government debt program”. There is no such secret program.', 'Paying a “debt consultant” to send you to a trustee. That is free.'],
        tools: ['budget', 'card'], next: ['consumer-proposal', 'debt-consolidation', 'debt-relief-ads'], src: [['Find a Licensed Insolvency Trustee', O], ['FCAC: Getting help from a credit counsellor', F + 'debt/debt-help.html']],
      },
      {
        id: 'consumer-proposal', t: 'What is a consumer proposal?', d: 'Pay a part, and the rest is forgiven.', find: 'consumer proposal pros cons how much pay 250000 five years credit r7 trustee keep house car',
        short: 'It is a legal deal: you pay a part of what you owe over up to five years, with no interest, and you keep your home and car. A trustee files it. Collection calls and most wage deductions stop.',
        fig: x.bars([['You owe', 40000, m(40000)], ['You might pay', 14000, m(14000)]], 'An example. Every case is different'),
        body: [
          ['Who can use it?', 'You owe up to {{ca-proposal}}, without the mortgage on your home, and have some income.'],
          ['What does it do to my credit?', 'It shows for three years after you finish, or six years after you sign, whichever comes first.'],
          ['What does it not cover?', 'Secured loans such as your mortgage and car, child support, court fines, and student loans if you left school less than seven years ago.'],
        ],
        avoid: ['Missing three payments. The deal ends.', 'Choosing it before you know if a simple payment plan would do.'],
        tools: ['loan', 'budget'], next: ['bankruptcy', 'help-with-debt', 'debt-relief-ads'], src: [['Superintendent of Bankruptcy', O]],
      },
      {
        id: 'bankruptcy', t: 'What happens if I go bankrupt?', d: 'Shorter than most people think, but serious.', find: 'bankruptcy canada first time nine months lose house car surplus income discharge credit seven years',
        short: 'Most debts end. A first bankruptcy often takes nine months, or 21 if you earn more. You may lose some things you own, but each province protects basics such as clothes, tools and often a car.',
        fig: x.flow([['See a trustee', 'Free first talk'], ['File', 'Calls and most deductions stop'], ['Your duties', 'Reports, two courses'], ['Discharge', 'After 9 or 21 months']], 'A first bankruptcy'),
        body: [
          ['What stays?', 'Child support, fines, debts from fraud, and student loans under seven years old.'],
          ['On your credit', 'It usually shows for six to seven years after the discharge.'],
          ['Tax refunds', 'You usually lose the refund for that year.'],
        ],
        avoid: ['Giving things away or paying back family just before. The trustee can undo it.', 'Emptying your RRSP to pay debts first. Older RRSP money is often protected.'],
        tools: ['budget'], next: ['consumer-proposal', 'help-with-debt', 'build-credit'], src: [['Superintendent of Bankruptcy', O]],
      },
      {
        id: 'debt-consolidation', t: 'Should I put all my debts in one loan?', d: 'Good only if the rate is lower and the cards rest.', find: 'debt consolidation loan canada one payment home equity heloc second mortgage worth it',
        short: 'It helps when the new rate is much lower and you stop using the cards. Compare the total you will pay, not only the monthly payment.',
        fig: x.vs('It works if', ['The rate is lower', 'There is an end date', 'You do not use the cards'], 'It fails if', ['You only pay longer', 'The cards fill up again', 'You risk your home']),
        body: [
          ['Three ways', ['A loan from a bank or credit union.', 'A plan from a non-profit counsellor. You often pay less interest, and the cards are closed.', 'Borrowing against your home. It is cheap, but you can lose the home.']],
        ],
        avoid: ['Turning card debt into mortgage debt for 25 years.', 'High-rate “consolidation” lenders that find you.'],
        tools: ['debt-order', 'loan', 'card'], next: ['personal-loan', 'help-with-debt', 'heloc-explained'],
      },
      {
        id: 'debt-collectors', t: 'A debt collector is calling. What are my rights?', d: 'They have rules, and you can ask for proof.', find: 'collection agency calls rights harassment written only stop calling ontario work phone statute limitations',
        short: 'Stay calm and ask for the details in writing: who you owe, how much, and since when. They may not threaten you, call at night, or talk to your boss or family about the debt.',
        fig: x.flow([['Do not pay yet', 'Ask for a letter'], ['Check it', 'Is it yours? How old?'], ['Agree', 'A sum you can keep'], ['In writing', 'Then pay']], 'What to do'),
        body: [
          ['Tell them how to reach you', 'In many provinces, you can write that they may only contact you by mail. In others, through a lawyer.'],
          ['They break the rules?', 'Write down dates and times, and complain to the consumer office of your province.'],
          ['Is it an old debt?', 'Read [[/old-debt|this first]], before you pay or promise anything.'],
        ],
        avoid: ['Giving them your bank login or a post-dated cheque.', 'Thinking that you can go to prison for a card debt. You cannot.'],
        tools: [], next: ['old-debt', 'wages-taken', 'help-with-debt'], src: [['FCAC: Dealing with a debt collector', F + 'debt/collection-agency.html']],
      },
      {
        id: 'old-debt', t: 'Do I still have to pay a very old debt?', d: 'After some years, a court may not help them.', find: 'statute limitations debt canada 2 years ontario bc alberta quebec 3 years 6 years old collection',
        short: 'You still owe it, but after a time they usually cannot win in court: two years in Ontario, BC and Alberta, three in Quebec, and up to six in other places. A payment or a written promise can start the clock again.',
        fig: x.scale([['2 years', 'Ontario, BC, Alberta and others', 'Since your last payment'], ['3 years', 'Quebec', ''], ['Up to 6 years', 'Some other provinces', '']], 'About how long they can sue you'),
        body: [
          ['Two different clocks', 'The time for court is one. Your credit report is the other: most bad marks go away after {{ca-report-years}} years.'],
          ['It is different for the government', 'Tax debts and student loans can be collected for much longer. The CRA often has ten years.'],
          ['You get court papers?', 'Always answer, even if the debt is old. You must tell the court that it is too late.'],
        ],
        avoid: ['Paying “just $20 to show good will”. It can restart the clock.', 'Ignoring a court paper.'],
        tools: [], next: ['debt-collectors', 'wages-taken', 'credit-report-mistake'],
      },
      {
        id: 'wages-taken', t: 'Can they take money from my pay or account?', d: 'Most need a court first. The CRA does not.', find: 'wage garnishment canada percent ontario 20% bank account frozen cra requirement to pay stop',
        short: 'A card company or lender must first win in court. Then only a part of your pay can be taken, often about 20% to 30%. The CRA and family support offices can do it without a court.',
        fig: x.vs('Needs a court', ['Credit cards', 'Loans', 'Old bills'], 'No court needed', ['Income tax', 'Child support', 'Benefits you were overpaid']),
        body: [
          ['How to stop it', ['Call and agree on a payment you can keep.', 'Ask the court to lower it if you cannot pay rent and food.', 'A [[/consumer-proposal|proposal]] or bankruptcy stops most of them at once.']],
          ['Your bank took the money itself?', 'If your card and account are at the same bank, it may take what you owe. Move your pay to another bank.'],
        ],
        avoid: ['Leaving your job because of it. They may not fire you for one garnishment in many provinces.', 'Ignoring the CRA. It moves fast.'],
        tools: ['take-home', 'budget'], next: ['cannot-pay-cra', 'consumer-proposal', 'debt-collectors'],
      },
    ],
  };
};
