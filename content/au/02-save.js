module.exports = (x) => {
  const m = x.inr, M = 'https://moneysmart.gov.au/';
  return {
    id: 'save', name: 'Saving and banks', text: 'Get a fair rate, and keep your money safe.',
    topics: [
      {
        id: 'best-savings-account', t: 'How do I get a better rate on my savings?', d: 'Watch out for the bonus rules.', find: 'high interest savings account bonus rate conditions best bank introductory rate compare ubank ing',
        short: 'The high rate you see is often a bonus rate. You get it only if you follow rules each month, such as paying in money or buying five things with your card. Miss one, and the rate can fall close to zero.',
        fig: x.vs('Bonus rate', ['For a few months, or with rules', 'The big number in the advert'], 'Base rate', ['What you get without the bonus', 'Often very low']),
        body: [
          ['Ask three questions', ['What must I do every month?', 'How long does the rate last?', 'What is the base rate?']],
          ['Then check once a year', 'Banks often give new customers more than old ones. Moving takes a few minutes online.'],
        ],
        avoid: ['Staying after an “introductory” rate ends.', 'Spending money only to get the bonus.'],
        tools: ['lumpsum', 'goal'], next: ['term-deposits', 'bank-fees', 'is-my-money-safe'], src: [['Moneysmart: Savings accounts', M + 'banking/savings-accounts']],
      },
      {
        id: 'term-deposits', t: 'Is a term deposit a good idea?', d: 'A fixed rate for a fixed time.', find: 'term deposit rates explained lock money break early penalty rollover maturity',
        short: 'You lock money away for a set time, and the rate cannot change. It suits money that you will need on a known date. If you may need it sooner, use a savings account.',
        fig: x.vs('Good for', ['A known date', 'People who want no surprises'], 'Not good for', ['Emergency money', 'Money for 10 years or more']),
        body: [
          ['Need it early?', 'Most banks want 31 days’ notice, and you lose some of the interest.'],
          ['When it ends', 'The bank may roll it into a new deposit at a poor rate. Put the end date in your phone, and compare again.'],
        ],
        avoid: ['Letting it renew without looking.', 'Offers with a much higher rate than all banks. Some are fake.'],
        tools: ['lumpsum'], next: ['best-savings-account', 'is-my-money-safe', 'tax-on-savings-interest'], src: [['Moneysmart: Term deposits', M + 'saving/term-deposits']],
      },
      {
        id: 'is-my-money-safe', t: 'Is my money safe if my bank fails?', d: 'The government covers each bank separately.', find: 'financial claims scheme bank guarantee 250000 deposit protection per person bank collapse',
        short: 'Yes, up to {{au-deposit-limit}} for each person at each bank. If a bank, building society or credit union fails, the government scheme pays you back.',
        fig: x.flow([['Your money', 'In an Australian bank'], ['Bank fails', 'It is very rare'], ['Government scheme', 'Up to {{au-deposit-limit}}']], 'How it works'),
        body: [
          ['Two brands can be one bank', 'Some banks own several brands with one licence. Then the limit covers all of them together. Search for “APRA list of authorised deposit-taking institutions” to check.'],
          ['Joint accounts', 'Half of the money counts for each person.'],
          ['What is not covered', 'Shares, crypto, most payment apps and managed funds.'],
        ],
        avoid: ['Thinking that an app is a bank. Look for the APRA licence.', 'Moving money because of a call about “bank trouble”. It is a scam.'],
        tools: [], next: ['best-savings-account', 'sudden-money', 'bank-call-scam'], src: [['APRA: Financial Claims Scheme', 'https://www.apra.gov.au/financial-claims-scheme-0']],
      },
      {
        id: 'bank-fees', t: 'How do I stop paying bank fees?', d: 'Many accounts cost nothing.', find: 'monthly account fee refund no fee account international transaction fee atm basic account concession switch bank',
        short: 'You should not pay just to have an account. Many banks have an everyday account with no monthly fee. If you have a concession card, ask for a “basic account” with no fees at all.',
        fig: x.bars([['Monthly fee', 60, m(60)], ['Two other bank ATMs a month', 72, m(72)], ['Four late payments', 60, m(60)]], 'What small fees can cost in a year (an example)'),
        body: [
          ['Ask for the money back', 'Say: “I have a concession card, and I paid fees on this account. Please refund them.” Banks have given a lot of this money back.'],
          ['How to change bank', ['Open the new account online.', 'Move your pay and direct debits.', 'Keep the old one open for two months, and then close it.']],
        ],
        avoid: ['Choosing the bank where you had a school account, only from habit.', 'Closing the old account too soon.'],
        tools: [], next: ['best-savings-account', 'direct-debits', 'complain-about-bank'], src: [['Moneysmart: Transaction accounts and debit cards', M + 'banking/transaction-accounts-and-debit-cards']],
      },
      {
        id: 'direct-debits', t: 'How do I stop a direct debit?', d: 'Your bank must do it if you ask.', find: 'cancel direct debit bank gym stop recurring card payment subscription payto authority dispute',
        short: 'Tell the company and your bank. For a direct debit from your account, the bank must cancel it when you ask. For a payment on your card, ask the company first, and dispute it if they go on.',
        fig: x.flow([['Company', 'Cancel in writing'], ['Bank', 'Stop the direct debit'], ['Check', 'Look at the next month'], ['Dispute', 'If they still take it']], 'What to do'),
        body: [
          ['Your contract may go on', 'Stopping the payment does not end a contract. If you owe money, talk to the company.'],
          ['The bank says no?', 'Say that the bank must accept your request under its code of practice. Then [[/complain-about-bank|complain]] for free.'],
        ],
        avoid: ['Only deleting an app. The payment often goes on.', 'Leaving the account empty. You may pay a fee each time.'],
        tools: [], next: ['cancel-subscriptions', 'bank-fees', 'chargeback'], src: [['Moneysmart: Direct debits', M + 'banking/direct-debits']],
      },
      {
        id: 'joint-accounts', t: 'Should we open a joint account?', d: 'Both of you can take out everything.', find: 'joint bank account couple risk separate shared money partner either to sign both freeze',
        short: 'It is easy for shared bills. But each person can usually take out all the money, and both of you owe any overdraft. Many couples keep one shared account and two of their own.',
        fig: x.split([['Shared bills', 60], ['Yours', 20], ['Theirs', 20]], 'One simple way to divide pay'),
        body: [
          ['You feel unsafe?', 'You can ask the bank to change the account so that both must agree, or to freeze it. Open one in your own name first. See [[/money-abuse|when a partner controls the money]].'],
          ['Tax', 'Each of you puts your share of the interest in your tax return, usually half.'],
        ],
        avoid: ['Paying your whole salary into it early in a relationship.', 'Adding a child or carer to your account only to help you. Ask the bank for an “authority to operate” instead.'],
        tools: ['budget'], next: ['couple-money', 'money-abuse', 'separation-money'], src: [['Moneysmart: Joint accounts', M + 'banking/joint-accounts']],
      },
      {
        id: 'tax-on-savings-interest', t: 'Do I pay tax on savings interest?', d: 'Yes, at the same rate as your pay.', find: 'tax bank interest term deposit declare tfn withholding ato children account',
        short: 'Yes. Interest is added to your other income. The tax office gets the number from your bank, so it is usually already in your tax return.',
        fig: x.flow([['Interest', m(1000)], ['Added to your pay', 'In the tax return'], ['Tax', 'About ' + m(300) + ' at the 30% rate'], ['You keep', 'About ' + m(700)]], 'If you earn ' + m(85000) + ' a year (without the Medicare levy)'),
        body: [
          ['Give the bank your TFN', 'If you do not, it may take tax at the highest rate.'],
          ['A lower-tax way', 'Money in an [[/offset-or-redraw|offset account]] saves home loan interest, and that saving is not taxed.'],
        ],
        avoid: ['Leaving out interest from a second bank.', 'Putting savings in a child’s name to save tax. The rates for children are high.'],
        tools: ['take-home'], next: ['how-tax-works', 'offset-or-redraw', 'best-savings-account'], src: [['ATO: Income you must declare', 'https://www.ato.gov.au/individuals-and-families/income-deductions-offsets-and-records/income-you-must-declare']],
      },
    ],
  };
};
