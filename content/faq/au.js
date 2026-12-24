module.exports = (x) => {
  const { need, run, m, P } = x, pay = (salary) => run('take-home', { salary, inside: 'no', debt: 'no' }).rows['Take-home pay each year'];
  return {
    'take-home': [
      ['What salary do I need to take home $5,000 a month?', `About ${m(need('take-home', { inside: 'no', debt: 'no' }, 5000))} a year, with super paid on top and no study loan. Open “What pay do I need?” under the calculator for your own case.`],
      ['How much is $90,000 after tax?', `About ${m(pay(90000))} a year in ${P.year}, or ${m(pay(90000) / 12)} a month, if super is paid on top.`],
      ['Is super part of my salary?', 'It depends on your contract. “Plus super” means it is paid on top. “Including super” or “package” means it comes out of the number you see.'],
      ['How much can I earn before I pay tax?', `${m(P.income[0][0])} a year, if you live in Australia for tax. A low-income offset can raise that a little.`],
    ],
    mortgage: [
      ['When do I pay Lenders Mortgage Insurance?', 'Usually when you borrow more than 80% of the price. It protects the bank, not you. Some first home schemes let you avoid it.'],
      ['Is it better to pay every two weeks?', 'If you pay half the monthly amount every two weeks, you make 26 half payments. That is one extra month each year, so the loan ends sooner.'],
      ['What does an offset account do?', 'You pay interest only on the loan minus the money in the account. You can still use that money at any time.'],
    ],
    affordability: [
      ['How does the bank test my loan?', `It checks if you could still pay when the rate is ${P.buffer}% higher than today.`],
      ['Do credit cards matter if I never use them?', 'Yes. Banks look at the limit, not only what you owe. Closing a card you do not need can raise what you can borrow.'],
      ['Should I borrow the most I can?', 'It is safer to borrow less. Try your numbers with a higher rate and one income before you decide.'],
    ],
    'stamp-duty': [
      ['Do first home buyers pay stamp duty?', `In most states, less or nothing below a price limit. For example, there is none up to ${m(P.first.nsw[0])} in NSW and ${m(P.first.vic[0])} in Victoria.`],
      ['When do I pay it?', 'Usually around the time you get the home, or within one to three months of the contract, depending on the state. Your conveyancer will tell you the date.'],
      ['Can I add it to my home loan?', 'Not directly. You need the cash, or you borrow more against the home, which can mean mortgage insurance.'],
    ],
    super: [
      ['How much super must my employer pay?', `${P.sg}% of your normal pay. Since July 2026 it must arrive soon after each payday.`],
      ['When can I use my super?', 'Usually from age 60 when you stop working, or from 65 even if you still work.'],
      ['How do I find lost super?', 'Sign in to myGov and link the ATO. It shows every account in your name, and you can join them there for free.'],
    ],
    'capital-gains': [
      ['How long must I hold shares to pay less tax?', 'More than 12 months. Then only half of the profit counts. New rules start on 1 July 2027.'],
      ['Do I pay tax when I sell my home?', 'Usually not, if it was your main home the whole time. If you rented it out or used it for a business, a part can be taxed.'],
      ['What can I do with a loss?', 'Take it off gains this year or in later years. It cannot lower the tax on your pay.'],
    ],
    'salary-sacrifice': [
      ['How much can I put into super before tax?', `${m(P.cap)} a year in total. The money your employer pays is part of this limit.`],
      ['Can I get the money back?', 'Not until you can use your super, normally from age 60. So do not put in money you may need soon.'],
      ['Is it worth it on a low income?', `Often less. Super takes ${P.superTax}% tax, so you save little if your own rate is about the same. A government co-contribution may suit you better.`],
    ],
    'pay-rate': [
      ['How do I turn hourly pay into yearly pay?', `Multiply the hourly pay by the hours a week and by 52. ${m(35)} an hour for 38 hours is about ${m(35 * 38 * 52)} a year before tax.`],
      ['Why is casual pay higher?', 'Casual workers normally get ' + P.rule.casual + '% more, because they have no paid holidays or sick days.'],
      ['How many hours is full time?', 'Usually 38 hours a week.'],
    ],
    franking: [
      ['What does fully franked mean?', 'The company already paid its full tax on the profit behind the dividend. The credit for that tax comes with it.'],
      ['Can I get money back from franking credits?', 'Yes, if the credit is more than the tax you owe. You can ask the ATO for it even if you do not need to send a return.'],
      ['Do shares from other countries have franking credits?', 'Normally not. Only companies that pay Australian tax can give them.'],
    ],
    gst: [
      ['How do I find the GST inside a price?', `Divide the price by 11. For example, ${m(110)} with GST has ${m(10)} of GST in it.`],
      ['What has no GST?', 'Most basic food, rent on a home, and many health and education services.'],
      ['When must a business register for GST?', 'When it earns ' + m(P.rule.gstFrom) + ' or more a year. Taxi and ride-share drivers must register from the first dollar.'],
    ],
    'self-employed': [
      ['How much tax does a sole trader pay?', 'The same rates as an employee, on the profit and not on what you are paid. The small business offset then takes off a little.'],
      ['Do I have to pay myself super?', 'No, but nobody else does it for you. What you pay in can lower your tax if you send your fund a notice and it confirms it.'],
      ['Do I need an ABN and GST?', 'You need an ABN to run a business. You must register for GST once you turn over ' + m(P.rule.gstFrom) + ' a year. Taxi and ride-share drivers need it from the first dollar.'],
    ],
    rental: [
      ['What is negative gearing?', 'It means that the rent does not cover the interest and the costs. The loss lowers your taxable income, so you get a part of it back as tax.'],
      ['Is negative gearing ending?', 'Partly. From 1 July 2027, a loss on an established home bought after 7.30pm on 12 May 2026 can lower only income from homes. New builds and homes bought before that keep the old rule.'],
      ['Which costs can I claim?', 'Loan interest, council rates, insurance, agent fees, repairs and depreciation. You cannot claim the part of the payment that pays off the loan.'],
    ],
    'help-debt': [
      ['Should I pay off my HELP debt early?', 'Usually only if you have no other debts and have an emergency fund. It has no interest and grows only with prices or wages. Paying it off can help you borrow more for a home.'],
      ['When is indexation added?', 'On 1 June each year, on the part of the debt that is older than 11 months. A payment has to arrive before that day to help.'],
      ['Does the debt end when I die?', 'Yes. The part that would be paid in your last tax return is still due, and the rest is cancelled.'],
    ],
  };
};
