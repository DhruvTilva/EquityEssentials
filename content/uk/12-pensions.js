module.exports = (x) => {
  // How many years a pot lasts at 4% a year.
  const years = (w) => { let c = 200000, n = 0; const g = 1.04 ** (1 / 12); while (c > 0 && n < 720) { c = c * g - w; n++; } return n / 12; };
  const m = x.inr, U = x.P, f = x.fact, wk = f('uk-pension-week'), pn = (a, t, r, n) => x.run('pension', { a, t, boss: 0, n, r }), sw = (w) => x.run('swp', { c: 200000, w, r: 4, n: 40, step: 0 });
  return {
    id: 'retire', name: 'Pensions', text: 'State Pension, workplace pensions and living on your savings.',
    topics: [
      {
        id: 'state-pension', t: 'How much is the State Pension, and when do I get it?', d: 'Check your own number in five minutes.', find: 'state pension amount age 66 67 forecast how many years 35 10 triple lock when do i get 2026 2027',
        short: 'The full new State Pension is {{uk-pension-week}} a week. You usually need 35 years of National Insurance for all of it, and at least 10 to get any. The age is now moving from 66 to 67.',
        fig: x.bars([['35 years', wk * 52, m(wk * 52)], ['25 years', wk * 52 * 25 / 35, m(wk * 52 * 25 / 35)], ['10 years', wk * 52 * 10 / 35, m(wk * 52 * 10 / 35)]], 'About what you get in a year'),
        body: [
          ['Your age', 'If you were born between 6 April 1960 and 5 March 1961, it is 66 and some months. Born after that, it is 67. If you are younger, it may go up again.'],
          ['See your forecast', 'Sign in on GOV.UK. It shows the amount, the date and any missing years.'],
          ['It does not come by itself', 'You must claim it. If you wait, it grows by about {{uk-wait}} for each year.'],
        ],
        avoid: ['Thinking that your partner’s years count for you.', 'Forgetting that it is taxable income.'],
        tools: ['state-pension', 'retirement'], next: ['state-pension-gaps', 'pension-credit', 'how-much-to-retire'], src: [['GOV.UK: State Pension forecast', 'https://www.gov.uk/check-state-pension'], ['GOV.UK: State Pension age', 'https://www.gov.uk/state-pension-age']],
      },
      {
        id: 'state-pension-gaps', t: 'Should I pay for missing National Insurance years?', d: 'Often a great deal, but not for everyone.', find: 'buy missing national insurance years voluntary contributions class 3 gaps six years worth it',
        short: `One missing year costs {{uk-ni-week}} a week, about ${m(f('uk-ni-week') * 52)}, and can add about ${m(wk * 52 / 35)} a year to your pension for life. But first check that you will not reach the full amount by yourself.`,
        fig: x.bars([['You pay once', f('uk-ni-week') * 52, m(f('uk-ni-week') * 52)], ['You get each year', wk * 52 / 35, m(wk * 52 / 35)]], 'One full missing year'),
        body: [
          ['Look for free years first', ['Child Benefit for a child under 12, also when your partner earns the money.', 'Grandparents who look after a grandchild can sometimes get the credit.', 'Carers and people who were ill or without work.']],
          ['Before you pay', 'Call the Future Pension Centre and ask: “If I pay for this year, will my pension go up?” Some years do not help.'],
          ['Time limit', 'You can usually go back six years. The last day is 5 April each year.'],
        ],
        avoid: ['Paying when you are young. You probably have many years ahead.', 'Paying when you will get Pension Credit anyway.'],
        tools: ['state-pension', 'retirement'], next: ['state-pension', 'child-benefit-explained', 'carers'], src: [['GOV.UK: Voluntary contributions', 'https://www.gov.uk/voluntary-national-insurance-contributions']],
      },
      {
        id: 'workplace-pension', t: 'Should I stay in my workplace pension?', d: 'Leaving it means refusing part of your pay.', find: 'auto enrolment opt out workplace pension 5% 3% employer contribution tax relief is it worth it nest salary sacrifice',
        short: 'Almost always yes. You put in money, your employer adds some, and you get tax back. In a usual scheme, {{uk-work-pension}} of part of your pay goes in, and at least {{uk-work-boss}} of it comes from your employer.',
        fig: x.split([['You', 50], ['Your employer', 37], ['Tax you do not pay', 13]], 'Who puts in each £80 (£40, £30 and £10)'),
        body: [
          ['Ask one question at work', '“If I pay in more, will you pay in more too?” Many employers do. It is the easiest pay rise you can get.'],
          ['When can I touch it?', 'From 55 now, and from 57 after 6 April 2028. It is for later, so keep other money for now.'],
          ['Look inside', 'Most people are in the default fund. Check the fees and what it holds once a year.'],
        ],
        avoid: ['Leaving because money is tight, before you try a smaller payment or a budget.', 'Not opening the letters. They tell you what you have.'],
        tools: ['pension', 'take-home'], next: ['find-lost-pension', 'how-much-to-retire', 'hundred-thousand-trap'], src: [['GOV.UK: Workplace pensions', 'https://www.gov.uk/workplace-pensions']],
      },
      {
        id: 'find-lost-pension', t: 'How do I find an old pension?', d: 'Free on GOV.UK. Do not pay anyone.', find: 'lost pension tracing service old employer find my pension pots dashboard combine',
        short: 'Use the free Pension Tracing Service. You need only the name of the old employer. It tells you whom to contact, and then you ask that company if it has a pension for you.',
        fig: x.flow([['List old jobs', 'With years and addresses'], ['Search', 'Pension Tracing Service'], ['Write', 'With your NI number'], ['Update', 'Address and who gets it']], 'What to do'),
        body: [
          ['A better way is coming', 'The government says that the MoneyHelper pensions dashboard should open in summer 2027. It will show your pensions in one place.'],
          ['Look for papers', 'Old payslips, P60s, emails with “pension”, and letters at your parents’ address.'],
        ],
        avoid: ['Copycat tracing websites that ask for money or for your bank details.', 'Moving it to a “helpful” caller.'],
        tools: [], next: ['combine-pensions', 'pension-scams', 'workplace-pension'], src: [['GOV.UK: Find pension contact details', 'https://www.gov.uk/find-pension-contact-details']],
      },
      {
        id: 'combine-pensions', t: 'Should I combine my pensions into one?', d: 'Tidy is nice, but check what you would lose.', find: 'consolidate pension pots transfer fees defined benefit final salary guaranteed annuity rate exit fee sipp',
        short: 'Often a good idea for small, modern pots, because it is simpler and can be cheaper. But never move a “final salary” pension or one with guarantees without real advice.',
        fig: x.vs('Often fine to move', ['A small pot from an old job', 'High yearly fees', 'No special promises'], 'Stop and ask', ['Final salary or “defined benefit”', 'A guaranteed rate or age', 'An exit fee', 'Your present job’s pension']),
        body: [
          ['Compare three things', ['The yearly fee of each.', 'What it invests in.', 'What you lose if you leave.']],
          ['Final salary over £30,000?', 'The law says you must get advice from a regulated adviser first. For most people, the answer is to keep it.'],
        ],
        avoid: ['Moving it because of a cash bonus.', 'Moving your present pension and losing your employer’s money.'],
        tools: ['pension', 'retirement'], next: ['find-lost-pension', 'pension-scams', 'take-money-from-pension'], src: [['MoneyHelper: Combine pensions', 'https://www.moneyhelper.org.uk/en/pensions-and-retirement/building-your-retirement-pot/transferring-your-defined-contribution-pension']],
      },
      {
        id: 'how-much-to-retire', t: 'How much do I need to retire?', d: 'Start with one year of costs, not with a big number.', find: 'how much pension pot do i need retirement living standards comfortable moderate minimum 4% rule average pension by age',
        short: `Write down what you will spend in a year. Take off the State Pension. Your savings must pay the rest. For ${m(10000)} a year more, a pot of roughly ${m(250000)} is a common guide.`,
        fig: x.bars([['You spend each year', 22500, m(22500)], ['State Pension gives', wk * 52, m(wk * 52)], ['Your savings must give', 22500 - wk * 52, m(22500 - wk * 52)]], 'An example for one person'),
        body: [
          ['Behind for your age?', `Many people are. ${m(200)} a month for 20 years at 5% could still become about ${m(pn(200, '20', 5, 20).main)} with basic tax relief. Working one or two years more also helps a lot.`],
          ['Your home counts too', 'If you own it without a mortgage, you need much less. If you rent, plan for that rent.'],
        ],
        avoid: ['Waiting for a perfect plan. Raise your payment by 1% today.', 'Forgetting that prices will rise.'],
        tools: ['retirement', 'pension'], next: ['state-pension', 'take-money-from-pension', 'workplace-pension'], src: [['Retirement Living Standards', 'https://www.retirementlivingstandards.org.uk/']],
      },
      {
        id: 'take-money-from-pension', t: 'How do I take money out of my pension?', d: 'Slowly, or you give a lot of it to the taxman.', find: 'drawdown annuity 25% tax free lump sum pension wise age 55 57 cash in pension emergency tax how to',
        short: 'You can usually take {{uk-pension-free}} tax-free. The rest is taxed like pay. You can leave it invested and take some at a time (drawdown), buy an income for life (annuity), or mix both.',
        fig: x.vs('Drawdown', ['You choose how much', 'It can grow or fall', 'It can run out'], 'Annuity', ['The same income for life', 'It never runs out', 'You cannot change your mind']),
        body: [
          ['Book the free talk', 'If you are 50 or over, Pension Wise gives you a free appointment, by phone or in person. Do it before you sign anything.'],
          ['Do not take it all in one year', `Taking ${m(40000)} on top of a salary can push you into the 40% band. Spread it over tax years.`],
          ['The first payment may have too much tax', 'That is an emergency code. Claim it back on GOV.UK with form P55, P53Z or P50Z.'],
        ],
        avoid: ['Taking a big sum “to put in the bank”. Outside the pension, it is taxed and can lower benefits.', 'Taking the first annuity offered. Prices differ a lot, above all if you smoke or are ill.'],
        tools: ['swp', 'take-home'], next: ['how-long-savings-last', 'pension-scams', 'tax-code'], src: [['MoneyHelper: Pension Wise', 'https://www.moneyhelper.org.uk/en/pensions-and-retirement/pension-wise'], ['GOV.UK: Tax on your pension', 'https://www.gov.uk/tax-on-pension']],
      },
      {
        id: 'how-long-savings-last', t: 'How long will my retirement savings last?', d: 'A small change in what you take makes years of difference.', find: 'pension drawdown how much can i take each month safely run out of money 4% withdrawal rate',
        short: `It depends on what you take and how it grows. With ${m(200000)} and 4% growth, ${m(1200)} a month lasts about ${Math.round(years(1200))} years, and less if you raise it with prices.`,
        fig: x.line(['Take £1,200 a month', 'Take £800 a month'], [0, 5, 10, 15].map((n) => [n, n ? x.run('swp', { c: 200000, w: 1200, r: 4, n, step: 0 }).main : 200000, n ? x.run('swp', { c: 200000, w: 800, r: 4, n, step: 0 }).main : 200000]), `What is left of ${m(200000)}, growing 4% a year`),
        body: [
          ['The first years matter most', 'If shares fall just after you stop work, take less that year. Keep one or two years of spending in cash, so that you do not have to sell.'],
          ['Check it every year', 'Look at what is left, and change the monthly amount a little. That is better than one big cut later.'],
        ],
        avoid: ['Planning only to age 80. Many people live past 90.', 'Taking 10% a year because last year was good.'],
        tools: ['swp', 'retirement'], next: ['take-money-from-pension', 'how-much-to-retire', 'state-pension'],
      },
      {
        id: 'pension-credit', t: 'What is Pension Credit, and why do so many miss it?', d: 'A few pounds a week can open the door to thousands.', find: 'pension credit eligibility 238 week top up free tv licence winter fuel housing older low income claim backdate',
        short: 'It tops up your income to {{uk-credit-one}} a week if you are single, or {{uk-credit-two}} for a couple, once you reach State Pension age. Even £1 of it can bring other help.',
        fig: x.vs('It can also bring', ['Winter Fuel Payment kept in full', 'Warm Home Discount', 'Free TV Licence from 75', 'Help with rent and council tax', 'Free dental care and eye tests'], 'It does not stop you if', ['You own your home', 'You have some savings', 'You get a small pension']),
        body: [
          ['Savings', 'The first {{uk-credit-save}} does not matter at all. Above that, each £500 counts as £1 of income a week.'],
          ['How to claim', 'On GOV.UK or free by phone: 0800 99 1234. You can get up to three months of back pay.'],
          ['Is it for your mum or dad?', 'You can make the call together with them.'],
        ],
        avoid: ['Saying “others need it more”. It is money that is already meant for you.', 'Not asking again after a refusal, if you became ill or a carer.'],
        tools: ['budget'], next: ['attendance-allowance', 'winter-help', 'lower-council-tax'], src: [['GOV.UK: Pension Credit', 'https://www.gov.uk/pension-credit'], ['Age UK', 'https://www.ageuk.org.uk/']],
      },
    ],
  };
};
