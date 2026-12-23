module.exports = (x) => {
  const m = x.inr, U = x.P, f = x.fact, S = 'https://www.canada.ca/en/services/benefits/publicpensions/', cp = (s) => (s === 60 ? 640 : s === 70 ? 1420 : 1000), rt = (n) => x.run('sip', { m: 300, r: 5, n, step: 0, inf: 0 }).main;
  return {
    id: 'retire', name: 'Pensions and retirement', text: 'CPP, OAS, RRSP, and how they fit together.',
    topics: [
      {
        id: 'how-much-to-retire', t: 'How much do I need to retire?', d: 'Less than the scary headlines say.', find: 'how much money to retire canada 1.7 million average income needed 70% rule cpp oas gap',
        short: 'Start with your spending, not with a big number. Take off CPP, OAS and any work pension. Multiply what is missing in a year by about 25. That is a rough goal for your savings.',
        fig: x.flow([['You will spend', m(42000) + ' a year'], ['CPP and OAS', '– ' + m(20000)], ['Missing', m(22000) + ' a year'], ['× 25', m(550000)]], 'An example for one person'),
        body: [
          ['Spending usually falls', 'No mortgage, no saving for retirement, less tax. Many people need about 60% to 80% of what they earned.'],
          ['See your own numbers', 'Your My Service Canada Account shows your CPP estimate in a minute.'],
        ],
        avoid: ['Giving up because the goal looks large.', 'Forgetting that prices rise.'],
        tools: ['retirement', 'inflation', 'sip'], next: ['cpp-explained', 'oas-explained', 'late-start-retirement'], src: [['Canadian Retirement Income Calculator', S + 'cpp/retirement-income-calculator.html']],
      },
      {
        id: 'cpp-explained', t: 'How much CPP will I get?', d: 'Most people do not get the maximum.', find: 'cpp amount average maximum 2026 2027 how calculated qpp apply payment dates retirement pension',
        short: 'It depends on how much and how long you paid in. A new pension at 65 is about {{ca-cpp-average}} a month on average. The maximum in 2026 is {{ca-cpp-max}}. You must apply. It does not start by itself.',
        fig: x.bars([['Average', f('ca-cpp-average'), '{{ca-cpp-average}}'], ['Maximum', f('ca-cpp-max'), '{{ca-cpp-max}}']], 'New CPP pension at 65, each month'),
        body: [
          ['Check for mistakes', 'Look at your record in your My Service Canada Account. A missing year can lower your pension.'],
          ['You raised small children?', 'Ask for the “child-rearing provision”. Years with little pay for a child under 7 can be left out.'],
          ['In Quebec', 'You get the QPP, from Retraite Québec. It works in a similar way.'],
        ],
        avoid: ['Applying late. You get at most 12 months of back pay.', 'Counting on the maximum.'],
        tools: ['cpp', 'retirement'], next: ['when-to-take-cpp', 'oas-explained', 'how-much-to-retire'], src: [['CPP retirement pension', S + 'cpp.html']],
      },
      {
        id: 'when-to-take-cpp', t: 'Should I take CPP at 60, 65 or 70?', d: 'Waiting pays more, for life.', find: 'when to start cpp 60 vs 65 vs 70 best age 0.6% 0.7% break even delay reduction 36% 42%',
        short: 'At 60, you get {{ca-cpp-early}} less, for life. At 70, you get {{ca-cpp-late}} more. If you are healthy and have other money to live on, waiting usually pays. If you are ill or need the money, start earlier.',
        fig: x.bars([['At 60', cp(60), m(cp(60))], ['At 65', cp(65), m(cp(65))], ['At 70', cp(70), m(cp(70))]], `If you would get ${m(1000)} a month at 65`),
        body: [
          ['When does waiting win?', 'Usually if you live past your early 80s. Try your own numbers in our [[cpp|CPP calculator]].'],
          ['You already started?', 'You can cancel within 12 months if you pay back what you got.'],
          ['OAS can wait too', 'It grows {{ca-oas-month}} for each month after 65, up to {{ca-oas-late}} at 70.'],
        ],
        avoid: ['Taking it at 60 only because a friend did.', 'Waiting past 70. It does not grow any more.'],
        tools: ['cpp'], next: ['cpp-explained', 'oas-explained', 'gis-explained'], src: [['When to start your pension', S + 'cpp/cpp-benefit/when-start.html']],
      },
      {
        id: 'oas-explained', t: 'What is Old Age Security, and do I qualify?', d: 'You do not need to have worked.', find: 'oas old age security amount 2027 age 65 how many years in canada immigrant partial apply clawback',
        short: 'It is a monthly pension from 65, paid for by taxes. In early 2027, the full amount is about {{ca-oas}} a month, and {{ca-oas-older}} from age 75. You need at least 10 years in Canada after 18, and 40 years for all of it.',
        fig: x.bars([['10 years', f('ca-oas') / 4, m(f('ca-oas') / 4)], ['20 years', f('ca-oas') / 2, m(f('ca-oas') / 2)], ['40 years', f('ca-oas'), '{{ca-oas}}']], 'Each month at 65, by years in Canada after age 18'),
        body: [
          ['Does it start by itself?', 'For many people, yes. If you get no letter in the month after you turn 64, apply.'],
          ['High income?', 'If your own income is above {{ca-clawback}} (for 2025), you give back 15 cents for each extra dollar.'],
          ['Less than 10 years?', 'Time in some other countries can count, if Canada has a pension agreement with them.'],
        ],
        avoid: ['Living abroad for more than six months without telling them, if you have less than 20 years in Canada.', 'Forgetting GIS if your income is low.'],
        tools: ['retirement'], next: ['gis-explained', 'when-to-take-cpp', 'new-to-canada'], src: [['Old Age Security', S + 'old-age-security.html']],
      },
      {
        id: 'gis-explained', t: 'What is GIS, and who can get it?', d: 'Extra money for older people with a low income.', find: 'guaranteed income supplement gis amount income limit single couple apply allowance 60 64 widow survivor',
        short: 'If you get OAS and your income is low, GIS adds up to {{ca-gis}} a month for a single person. It is tax-free. A single person can get some if their income, without OAS, is under {{ca-gis-limit}} a year.',
        fig: x.flow([['65 or older', 'And you get OAS'], ['Low income', 'OAS is not counted'], ['Ask for it', 'Once, if not automatic'], ['File your tax', 'By April 30, every year']], 'How to keep it'),
        body: [
          ['Age 60 to 64?', 'If your partner gets GIS, or your partner has died, you may get the Allowance.'],
          ['RRSP or TFSA?', 'Money from an RRSP counts as income and can cut GIS by half of it or more. TFSA money does not count.'],
        ],
        avoid: ['Not filing a tax return. GIS stops in July.', 'Taking a large sum from an RRSP in one year without a plan.'],
        tools: ['tfsa'], next: ['oas-explained', 'missing-benefits', 'tfsa-or-rrsp-first'], src: [['Guaranteed Income Supplement', S + 'old-age-security/guaranteed-income-supplement.html']],
      },
      {
        id: 'what-is-rrsp', t: 'What is an RRSP, and how much can I put in?', d: 'Pay less tax now, and pay it later.', find: 'rrsp contribution limit 18% room deadline march 1 2027 refund how works spousal rrsp over contribute',
        short: `You put money in and take it off your income, so you pay less tax this year. It grows without tax, and you pay tax when you take it out. Your new room each year is ${U.rrspShare}% of last year’s pay, up to a limit.`,
        fig: x.bars([['You put in', 5000, m(5000)], ['Tax you save', x.run('rrsp', { income: 80000, a: 5000, t: 30, n: 10, r: 5 }).main, m(x.run('rrsp', { income: 80000, a: 5000, t: 30, n: 10, r: 5 }).main)]], 'If your tax rate is 30%'),
        body: [
          ['Where is my number?', 'On your notice of assessment, or in your CRA account. Unused room stays for later years.'],
          ['The date', 'What you put in by March 1, 2027 can count for your 2026 return.'],
          ['Couples', 'With a “spousal RRSP”, the one who earns more pays in, and the other takes it out later at a lower tax rate.'],
        ],
        avoid: ['Taking it out early. The bank keeps 10% to 30% for tax, and the room is lost.', 'Leaving it in cash. An RRSP is only a box, so choose what goes in it.'],
        tools: ['rrsp', 'tfsa-or-rrsp'], next: ['tfsa-or-rrsp-first', 'choose-funds', 'rrif-explained'], src: [['CRA: RRSPs', 'https://www.canada.ca/en/revenue-agency/services/tax/individuals/topics/rrsps-related-plans.html']],
      },
      {
        id: 'rrif-explained', t: 'What happens to my RRSP at 71?', d: 'It becomes an income.', find: 'rrif convert rrsp 71 minimum withdrawal 5.28% annuity withholding tax age spouse pension income splitting',
        short: 'By the end of the year you turn 71, you must close your RRSP. Most people move it to a RRIF, and nothing is taxed that day. From the next year, you must take out a minimum, about 5.3% at 71, and a bit more each year.',
        fig: x.bars([['Age 71', 5.28, '5.28%'], ['Age 75', 5.82, '5.82%'], ['Age 80', 6.82, '6.82%'], ['Age 90', 11.92, '11.92%']], 'The least you must take out each year'),
        body: [
          ['Good to know', ['Use the age of a younger partner for a lower minimum.', 'You can put what you do not need into a TFSA.', 'From 65, up to half of RRIF income can be split with a partner for tax.']],
          ['Take some out earlier?', 'If your income is low between 60 and 71, taking a little each year can lower your tax later.'],
        ],
        avoid: ['Doing nothing. The bank may close it, and all of it is taxed.', 'Selling in a panic to make the payment. Keep a year of it in cash.'],
        tools: ['rrif', 'swp', 'retirement'], next: ['money-last-retirement', 'gis-explained', 'what-is-rrsp'], src: [['CRA: RRIF', 'https://www.canada.ca/en/revenue-agency/services/tax/individuals/topics/registered-retirement-income-fund-rrif.html']],
      },
      {
        id: 'late-start-retirement', t: 'I am 50 with no retirement savings. Is it too late?', d: 'No. You have more help than you think.', find: 'no retirement savings 50 55 60 late start canada what to do catch up cpp oas gis',
        short: 'No. CPP and OAS will give you a base for life. Clear costly debt, save what you can in a TFSA, and think about working one or two years longer. Each of those helps a lot.',
        fig: x.bars([['5 years', rt(5), m(rt(5))], ['10 years', rt(10), m(rt(10))], ['15 years', rt(15), m(rt(15))]], `If you save ${m(300)} a month, at 5% a year`),
        body: [
          ['The strongest steps', ['Take CPP later, if you can.', 'Reach 65 without a mortgage or card debt.', 'Take the match at work.', 'If your income will be low, use a TFSA and not an RRSP.']],
        ],
        avoid: ['High-risk bets to catch up.', 'Helping adult children with money that you need yourself.'],
        tools: ['sip', 'retirement', 'cpp'], next: ['when-to-take-cpp', 'gis-explained', 'which-goal-first'],
      },
      {
        id: 'money-last-retirement', t: 'How do I make my savings last?', d: 'A yearly amount, and some cash.', find: '4% rule canada how much withdraw retirement annuity order withdraw rrsp tfsa non registered market drop',
        short: 'Many people start by taking about 4% in the first year and raising it with prices. Keep one or two years of spending in safe savings, so that you do not have to sell when markets fall.',
        fig: x.bars([[m(250000), 10000, m(10000)], [m(500000), 20000, m(20000)], [m(750000), 30000, m(30000)]], 'What 4% gives you in the first year'),
        body: [
          ['Which account first?', 'Often a mix: some RRSP or RRIF while your tax is low, and the TFSA last. Someone who charges by the hour can check your plan.'],
          ['Want no worry?', 'An [[/annuity-explained|annuity]] pays you for life.'],
        ],
        avoid: ['Taking the same large amount after a bad year.', 'Being so careful that you never enjoy it.'],
        tools: ['swp', 'retirement'], next: ['rrif-explained', 'annuity-explained', 'financial-advisor'],
      },
      {
        id: 'annuity-explained', t: 'What is an annuity?', d: 'Trade a lump sum for pay for life.', find: 'life annuity canada good idea how much per month guaranteed insurance company inflation rates male female',
        short: 'You give an insurance company a sum, and it pays you every month for life. You cannot outlive it. But you usually cannot get the money back, and prices may rise faster than the payment.',
        fig: x.vs('Good', ['Pays for life', 'No market worry'], 'Not so good', ['You cannot change your mind', 'Often no rise with prices', 'Less for your family']),
        body: [
          ['A middle way', 'Use a part of your savings, enough so that CPP, OAS and the annuity pay your basic bills.'],
          ['Shop around', 'Ask at least three companies on the same day. The payments differ.'],
        ],
        avoid: ['Putting in everything.', 'Buying one if you are seriously ill.'],
        tools: ['retirement', 'inflation'], next: ['money-last-retirement', 'rrif-explained', 'how-much-to-retire'],
      },
    ],
  };
};
