module.exports = (x) => {
  const m = x.inr, U = x.P, f = x.fact, E = 'https://www.canada.ca/en/services/benefits/ei/', ys = Object.keys(U.pay), wk = (y) => Math.round(U.pay[y].ei[1] * 0.55 / 52), y = ys[0], z = ys.at(-1), t = x.run('take-home', { salary: 65000, prov: 'on', per: 12, give: 0, year: y }).rows, both = `${m(wk(y))} a week for claims in ${y}${z === y ? '' : `, and ${m(wk(z))} for ${z}`}`;
  return {
    id: 'job', name: 'Work, pay and EI', text: 'Your pay, your rights, and money when work stops.',
    topics: [
      {
        id: 'read-pay-stub', t: 'How do I read my pay stub?', d: 'Where does the money go?', find: 'pay stub deductions cpp ei income tax gross net pay cheque explained cpp2 union benefits',
        short: 'Gross pay is what you earn. Then come income tax, CPP for your pension and EI for when you lose your job. What is left is net pay, the money in your account.',
        fig: x.bars([['You keep', t['Take-home pay each year'], m(t['Take-home pay each year'])], ['Federal tax', t['Federal tax'], m(t['Federal tax'])], ['Ontario tax', t['Ontario tax'], m(t['Ontario tax'])], ['CPP', t['Canada Pension Plan (CPP)'], m(t['Canada Pension Plan (CPP)'])], ['EI', t['Employment Insurance (EI)'], m(t['Employment Insurance (EI)'])]], `${m(65000)} a year in Ontario, ${y}`),
        body: [
          ['Why is my pay higher in autumn?', 'When you have paid the most CPP and EI for the year, they stop. In January, they start again.'],
          ['Check these once', ['Your hours and rate.', 'Vacation pay, at least {{ca-vacation}} in most provinces.', 'Your SIN and address, so that the T4 is right.']],
        ],
        avoid: ['Never looking at it. Mistakes are common.', 'Working for cash without a record. You lose EI and pension.'],
        open: { 'take-home': [{ salary: 65000, prov: 'on' }] }, tools: ['payslip', 'take-home', 'pay-rate'], next: ['how-tax-works', 'minimum-wage', 'workplace-pension'], src: [['CRA: Payroll', 'https://www.canada.ca/en/revenue-agency/services/tax/businesses/topics/payroll.html']],
      },
      {
        id: 'minimum-wage', t: 'What is the minimum wage in my province?', d: 'It usually changes every year.', find: 'minimum wage ontario bc alberta quebec manitoba nova scotia 2026 2027 student tips federal',
        short: 'Each province sets its own. In late 2026, it is {{ca-wage-on}} an hour in Ontario, {{ca-wage-bc}} in BC, {{ca-wage-qc}} in Quebec and {{ca-wage-ab}} in Alberta. Banks, airlines and phone companies follow the federal rate, {{ca-wage-federal}}.',
        fig: x.bars([['British Columbia', f('ca-wage-bc'), '{{ca-wage-bc}}'], ['Federal', f('ca-wage-federal'), '{{ca-wage-federal}}'], ['Ontario', f('ca-wage-on'), '{{ca-wage-on}}'], ['Quebec', f('ca-wage-qc'), '{{ca-wage-qc}}'], ['Alberta', f('ca-wage-ab'), '{{ca-wage-ab}}']], 'For one hour'),
        body: [
          ['Can they pay me less?', 'Some provinces have a lower rate for students, and Quebec for workers with tips. Trial shifts and training must be paid.'],
          ['Paid too little?', 'Keep your own list of hours, ask in writing, and then complain to the labour standards office of your province. It is free.'],
        ],
        avoid: ['Letting them take uniforms or till mistakes from your pay without checking the rules.', 'Waiting years. There is a time limit.'],
        tools: ['pay-rate', 'take-home'], next: ['read-pay-stub', 'fired-or-laid-off', 'wages-not-paid'], src: [['Federal minimum wage database', 'https://minwage-salairemin.service.canada.ca/en/general.html']],
      },
      {
        id: 'ei-regular', t: 'I lost my job. How do I get EI?', d: 'Apply within four weeks. Do not wait for papers.', find: 'ei employment insurance apply how much 55% weekly maximum hours needed 420 700 roe waiting period quit fired laid off',
        short: `Apply online now, even without your record of employment. EI pays {{ca-ei-share}} of your usual pay, up to ${both}. You need 420 to 700 hours of work in the last year, depending on where you live.`,
        fig: x.flow([['Apply', 'Within 4 weeks'], ['One week', 'Usually no pay'], ['Report', 'Every 2 weeks'], ['Money', 'About 28 days after you apply']], 'What happens'),
        body: [
          ['How long does it last?', 'From 14 to 45 weeks. It depends on your hours and on how many people have no job in your area.'],
          ['I quit. Can I get it?', 'Only with a good reason, such as harassment, unsafe work, following your partner to another city, or caring for family.'],
          ['Can I work a little?', 'Yes. You usually keep 50 cents of EI for every dollar you earn, up to a limit. Report it.'],
          ['Refused?', 'Ask for a review within 30 days. It is free, and many decisions change.'],
        ],
        avoid: ['Waiting for the employer’s papers. You can lose weeks of money.', 'Leaving the country without telling them.'],
        tools: ['ei', 'take-home', 'budget'], next: ['fired-or-laid-off', 'ei-sickness', 'no-money-before-payday'], src: [['EI regular benefits', E + 'ei-regular-benefit.html']],
      },
      {
        id: 'fired-or-laid-off', t: 'I was fired or laid off. What do they owe me?', d: 'Do not sign on the first day.', find: 'severance pay termination notice how much canada wrongful dismissal lawyer sign release layoff rights',
        short: 'Unless you did something very serious, they owe you notice or pay instead. The legal minimum is often about one week for each year, up to eight. Many people can get much more under common law, so do not sign quickly.',
        fig: x.scale([['Legal minimum', 'About a week for each year', 'Up to 8 weeks'], ['Severance', 'Long service, larger firms', 'In some provinces'], ['Common law', 'Age, years, kind of job', 'Can be months']], 'Three levels of money'),
        body: [
          ['The same week', ['Ask for everything in writing.', 'Ask how long your health benefits last.', 'Apply for [[/ei-regular|EI]].', 'Show the offer to an employment lawyer or a legal clinic. The first talk is often cheap or free.']],
          ['Your last pay', 'It must include unpaid hours and vacation pay.'],
          ['Tax tip', 'Ask if a part can go straight into your RRSP, if you have room.'],
        ],
        avoid: ['Signing a release to get money that they owe you anyway.', 'Writing angry posts about it.'],
        tools: ['budget', 'take-home'], next: ['ei-regular', 'wages-not-paid', 'job-lost-mortgage'], src: [['Federal labour standards: Termination', 'https://www.canada.ca/en/services/jobs/workplace/federal-labour-standards/termination.html']],
      },
      {
        id: 'ei-sickness', t: 'What do I get if I am too sick to work?', d: 'Work first, then EI, then disability.', find: 'sick leave pay ei sickness 26 weeks short term disability doctor note paid sick days canada mental health',
        short: `First ask about sick days and short-term insurance at work. If there is nothing, EI sickness pays {{ca-ei-share}} of your pay for up to 26 weeks, up to ${both}.`,
        fig: x.flow([['Sick days', 'From your employer'], ['Short-term plan', 'If you have one'], ['EI sickness', 'Up to 26 weeks'], ['Long-term', 'Insurance or CPP disability']], 'In this order'),
        body: [
          ['What do I need?', 'A medical certificate and 600 hours of work in the last year.'],
          ['Hurt at work?', 'Then it is workers’ compensation, not EI. Tell your employer the same day.'],
          ['Self-employed?', 'You only get EI if you joined the program at least 12 months before.'],
        ],
        avoid: ['Quitting because you are ill. Take leave instead, so your job is protected.', 'Missing the date for long-term disability.'],
        tools: ['ei', 'budget'], next: ['disability-benefits', 'income-protection', 'ei-regular'], src: [['EI sickness benefits', E + 'ei-sickness.html']],
      },
      {
        id: 'wages-not-paid', t: 'My employer did not pay me. What can I do?', d: 'You have a free way to get it.', find: 'unpaid wages employer refuses pay overtime vacation pay labour board complaint bankrupt wepp newcomer cash job',
        short: 'Ask in writing first, with the dates and hours. If you are not paid in a few days, complain to the labour standards office of your province. It is free, and they can order the employer to pay.',
        fig: x.flow([['Write', 'Hours, dates, sum'], ['Wait', 'A few days'], ['Complain', 'Online, free'], ['Order', 'They must pay']], 'What to do'),
        body: [
          ['Your immigration status', 'You must be paid for your work, whatever your papers are. Migrant workers can also report abuse to the federal tip line.'],
          ['The company went bankrupt?', 'The Wage Earner Protection Program can pay a part of it.'],
        ],
        avoid: ['Waiting longer than six months. Some provinces have short limits.', 'Taking tools or money instead.'],
        tools: ['pay-rate'], next: ['minimum-wage', 'fired-or-laid-off', 'small-claims'], src: [['Wage Earner Protection Program', 'https://www.canada.ca/en/employment-social-development/services/wage-earner-protection.html']],
      },
      {
        id: 'workplace-pension', t: 'Should I join the pension at work?', d: 'If they add money, say yes.', find: 'group rrsp match employer pension defined benefit contribution dpsp vesting leave job join',
        short: `If your employer adds money, join, and put in enough to get all of it. If you put in ${m(3000)} and they match it, you have ${m(6000)} on the same day. Nothing else pays that.`,
        fig: x.bars([['You put in', 3000, m(3000)], ['Employer adds', 3000, m(3000)], ['Tax you save', 900, m(900)]], 'One year, full match, 30% tax rate'),
        body: [
          ['Two kinds', 'A defined benefit pension pays you a known amount for life. In the other kind, you have a pot that can go up and down.'],
          ['You leave the job?', 'The money is still yours. You can often move it to a locked-in account (LIRA). Compare fees before you do.'],
          ['Does it use my RRSP room?', 'Yes, both your part and theirs.'],
        ],
        avoid: ['Leaving the match because money is tight. Start with 1% or 2%.', 'Never choosing a fund. Many people sit in cash for years.'],
        tools: ['rrsp', 'retirement'], next: ['what-is-rrsp', 'how-much-to-retire', 'choose-funds'],
      },
      {
        id: 'ask-for-raise', t: 'How do I ask for a raise?', d: 'One page, one number, one talk.', find: 'ask for raise salary negotiate job offer market pay job bank wages script',
        short: 'Look up what the job pays in your city, write down three results of your work, and ask for one exact number in a planned talk. If they say no, ask what you must do and by when.',
        fig: x.bars([['Without a raise', 60000, m(60000)], ['With 5%', 63000, m(63000)]], `A 5% raise on ${m(60000)} is ${m(3000)} more every year`),
        body: [
          ['What to say', '“I have taken on X and saved Y. Similar jobs here pay Z. I would like to move to Z.” Then stop talking.'],
          ['No money for it?', 'Ask for more vacation, work from home, training, or a new talk in three months.'],
        ],
        avoid: ['Saying that you need money. Talk about your work.', 'Threatening to leave if you will not.'],
        tools: ['pay-rise', 'take-home', 'pay-rate'], next: ['read-pay-stub', 'workplace-pension', 'lower-my-tax'], src: [['Job Bank: Wages', 'https://www.jobbank.gc.ca/']],
      },
    ],
  };
};
