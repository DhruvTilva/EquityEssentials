module.exports = (x) => {
  const m = x.inr, grow = (r, n) => x.run('sip', { m: 100, r, n, step: 0 }), inf = (n) => x.run('inflation', { p: 100, inf: 3, n, r: 4 }).main;
  return {
    id: 'start', name: 'Start here', text: 'Everyday money: payday, a budget, savings and bank accounts.',
    topics: [
      {
        id: 'first-payday', t: 'First job: what should I do with my first pay?', d: 'A simple order for your money, so nothing important is missed.', find: 'new job wages salary graduate where to start order money first steps',
        short: 'Pay for your needs, keep a small cushion, stay in the workplace pension, and then clear costly debt. In that order, small amounts are enough.',
        fig: x.flow([['Cover needs', 'Rent, food, bills'], ['Save £500', 'For surprises'], ['Keep the pension', 'Your employer pays in too'], ['Clear costly debt', 'Cards and overdrafts'], ['Save 3 months of costs', 'Then invest more']], 'A good order for each pound'),
        body: [
          ['Your first week at work', ['Give your P45, or fill in the starter checklist, so the right tax is taken.', 'Check the tax code on your first payslip. It is often 1257L.', 'Ask what the employer pays into your pension if you pay in more.', 'Find out about paid holiday, sick pay and discounts.']],
          ['Make it automatic', 'Set up a standing order to savings for the day after payday. What you do not see, you do not spend.'],
        ],
        avoid: ['Leaving the pension to have a little more now. You lose your employer’s money.', 'Signing up for long contracts in the first month.', 'Ignoring an “emergency” tax code.'],
        tools: ['take-home', 'budget', 'pension'], next: ['tax-code', 'workplace-pension', 'make-a-budget'],
      },
      {
        id: 'make-a-budget', t: 'How do I make a budget that works?', d: 'Fifteen minutes with your bank app, once a month.', find: 'budget planner 50 30 20 spending plan save money track',
        short: 'Write down what comes in, take off the bills you must pay, and share the rest by week. A plan by week works better than one by month, because it warns you early.',
        fig: x.split([['Needs', 50], ['Wants', 30], ['Savings and debt', 20]], 'A common guide for take-home pay'),
        body: [
          ['Do it today', ['Open your bank app and add up last month: home, bills, food, travel, everything else.', 'Put yearly costs in too, such as car tax, MOT and Christmas. Divide them by 12.', 'Move bill money to a separate account on payday.', 'Divide what is left by the weeks until the next payday.']],
          ['The numbers do not fit?', 'Rent and bills can take far more than half, above all in big cities. Start with what you can change, then [[/what-benefits-can-i-get|check what help you can get]].'],
        ],
        avoid: ['Planning with your salary before tax.', 'Forgetting birthdays, travel and repairs.', 'Making it so strict that you give up in a week.'],
        tools: ['payday', 'budget', 'take-home'], next: ['emergency-savings', 'no-money-before-payday', 'cancel-subscriptions'], src: [['MoneyHelper: Budget planner', 'https://www.moneyhelper.org.uk/en/everyday-money/budgeting/budget-planner']],
      },
      {
        id: 'emergency-savings', t: 'How much should I have in emergency savings?', d: 'Start with £500, then aim for three months.', find: 'rainy day fund how much savings should i have easy access account',
        short: 'Aim for three months of the costs you cannot avoid. Start with £500, because that covers most surprises, such as a boiler or a car repair.',
        fig: x.bars([['First step', 500, '£500'], ['One month', 1500, '£1,500'], ['Three months', 4500, '£4,500']], `If you need ${m(1500)} a month`),
        body: [
          ['Where to keep it', 'In an easy-access savings account, not in shares and not in a fixed account. You must be able to take it out on the same day.'],
          ['Self-employed, or one income at home?', 'Aim for six months. Your income can stop without notice.'],
          ['On Universal Credit?', 'Look at [[/help-to-save|Help to Save]]. The government adds 50p for each £1 you save.'],
        ],
        avoid: ['Saving a lot at 4% while a card costs you 25%. Keep a small cushion and clear the card first.', 'Using it for a sale or a holiday.'],
        tools: ['emergency', 'goal', 'budget'], next: ['savings-accounts', 'priority-debts', 'help-to-save'],
      },
      {
        id: 'how-money-grows', t: 'What is compound interest?', d: 'Growth on your growth. Time does most of the work.', find: 'compounding interest on interest how savings grow start early',
        short: 'You earn a return on your money, and then a return on that return. In the first years you hardly notice it. After twenty years, it does more than you do.',
        fig: x.line(['It could become', 'What you put in'], [0, 10, 20, 30].map((n) => [n, n ? grow(6, n).main : 0, 1200 * n]), `${m(100)} a month at 6% a year`),
        body: [
          ['Why starting early wins', `${m(100)} a month for 30 years at 6% could become about ${m(grow(6, 30).main)}. For 20 years, it is about ${m(grow(6, 20).main)}. The first ten years make the big difference.`],
          ['It also works against you', 'On a credit card, interest grows on interest in the same way. That is why a small balance can last for years.'],
        ],
        avoid: ['Waiting until you earn more. Start with £25.', 'Believing a promised return. Shares go up and down.'],
        tools: ['sip', 'lumpsum'], next: ['start-investing', 'why-prices-rise', 'minimum-payment'],
      },
      {
        id: 'why-prices-rise', t: 'What does inflation do to my savings?', d: 'The number in the bank grows, but what it buys can shrink.', find: 'inflation cpi cost of living prices savings lose value real return',
        short: 'Inflation means that prices rise. If prices go up by 3% and your savings earn 1%, you can buy less each year, even though the balance is bigger.',
        fig: x.bars([['Today', 100, '£100'], ['In 10 years', inf(10), m(inf(10))], ['In 20 years', inf(20), m(inf(20))]], 'The same shopping, if prices rise 3% a year'),
        body: [
          ['What to do', ['Check the rate on your savings today. Old accounts often pay almost nothing.', 'Keep the money you need soon in a good savings account.', 'For money you will not touch for five years or more, think about [[/start-investing|investing]].']],
          ['Prices rise, but my pay does not', 'If your pay goes up by less than inflation, you have really had a pay cut. Use that number when you ask for a rise.'],
        ],
        avoid: ['Leaving large savings in a current account.', 'Putting your emergency money in shares to “beat inflation”.'],
        tools: ['pay-rise', 'inflation', 'lumpsum'], next: ['savings-accounts', 'start-investing', 'isa-explained'], src: [['Bank of England: Inflation', 'https://www.bankofengland.co.uk/explainers/what-is-inflation']],
      },
      {
        id: 'open-bank-account', t: 'How do I open a bank account in the UK?', d: 'What to bring, and what to do if a bank says no.', find: 'basic bank account no proof of address new to uk bad credit refused id open account',
        short: 'You need proof of who you are and where you live, and many banks do it all in an app. If you have bad credit, ask for a “basic bank account”. It has no monthly fee and no overdraft.',
        fig: x.flow([['Pick an account', 'App, branch or basic'], ['Show ID', 'Passport, licence or share code'], ['Show your address', 'Bill, tenancy or a letter'], ['Get your card', 'Often within a week']], 'How it works'),
        body: [
          ['No normal papers?', 'Ask what else the bank accepts. A letter from a benefits office, a college, a hostel or a prison can be enough.'],
          ['Refused?', 'Ask for the reason, and ask for a basic account by name. The big banks must offer one to people who cannot get a normal account.'],
        ],
        avoid: ['Letting someone else use your account to move money. It is a crime.', 'Paying a company to open an account for you.'],
        tools: ['budget'], next: ['switch-bank-account', 'overdraft-costs', 'new-to-the-uk'], src: [['MoneyHelper: Basic accounts', 'https://www.moneyhelper.org.uk/en/everyday-money/banking/basic-bank-accounts']],
      },
      {
        id: 'switch-bank-account', t: 'Can I switch bank and get paid for it?', d: 'Seven working days, and your bills move by themselves.', find: 'switching bonus current account switch service direct debits cass free cash',
        short: 'Yes. Use the Current Account Switch Service. Your new bank moves your payments and closes the old account in seven working days. Banks often give new customers £100 or more.',
        fig: x.flow([['Choose the new bank', 'Read the bonus rules'], ['Ask for a full switch', 'And pick a date'], ['It moves for you', 'Wages, direct debits, balance'], ['Old payments', 'Sent on for 3 years']], 'What happens'),
        body: [
          ['Before you switch', ['You usually need to pay in a set amount each month and move two direct debits.', 'Save your old statements. You may lose access to them.', 'Ask whether the new bank will match your overdraft.', 'Do not switch just before a mortgage application.']],
          ['Something went wrong?', 'Under the switch guarantee, the new bank must pay back any charges caused by a mistake.'],
        ],
        avoid: ['Staying with a poor account for the bonus alone.', 'Forgetting card payments, such as subscriptions. Only direct debits and standing orders move.'],
        tools: [], next: ['overdraft-costs', 'savings-accounts', 'credit-score'], src: [['Current Account Switch Service', 'https://www.currentaccountswitch.co.uk/']],
      },
      {
        id: 'overdraft-costs', t: 'Why is my overdraft so expensive, and how do I leave it?', d: 'Most overdrafts cost more than a credit card.', find: 'overdraft interest 39.9% arranged unarranged stuck in overdraft fee refund',
        short: `Many banks charge around 40% a year. If you owe ${m(1000)} all year, that is about ${m(400)}. Move the debt somewhere cheaper, or make the limit a little smaller each month.`,
        fig: x.bars([['Overdraft at 40%', 400, '£400'], ['Credit card at 24%', 240, '£240'], ['Personal loan at 9%', 90, '£90']], `About one year of interest on ${m(1000)}`),
        body: [
          ['Three ways out', ['Ask your bank to lower the limit by £50 every month.', 'Switch to a bank that offers a 0% overdraft for a time.', 'Use a 0% money transfer card, if your credit is good. There is a fee.']],
          ['You cannot leave it?', 'Tell the bank that you are struggling. It must help you, for example by stopping interest or agreeing a plan.'],
        ],
        avoid: ['Seeing the overdraft as your own money.', 'Letting payments bounce. Each one can hurt your credit record.'],
        tools: ['budget', 'loan'], next: ['balance-transfer', 'free-debt-help', 'no-money-before-payday'],
      },
      {
        id: 'is-my-money-safe', t: 'Is my money safe if my bank fails?', d: 'Yes, up to a limit for each bank.', find: ' fscs protection limit 120000 bank collapse joint account savings protected building society',
        short: 'Yes, up to {{uk-deposit-limit}} for each person at each bank or building society that the FSCS covers. A joint account is covered for twice that amount.',
        fig: x.bars([['One person', x.fact('uk-deposit-limit'), m(x.fact('uk-deposit-limit'))], ['Joint account, two people', x.fact('uk-deposit-limit') * 2, m(x.fact('uk-deposit-limit') * 2)]], 'Covered at one bank'),
        body: [
          ['Two names, one bank', 'Some brands share one licence, such as Halifax and Bank of Scotland. Then you have only one limit for both together. Use the free checker on fscs.org.uk.'],
          ['Sold a house?', 'Large amounts from a home sale, an inheritance or an insurance payout can have much higher cover for six months.'],
          ['Money apps', 'Some apps are e-money firms, not banks. They must keep your money separate, but the FSCS does not cover it in the same way. Look for “bank” and “FSCS protected”.'],
        ],
        avoid: ['Thinking that shares are covered if they fall. They are not.', 'Trusting a savings offer from an advert without checking the bank on the FCA register.'],
        tools: ['savings-tax'], next: ['savings-accounts', 'premium-bonds-worth-it', 'investment-scams'], src: [['FSCS: Check your money', 'https://www.fscs.org.uk/check/check-your-money-is-protected/']],
      },
      {
        id: 'no-money-before-payday', t: 'I have no money until payday. What can I do?', d: 'Safe choices for today, before you borrow.', find: 'skint broke no money for food emergency food bank help today before payday',
        short: 'For food, ask Citizens Advice, your council or a school for a food bank voucher today. For bills, call the company and ask for more time. Both are better than a payday loan.',
        fig: x.flow([['Food', 'Food bank or community pantry'], ['Bills', 'Call and ask for more days'], ['Cash help', 'Your council’s crisis fund'], ['Next month', 'Move bill dates after payday']], 'In this order'),
        body: [
          ['Free cash help', 'In England, your council runs the [[/crisis-fund|Crisis and Resilience Fund]]. Scotland has the Scottish Welfare Fund, Wales the Discretionary Assistance Fund, and Northern Ireland has Discretionary Support.'],
          ['On a prepayment meter?', 'Tell your supplier that you cannot top up. Ask for emergency credit or a fuel voucher.'],
          ['Is it every month?', 'Then it is not bad luck, but a gap between your income and your bills. A [[/free-debt-help|free debt adviser]] looks at both.'],
        ],
        avoid: ['Loans from someone who comes to your door or finds you on social media. See loan sharks.', 'Skipping rent to pay a credit card.'],
        tools: ['payday', 'budget'], next: ['crisis-fund', 'payday-loans-and-loan-sharks', 'cannot-pay-energy-bill'], src: [['Trussell: Find a food bank', 'https://www.trussell.org.uk/emergency-food/find-a-foodbank'], ['Turn2us: Grants', 'https://www.turn2us.org.uk/']],
      },
    ],
  };
};
