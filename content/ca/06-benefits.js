module.exports = (x) => {
  const m = x.inr, U = x.P, f = x.fact, G = 'https://www.canada.ca/en/', R = G + 'revenue-agency/services/child-family-benefits/', b = (i) => x.run('child-benefit', { under: 1, over: 1, income: i }).main;
  return {
    id: 'benefits', name: 'Benefits and help', text: 'Money from the government that you may be missing.',
    topics: [
      {
        id: 'missing-benefits', t: 'What benefits am I missing?', d: 'Most start with one tax return.', find: 'government benefits canada list eligible low income benefits finder free money not claimed',
        short: 'File your tax return first, even with no income. That one step can start the grocery benefit, child benefit and provincial credits. Then use the government’s Benefits Finder, which takes a few minutes.',
        fig: x.flow([['Tax return', 'Every year'], ['CRA account', 'Direct deposit, address'], ['Benefits Finder', 'Free, no name needed'], ['211', 'Local help']], 'Four steps'),
        body: [
          ['Often missed', ['[[/gis-explained|GIS]] for people over 65 with a low income.', 'The [[/disability-tax-credit|disability tax credit]], also for a child or parent.', 'The [[/workers-benefit|workers benefit]].', 'The [[/education-savings|learning bond]] for a child, with no money from you.']],
          ['Did not file for years?', 'You can still file. The CRA can often pay older benefits for up to ten years back.'],
        ],
        avoid: ['Paying someone a part of your benefits to apply.', 'Texts with a link to “accept” a government payment.'],
        tools: ['child-benefit', 'budget'], next: ['groceries-benefit', 'do-i-need-to-file', 'dental-and-drugs'], src: [['Benefits Finder', 'https://benefitsfinder.services.gc.ca/hm']],
      },
      {
        id: 'groceries-benefit', t: 'What is the Canada Groceries and Essentials Benefit?', d: 'The new name for the GST credit.', find: 'cgeb gst hst credit payment dates grocery rebate how much single couple july october january april',
        short: 'It is tax-free money four times a year for people with low and modest incomes. It replaced the GST/HST credit in July 2026. A single person can get up to {{ca-grocery-one}} a year.',
        fig: x.bars([['One person', f('ca-grocery-one'), '{{ca-grocery-one}}'], ['Couple', f('ca-grocery-two'), '{{ca-grocery-two}}'], ['Each child, extra', f('ca-grocery-child'), '{{ca-grocery-child}}']], 'The most for one year, July 2026 to June 2027'),
        body: [
          ['How do I apply?', 'You do not. File your tax return, and the CRA works it out. If you are new in Canada, send form RC151, or RC66 if you have children.'],
          ['When does it come?', 'In July, October, January and April, usually around the 5th.'],
          ['You are 18?', 'File your return now. It can start after you turn 19.'],
        ],
        avoid: ['Links in texts that offer a “grocery rebate”.', 'Moving without telling the CRA.'],
        tools: ['budget', 'gst-hst'], next: ['missing-benefits', 'workers-benefit', 'child-benefit-explained'], src: [['CRA: Groceries and Essentials Benefit', R + 'canada-groceries-essentials-benefit.html']],
      },
      {
        id: 'child-benefit-explained', t: 'How much Canada Child Benefit will I get?', d: 'It depends on your family’s income.', find: 'ccb child tax benefit amount calculator payment date july apply newborn shared custody stopped',
        short: `For each child under 6, you can get up to ${m(U.child.under)} a year, and ${m(U.child.over)} for each child from 6 to 17. It starts to fall when your family’s net income passes ${m(U.child.from)}. It is tax-free.`,
        fig: x.bars([[m(35000), b(35000), m(b(35000))], [m(75000), b(75000), m(b(75000))], [m(130000), b(130000), m(b(130000))]], 'Each month for two children, one under 6, by family income'),
        body: [
          ['How do I get it?', 'The easiest way is when you register the birth. Or apply in your CRA account.'],
          ['It stopped. Why?', ['You or your partner did not file a tax return.', 'You separated or moved and did not tell the CRA.', 'They sent a letter to check your details, and nobody answered.']],
          ['Shared custody', 'If the child lives with each of you 40% to 60% of the time, each parent gets half of their own amount.'],
        ],
        avoid: ['Waiting months to apply. Older months need extra proof.', 'Not telling the CRA that you live with a partner. You may have to pay it back.'],
        tools: ['child-benefit'], next: ['having-a-baby', 'childcare-costs', 'groceries-benefit'], src: [['CRA: Canada Child Benefit', R + 'canada-child-benefit.html']],
      },
      {
        id: 'workers-benefit', t: 'What is the Canada Workers Benefit?', d: 'Extra money when you work but earn little.', find: 'cwb canada workers benefit advance payment low income schedule 6 how much disability supplement',
        short: 'It is a tax refund for people who work and have a low income. You ask for it on your tax return with Schedule 6. After that, half of it can come early, in July, October and January, without applying.',
        fig: x.flow([['Work', 'At least ' + m(3000) + ' in the year'], ['File', 'With Schedule 6'], ['Refund', 'In spring'], ['Next year', 'Half comes in advance']], 'How it reaches you'),
        body: [
          ['Who can get it?', 'You are 19 or older (or younger with a child or partner), live in Canada, and are not a full-time student for more than 13 weeks, unless you have a child.'],
          ['A disability?', 'There is an extra part if you have the [[/disability-tax-credit|disability tax credit]].'],
        ],
        avoid: ['Skipping the return because you earned little.', 'Both partners asking for the family amount. Only one can.'],
        tools: ['take-home'], next: ['groceries-benefit', 'do-i-need-to-file', 'missing-benefits'], src: [['CRA: Canada Workers Benefit', R + 'canada-workers-benefit.html']],
      },
      {
        id: 'social-assistance', t: 'How do I get welfare or social assistance?', d: 'The last safety net, run by your province.', find: 'welfare ontario works odsp income assistance bc alberta aish apply how much rent',
        short: 'If you have almost no income or savings, apply to your province. You can usually do it online or by phone. Say it at once if you have no food or home, because emergency help is faster.',
        fig: x.flow([['Apply', 'Online or by phone'], ['Papers', 'ID, bank, rent'], ['Talk', 'With a worker'], ['Money', 'And often drugs and dental']], 'What happens'),
        body: [
          ['What it is called', ['Ontario: Ontario Works, and ODSP for a disability.', 'BC: income assistance.', 'Alberta: Income Support.', 'Quebec: Social Assistance.']],
          ['Can I work?', 'Usually yes. You keep a part of what you earn. Tell them about every job.'],
          ['They said no?', 'Ask for the reason in writing, and appeal before the date in the letter. Community legal clinics help for free.'],
        ],
        avoid: ['Hiding income or a partner. You will have to pay it back.', 'Waiting until the rent is late.'],
        tools: ['budget'], next: ['no-money-before-payday', 'ei-regular', 'disability-tax-credit'], src: [['211 Canada', 'https://211.ca/']],
      },
      {
        id: 'disability-tax-credit', t: 'What is the disability tax credit, and who gets it?', d: 'It opens the door to other money.', find: 'dtc disability tax credit t2201 who qualifies adhd diabetes mental health apply doctor ten years back',
        short: 'It lowers your tax if a long illness or disability makes daily life much harder. A doctor or nurse fills in a part of the form. It can also go back up to ten years, and it opens other benefits.',
        fig: x.flow([['Form T2201', 'You start it online'], ['Doctor', 'Describes daily life'], ['CRA', 'Decides in weeks'], ['More doors open', 'RDSP, disability benefit']], 'How it works'),
        body: [
          ['It is not only for wheelchairs', 'It can include diabetes on insulin, serious mental illness, autism, hearing loss, and trouble with thinking, eating or dressing. The effect counts, not the name.'],
          ['No tax to pay?', 'Then a partner, parent or child who supports you may be able to use it.'],
          ['Refused?', 'Ask for the notes, get a clearer letter from the doctor, and ask for a review.'],
        ],
        avoid: ['Companies that take a large part of your refund. The form is free.', 'Telling the doctor only about good days.'],
        tools: ['take-home'], next: ['disability-benefits', 'rdsp-explained', 'medical-expenses-tax'], src: [['CRA: Disability tax credit', G + 'revenue-agency/services/tax/individuals/segments/tax-credits-deductions-persons-disabilities/disability-tax-credit.html']],
      },
      {
        id: 'disability-benefits', t: 'What money can I get if I have a disability?', d: 'Federal, provincial and from work.', find: 'canada disability benefit cpp disability odsp aish cdb amount apply long term disability',
        short: 'There are three main sources: the Canada Disability Benefit (up to {{ca-cdb}} a month), CPP disability if you paid into CPP, and support from your province. You may get more than one.',
        fig: x.scale([['Canada Disability Benefit', 'Age 18 to 64, low income', 'Needs the tax credit'], ['CPP disability', 'You worked and paid in', 'Cannot work regularly'], ['Province', 'Low income', 'ODSP, AISH and others']], 'Which one is for you?'),
        body: [
          ['Start here', 'Get the [[/disability-tax-credit|disability tax credit]] first. Without it, you cannot get the Canada Disability Benefit.'],
          ['CPP disability', 'Many people are refused the first time. You can ask for a review within 90 days, and send more medical proof.'],
          ['Insurance at work', 'Ask about long-term disability. The insurer may make you apply for CPP too, and pay less when you get it.'],
        ],
        avoid: ['Missing the date to appeal.', 'Cancelling your insurance claim because someone says that you look fine.'],
        tools: ['budget'], next: ['disability-tax-credit', 'rdsp-explained', 'ei-sickness'], src: [['Canada Disability Benefit', G + 'services/benefits/disability/canada-disability-benefit.html'], ['CPP disability', G + 'services/benefits/publicpensions/cpp/cpp-disability-benefit.html']],
      },
      {
        id: 'rdsp-explained', t: 'What is an RDSP?', d: 'The government can add much more than you.', find: 'rdsp registered disability savings plan grant bond 3500 1000 70000 low income how open',
        short: 'It is a long-term savings plan for someone with the disability tax credit. With a low income, the government can add $1,000 a year even if you put in nothing, and up to $3,500 more if you save.',
        fig: x.bars([['You put in', 1500, '$1,500'], ['Grant could add', 3500, '$3,500'], ['Bond could add', 1000, '$1,000']], 'The best case in one year, with a low family income'),
        body: [
          ['Lifetime limits', 'Up to {{ca-rdsp-grants}} in grants and {{ca-rdsp-bonds}} in bonds, until the year the person turns 49.'],
          ['Leave it alone', 'If you take money out within ten years after a grant, you must pay some of it back.'],
          ['Does it lower other help?', 'In most provinces, an RDSP does not lower social assistance.'],
        ],
        avoid: ['Opening it late. You can catch up, but only for some years.', 'Needing the money soon.'],
        tools: ['goal', 'sip'], next: ['disability-tax-credit', 'disability-benefits', 'education-savings'], src: [['Canada Disability Savings Program', G + 'employment-social-development/programs/disability/savings.html']],
      },
      {
        id: 'overpaid-benefits', t: 'They say I must pay a benefit back. What now?', d: 'You can ask for more time or a new look.', find: 'cerb repay letter overpayment ccb gst ei owe money cra benefits debt payment plan appeal',
        short: 'Check first that the letter is real, in your CRA or Service Canada account. If it is wrong, ask for a review before the date in the letter. If it is right, ask for a small monthly payment.',
        fig: x.flow([['Is it real?', 'Look in your account'], ['Is it right?', 'Check the dates'], ['Wrong', 'Ask for a review'], ['Right', 'Ask for a plan']], 'What to do'),
        body: [
          ['They keep your refund', 'The CRA can hold your tax refund and some benefits until it is paid. Call and explain if you cannot buy food or pay rent.'],
          ['It is a hardship?', 'Send your income and costs. They may lower the payment or wait.'],
        ],
        avoid: ['Doing nothing. They can take it from your pay without a court.', 'Paying someone who calls about it. Pay only in your account or bank app.'],
        tools: ['budget'], next: ['cra-letter', 'cannot-pay-cra', 'cra-scams'], src: [['CRA: If you owe money', 'https://www.canada.ca/en/revenue-agency/services/payments/payments-cra/payment-arrangements.html']],
      },
    ],
  };
};
