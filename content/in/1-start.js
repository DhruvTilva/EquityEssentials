// Start here: the basics that hardly ever change.
module.exports = (x) => ({
  id: 'start', name: 'Start here', text: 'The first steps, in the right order.',
  topics: [
    {
      id: 'first-salary', t: 'What to do with your first salary', d: 'A simple order for your first pay: spend, save, protect, then invest.', find: 'first job fresher pay start money plan',
      short: 'Pay your needs first, then move some money to savings on the same day you are paid. Build a small emergency fund and get health cover before you start investing.',
      fig: x.flow([['Needs', 'Rent, food, travel'], ['Safety', 'Emergency fund'], ['Protection', 'Health insurance'], ['Growth', 'A small SIP']], 'The order to follow'),
      body: [
        ['A simple first month', ['Write down what you must pay every month: rent, food, travel, phone and money for family.', 'Set up an automatic transfer to a separate savings account for the day after payday. Even 10% is a good start.', 'Check your payslip. See how much goes to PF and tax, so the amount in your bank does not surprise you.', 'Keep the rest for enjoying yourself, without guilt.']],
        ['An example', `Say you take home ${x.inr(35000)}. You could keep ${x.inr(17500)} for needs, ${x.inr(10500)} for fun and family, and ${x.inr(7000)} for savings. If you later invest ${x.inr(3000)} of that every month for 10 years and it grows 12% a year, it could become about ${x.inr(x.run('sip', { m: 3000, n: 10, r: 12 }).main)}. The growth is not guaranteed.`],
        ['Do you need life insurance now?', 'Usually only if someone depends on your income, such as parents, a partner or children, or if someone shares a loan with you. Health insurance matters for everyone.'],
      ],
      avoid: ['Buying an insurance policy because a relative or bank employee pushed you.', 'Taking a phone or bike loan before you have any savings.', 'Spending first and hoping something is left to save.'],
      tools: ['pay-rise', 'salary', 'sip'], next: ['monthly-budget', 'emergency-fund', 'term-insurance'],
    },
    {
      id: 'monthly-budget', t: 'How to make a monthly budget', d: 'Split your pay into needs, wants and savings in ten minutes.', find: '50 30 20 rule spending expenses save money',
      short: 'Split your take-home pay into three parts: needs, wants and savings. A common starting point is 50%, 30% and 20%, and you can change it to fit your life.',
      fig: x.split([['Needs', 50], ['Wants', 30], ['Savings', 20]], 'The 50-30-20 split'),
      body: [
        ['What goes where', ['<b>Needs:</b> rent, groceries, school fees, medicines, travel to work and loan EMIs.', '<b>Wants:</b> eating out, shopping, trips and subscriptions.', '<b>Savings:</b> emergency fund, investments and paying extra on loans.']],
        ['An example', `If ${x.inr(50000)} reaches your bank each month, the split gives ${x.inr(25000)} for needs, ${x.inr(15000)} for wants and ${x.inr(10000)} for savings.`],
        ['What if needs take more than half?', 'That is normal in a big city or when you support a family. Start by saving 5%. Each time your pay rises, add half of the rise to savings before you get used to spending it.'],
        ['How to stick to it', ['Keep savings in a different account from the one you spend from.', 'Look at your bank statement once a month, not every day.', 'Set aside money each month for yearly costs such as insurance and festivals.']],
      ],
      avoid: ['Making a budget so strict that you stop after two weeks.', 'Forgetting costs that come once a year.', 'Counting money you put on a credit card as money you have.'],
      tools: ['payday', 'budget', 'percentage', 'emergency'], next: ['emergency-fund', 'first-salary', 'credit-card-minimum-due'],
    },
    {
      id: 'emergency-fund', t: 'What is an emergency fund?', d: 'How much to keep aside, where to keep it, and when to use it.', find: 'rainy day savings job loss six months expenses',
      short: 'It is money kept aside only for sudden trouble, such as losing a job or a hospital bill. Aim for three to six months of your basic expenses.',
      fig: x.bars([['3 months', 90000], ['6 months', 180000], ['12 months', 360000]].map(([a, b]) => [a, b, x.inr(b)]), `If your basic expenses are ${x.inr(30000)} a month`),
      body: [
        ['How much do you need?', ['<b>3 months:</b> steady job, and someone else at home also earns.', '<b>6 months:</b> you are the only earner, or you have loans.', '<b>9 to 12 months:</b> your income goes up and down, as in business or freelance work.']],
        ['Where to keep it', 'You should be able to get it within a day, and its value should not fall. A savings account and a fixed deposit that you can break early both work. Shares and equity funds do not, because they can be down exactly when you need the money.'],
        ['Is money in a bank safe?', `Bank deposits are insured up to {{in-insured}} for each person in each bank, including interest. If you have more than that, you can spread it across banks.`],
      ],
      avoid: ['Investing your emergency money to earn a little more.', 'Using a credit card or loan app as your emergency plan.', 'Waiting for the full amount before you start. One month is already a big help.'],
      tools: ['emergency', 'fd', 'rd'], next: ['monthly-budget', 'health-insurance', 'where-to-keep-money'], src: [['DICGC, deposit insurance', 'https://www.dicgc.org.in/']],
    },
    {
      id: 'inflation', t: 'What is inflation, and why does it matter?', d: 'Why the same money buys less every year, shown with real numbers.', find: 'mehngai prices rise cost of living real return',
      short: 'Inflation means prices rise over time, so the same money buys less. Money that earns less than inflation loses value, even when the number in your account goes up.',
      fig: x.bars([0, 10, 20].map((n) => { const v = n ? x.run('inflation', { p: 1000, inf: 6, n }).main : 1000; return [n ? `In ${n} years` : 'Today', v, x.inr(v)]; }), `The cost of groceries that are ${x.inr(1000)} today, at 6% a year`),
      body: [
        ['An example', `At 6% inflation, ${x.inr(100000)} kept as cash for 20 years will buy only what about ${x.inr(x.run('inflation', { p: 100000, inf: 6, n: 20 }).rows['Buying power of today’s amount, if kept as cash'])} buys today. You still have the same notes, but they buy less than a third as much.`],
        ['How to use this', ['For every goal, plan for the future price, not today’s price.', 'Compare any return with inflation. If a deposit pays 7% and prices rise 6%, you are really ahead by about 1%, before tax.', 'Keep short-term money safe, and let long-term money grow faster than prices.']],
        ['Does everything rise at the same speed?', 'No. Medical bills and education often rise faster than the general rate, so use a higher rate when you plan for them.'],
      ],
      avoid: ['Keeping all long-term savings in cash or a basic savings account.', 'Planning retirement with today’s expenses.'],
      tools: ['pay-rise', 'inflation', 'goal'], next: ['compounding', 'where-to-keep-money', 'what-is-sip'],
    },
    {
      id: 'compounding', t: 'How compounding works', d: 'How your money earns, and then the earnings earn too.', find: 'compound interest chakravriddhi byaj power of compounding rule of 72 double',
      short: 'Compounding means you earn a return on your money, and then on the earlier returns too. Time matters more than the amount, so starting early helps the most.',
      fig: x.line(['Compounding', 'Simple interest'], [0, 5, 10, 15, 20, 25, 30].map((n) => [n, n ? x.run('lumpsum', { p: 100000, r: 10, n }).main : 100000, 100000 * (1 + 0.1 * n)]), `${x.inr(100000)} at 10% a year`),
      body: [
        ['An example', `${x.inr(100000)} at 10% a year becomes about ${x.inr(x.run('lumpsum', { p: 100000, r: 10, n: 10 }).main)} in 10 years, ${x.inr(x.run('lumpsum', { p: 100000, r: 10, n: 20 }).main)} in 20 years and ${x.inr(x.run('lumpsum', { p: 100000, r: 10, n: 30 }).main)} in 30 years. The last 10 years add more than the first 20 years together.`],
        ['A quick trick: the rule of 72', 'Divide 72 by the yearly rate to see roughly how many years it takes to double your money. At 8%, that is about 9 years. At 12%, it is about 6 years.'],
        ['It works against you too', 'Loans and credit cards also compound. Unpaid card interest is added to your bill, and next month you pay interest on that as well.'],
      ],
      avoid: ['Waiting for a bigger salary before you start.', 'Taking the money out every time it grows a little.', 'Believing anyone who promises a fixed high return.'],
      tools: ['lumpsum', 'delay', 'simple-interest'], next: ['what-is-sip', 'inflation', 'credit-card-minimum-due'],
    },
    {
      id: 'where-to-keep-money', t: 'Where should I keep my money?', d: 'Match your money to the time you have: days, a few years, or many years.', find: 'best investment safe short term long term savings fd or mutual fund',
      short: 'Choose by when you need the money, not by the highest return. The sooner you need it, the safer it should be.',
      fig: x.flow([['Any day', 'Savings account'], ['1 to 3 years', 'Fixed or recurring deposit'], ['3 to 7 years', 'A mix of deposits and funds'], ['7 years or more', 'Mostly equity funds, PF, PPF']], 'Time you have, and what usually fits'),
      body: [
        ['Why time matters', 'Shares and equity funds can fall a lot in one bad year, but over a long time there are more good years to make up for it. If your daughter’s fees are due next year, you cannot wait for a recovery.'],
        ['Three questions to ask first', ['When will I need this money?', 'What happens if it is worth 30% less on that day?', 'Can I take it out early, and what does that cost?']],
        ['Good to know', 'PPF, NPS and tax-saving funds lock your money for years. That can help you save, but check the lock-in before you put money there.'],
      ],
      avoid: ['Putting next year’s money in shares.', 'Keeping money for 20 years away in a savings account.', 'Choosing only because it saves tax.'],
      tools: ['fd-or-fund', 'fd', 'ppf'], next: ['spread-your-money', 'mutual-fund', 'emergency-fund'],
    },
    {
      id: 'repay-or-invest', t: 'Pay off a loan or invest first?', d: 'Compare the two rates, and the answer is usually clear.', find: 'prepay home loan or sip debt first',
      short: 'Paying off a loan is like earning its interest rate, with no risk. Clear expensive loans first, and invest alongside cheap ones.',
      fig: x.bars([['Credit card', 42, '42% a year'], ['Personal loan', 14, '14% a year'], ['Home loan', 8.5, '8.5% a year']], 'What paying off each one can save you (example rates)'),
      body: [
        ['A simple order', ['Keep one month of expenses aside first.', 'Pay off credit cards and loan apps completely.', 'Keep your PF going, because your employer adds money too.', 'Then clear personal loans.', 'With a home loan, many people do both: pay a little extra and invest a little.']],
        ['An example', `On a home loan of ${x.inr(3000000)} at 8.5% for 20 years, paying ${x.inr(5000)} extra every month saves about ${x.inr(x.run('prepay', { p: 3000000, r: 8.5, n: 20, extra: 5000 }).main)} in interest and ends the loan ${x.run('prepay', { p: 3000000, r: 8.5, n: 20, extra: 5000 }).rows['Sooner by']} early.`],
        ['When investing can win', 'If the loan is cheap and you have many years, equity funds may earn more than the loan costs. But that return is a hope, and the loan interest is certain.'],
      ],
      avoid: ['Investing while a credit card bill is unpaid.', 'Using your whole emergency fund to close a loan.', 'Forgetting to check for early payment charges on a fixed-rate loan.'],
      tools: ['pay-or-invest', 'prepay', 'emi'], next: ['prepay-loan', 'credit-card-minimum-due', 'what-is-emi'],
    },
  ],
});
