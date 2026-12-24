module.exports = (x) => {
  const { need, run, m, P, yr } = x, S = { status: 'single', give: 0, health: 0, local: 0 }, h = (k, id = 'single') => P.years[yr][k]?.[id];
  const M = (n) => run('mortgage', { price: 400000, down: 80000, r: 6.5, n, hoa: 0, x: 0 }).rows;
  return {
    mortgage: [
      ['What is included in a mortgage payment?', 'The loan, interest, property tax and home insurance. If you put down less than 20%, usually mortgage insurance (PMI) too. An HOA fee is paid separately.'],
      ['Is a 15-year or a 30-year mortgage better?', `The 15-year loan costs more each month but far less in total. On a $320,000 loan at 6.5%, interest is ${m(M(15)['Total interest'])} over 15 years and ${m(M(30)['Total interest'])} over 30 years.`],
      ['How much do I need for a down payment?', 'Many people start with 3% to 5%, and some VA and USDA loans need nothing. With 20% you avoid PMI.'],
    ],
    'take-home': [
      ['What salary do I need to take home $5,000 a month?', `For a single person in ${yr}, about ${m(need('take-home', { ...S, state: 'TX' }, 5000))} a year in Texas and ${m(need('take-home', { ...S, state: 'CA' }, 5000))} in California. Open “What pay do I need?” under the calculator to do it for your state.`],
      ['How much is $60,000 a year after taxes?', `For a single person in ${yr}, about ${m(run('take-home', { ...S, salary: 60000, state: 'TX' }).rows['Take-home pay each year'])} in Texas and ${m(run('take-home', { ...S, salary: 60000, state: 'CA' }).rows['Take-home pay each year'])} in California.`],
      ['Which states do not tax your pay?', 'Alaska, Florida, Nevada, New Hampshire, South Dakota, Tennessee, Texas, Washington and Wyoming have no state income tax on wages.'],
      ['Why does my real paycheck look different?', 'Health insurance, a 401(k), what you wrote on your W-4 and local taxes all change it. Add them above to get closer.'],
    ],
    affordability: [
      ['How much house can I afford on $100,000 a year?', `About ${m(run('affordability', { income: 100000, debts: 300, down: 40000, rate: 6.5, years: 30, extra: 1.5 }).main)} with $40,000 down, $300 of monthly debt and a 6.5% rate.`],
      ['What is the 28/36 rule?', 'Spend at most 28% of your income before tax on your home, and at most 36% on your home and all debts together.'],
      ['Do car and student loans count?', 'Yes. Every monthly debt payment lowers what you can borrow, so paying one off can raise your home price.'],
    ],
    '401k': [
      ['How much should I put in my 401(k)?', 'At least enough to get the full match from your employer. It is part of your pay. After that, clear costly debt, then add more.'],
      ['What happens to my 401(k) if I leave my job?', 'Your own money stays yours. You can leave it, move it to your new plan or roll it into an IRA. Do not cash it out, because of the tax and penalty.'],
      ['When can I take money out without a penalty?', 'Normally from age 59½. If you leave your job in or after the year you turn 55, you can often use that employer’s plan without the ' + P.rule.early + '% penalty.'],
    ],
    ira: [
      ['Can I have a 401(k) and an IRA?', 'Yes. The limits are separate. If you have a plan at work, the tax saving on a traditional IRA can shrink as your income rises.'],
      ['What is the last day to put money in for a year?', 'The tax filing day of the next year, usually April 15.'],
      ['Can I take money out of a Roth IRA early?', 'The money you put in, yes, at any time without tax. The growth should stay until you are 59½ and the account is at least five years old.'],
    ],
    'social-security': [
      ['What is my full retirement age?', '67 if you were born in 1960 or later. It is a little earlier for people born before that.'],
      ['How much do I lose if I start at 62?', 'About 30% each month for life, if your full retirement age is 67. If you wait until 70, you get about 24% more.'],
      ['Is Social Security taxed?', 'It can be. Depending on your other income, up to ' + P.rule.ssTax + '% of it can count as taxable income. Most states do not tax it.'],
    ],
    'capital-gains': [
      ['How long must I hold a stock to pay less tax?', 'More than one year. Then the lower long-term rates apply. Up to one year, the profit is taxed like your pay.'],
      ['Can losses lower my tax?', `Yes. Losses are taken off your gains first. If losses are bigger, up to ${m(P.lossLimit)} a year can be taken off other income, and the rest moves to later years.`],
      ['Do I pay state tax as well?', 'In most states, yes. This calculator shows federal tax only.'],
    ],
    refinance: [
      ['When is refinancing worth it?', 'When you will stay in the home longer than it takes to earn back the closing costs. The calculator shows that point.'],
      ['Does refinancing hurt my credit score?', 'A little, for a short time, because lenders check your credit. Checks for the same kind of loan within a few weeks usually count as one.'],
      ['Why can a lower payment still cost more?', 'A new 30-year loan starts the clock again. You pay less each month, but for longer. Look at the total saved, not only the monthly amount.'],
    ],
    'self-employed': [
      ['How much should I set aside for 1099 taxes?', 'Many people keep 25% to 30% of each payment. The real part depends on your costs, your state and other income, so use the tool for a better number.'],
      ['What is the self-employment tax?', 'It is Social Security and Medicare for people without an employer: ' + 2 * (P.fica.ss * 10 + P.fica.medicare * 10) / 10 + '% on ' + P.rule.seBase + '% of your profit. You pay it even if you owe no income tax.'],
      ['When are quarterly taxes due?', 'Usually on 15 April, 15 June, 15 September and 15 January. If you pay too little during the year, the IRS can add a penalty.'],
    ],
    college: [
      ['How much should I save for college each month?', 'Many families plan to pay about a third from savings, a third from income at that time and a third from aid and loans. Choose the part you want to pay, and the tool gives the monthly amount.'],
      ['What if my child does not go to college?', 'You can name another family member for the 529 plan. After 15 years, some of the money can also move to a Roth IRA for your child, within limits.'],
      ['Does a 529 plan hurt financial aid?', 'A little. A parent’s 529 plan counts for at most about ' + P.rule.aid529 + '% of its value each year, which is much less than money in the child’s own name.'],
    ],
  };
};
