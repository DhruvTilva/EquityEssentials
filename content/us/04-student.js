module.exports = (x) => {
  const m = x.inr, l = (r, n) => x.run('loan', { p: 30000, r, n, x: 0 });
  const rap = (agi, kids = 0) => Math.max(x.fact('rap-min'), (agi * Math.min(10, Math.ceil(agi / 10000) - 1)) / 1200 - kids * x.fact('rap-child'));
  return {
    id: 'student', name: 'College and student loans', text: 'Pay less for college, and choose the right way to repay.',
    topics: [
      {
        id: 'fafsa', t: 'What is the FAFSA, and should I fill it in?', d: 'One free form opens the door to grants, loans and work-study.', find: 'financial aid form pell grant fsa id student aid index deadline college money application',
        short: 'Yes, every year, even if you think your family earns too much. Colleges and states use this free form to decide on grants, loans and campus jobs. The form for the next school year normally opens by October 1.',
        fig: x.flow([['Make an account', 'StudentAid.gov, student and parent'], ['Fill in the form', 'Tax details can be brought in'], ['List your colleges', 'Up to 20 online'], ['Compare offers', 'Then accept the free money first']], 'From form to money'),
        body: [
          ['What you can get', ['<b>Pell Grant:</b> up to {{pell-grant}} a year for lower incomes. You do not pay it back.', '<b>State and college grants:</b> often first come, first served.', '<b>Work-study:</b> a part-time job linked to your college.', '<b>Federal loans:</b> usually safer than private ones.']],
          ['Your income has dropped?', 'The form looks at tax information from two years ago. Ask the college’s financial aid office for a review if you lost a job, divorced or had big medical bills.'],
        ],
        avoid: ['Paying someone to fill it in. It is free at StudentAid.gov.', 'Waiting for the college’s answer before you send it.', 'Missing your state’s deadline, which is often earlier.'],
        tools: ['goal', 'budget'], next: ['financial-aid-offer', 'private-or-federal-loans', 'save-for-college'], src: [['Federal Student Aid', 'https://studentaid.gov/h/apply-for-aid/fafsa']],
      },
      {
        id: 'financial-aid-offer', t: 'How do I compare college aid offers?', d: 'Find the real price, not the biggest “award”.', find: 'net price award letter scholarship loans tuition compare colleges cost',
        short: 'Take the full yearly cost and subtract only money you never repay: grants and scholarships. What is left is your real price. Loans and work-study are not discounts.',
        fig: x.bars([['Full cost for a year', 32000, '$32,000'], ['Grants and scholarships', 14000, '−$14,000'], ['Your real price', 18000, '$18,000']], 'An example offer'),
        body: [
          ['Questions for the college', ['Is the scholarship for all four years, and what grades keep it?', 'How much did prices rise in recent years?', 'What do graduates of this program earn?', 'Can you improve the offer? Show a better one from a similar college.']],
          ['How much debt is too much?', 'A common guide is to keep your total debt below what you expect to earn in your first year of work.'],
          ['Lower the price', 'Starting at a community college, living at home, or finishing one term early can save more than most scholarships.'],
        ],
        avoid: ['Counting a parent loan as aid.', 'Choosing by the name before you see the real price.', 'Paying for a “guaranteed scholarship” service.'],
        tools: ['loan', 'budget'], next: ['private-or-federal-loans', 'parent-plus-loans', 'fafsa'], src: [['College Scorecard', 'https://collegescorecard.ed.gov/']],
      },
      {
        id: 'private-or-federal-loans', t: 'Federal or private student loan?', d: 'Federal first. Private only for a gap you can afford.', find: 'subsidized unsubsidized sallie mae difference student loan type borrow',
        short: 'Use federal loans first. The rate is fixed, most need no credit check, and you can lower the payment if you earn less. Private loans depend on credit, often need a cosigner, and give little help in hard times.',
        fig: x.vs('Federal', ['Fixed rate set each year', 'Payments can follow your income', 'Some jobs lead to forgiveness'], 'Private', ['Rate depends on credit', 'Usually needs a cosigner', 'Few ways to pause or lower']),
        body: [
          ['Two kinds of federal loan', ['<b>Subsidized:</b> the government pays the interest while you study. For students with need.', '<b>Unsubsidized:</b> interest grows from the first day.']],
          ['What a loan costs', `${m(30000)} at 6.5% over 10 years is about ${m(l(6.5, 10).main)} a month, and ${m(l(6.5, 10).rows['Total interest'])} in interest.`],
          ['Refinancing', 'Turning federal loans into a private loan can lower the rate, but you lose every federal protection for good.'],
        ],
        avoid: ['Taking the full amount offered when you need less.', 'Refinancing federal loans while your job is not secure.', 'Cosigning without a plan to pay it all.'],
        tools: ['loan'], next: ['student-loan-payment', 'cosign-a-loan', 'financial-aid-offer'], src: [['Federal Student Aid: Loans', 'https://studentaid.gov/understand-aid/types/loans']],
      },
      {
        id: 'student-loan-payment', t: 'How can I lower my student loan payment?', d: 'The new income plan, the older one, and what they cost.', find: 'rap repayment assistance plan ibr income driven tiered standard lower monthly payment studentaid loan simulator',
        short: 'Choose a plan based on your income. The newest is the Repayment Assistance Plan, called RAP. You pay 1% to 10% of your income, and at least {{rap-min}} a month. A lower payment usually means paying for longer.',
        fig: x.bars([30000, 50000, 80000].map((a) => [`Income ${m(a)}`, rap(a), `${m(rap(a))} a month`]), 'RAP payment with no children (about)'),
        body: [
          ['Your main choices', ['<b>Standard:</b> fixed payments and the least interest.', '<b>RAP:</b> follows your income, takes {{rap-child}} a month off for each dependent, and ends after 30 years.', '<b>IBR:</b> an older income plan for people with older loans.']],
          ['Loans taken from July 2026', 'New federal loans from July 1, 2026 can use only the new standard plan or RAP. One new loan can also change the choices for your older ones, so ask before you borrow again.'],
          ['Find your best plan', 'Use the free Loan Simulator on StudentAid.gov. It shows the payment and total cost for your own loans.'],
          ['Forgiven later?', 'Since 2026, a balance forgiven under an income plan can count as taxable income. Public Service Loan Forgiveness does not.'],
        ],
        avoid: ['Paying a company to change your plan. It is free.', 'Forgetting to update your income each year. The payment can jump.', 'Choosing the lowest payment without looking at the total.'],
        tools: ['loan', 'take-home'], next: ['save-plan-ended', 'public-service-forgiveness', 'student-loan-default'], src: [['Loan Simulator', 'https://studentaid.gov/loan-simulator/']],
      },
      {
        id: 'save-plan-ended', t: 'The SAVE plan has ended. What should I do?', d: 'Find your own deadline and choose a plan before one is chosen for you.', find: 'college save plan forbearance ending 90 days notice switch plan servicer court',
        short: 'Pick a new plan. Your loan company sends a notice, and you have 90 days from that date. If you do nothing, you are moved to a standard plan, which can have a much higher payment.',
        fig: x.flow([['Find your notice', 'Email, mail or your account'], ['Note the deadline', '90 days from the notice'], ['Compare plans', 'With the Loan Simulator'], ['Apply', 'On StudentAid.gov']], 'Do this now'),
        body: [
          ['Where to check your date', 'Log in to StudentAid.gov and to your loan company’s website. Deadlines differ from person to person, so do not trust a date from social media.'],
          ['Which plan is next?', 'Many people choose between IBR and RAP. RAP uses your total income. IBR leaves out a basic amount first. Try both in the Loan Simulator.'],
          ['Working for a government or a charity?', 'Choose a plan that counts for [[/public-service-forgiveness|Public Service Loan Forgiveness]].'],
        ],
        avoid: ['Waiting because payments are paused. Interest may be growing.', 'Paying anyone who says they can keep you in SAVE.'],
        tools: ['loan', 'budget'], next: ['student-loan-payment', 'public-service-forgiveness', 'student-loan-default'], src: [['Federal Student Aid: SAVE', 'https://studentaid.gov/articles/save/']],
      },
      {
        id: 'public-service-forgiveness', t: 'Can my student loans be forgiven for my job?', d: 'Ten years in public service can clear the rest.', find: 'pslf teacher nurse government nonprofit 120 payments forgiveness employer certification',
        short: 'Yes, if you work full time for a government or a qualifying nonprofit and make 120 monthly payments on a qualifying plan. What is left of your federal Direct Loans is then forgiven, with no federal tax.',
        fig: x.flow([['Right employer', 'Government or 501(c)(3)'], ['Right loan', 'Federal Direct Loan'], ['Right plan', 'Income-based, usually'], ['120 payments', 'They need not be in a row']], 'All four must be true'),
        body: [
          ['Do this every year', 'Use the PSLF Help Tool and have your employer sign the form. Each year you fix problems while they are still small.'],
          ['Teachers', 'There is also Teacher Loan Forgiveness after five years at a listed school. The same years cannot count for both, so compare first.'],
          ['The employer rules changed in July 2026', 'A small number of employers can now lose their status. Check yours again in the official employer search.'],
        ],
        avoid: ['Working ten years before you send the first form.', 'Refinancing with a private lender. That ends it.', 'Paying extra each month. If you will be forgiven, extra payments only reduce what is forgiven.'],
        tools: ['loan'], next: ['student-loan-payment', 'save-plan-ended', 'private-or-federal-loans'], src: [['PSLF Help Tool', 'https://studentaid.gov/pslf/']],
      },
      {
        id: 'student-loan-default', t: 'I cannot pay my student loans. What happens?', d: 'Act before 270 days, and it is much easier to fix.', find: 'default delinquent wage garnishment tax refund taken rehabilitation consolidation collections behind',
        short: 'Call your loan company now and ask for a plan based on your income, which can be as low as {{rap-min}} a month. After about 270 days without paying, federal loans go into default, which is far worse.',
        fig: x.scale([['1 day late', 'Behind', 'Call and change your plan'], ['90 days', 'On your credit report', 'Your score drops'], ['270 days', 'Default', 'The whole debt is due, and collection can begin']], 'What happens over time'),
        body: [
          ['Already in default?', ['<b>Rehabilitation:</b> make nine agreed payments in ten months. The default is then removed from your report.', '<b>Consolidation:</b> one new loan, much faster, but the default mark stays.']],
          ['Can they take my wages or tax refund?', 'The law allows it for federal loans, without going to court. The government paused this in January 2026, and it can start again. Check StudentAid.gov, and use the pause to get out of default.'],
          ['Private loans', 'These lenders must normally sue first. Ask them for a hardship plan, and read what to do if you are [[/sued-for-debt|sued]].'],
        ],
        avoid: ['Hiding from the calls. Your options get fewer each month.', 'Paying a “forgiveness” company.', 'Forgetting to tell your loan company that you moved.'],
        tools: ['budget', 'loan'], next: ['student-loan-payment', 'wages-taken', 'debt-collector'], src: [['Federal Student Aid: Default', 'https://studentaid.gov/manage-loans/default']],
      },
      {
        id: 'parent-plus-loans', t: 'Should parents borrow for college?', d: 'New limits, and why your own retirement comes first.', find: 'parent plus loan limit 65000 20000 cap retirement parents pay for college',
        short: 'Be careful. The debt is yours, not your child’s. For most new borrowers, the limit is now {{plus-year}} a year and {{plus-life}} in total for each child. New Parent PLUS loans cannot use income-based plans.',
        fig: x.vs('Before you borrow', ['Your child’s own federal loans first', 'Grants and a cheaper college', 'Paying part from monthly income'], 'Warning signs', ['Less than 10 years to retirement', 'You still have card debt', 'You would stop your 401(k)']),
        body: [
          ['Why your retirement comes first', 'Your child can borrow for college. Nobody lends you money for retirement.'],
          ['Agree on it as a family', 'Say clearly how much you can pay each year before your child chooses a college. It is a kinder talk in October than in April.'],
        ],
        avoid: ['Borrowing the full amount because it is approved. Approval does not check whether you can afford it.', 'Using a home equity loan and putting your house at risk.'],
        tools: ['loan', 'retirement'], next: ['financial-aid-offer', 'save-for-college', 'retirement-goal'], src: [['Federal Student Aid: Parent PLUS', 'https://studentaid.gov/understand-aid/types/loans/plus/parent']],
      },
      {
        id: 'save-for-college', t: 'What is a 529 plan?', d: 'Tax-free growth for school, with more freedom than before.', find: '529 college savings plan education account roth rollover unused grandparents state tax deduction',
        short: 'It is a savings account for education. The money is invested, and growth is free of federal tax when you spend it on school costs. Many states also give you a tax break for paying in.',
        fig: x.line(['Invested at 6%', 'What you put in'], [0, 6, 12, 18].map((n) => [n, n ? x.run('sip', { m: 150, r: 6, n, step: 0 }).main : 0, 1800 * n]), `${m(150)} a month from birth`),
        body: [
          ['What if my child does not go to college?', ['Change it to a brother, sister or cousin.', 'Use it for trade school or an apprenticeship.', 'Move some to the child’s Roth IRA. The account must be at least 15 years old, and there are yearly and lifetime limits.', 'Take it out. You pay tax and a {{us-early}} penalty on the growth only.']],
          ['Which plan?', 'Look at your own state first, for the tax break. If there is none, choose any state’s plan with low fees.'],
        ],
        avoid: ['Saving for college before you have an emergency fund and your 401(k) match.', 'Buying a high-fee plan through a salesperson.', 'Keeping it all in shares in the last few years before college.'],
        tools: ['college', 'sip', 'goal'], next: ['trump-accounts', 'fafsa', 'parent-plus-loans'], src: [['SEC: 529 plans', 'https://www.investor.gov/introduction-investing/general-resources/news-alerts/alerts-bulletins/investor-bulletins/introduction-529-plans-investor-bulletin']],
      },
    ],
  };
};
