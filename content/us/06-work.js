module.exports = (x) => {
  const m = x.inr, p = x.run('take-home', { salary: 60000, state: 'IL', status: 'single', per: '26', give: 0, health: 0, local: 0 });
  const y = x.P.years, last = Object.keys(y).sort().at(-1), K = y[last].k401, match = x.run('401k', { salary: 60000, give: 6, match: 50, upTo: 6, age: 30, retire: 65, balance: 0, rate: 6, raise: 2 }), none = x.run('401k', { salary: 60000, give: 6, match: 0, upTo: 6, age: 30, retire: 65, balance: 0, rate: 6, raise: 2 });
  const rows = Object.entries(p.rows).filter(([k]) => /tax|Social|Medicare/.test(k));
  return {
    id: 'work', name: 'Job and pay', text: 'Your paycheck, your 401(k), and what to do when a job ends.',
    topics: [
      {
        id: 'smaller-paycheck', t: 'Why is my paycheck smaller than my salary?', d: 'What comes out, line by line.', find: 'gross net pay fica deductions pay stub taxes taken out take home',
        short: `Federal tax, Social Security, Medicare and usually state tax come out before you are paid. On ${m(60000)} in Illinois, a single person takes home about ${m(p.rows['Take-home pay each year'])} a year, before any insurance or 401(k).`,
        fig: x.bars(rows.map(([k, v]) => [k, v, m(v)]), `What comes out of ${m(60000)} in a year (single, Illinois)`),
        body: [
          ['Read your pay stub', ['<b>Gross pay:</b> before anything is taken.', '<b>FICA:</b> Social Security at {{us-ss-share}} and Medicare at {{us-medicare-share}}. Your employer pays the same again.', '<b>Pre-tax:</b> health insurance and 401(k). These lower your income tax.', '<b>Net pay:</b> what reaches your bank.']],
          ['It suddenly changed?', 'Look for a new insurance price, a new Form W-4, or a missing shift. Ask payroll soon, because small mistakes are easy to correct early.'],
        ],
        avoid: ['Planning rent or a car from your gross pay.', 'Never opening the stub. Mistakes can run for months.'],
        open: { 'take-home': [{ salary: 60000, state: 'IL', status: 'single' }] }, tools: ['payslip', 'take-home', 'pay-rate', 'budget'], next: ['form-w4', 'tax-brackets', 'make-a-budget'],
      },
      {
        id: '401k-match', t: 'What is a 401(k) match?', d: 'The best return most people will ever get.', find: '401k employer match vesting free money contribution limit how much should i put in 403b',
        short: 'Your employer adds money when you save for retirement. A common offer is 50 cents for each dollar, on the first 6% of your pay. Save at least enough to get all of it.',
        fig: x.bars([['With the match', match.main, m(match.main)], ['Without a match', none.main, m(none.main)]], `Saving 6% of ${m(60000)} from age 30 to 65, at 6% a year`),
        body: [
          ['Three things to ask HR', ['How much is the match, and on how much of my pay?', 'When is it really mine? This is called vesting, and it can take up to six years.', 'What will my money be put in if I do not choose?']],
          ['Not sure what to choose?', 'A target-date fund with the year you plan to retire is a simple start. It becomes safer as you get older.'],
          ['The yearly limit', `You can put in up to ${m(K)} of your own pay in ${last}, and more from age 50.`],
        ],
        avoid: ['Saving 3% because that was the default, when the match goes to 6%.', 'Leaving a few weeks before the match becomes yours.', 'Cashing out when you change jobs.'],
        tools: ['401k', 'ira', 'retirement'], next: ['roth-or-traditional', 'old-401k', 'start-investing'], src: [['IRS: 401(k) plans', 'https://www.irs.gov/retirement-plans/401k-plans']],
      },
      {
        id: 'old-401k', t: 'What should I do with a 401(k) from an old job?', d: 'Move it or leave it, but do not cash it out.', find: 'rollover 401k ira leave job transfer cash out penalty forgotten lost account',
        short: 'You can leave it, move it to your new employer’s plan, or move it to an IRA. Ask for a direct rollover, so no tax is taken. Cashing out costs income tax, usually plus a {{us-early}} penalty before age 59½.',
        fig: x.bars([['Moved to an IRA', 10000, 'all $10,000 stays'], ['Cashed out at 30', 6800, 'about $6,800 left']], 'An old account with $10,000 (22% tax bracket)'),
        body: [
          ['Which is best?', ['<b>New 401(k):</b> simple, everything in one place.', '<b>IRA:</b> more choice, and you control it.', '<b>Leave it:</b> fine if the fees are low and the balance is above {{us-small-plan}}. Smaller accounts can be moved out for you.']],
          ['Do it safely', 'Open the new account first, and ask the old plan to send the money straight there. If a check comes in your own name, you have 60 days to put it all in.'],
          ['Lost track of one?', 'Search the government’s Retirement Savings Lost and Found.'],
        ],
        avoid: ['Taking a check made out to you. {{us-held-back}} is held back for tax.', 'Leaving it in cash after the move. You must choose an investment.'],
        tools: ['401k', 'ira', 'lumpsum'], next: ['401k-match', 'roth-or-traditional', 'lost-your-job'], src: [['IRS: Rollovers', 'https://www.irs.gov/retirement-plans/plan-participant-employee/rollovers-of-retirement-plan-and-ira-distributions'], ['Retirement Savings Lost and Found', 'https://lostandfound.dol.gov/']],
      },
      {
        id: 'lost-your-job', t: 'I lost my job. What should I do first?', d: 'The first week matters: unemployment, health cover and bills.', find: 'laid off fired severance unemployment first steps health insurance bills layoff',
        short: 'Apply for unemployment in the first week. Then sort out health insurance within 60 days, cut your spending to the basics, and call lenders before you miss a payment.',
        fig: x.flow([['Day 1', 'Ask about final pay, severance and insurance'], ['This week', 'Apply for unemployment'], ['Within 60 days', 'Choose new health cover'], ['Before each due date', 'Call lenders and ask for help']], 'The first two months'),
        body: [
          ['Before you sign for severance', 'You can usually take time to read it. Check what you give up, and whether you were owed unused vacation pay. If you are 40 or over, federal law normally gives you at least 21 days to decide.'],
          ['Health insurance', 'Compare [[/cobra|COBRA]] with a Marketplace plan. Losing job cover lets you join a Marketplace plan at any time of year. With little income, [[/medicaid|Medicaid]] may be free.'],
          ['Pay in this order', 'Housing, food, power, phone, and the car you need to look for work. Then debts.'],
        ],
        avoid: ['Waiting to apply because you got severance. Ask your state how it counts.', 'Cashing out your 401(k) in the first month.', 'Paying for a job. Real employers never charge you.'],
        tools: ['budget', 'goal'], next: ['unemployment-benefits', 'cobra', 'fake-jobs'], src: [['CareerOneStop', 'https://www.careeronestop.org/']],
      },
      {
        id: 'unemployment-benefits', t: 'How do I get unemployment benefits?', d: 'Apply in the state where you worked, and claim every week.', find: 'unemployment insurance apply denied appeal weekly claim how much how long state',
        short: 'Apply on your state’s official website as soon as your job ends. It is usually for people who lost work through no fault of their own. You must then confirm every week or two that you are looking for work.',
        fig: x.flow([['Collect details', 'Employer, dates, pay'], ['Apply online', 'In the state where you worked'], ['Claim each week', 'Even while you wait'], ['Keep a job search list', 'They may ask for it']], 'How it works'),
        body: [
          ['How much, and for how long?', 'It replaces part of your pay, up to a limit set by each state. Many states pay for up to 26 weeks, and some for much less. It counts as income for federal tax, so ask them to hold some back.'],
          ['Refused?', 'Appeal by the date on the letter, often only 10 to 30 days. Keep claiming each week while you wait. Many people win when they explain what really happened.'],
          ['You quit, or were part-time?', 'Some people can still get it, for example after unsafe work or a big cut in hours. Apply and let the state decide.'],
        ],
        avoid: ['Fake websites. The real one normally ends in .gov.', 'Not reporting part-time pay. You must repay it, with a penalty.', 'Missing a weekly claim.'],
        tools: ['budget'], next: ['lost-your-job', 'food-stamps', 'find-help'], src: [['Find your state’s office', 'https://www.careeronestop.org/LocalHelp/UnemploymentBenefits/find-unemployment-benefits.aspx']],
      },
      {
        id: 'compare-job-offers', t: 'How do I compare two job offers?', d: 'The bigger salary is not always the better pay.', find: 'salary negotiation total compensation benefits offer raise ask for more negotiate',
        short: 'Add up salary, bonus, the 401(k) match and what the employer pays for health insurance. Then subtract your travel costs. After that, ask for more, politely and with a number.',
        fig: x.bars([['Job A: $70,000, weak benefits', 70500, 'worth about $70,500'], ['Job B: $66,000, good benefits', 74500, 'worth about $74,500']], 'An example of total value'),
        body: [
          ['What to compare', ['Your share of the health insurance price, and the deductible.', '401(k) match, and when it is yours.', 'Paid days off.', 'Travel time and cost, or working from home.', 'Take-home pay, if the jobs are in different states.']],
          ['How to ask for more', '“Thank you, I am excited about this. Based on the role and my experience, I was hoping for $72,000. Is there room?” Then stop talking and wait.'],
          ['They cannot raise the pay?', 'Ask for a signing bonus, more days off or a review after six months.'],
        ],
        avoid: ['Giving your lowest number first.', 'Leaving your job before the new offer is in writing.', 'Lying about another offer.'],
        tools: ['job-offer', 'take-home', 'pay-rate'], next: ['smaller-paycheck', '401k-match', 'choose-health-plan'],
      },
      {
        id: 'unpaid-wages', t: 'My employer did not pay me. What can I do?', d: 'Unpaid hours, missing overtime or a late last paycheck.', find: 'wage theft overtime final paycheck last check owed labor department complaint minimum wage',
        short: 'Write down your hours, ask for the money in writing, and then make a free complaint to your state labor office or the US Department of Labor. It is illegal to punish you for asking.',
        fig: x.flow([['Write it down', 'Dates, hours, pay stubs'], ['Ask in writing', 'Email is fine'], ['Make a complaint', 'State or federal, free'], ['Small claims or a lawyer', 'If nothing happens']], 'Step by step'),
        body: [
          ['Your basic rights', ['Overtime is normally time and a half for hours above 40 in a week, for most hourly workers.', 'Work before and after your shift counts.', 'Your last paycheck has a deadline in most states.', 'These rights cover workers without legal papers too.']],
          ['Do not wait too long', 'For federal claims, you usually have two years.'],
        ],
        avoid: ['Relying on memory. Take photos of schedules.', 'Signing a paper that says you were paid in full when you were not.'],
        tools: ['pay-rate'], next: ['small-claims', 'smaller-paycheck', 'lost-your-job'], src: [['Department of Labor: Wages', 'https://www.dol.gov/agencies/whd/contact/complaints']],
      },
    ],
  };
};
