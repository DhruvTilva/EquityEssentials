module.exports = (x) => {
  const m = x.inr, G = 'https://www.canada.ca/en/', F = G + 'financial-consumer-agency/';
  return {
    id: 'start', name: 'Start here', text: 'The first steps, when money feels like too much.',
    topics: [
      {
        id: 'where-to-start', t: 'Where do I start with my money?', d: 'Five steps, one after the other.', find: 'begin personal finance order of steps what to do first debt saving tfsa rrsp',
        short: 'Pay the bills that keep you safe, put a little aside, take your employer’s pension money, clear costly debt, and then save for later. You do not need to do it all at once.',
        fig: x.flow([['Safe', 'Rent, food, power'], ['Small cushion', 'The first ' + m(500)], ['Free money', 'Employer match'], ['Costly debt', 'Cards first'], ['Later', 'TFSA, RRSP, FHSA']], 'In this order'),
        body: [
          ['Do this today', ['Look at your last month in your bank app.', 'Stop one payment that you do not need.', 'Set up a small transfer for the day after payday.']],
          ['File your tax return, even with no income', 'It is how you get the grocery benefit, child benefit and other payments. Many people miss money because they do not file.'],
        ],
        avoid: ['Waiting until you earn more.', 'Investing while you pay 21% on a card.'],
        tools: ['budget', 'card'], next: ['make-a-budget', 'emergency-savings', 'missing-benefits'], src: [['FCAC: Your financial toolkit', F + 'services/financial-toolkit.html']],
      },
      {
        id: 'make-a-budget', t: 'How do I make a budget that works?', d: 'Three groups are enough.', find: 'budget planner 50 30 20 monthly spending track money couples',
        short: 'Start with your take-home pay for one month. Take off rent, food, heat and transport first, then debt and savings. What is left is yours to spend. A common starting point is 50% needs, 30% wants and 20% savings and debt.',
        fig: x.split([['Needs', 50], ['Wants', 30], ['Savings and debt', 20]], 'A starting point, not a rule'),
        body: [
          ['Paid every two weeks?', 'You get 26 pays a year, not 24. Plan each month with two pays. The two extra pays can clear a debt or fill your savings.'],
          ['Costs that surprise people in Canada', ['Winter tires, boots and higher heating bills from November to March.', 'Car and home insurance, often paid once a year.', 'Tax at the till: the price on the shelf usually leaves out GST, HST or PST.', 'A tax bill in April if you have a second job or work for yourself.']],
          ['Make it easy', ['Use one account for bills and another for spending.', 'Divide each yearly cost by 12 and move that much every month.', 'Look at the plan for ten minutes each payday.']],
          ['Rent takes more than half?', 'That is common in Toronto and Vancouver. Cut the other groups, and check [[/missing-benefits|what help you can get]].'],
        ],
        avoid: ['Forgetting costs that come once a year.', 'Making it so strict that you stop after a week.'],
        tools: ['payday', 'budget', 'take-home'], next: ['save-each-month', 'cut-grocery-bill', 'emergency-savings'], src: [['FCAC: Budget Planner', 'https://itools-ioutils.fcac-acfc.gc.ca/BP-PB/budget-planner']],
      },
      {
        id: 'emergency-savings', t: 'How much should I have in emergency savings?', d: 'Start with one month, then grow it.', find: 'emergency fund how many months where to keep savings account rainy day',
        short: 'Three to six months of basic costs is a good goal. Start with ' + m(500) + ', then one month. Keep it in a savings account that you can reach in a day.',
        fig: x.scale([[m(500), 'A small repair', 'Start here'], ['1 month', 'A late paycheque', 'Good'], ['3 to 6 months', 'A lost job', 'Goal']], 'What it protects you from'),
        body: [
          ['Where to keep it', 'A high-interest savings account, inside a [[/what-is-tfsa|TFSA]] if you have room. Then you pay no tax on the interest.'],
          ['Need more?', 'If you work for yourself or have one income in the family, aim for six months.'],
        ],
        avoid: ['Putting it in shares or a locked GIC.', 'Using a credit card as your only plan.'],
        tools: ['emergency', 'goal', 'budget'], next: ['high-interest-savings', 'what-is-tfsa', 'no-money-before-payday'],
      },
      {
        id: 'save-each-month', t: 'How can I save when nothing is left?', d: 'Move the money before you see it.', find: 'save money low income automatic savings tips small amount round up',
        short: 'Send a small amount to savings on payday, before you spend. Even ' + m(25) + ' every two weeks is ' + m(650) + ' in a year. Raise it when a debt ends or your pay goes up.',
        fig: x.bars([[m(25) + ' every 2 weeks', 650, m(650)], [m(50) + ' every 2 weeks', 1300, m(1300)], [m(100) + ' every 2 weeks', 2600, m(2600)]], 'What you put aside in one year'),
        body: [
          ['Where can it come from?', ['[[/cheaper-phone-internet|A cheaper phone plan]].', 'A bank account without a monthly fee.', 'Car and home insurance: ask for a new price every year.', 'Your tax refund.']],
        ],
        avoid: ['Saving only what is left at the end of the month.', 'Keeping savings in the account you spend from.'],
        tools: ['sip', 'goal'], next: ['emergency-savings', 'low-cost-bank-account', 'cheaper-phone-internet'],
      },
      {
        id: 'no-money-before-payday', t: 'I have no money until payday. What can I do?', d: 'Free help first, loans last.', find: 'broke need money today food bank emergency help rent 211 social assistance payday',
        short: 'Call or text 211. It is free, and they know the food banks, rent banks and emergency money near you. Then ask your landlord and power company for more time, before you miss a payment.',
        fig: x.flow([['211', 'Food, rent bank, shelter'], ['Call the companies', 'Ask for a later date'], ['Province', 'Emergency assistance'], ['Credit union', 'If you must borrow']], 'Who to ask, in order'),
        body: [
          ['Money that may be waiting', ['Tax returns that you did not file.', 'Old cheques from the CRA. Look in your CRA account for “uncashed cheques”.', 'An advance from your employer.']],
          ['Social assistance', 'Each province has its own name for it, such as Ontario Works. Most also have emergency help that is decided quickly.'],
        ],
        avoid: ['A payday loan. It can cost more than 300% a year.', 'Paying the card before rent and food.'],
        tools: ['payday', 'budget'], next: ['payday-loans', 'cannot-pay-power-bill', 'missing-benefits'], src: [['211 Canada', 'https://211.ca/']],
      },
      {
        id: 'open-bank-account', t: 'Can a bank refuse to open an account for me?', d: 'You have a legal right to one.', find: 'open bank account no job bad credit id newcomer right to bank account refused chequing',
        short: 'Usually not. With the right ID, you can open an account even with no job, no money to put in, or a past bankruptcy. The bank must tell you in writing if it says no.',
        fig: x.vs('You need', ['One or two pieces of ID', 'To go to a branch, or use an app'], 'You do not need', ['A job', 'Money for a deposit', 'Good credit']),
        body: [
          ['Which ID works?', 'A driver’s licence, passport, health card (not in every province) or permanent resident card. A Social Insurance Number card or a birth certificate can be the second one.'],
          ['They said no?', 'Ask for the letter with the reason, and then complain. See [[/complain-about-bank|how to complain]].'],
        ],
        avoid: ['Opening the first account that they offer. Ask for the low-cost one.', 'Giving anyone else your card or PIN.'],
        tools: [], next: ['low-cost-bank-account', 'nsf-overdraft', 'new-to-canada'], src: [['FCAC: Opening a bank account', F + 'services/banking/opening-bank-account.html']],
      },
      {
        id: 'low-cost-bank-account', t: 'How do I stop paying bank fees?', d: 'Some accounts cost nothing.', find: 'free chequing account no fee bank monthly fee low cost account $4 student senior',
        short: 'Online banks often have no monthly fee. Big banks must offer an account for {{ca-basic-account}} a month or less, but you usually have to ask. Many young people, students and older people with low income pay nothing.',
        fig: x.bars([['Usual account', 204, '$17 × 12 = $204'], ['Low-cost account', 48, '$4 × 12 = $48'], ['No-fee account', 0, '$0']], 'What a year can cost'),
        body: [
          ['Change without stress', ['Open the new account first.', 'Move your pay and automatic payments.', 'Keep the old one for two months with a little money in it.', 'Then close it, and ask for it in writing.']],
        ],
        avoid: ['Keeping ' + m(4000) + ' in the account only to save the fee. That money could earn interest.', 'Using machines of other banks.'],
        tools: ['budget'], next: ['nsf-overdraft', 'high-interest-savings', 'open-bank-account'], src: [['FCAC: Account comparison tool', 'https://itools-ioutils.fcac-acfc.gc.ca/act-ocb/account-compte-eng.aspx'], ['FCAC: Low-cost accounts', F + 'services/banking/bank-accounts/low-cost-no-cost.html']],
      },
      {
        id: 'nsf-overdraft', t: 'What is an NSF fee, and how do I avoid it?', d: 'Banks may now charge much less than before.', find: 'nsf fee non sufficient funds bounced payment overdraft protection $10 cap $48',
        short: 'It is a fee when a payment comes and your account is empty. Since March 2026, banks may charge {{ca-nsf}} at most for a personal account, and only once in two business days.',
        fig: x.vs('NSF', ['The payment fails', 'The bank charges a fee', 'The company may charge one too'], 'Overdraft', ['The payment goes through', 'You borrow from the bank', 'Interest is often about 21%']),
        body: [
          ['Stop it before it happens', ['Turn on low-balance alerts. Banks must offer them.', 'Move bill dates to just after payday.', 'Keep a small cushion in the account.']],
          ['Already charged?', 'Call and ask politely for the fee back. The first time, they often agree.'],
        ],
        avoid: ['Living in overdraft every month.', 'Letting a payday lender try your account again and again.'],
        tools: ['budget'], next: ['low-cost-bank-account', 'payday-loans', 'no-money-before-payday'], src: [['FCAC: New rules for NSF fees', G + 'financial-consumer-agency/news/2026/03/new-nsf-fee-regulations-bring-down-cost-of-banking-for-canadians.html']],
      },
      {
        id: 'first-job-money', t: 'First job: what should I do with my first pay?', d: 'Five small choices that help for years.', find: 'first paycheque td1 form tax teenager young worker sin start saving',
        short: 'Fill in the TD1 form, join the pension at work if there is one, open a no-fee account and a savings account, and file a tax return in spring. You may get tax back.',
        fig: x.flow([['TD1', 'So that the right tax is taken'], ['Pension', 'Say yes to the match'], ['Save 10%', 'On payday'], ['Tax return', 'By April 30']], 'In your first months'),
        body: [
          ['Why file when you earn little?', 'You can get back tax that was taken, build RRSP room, and get the grocery benefit after you turn 19.'],
          ['Two jobs?', 'Tell the second employer on the TD1 that you have another job. If not, you may owe tax in April.'],
        ],
        avoid: ['Buying a car that eats half your pay.', 'Sending your SIN by email before you are hired.'],
        tools: ['take-home', 'budget'], next: ['read-pay-stub', 'do-i-need-to-file', 'what-is-tfsa'], src: [['CRA: TD1 forms', G + 'revenue-agency/services/forms-publications/td1-personal-tax-credits-returns.html']],
      },
      {
        id: 'which-goal-first', t: 'Pay debt or save: which comes first?', d: 'Look at the interest rate.', find: 'pay off debt or invest tfsa rrsp mortgage prepayment which first extra money',
        short: 'Put a small cushion aside, take any employer match, and then clear debt above about 8%. Low-interest debt, such as many mortgages, can go on while you save.',
        fig: x.scale([['Over 15%', 'Cards, payday loans', 'Pay now'], ['About 5% to 8%', 'Car loan, line of credit', 'Your choice'], ['Under 5%', 'Many mortgages', 'Save as well']], 'What the interest rate tells you'),
        body: [
          ['Why?', `A card at 21% on ${m(3000)} costs about ${m(630)} a year in interest. No safe investment pays that.`],
          ['And the match?', 'If your employer adds a dollar for each dollar of yours, it is worth more than any debt payment. Take it.'],
        ],
        avoid: ['Emptying your savings to the last dollar.', 'Investing with borrowed money.'],
        tools: ['card', 'loan', 'cagr'], next: ['pay-off-credit-cards', 'tfsa-or-rrsp-first', 'workplace-pension'],
      },
    ],
  };
};
