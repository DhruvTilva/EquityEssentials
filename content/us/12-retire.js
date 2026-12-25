module.exports = (x) => {
  const m = x.inr, at = (s) => x.run('social-security', { full: 2000, start: s, live: 88 }).main, rmd = x.run('rmd', { age: 73, balance: 300000, grow: 5 });
  return {
    id: 'retire', name: 'Retirement, Social Security and Medicare', text: 'When to claim, when to sign up and what it pays.',
    topics: [
      {
        id: 'retirement-goal', t: 'How much do I need to retire?', d: 'A quick way to a number, and to a monthly amount.', find: 'retirement number 25x 4% rule how much save by age 401k balance average',
        short: 'Take the yearly spending that Social Security will not cover and multiply it by 25. If you need $24,000 a year on top of Social Security, aim for about $600,000.',
        fig: x.flow([['Yearly spending', '$48,000'], ['Minus Social Security', '−$24,000'], ['What you must cover', '$24,000'], ['Times 25', '$600,000']], 'An example'),
        body: [
          ['Where does 25 come from?', 'It matches taking out about 4% in the first year, and then raising it with prices. In the past that usually lasted 30 years. It is a guide, not a promise.'],
          ['You are far behind?', ['Save more of each raise.', 'From age 50, you may put extra into a 401(k) and an IRA.', 'Working two more years helps three times: more saving, fewer years to pay for, and a bigger Social Security check.', 'Moving somewhere cheaper can change everything.']],
        ],
        avoid: ['Waiting for a perfect plan. Start with 1% more of your pay.', 'Forgetting health costs before Medicare starts at 65.'],
        tools: ['retirement', '401k', 'swp'], next: ['when-to-claim-social-security', '401k-match', 'medicare-sign-up'], src: [['SSA: Your statement', 'https://www.ssa.gov/myaccount/']],
      },
      {
        id: 'when-to-claim-social-security', t: 'When should I start Social Security?', d: 'At 62, 67 or 70: how much each choice pays.', find: 'claim social security 62 67 70 full retirement age early break even spouse benefit',
        short: 'You can start from 62, but the check is about 30% smaller for life. Your full amount comes at 67 if you were born in 1960 or later. Each year you wait after that adds {{us-ss-wait}}, until 70.',
        fig: x.bars([['Start at 62', at(62), `${m(at(62))} a month`], ['Start at 67', at(67), `${m(at(67))} a month`], ['Start at 70', at(70), `${m(at(70))} a month`]], `If your full amount is ${m(2000)}`),
        body: [
          ['Starting early makes sense if', ['You are in poor health.', 'You need the money and have no other way.', 'You are the lower earner in a couple, and the other can wait.']],
          ['Waiting makes sense if', ['You expect to live past about 80.', 'You are still working.', 'You are the higher earner. Your husband or wife may keep your larger check after you die.']],
          ['Look at your own numbers', 'Make a free account at ssa.gov. Check that every year of pay is there, because the amount is based on your best 35 years.'],
        ],
        avoid: ['Starting at 62 because “it will run out”. Cuts are possible in the 2030s if Congress does nothing, but the program would still pay most of the money.', 'Forgetting that part of it can be taxed.'],
        tools: ['social-security', 'retirement'], next: ['work-and-social-security', 'survivor-benefits', 'medicare-sign-up'], src: [['SSA: Retirement', 'https://www.ssa.gov/retirement']],
      },
      {
        id: 'work-and-social-security', t: 'Can I work while I get Social Security?', d: 'Yes, but there is a limit until your full retirement age.', find: 'earnings limit social security working part time withheld 1 for every 2 taxed',
        short: 'Yes. Before your full retirement age, $1 is held back for every $2 you earn above {{ss-earn}} a year. After that age, you can earn as much as you like.',
        fig: x.bars([['You earn', 35560, '$35,560'], ['Above the limit', 10000, '$10,000'], ['Held back for the year', 5000, '$5,000']], 'An example for 2027'),
        body: [
          ['Is that money lost?', 'No. When you reach full retirement age, your check is raised to make up for the months that were held back.'],
          ['What counts?', 'Pay from a job and profit from your own work. Pensions, interest, dividends and 401(k) withdrawals do not.'],
          ['Is Social Security taxed?', 'It can be, if you have other income. You can ask for tax to be held back with Form W-4V. Some people aged 65 or over now pay less because of an extra deduction of up to {{senior-extra}}.'],
        ],
        avoid: ['Not telling Social Security how much you expect to earn. You may have to pay it back.', 'Starting early if you plan to keep a full-time job.'],
        tools: ['social-security', 'take-home'], next: ['when-to-claim-social-security', 'standard-deduction', 'medicare-sign-up'], src: [['SSA: Working while retired', 'https://www.ssa.gov/benefits/retirement/planner/whileworking.html']],
      },
      {
        id: 'medicare-sign-up', t: 'When do I sign up for Medicare?', d: 'Seven months around your 65th birthday. Do not miss them.', find: 'medicare enrollment age 65 part b late penalty still working employer insurance special enrollment',
        short: 'You have seven months: the three before the month you turn 65, that month, and the three after. Sign up in the first three, so cover starts on time. Missing it can mean a higher price for life.',
        fig: x.scale([['3 months before', 'Best time to join', 'Cover starts the month you turn 65'], ['Your birthday month', 'Still fine', 'Cover starts a little later'], ['3 months after', 'Last chance', 'Then a penalty may begin']], 'Your first sign-up window'),
        body: [
          ['Still working at 65?', 'If you or your spouse has cover from a current job with 20 or more workers, you can usually wait for Part B. You then have eight months after the job or cover ends. COBRA does not count.'],
          ['The late penalty', 'Part B costs {{us-late-b}} more for each full year you were late, usually for as long as you have it.'],
          ['Is it automatic?', 'Only if you already get Social Security. If not, apply at ssa.gov.'],
        ],
        avoid: ['Relying on COBRA or a retiree plan to delay Part B.', 'Putting money into an HSA in the six months before you sign up late.', 'Sharing your Medicare number with a caller.'],
        tools: ['budget'], next: ['medicare-parts', 'when-to-claim-social-security', 'hsa-or-fsa'], src: [['SSA: Sign up', 'https://www.ssa.gov/medicare/sign-up'], ['Medicare.gov', 'https://www.medicare.gov/']],
      },
      {
        id: 'medicare-parts', t: 'Original Medicare or Medicare Advantage?', d: 'Parts A, B, C and D in plain words.', find: 'medigap supplement part a b c d advantage plan difference cost premium 2027 network',
        short: 'Original Medicare lets you see almost any doctor who takes Medicare, but has no yearly limit on costs unless you add Medigap. Medicare Advantage has a limit and often extras, but uses a network and needs more approvals.',
        fig: x.vs('Original + Medigap + Part D', ['Any doctor who takes Medicare', 'Higher price each month', 'Few surprises later'], 'Medicare Advantage', ['Network of doctors', 'Low price each month', 'You pay more when you are ill']),
        body: [
          ['The parts', ['<b>Part A:</b> hospital. Free for most people who worked ten years.', '<b>Part B:</b> doctors. {{partb-month}} a month in 2027 for most people, with a {{partb-deductible}} yearly deductible.', '<b>Part D:</b> medicines. You pay at most {{partd-cap}} a year for covered ones.', '<b>Part C:</b> Medicare Advantage, which joins them in one private plan.']],
          ['Choose Medigap early', 'For six months after you start Part B at 65 or later, no company can refuse you. After that, in most states, they can ask about your health.'],
          ['Free advice', 'Your state’s SHIP program gives personal help and sells nothing.'],
        ],
        avoid: ['Choosing a plan from a TV ad.', 'Not checking that your doctors and medicines are covered.', 'Thinking you can always switch back easily.'],
        tools: ['budget'], next: ['medicare-sign-up', 'cheaper-medicine', 'long-term-care'], src: [['Medicare: Compare', 'https://www.medicare.gov/basics/get-started-with-medicare/get-more-coverage/your-coverage-options/compare-original-medicare-medicare-advantage'], ['SHIP: Free help', 'https://www.shiphelp.org/']],
      },
      {
        id: 'required-withdrawals', t: 'Do I have to take money out of my 401(k) or IRA?', d: 'Yes, from age 73, or pay a penalty.', find: 'rmd required minimum distribution age 73 penalty roth ira withdraw deadline december april',
        short: `Yes, from the year you turn 73. On ${m(300000)}, the first yearly amount is about ${m(rmd.main)}. You can wait until April 1 of the next year for the first one, but then you take two in one year.`,
        fig: x.flow([['Balance', 'On December 31 of last year'], ['Divide', 'By the number in the IRS table'], ['Take it out', 'By December 31'], ['Pay income tax', 'It counts as income']], 'How it works'),
        body: [
          ['What is not included', 'A Roth IRA, and Roth money in a 401(k), have no required withdrawals while you live. If you still work, you can often wait with that employer’s plan.'],
          ['You missed it?', 'Take it now and ask for relief with Form 5329. The penalty is {{us-rmd-penalty}}, or {{us-rmd-low}} if you fix it quickly.'],
          ['You do not need the money?', 'From age 70½, you can send it straight from an IRA to a charity. It counts as your withdrawal, and you pay no tax on it.'],
        ],
        avoid: ['Taking the first two in the same year without checking the tax.', 'Forgetting an old account.'],
        tools: ['rmd', 'swp'], next: ['old-401k', 'roth-or-traditional', 'when-someone-dies'], src: [['IRS: Required withdrawals', 'https://www.irs.gov/retirement-plans/retirement-plan-and-ira-required-minimum-distributions-faqs']],
      },
      {
        id: 'survivor-benefits', t: 'What does Social Security pay when a husband or wife dies?', d: 'You keep the larger of two checks, but you must apply.', find: 'widow widower survivor benefits spouse died children social security divorced 60',
        short: 'You can get the larger of your own check or theirs, not both. Widows and widowers can start from age 60, or earlier with a young child. Call 800-772-1213, because it does not always start by itself.',
        fig: x.bars([['Before: both checks', 3800, '$2,300 + $1,500'], ['After: the larger one', 2300, '$2,300']], 'An example for a retired couple'),
        body: [
          ['Who else can get it?', ['Children under 18, or up to 19 while in high school.', 'A divorced spouse, if the marriage lasted ten years or more.', 'A parent who depended on the person, in some cases.']],
          ['Two different checks', 'You may be able to start one benefit early and change to the other later, when it is larger. Ask for both amounts before you choose.'],
        ],
        avoid: ['Spending a payment that came after the death. It must usually go back.', 'Waiting. Some payments are not made for past months.'],
        tools: ['social-security', 'budget'], next: ['when-someone-dies', 'when-to-claim-social-security', 'life-insurance'], src: [['SSA: Survivors', 'https://www.ssa.gov/survivor']],
      },
      {
        id: 'long-term-care', t: 'Who pays for a nursing home or care at home?', d: 'Medicare mostly does not. Plan before you need it.', find: 'nursing home cost assisted living medicaid medicare home aide long term care insurance parents spend down',
        short: 'Medicare pays only for short care after a hospital stay. Long-term care is paid from savings, insurance, or Medicaid when most savings are gone. Married people can usually protect part of their money.',
        fig: x.vs('Medicare', ['Short rehab after the hospital', 'Some nursing at home', 'Not daily help with washing or eating'], 'Medicaid', ['Long nursing home stays', 'Care at home in many states', 'Only with low income and few savings']),
        body: [
          ['Find help close to you', 'Call the Eldercare Locator on 800-677-1116. It is free, and knows your local services.'],
          ['Do not give the house away', 'Medicaid usually looks back five years at gifts. Speak to an elder law attorney before you move any property.'],
          ['Veterans', 'Ask about “Aid and Attendance”, which helps many veterans and their widows or widowers.'],
        ],
        avoid: ['Signing nursing home papers that make you, the child, pay.', 'Buying care insurance without asking how much the price rose in the past.'],
        tools: ['budget', 'swp'], next: ['money-for-parents', 'medicaid', 'make-a-will'], src: [['Eldercare Locator', 'https://eldercare.acl.gov/']],
      },
    ],
  };
};
