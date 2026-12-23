module.exports = (x) => {
  const m = x.inr, U = x.P, mo = (r, n) => x.run('mortgage', { price: 250000, down: 25000, r, n, fixed: 5, later: r, x: 0 }).main, sd = (price, buyer, place) => x.run('stamp-duty', { price, buyer, place: place || 'england' }).main;
  return {
    id: 'home', name: 'Buying a home', text: 'Deposits, mortgages, stamp duty and what to do if you cannot pay.',
    topics: [
      {
        id: 'house-deposit', t: 'How much deposit do I need to buy a home?', d: '5% can be enough, but 10% is much cheaper.', find: 'first time buyer deposit 5% 10% how much save house loan to value ltv gifted deposit',
        short: 'At least 5% of the price, so £12,500 for a £250,000 home. With 10% or 15%, more lenders say yes and the rate is lower. Keep money for costs too, often £3,000 to £6,000.',
        fig: x.bars([['5%', 12500, '£12,500'], ['10%', 25000, '£25,000'], ['15%', 37500, '£37,500']], 'Deposit for a £250,000 home'),
        body: [
          ['Costs people forget', ['Solicitor or conveyancer and searches.', 'A survey.', 'Mortgage fees.', 'Moving, and the first weeks of repairs.', '[[/stamp-duty-explained|Stamp duty]], if you must pay it.']],
          ['Money from parents', 'The lender wants a letter that says it is a gift and not a loan. Your solicitor must check where the money comes from.'],
          ['Save faster', 'Two first-time buyers can each get up to £1,000 a year from a [[/lifetime-isa|Lifetime ISA]].'],
        ],
        avoid: ['Putting every pound in the deposit. Keep some for the boiler.', 'Moving large sums around just before you apply.'],
        tools: ['goal', 'lisa', 'affordability'], next: ['get-mortgage-ready', 'lifetime-isa', 'stamp-duty-explained'], src: [['MoneyHelper: Buying a home', 'https://www.moneyhelper.org.uk/en/homes/buying-a-home']],
      },
      {
        id: 'how-much-can-i-borrow', t: 'How much can I borrow for a mortgage?', d: 'About four and a half times your income is a common start.', find: 'mortgage affordability how much borrow salary 4.5 times income agreement in principle joint',
        short: 'Many lenders offer about 4 to 4.5 times your yearly income before tax, and some go higher. But they also look at your spending, debts and children, so your number can be lower.',
        fig: x.bars([[m(30000) + ' income', 135000, '£135,000'], [m(45000) + ' income', 202500, '£202,500'], [m(60000) + ' for two', 270000, '£270,000']], 'What 4.5 times your income looks like'),
        body: [
          ['What lowers it', ['A car loan, card debt or student loan.', 'Childcare.', 'An income that changes each month.', 'A short time in your job.']],
          ['What the bank allows is not what you can live with', `A ${m(225000)} loan at 5% over 30 years costs about ${m(mo(5, 30))} a month. At 7%, it is about ${m(mo(7, 30))}. Try your budget with the higher number.`],
        ],
        avoid: ['Looking at homes before you know your limit.', 'Hiding a debt. They will see it.'],
        tools: ['affordability', 'mortgage', 'rent-or-buy'], next: ['get-mortgage-ready', 'fixed-or-tracker', 'house-deposit'],
      },
      {
        id: 'get-mortgage-ready', t: 'How do I get ready for a mortgage?', d: 'Six months of small steps before you apply.', find: 'mortgage application documents bank statements credit file broker agreement in principle self employed two years accounts',
        short: 'Check your three credit reports, stop new borrowing, keep your bank statements clean, and get an agreement in principle. A broker who looks at the whole market can save you time and refusals.',
        fig: x.flow([['6 months before', 'Fix your credit reports'], ['3 months', 'No new loans, no overdraft'], ['Then', 'Agreement in principle'], ['Find a home', 'Offer, solicitor, survey'], ['Full application', 'With all your papers']], 'A good plan'),
        body: [
          ['Papers to collect', ['Three months of payslips and bank statements.', 'Your last P60.', 'Passport or driving licence, and proof of address.', 'Proof of your deposit.', 'Self-employed: usually two years of tax calculations.']],
          ['Broker or bank?', 'Ask a broker: “Do you look at the whole market, and what do you charge?” Many are paid by the lender.'],
        ],
        avoid: ['Changing jobs or buying a car on credit in the middle.', 'Many full applications in one month.', 'Gambling payments on your statements.'],
        tools: ['net-worth', 'affordability', 'mortgage'], next: ['improve-credit-score', 'steps-to-buy', 'how-much-can-i-borrow'],
      },
      {
        id: 'fixed-or-tracker', t: 'Fixed or tracker mortgage: which is better?', d: 'Pay for calm, or take the ups and downs.', find: 'fixed rate mortgage 2 year 5 year tracker variable svr standard variable rate which deal product fee',
        short: 'A fixed rate stays the same for two, five or more years, so you can plan. A tracker moves with the Bank of England rate. Choose fixed if a rise would hurt you.',
        fig: x.vs('Fixed', ['The same payment each month', 'You pay a charge to leave early', 'You do not gain if rates fall'], 'Tracker', ['Goes up and down', 'Often easy to leave', 'You carry the risk']),
        body: [
          ['Two years or five?', 'Two years lets you change sooner, but you pay fees again. Five years gives longer calm. Do not choose five if you may move and the loan cannot move with you.'],
          ['Look at the fee', 'On a small loan, a deal with no fee and a slightly higher rate can cost less. Add up the total for the whole deal.'],
          ['When the deal ends', 'You fall to the lender’s standard rate, which is often much higher. Start to look [[/remortgage|six months before]].'],
        ],
        avoid: ['Choosing only by the lowest rate.', 'Guessing where rates will go. Experts get it wrong too.'],
        tools: ['mortgage'], next: ['remortgage', 'overpay-mortgage', 'how-much-can-i-borrow'], src: [['MoneyHelper: Mortgage types', 'https://www.moneyhelper.org.uk/en/homes/buying-a-home/mortgage-interest-rate-options']],
      },
      {
        id: 'stamp-duty-explained', t: 'Do I pay stamp duty on my first home?', d: 'In England, often nothing up to {{uk-first-free}}.', find: 'stamp duty first time buyer threshold 300000 500000 lbtt scotland ltt wales second home surcharge how much',
        short: 'In England and Northern Ireland, first-time buyers pay nothing up to {{uk-first-free}}, and {{uk-first-rate}} on the part from there to {{uk-first-end}}. If the home costs more than {{uk-first-end}}, you pay like everyone else.',
        fig: x.bars([['First home, {{uk-first-free}}', sd(300000, 'first'), m(sd(300000, 'first'))], ['First home, £400,000', sd(400000, 'first'), m(sd(400000, 'first'))], ['Next home, {{uk-first-free}}', sd(300000, 'next'), m(sd(300000, 'next'))]], 'England and Northern Ireland'),
        body: [
          ['Scotland and Wales', 'Scotland has LBTT, with a little help for first-time buyers. Wales has LTT, with no special help, but nothing to pay on cheaper homes. The calculator knows all of them.'],
          ['Both of you must be first-time buyers', 'If one of you has owned a home anywhere in the world, you do not get the lower tax.'],
          ['When do you pay?', 'Within 14 days of completion in England. Your solicitor normally does it.'],
        ],
        avoid: ['Forgetting the extra tax if you still own another home.', 'Paying a company that promises to “claim it back”. Many such claims are false, and you must repay.'],
        tools: ['stamp-duty', 'affordability'], next: ['house-deposit', 'steps-to-buy', 'lifetime-isa'], src: [['GOV.UK: Stamp Duty', 'https://www.gov.uk/stamp-duty-land-tax']],
      },
      {
        id: 'steps-to-buy', t: 'What are the steps to buy a home?', d: 'From offer to keys, usually three to six months.', find: 'house buying process exchange completion conveyancing survey searches chain how long gazumping scotland missives',
        short: 'Offer, solicitor, survey, mortgage, exchange, completion. In England and Wales, nothing is final until you exchange contracts. After that, leaving costs you your deposit.',
        fig: x.flow([['Offer accepted', 'Ask them to stop viewings'], ['Survey and searches', 'Look for problems'], ['Mortgage offer', 'The lender checks the home'], ['Exchange', 'Now it is binding'], ['Completion', 'You get the keys']], 'In England and Wales'),
        body: [
          ['Which survey?', 'The lender’s valuation is for the bank, not for you. For a normal home, a Level 2 survey is common. For an old or changed one, take Level 3.'],
          ['Problem in the survey?', 'You can ask for a lower price or a repair before you exchange.'],
          ['Scotland is different', 'The seller gives a Home Report, a solicitor makes the offer, and it becomes binding much earlier.'],
        ],
        avoid: ['Skipping the survey to save £500.', 'Ending your rent before exchange.', 'Paying the deposit to new bank details from an email. Call the solicitor on a number you know.'],
        tools: ['mortgage', 'stamp-duty'], next: ['leasehold', 'stamp-duty-explained', 'get-mortgage-ready'], src: [['GOV.UK: How to buy a home', 'https://www.gov.uk/government/publications/how-to-buy-a-home']],
      },
      {
        id: 'leasehold', t: 'What does leasehold mean?', d: 'You buy the time, not the land.', find: 'leasehold freehold short lease ground rent service charge extend lease 80 years flat cladding commonhold',
        short: 'You own the home for a number of years, and someone else owns the building or land. Most flats in England and Wales are like this. Check the years left, the service charge and the ground rent.',
        fig: x.scale([['Over 100 years', 'Usually fine', 'Still read the charges'], ['80 to 100 years', 'Plan to extend', 'Ask what it costs'], ['Under 80 years', 'Be careful', 'Harder to sell and to get a loan']], 'Years left on the lease'),
        body: [
          ['Ask before you offer', ['How much was the service charge in the last three years?', 'Is any big work planned, such as a roof or a lift?', 'Is there a ground rent, and does it go up?', 'Are there rules on pets or renting out?', 'Is there a fire safety form (EWS1), if the building is tall?']],
          ['The law is changing', 'New leases usually have no ground rent, and it is being made easier to extend. Some parts have not started yet, so ask your solicitor what applies today.'],
          ['Scotland', 'Almost all flats are owned outright.'],
        ],
        avoid: ['Trusting “it is easy to extend” from the seller.', 'Not counting the service charge in your budget.'],
        tools: ['affordability', 'budget'], next: ['steps-to-buy', 'shared-ownership', 'how-much-can-i-borrow'], src: [['Leasehold Advisory Service', 'https://www.lease-advice.org/']],
      },
      {
        id: 'shared-ownership', t: 'Is shared ownership a good idea?', d: 'You buy a part and rent the rest.', find: 'shared ownership part buy part rent staircasing help to buy pros cons first homes scheme',
        short: 'It lets you start with a small deposit: you buy {{uk-share-least}} to {{uk-share-most}} and pay rent on the rest. But you pay a mortgage, rent and a service charge, and selling can be slower.',
        fig: x.bars([['Your 40% share', 80000, '£80,000'], ['Deposit of 10% on it', 8000, '£8,000'], ['Rent each year on the rest', 3300, '£3,300']], 'A £200,000 home in England'),
        body: [
          ['Who can get it?', 'In England, homes with an income of up to {{uk-share-income}}, or {{uk-share-london}} in London, who cannot afford a home on the open market.'],
          ['Read this before you sign', ['The rent goes up every year, often by inflation plus a little.', 'You may pay for all repairs, even with a small share. Newer leases help for the first ten years.', 'Buying more later (“staircasing”) has costs each time.']],
          ['Another way', 'First Homes sell new homes to local first-time buyers for at least 30% less, but there are few of them.'],
        ],
        avoid: ['Comparing only the deposit. Compare all three monthly costs with your rent now.'],
        tools: ['budget', 'rent-or-buy'], next: ['leasehold', 'house-deposit', 'how-much-can-i-borrow'], src: [['GOV.UK: Shared ownership', 'https://www.gov.uk/shared-ownership-scheme']],
      },
      {
        id: 'remortgage', t: 'My fixed rate is ending. When should I look?', d: 'Six months before. You can lock a deal and still change.', find: 'remortgage when product transfer fixed deal ending svr payment going up new deal',
        short: 'Start six months before the end. Lock the best rate you find now. If rates fall before the start date, you can usually swap to a cheaper one.',
        fig: x.flow([['6 months before', 'Ask a broker for offers'], ['Lock one', 'It is free with many lenders'], ['1 month before', 'Check again for a lower rate'], ['The day', 'It changes by itself']], 'A simple calendar'),
        body: [
          ['Stay or move?', 'A new deal with your own lender is quick and has fewer checks. Another lender may be cheaper. Compare the total with the fees.'],
          ['The new payment is too high', 'You can make the loan longer, which lowers the payment but adds interest. Many lenders let you go back within six months. Talk to them before you miss anything.'],
        ],
        avoid: ['Falling to the standard rate by accident. On £200,000, 2% more is about £4,000 a year.', 'Leaving before the end date without checking the early exit charge.'],
        tools: ['switch-loan', 'mortgage'], next: ['fixed-or-tracker', 'overpay-mortgage', 'cannot-pay-mortgage'],
      },
      {
        id: 'overpay-mortgage', t: 'Should I overpay my mortgage or save?', d: 'Compare two rates, and keep some cash.', find: 'overpay mortgage 10% limit or invest or savings pay off early charge offset',
        short: 'If your mortgage rate is higher than what you earn on savings after tax, overpaying usually wins. But clear costly debt first and keep your emergency money. You cannot easily get it back.',
        fig: x.flow([['Costly debt', 'Clear it first'], ['Emergency money', 'Three months'], ['Pension match', 'Take all of it'], ['Then compare', 'Mortgage rate or savings rate']], 'Before you overpay'),
        body: [
          ['Know the limit', 'During a fixed deal, most lenders let you overpay up to 10% of the loan each year. Above that, there is a charge.'],
          ['Make it count', 'Ask the lender to make the loan shorter, or keep your payment the same. That is where you save the most.'],
        ],
        avoid: ['Overpaying while you have card debt.', 'Being rich in bricks with no cash for a broken car.'],
        tools: ['mortgage', 'lumpsum'], next: ['emergency-savings', 'remortgage', 'workplace-pension'],
      },
      {
        id: 'cannot-pay-mortgage', t: 'I cannot pay my mortgage. What should I do?', d: 'Call the lender now. Talking does not hurt your score.', find: 'mortgage arrears payment holiday mortgage charter repossession interest only six months help support for mortgage interest',
        short: 'Call your lender before you miss a payment. It must look at ways to help, such as a longer loan or paying only the interest for six months. Losing the home is the last step, not the first.',
        fig: x.flow([['Call', 'Before the payment date'], ['Ask for choices', 'Longer, or interest only'], ['Get free advice', 'Debt or housing charity'], ['Court is last', 'And you can still talk there']], 'What happens'),
        body: [
          ['Ask these questions', ['Which help is recorded on my credit report?', 'What will I pay after the six months?', 'How much more will it cost me in total?']],
          ['On benefits?', 'After three months on Universal Credit, you may get Support for Mortgage Interest. It is a loan that you repay when you sell.'],
        ],
        avoid: ['Handing back the keys. You still owe what is left.', 'Companies that offer to buy your home fast and rent it back to you.'],
        tools: ['mortgage', 'budget'], next: ['priority-debts', 'free-debt-help', 'made-redundant'], src: [['GOV.UK: Support for Mortgage Interest', 'https://www.gov.uk/support-for-mortgage-interest'], ['Shelter', 'https://www.shelter.org.uk/']],
      },
    ],
  };
};
