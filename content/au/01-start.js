module.exports = (x) => {
  const m = x.inr, M = 'https://moneysmart.gov.au/', grow = (n) => x.run('sip', { m: 200, r: 7, n, step: 0 }).main;
  return {
    id: 'start', name: 'Start here', text: 'The first steps, when money feels like too much.',
    topics: [
      {
        id: 'where-to-start', t: 'Where do I start with my money?', d: 'Five steps, one after the other.', find: 'begin personal finance order of steps what to do first beginner',
        short: 'Pay for the things that keep you safe, put a little aside, clear costly debt, check your super, and only then invest. You do not have to do it all this month.',
        fig: x.flow([['Safe', 'Rent, food, power'], ['Small cushion', 'The first ' + m(1000)], ['Costly debt', 'Cards first'], ['Super', 'One account, right pay'], ['Later', 'Home and investing']], 'In this order'),
        body: [
          ['Do this today', ['Look at last month in your bank app.', 'Stop one payment that you do not need.', 'Set up a small transfer for the day after payday.']],
          ['Do this in the next month', ['Open myGov and link the ATO. You can then see all your super accounts in one place.', 'Check that your employer pays your super.', 'Ask your bank and your power company if you are on their best plan.', 'See if you can get [[/concession-cards|a concession card]].']],
          ['How do I know it is working?', 'You are on the right way when your card balance is lower than three months ago, and a broken fridge no longer means a new loan.'],
          ['Too much to face alone?', 'A free financial counsellor can look at everything with you. Call the [[/free-debt-help|National Debt Helpline]] on 1800 007 007.'],
        ],
        avoid: ['Waiting until you earn more.', 'Investing while you pay 20% on a card.'],
        tools: ['budget', 'card'], next: ['make-a-budget', 'emergency-savings', 'what-is-super'], src: [['Moneysmart', M]],
      },
      {
        id: 'first-job-money', t: 'First job: what do I need to do?', d: 'A tax file number, a bank account and a super fund.', find: 'first job tfn tax file number declaration super choice form teenager new worker claim tax free threshold',
        short: 'Get a free tax file number (TFN), give your employer your bank details, and choose a super fund. On the tax form, say yes to the tax-free threshold for your main job only.',
        fig: x.flow([['TFN', 'Free, from the tax office'], ['Bank', 'An account with no fees'], ['Super', 'Choose your fund'], ['Payslip', 'Check the first one']], 'Before the first payday'),
        body: [
          ['Why the TFN matters', 'Without it, your employer must take the highest tax from your pay.'],
          ['A good first habit', 'Send a part of every pay to a savings account before you spend. Even 10% is a strong start.'],
          ['Working for cash?', 'You still have the right to the minimum pay, a payslip and super. See [[/minimum-wage|minimum pay]].'],
        ],
        avoid: ['Paying a website to get a TFN. It is free.', 'Claiming the tax-free threshold at two jobs. You may owe tax later.'],
        tools: ['take-home', 'pay-rate'], next: ['read-my-payslip', 'what-is-super', 'minimum-wage'], src: [['ATO: Tax file number', 'https://www.ato.gov.au/individuals-and-families/tax-file-number']],
      },
      {
        id: 'make-a-budget', t: 'How do I make a budget that works?', d: 'Three groups are enough.', find: 'budget planner 50 30 20 fortnight pay weekly spending track money couple',
        short: 'Write down what comes in, what you must pay, and what is left. Many people aim for about half on needs, a third on wants, and the rest for savings and debt. Any plan that you keep is a good plan.',
        fig: x.split([['Needs', 50], ['Wants', 30], ['Savings and debt', 20]], 'A starting point, not a rule'),
        body: [
          ['Paid every two weeks?', 'Plan with 26 pays a year. In two months of the year you get a third pay. Decide now where it goes.'],
          ['Big bills', 'Add up car registration, insurance and rates for the year, divide by 26, and put that aside each pay. Then they are not a shock.'],
        ],
        avoid: ['Making it too strict. Leave some money for fun.', 'Forgetting bills that come once a year.'],
        tools: ['payday', 'budget'], next: ['save-when-nothing-left', 'cheaper-groceries', 'emergency-savings'], src: [['Moneysmart: Budget planner', M + 'budgeting/budget-planner']],
      },
      {
        id: 'emergency-savings', t: 'How much should I keep for emergencies?', d: 'Start with one car repair.', find: 'emergency fund rainy day money three months expenses how much offset',
        short: 'Aim first for about ' + m(1000) + '. Later, build up to three months of what you must spend. Keep it where you can reach it in a day, but not in the account you shop from.',
        fig: x.bars([['First goal', 1000, m(1000)], ['One month', 3500, m(3500)], ['Three months', 10500, m(10500)]], 'If you must spend ' + m(3500) + ' a month'),
        body: [
          ['Where to keep it', 'A savings account is fine. If you have a home loan with an [[/offset-or-redraw|offset account]], the money can lower your interest while it waits.'],
          ['You used it?', 'That is what it is for. Start again with the next pay.'],
        ],
        avoid: ['Putting it in shares.', 'Using a credit card as the only plan.'],
        tools: ['emergency', 'goal', 'budget'], next: ['best-savings-account', 'save-when-nothing-left', 'offset-or-redraw'], src: [['Moneysmart: Save for an emergency fund', M + 'saving/save-for-an-emergency-fund']],
      },
      {
        id: 'save-when-nothing-left', t: 'How can I save when nothing is left?', d: 'Cut three bills before you cut coffee.', find: 'cannot save money living pay to pay cost of living tips low income save faster',
        short: 'Large bills give more than small treats. Compare your power, insurance and phone first, because one call can save more than a month of small cuts. Then move that money on payday.',
        fig: x.bars([['Insurance', 300, m(300)], ['Power', 250, m(250)], ['Phone', 200, m(200)], ['Two unused apps', 240, m(240)]], 'What a year might give back (an example)'),
        body: [
          ['Check for money you are missing', ['[[/centrelink-help|Centrelink payments]] and [[/concession-cards|concession cards]].', 'State power and water discounts.', '[[/find-lost-super|Lost super]] and unclaimed money.']],
          ['Nothing left to cut?', 'Then the problem is income or debt, not you. A financial counsellor is free and does not judge.'],
        ],
        avoid: ['Feeling bad about small treats while a large bill goes up each year.', 'Borrowing to save.'],
        tools: ['budget', 'goal'], next: ['lower-power-bill', 'cheaper-groceries', 'cancel-subscriptions'], src: [['Moneysmart: Saving', M + 'saving']],
      },
      {
        id: 'no-money-before-payday', t: 'I have no money until payday. What can I do?', d: 'There is help today that is not a loan.', find: 'no money for food emergency relief food bank broke vouchers centrelink advance urgent payment help today',
        short: 'Ask for emergency relief. Charities can help with food, vouchers or a bill, often on the same day. If you are on Centrelink, ask for an advance. Leave payday loans as the very last choice.',
        fig: x.flow([['Food', 'Local charity or Foodbank'], ['Centrelink', 'Ask for an advance'], ['Bills', 'Ask for more time'], ['Plan', 'Call 1800 007 007']], 'What to try first'),
        body: [
          ['Where to find it', ['Ask Izzy (askizzy.org.au) lists food, shelter and help near you.', 'The Salvation Army, Vinnies and Anglicare give emergency relief.', 'Your power and phone companies must have hardship help.']],
          ['Something broke?', 'Good Shepherd’s [[/no-interest-loans|No Interest Loans]] can pay for a fridge or a car repair, with no fees.'],
        ],
        avoid: ['A pay advance app every week. The fees add up quickly.', 'Skipping food to pay a credit card.'],
        tools: ['payday', 'budget'], next: ['no-interest-loans', 'payday-loans', 'cannot-pay-bills'], src: [['Ask Izzy', 'https://askizzy.org.au/']],
      },
      {
        id: 'how-money-grows', t: 'How does money grow over time?', d: 'Growth on growth does the work.', find: 'compound interest explained how investing grows 200 a month 30 years',
        short: `Your money earns, and then those earnings earn too. ${m(200)} a month at 7% a year becomes about ${m(grow(30))} in 30 years. You put in only ${m(72000)}.`,
        fig: x.line(['Invested at 7%', 'What you put in'], [0, 10, 20, 30].map((n) => [n, n ? grow(n) : 0, 2400 * n]), `${m(200)} a month`),
        body: [
          ['Time beats the amount', `After ten years you have about ${m(grow(10))}. Most of the growth comes in the last ten years.`],
          ['It works against you too', 'A card at 20% grows in the same way, but you pay it.'],
        ],
        avoid: ['Expecting 7% every year. Shares go up and down.', 'Waiting for the perfect time.'],
        tools: ['sip', 'lumpsum'], next: ['start-investing', 'inflation-explained', 'grow-my-super'], src: [['Moneysmart: Compound interest', M + 'saving/compound-interest']],
      },
      {
        id: 'inflation-explained', t: 'Why does everything cost more?', d: 'And what it does to your savings.', find: 'inflation cpi prices going up cost of living meaning real return rba',
        short: 'Prices rise a little each year. That is inflation. If prices go up 3% and your savings earn 1%, you lose buying power, even though the number in the bank gets bigger.',
        fig: x.bars([['Today', 100, m(100)], ['In 10 years', 134, m(134)], ['In 20 years', 181, m(181)]], `What a ${m(100)} shop costs if prices rise 3% a year`),
        body: [
          ['What the Reserve Bank does', 'It wants inflation between 2% and 3%. When prices rise too fast, it raises the cash rate, and home loans cost more.'],
          ['What you can do', ['Move savings to an account with a better rate.', 'For money you do not need for many years, learn about [[/start-investing|investing]].', 'Ask for a pay rise once a year.']],
        ],
        avoid: ['Leaving large savings in an account that pays almost nothing.', 'Taking a big risk only to beat inflation.'],
        tools: ['inflation'], next: ['best-savings-account', 'how-money-grows', 'rate-rise-home-loan'], src: [['RBA: Inflation explained', 'https://www.rba.gov.au/education/resources/explainers/inflation-and-its-measurement.html']],
      },
      {
        id: 'cheaper-groceries', t: 'How do I spend less on food?', d: 'Look at the price per kilo.', find: 'groceries cheap food shopping woolworths coles aldi unit price meal plan save supermarket',
        short: 'Compare the unit price, which is the small price per kilo or litre on the shelf. Plan four or five dinners, buy the shop’s own brand, and use what you have before you shop again.',
        fig: x.vs('Usually cheaper', ['Own brands', 'Frozen vegetables', 'Whole blocks and bags'], 'Often a trap', ['“Special” with no lower unit price', 'Small packs at the counter', 'Shopping while hungry']),
        body: [
          ['Is it a real special?', 'A yellow ticket is not always a low price. Check the unit price, and compare with another shop’s website.'],
          ['Three easy wins', ['Buy fruit and vegetables that are in season.', 'Shop once a week, not each day.', 'Look for markdowns in the evening.']],
        ],
        avoid: ['Buying more because of points.', 'Throwing food away. It is the most expensive food of all.'],
        tools: ['budget'], next: ['make-a-budget', 'save-when-nothing-left', 'cancel-subscriptions'], src: [['ACCC: Unit prices', 'https://www.accc.gov.au/consumers/pricing/unit-prices-for-groceries']],
      },
    ],
  };
};
