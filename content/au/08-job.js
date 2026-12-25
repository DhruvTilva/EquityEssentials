module.exports = (x) => {
  const m = x.inr, F = 'https://www.fairwork.gov.au/', w = x.fact('au-wage'), red = (y, k) => x.run('redundancy', { years: y, week: k, small: 'no' });
  return {
    id: 'job', name: 'Jobs and pay', text: 'What you must be paid, and what to do when you are not.',
    topics: [
      {
        id: 'minimum-wage', t: 'What is the minimum wage?', d: 'Your award may say more.', find: 'minimum wage australia per hour 2026 casual loading award rate junior weekend penalty rates pay calculator',
        short: 'Since July 2026, it is {{au-wage}} an hour for adults, or {{au-wage-week}} for a week of 38 hours. Casuals get {{au-casual}} more, at least {{au-wage-casual}}. Most jobs have an award with higher pay, and extra for weekends.',
        fig: x.bars([['Permanent', w, '{{au-wage}}'], ['Casual', x.fact('au-wage-casual'), '{{au-wage-casual}}']], 'The lowest legal pay for an adult, each hour'),
        body: [
          ['Find your real rate', 'Use the free “Pay and Conditions Tool” from the Fair Work Ombudsman. You need your job, your age and your level.'],
          ['Under 21?', 'Junior rates can be lower. They go up on your birthday.'],
          ['Any visa', 'You have the same pay rights with every visa.'],
        ],
        avoid: ['A flat rate for all hours with no extra on Sundays. Check it.', 'Unpaid “trial” shifts. A short test is fine, a full shift is not.'],
        tools: ['pay-rate', 'take-home'], next: ['underpaid', 'read-my-payslip', 'casual-rights'], src: [['Fair Work Ombudsman: Pay', F + 'pay-and-wages']],
      },
      {
        id: 'read-my-payslip', t: 'How do I read my payslip?', d: 'Check four lines.', find: 'payslip explained gross net tax super ytd leave balance employer must give within one day',
        short: 'Look at your hours, your rate, the tax and the super. Your employer must give you a payslip within one working day of payday. Super must also show, and it must really reach your fund.',
        fig: x.scale([['Gross', 'Before tax', 'Hours × rate'], ['Tax', 'Goes to the ATO', 'You see it in July'], ['Net', 'In your bank', 'What you can spend'], ['Super', 'On top of your pay', '{{au-super-share}} of normal pay']], 'The four lines'),
        body: [
          ['Is the tax right?', 'Try your salary in the [[take-home|take-home pay calculator]]. A big difference often means the wrong tax form.'],
          ['No payslip?', 'It is against the law. Write down your hours each day, and ask for it in writing.'],
        ],
        avoid: ['Looking only at the money in the bank.', 'Deleting old payslips. Save them outside your work email.'],
        tools: ['payslip', 'take-home', 'pay-rate'], next: ['super-not-paid', 'underpaid', 'how-tax-works'], src: [['Fair Work Ombudsman: Pay slips', F + 'pay-and-wages/paying-wages/pay-slips']],
      },
      {
        id: 'underpaid', t: 'My boss pays me too little. What can I do?', d: 'You can claim the last six years.', find: 'wage theft underpayment fair work ombudsman complain small claims boss owes me money cash in hand evidence',
        short: 'Work out what you should have been paid, and ask for it in writing. If that does not work, contact the Fair Work Ombudsman on 13 13 94. It is free. Underpaying on purpose is now a crime.',
        fig: x.flow([['Count', 'Hours, rate, difference'], ['Ask', 'In writing, with a date'], ['Fair Work', '13 13 94, free'], ['Small claims', 'Up to ' + m(100000)]], 'The steps'),
        body: [
          ['Good proof', ['Rosters, messages and bank records.', 'Your own notes of hours.', 'The Record My Hours app.']],
          ['Afraid for your job or visa?', 'They may not punish you for asking about pay. You can also report without your name.'],
        ],
        avoid: ['Waiting too long. After six years, the money is lost.', 'Signing a paper that says “all paid” when it is not.'],
        tools: ['pay-rate', 'percentage'], next: ['super-not-paid', 'unfair-dismissal', 'minimum-wage'], src: [['Fair Work Ombudsman', F]],
      },
      {
        id: 'super-not-paid', t: 'My employer did not pay my super', d: 'Tell the tax office. It is free.', find: 'unpaid super check report ato employer not paying superannuation payday super 7 days late',
        short: 'Since July 2026, super must reach your fund within about seven working days of each payday. Look in your super app. If it is missing, ask your boss, and then report it to the tax office online.',
        fig: x.flow([['Check', 'In your super app'], ['Ask', 'Your boss or payroll'], ['Report', 'On the ATO website'], ['They chase it', 'You pay nothing']], 'What to do'),
        body: [
          ['What it should be', `${x.P.sg}% of your normal pay. On ${m(1500)} a week, that is ${m(1500 * x.P.sg / 100)} a week.`],
          ['A new job', 'The first payment may take up to 20 working days.'],
          ['Company closed?', 'Report it anyway. The tax office can still go after the directors.'],
        ],
        avoid: ['Trusting the payslip. It shows what they say, not what they paid.', 'Checking once every ten years.'],
        tools: ['super', 'percentage'], next: ['underpaid', 'what-is-super', 'employer-closed'], src: [['ATO: Unpaid super from your employer', 'https://www.ato.gov.au/individuals-and-families/super-for-individuals-and-families/super/growing-and-keeping-track-of-your-super/unpaid-super-from-your-employer']],
      },
      {
        id: 'lost-my-job', t: 'I lost my job. What should I do first?', d: 'A plan for the first week.', find: 'lost job checklist what to do final pay notice annual leave paid out redundancy centrelink first week',
        short: 'Ask for your final pay in writing: hours, unused holiday and notice pay. Claim JobSeeker on the same day. If the reason was unfair, you have only 21 days to act. Then call your lender or landlord.',
        fig: x.flow([['Day 1', 'Claim JobSeeker'], ['Day 2', 'Check your final pay'], ['Week 1', 'Call lender, landlord'], ['By day 21', 'Unfair? Apply']], 'The first weeks'),
        body: [
          ['What the final pay should have', ['All hours you worked.', 'Unused annual leave.', 'Notice pay, if they did not let you work it.', '[[/redundancy-pay|Redundancy pay]], if your job is gone.']],
          ['Make the money last', 'Stop what you do not need today, not next month. Look at insurance inside your super too, because it can end some time after you leave.'],
        ],
        avoid: ['Signing a deed on the same day.', 'Using super before you have looked at other help.'],
        tools: ['redundancy', 'budget'], next: ['jobseeker', 'redundancy-pay', 'unfair-dismissal'], src: [['Fair Work Ombudsman: Ending employment', F + 'ending-employment']],
      },
      {
        id: 'redundancy-pay', t: 'How much redundancy pay do I get?', d: 'It depends on your years there.', find: 'redundancy pay weeks years calculator small business under 15 employees tax free genuine redundancy',
        short: `The law gives 4 to 16 weeks of pay, after one full year. For six years at ${m(1500)} a week, it is ${red(6, 1500).rows['Weeks of pay']} weeks, or ${m(red(6, 1500).main)}. Small businesses with fewer than 15 people often do not have to pay it.`,
        fig: x.bars([1, 3, 5, 9, 10].map((y) => { const k = red(y, 1500).rows['Weeks of pay']; return [y + (y > 1 ? ' years' : ' year'), k, k + ' weeks']; }), 'Weeks of pay by law'),
        body: [
          ['Tax', `The first ${m(x.P.leave.base)}, plus ${m(x.P.leave.year)} for each full year, is free of tax if the job is really gone.`],
          ['You get this too', 'Notice pay and unused holiday. Your contract or company agreement may give more, so read it.'],
        ],
        avoid: ['Thinking that ten years gives the most. The legal minimum is 16 weeks at nine years and 12 weeks after that.', 'Taking it if they hire someone for the same job next week. That may be unfair.'],
        tools: ['redundancy'], next: ['lost-my-job', 'unfair-dismissal', 'sudden-money'], src: [['Fair Work Ombudsman: Redundancy', F + 'ending-employment/redundancy']],
      },
      {
        id: 'unfair-dismissal', t: 'I was fired unfairly. What can I do?', d: 'You have 21 days.', find: 'unfair dismissal fair work commission 21 days apply fee minimum employment 6 months small business compensation',
        short: 'Apply to the Fair Work Commission within 21 days of your last day. You need six months in the job, or 12 months in a small business. It costs {{au-fwc-fee}}, and the fee can be dropped if you cannot pay.',
        fig: x.flow([['21 days', 'Apply online'], ['Phone meeting', 'Most cases end here'], ['Hearing', 'If you do not agree'], ['Result', 'Money or the job back']], 'How it goes'),
        body: [
          ['Other rules can help', 'If they fired you because of illness, pregnancy, your race or a question about pay, you can apply from the first day of work. The limit is also 21 days.'],
          ['Free advice', 'Your union, a community legal centre or Legal Aid. Call in the first week.'],
        ],
        avoid: ['Waiting for an answer from the boss while the days pass.', 'Leaving by yourself because they told you to “resign”.'],
        tools: [], next: ['lost-my-job', 'redundancy-pay', 'underpaid'], src: [['Fair Work Commission: Unfair dismissal', 'https://www.fwc.gov.au/job-loss-or-dismissal/unfair-dismissal']],
      },
      {
        id: 'employer-closed', t: 'My employer went broke and owes me money', d: 'The government may pay most of it.', find: 'fair entitlements guarantee feg employer liquidation unpaid wages annual leave redundancy insolvent claim 12 months',
        short: 'Apply for the Fair Entitlements Guarantee (FEG). It can pay up to 13 weeks of wages, plus unused leave, notice and redundancy, when a company is closed by a liquidator. You have 12 months to apply.',
        fig: x.vs('FEG can pay', ['Up to 13 weeks of wages', 'Annual and long service leave', 'Notice and redundancy'], 'It does not pay', ['Super: tell the tax office', 'Contractors', 'Some visa holders']),
        body: [
          ['First step', 'Tell the liquidator in writing what you are owed. Their name is on the letter, or on the ASIC website.'],
          ['While you wait', 'It can take some months. [[/jobseeker|Claim JobSeeker]] now.'],
        ],
        avoid: ['Taking tools or stock as payment.', 'Missing the 12 months.'],
        tools: ['redundancy'], next: ['super-not-paid', 'jobseeker', 'lost-my-job'], src: [['Fair Entitlements Guarantee', 'https://www.dewr.gov.au/fair-entitlements-guarantee']],
      },
      {
        id: 'casual-rights', t: 'I am a casual. What are my rights?', d: 'You can ask to become permanent.', find: 'casual employee conversion permanent employee choice 6 months sick leave loading 25% shift cancelled',
        short: 'You get {{au-casual}} more pay, but no paid holiday or sick leave. After six months, or 12 months in a small business, you can tell your boss in writing that you want to be permanent if your work is regular.',
        fig: x.vs('Casual', ['{{au-casual}} more an hour', 'No paid holiday or sick days', 'Hours can change'], 'Permanent', ['4 weeks of paid holiday', '10 sick days a year', 'Notice and redundancy']),
        body: [
          ['You still have', ['Super on your pay.', 'Ten days of paid family violence leave.', 'Extra pay on weekends in most awards.']],
          ['A home loan as a casual', 'Many lenders say yes after six to twelve months in the same job.'],
        ],
        avoid: ['Working sick because you fear losing shifts. Tell them in writing.', 'Comparing only the hourly rate. Count the paid days off too.'],
        tools: ['pay-rate'], next: ['minimum-wage', 'underpaid', 'emergency-savings'], src: [['Fair Work Ombudsman: Casual employees', F + 'starting-employment/types-of-employees/casual-employees']],
      },
      {
        id: 'employee-or-contractor', t: 'Am I an employee or a contractor?', d: 'An ABN does not decide it.', find: 'sham contracting abn employee contractor difference super leave insurance rights gig worker',
        short: 'If they decide when, where and how you work, and you cannot send someone else, you may really be an employee. Then you must get the minimum pay, leave and super, even if they asked for an ABN.',
        fig: x.vs('Often an employee', ['Set hours', 'Uses their tools', 'Paid by the hour'], 'Often a contractor', ['Chooses the hours', 'Own tools and insurance', 'Paid for a result']),
        body: [
          ['Super for contractors', 'If you are paid mainly for your own work, you may still get super.'],
          ['Working for apps', 'Some drivers and delivery workers have minimum rules now. Look at the Fair Work website for your kind of work.'],
          ['If you are a contractor', 'Charge more than a wage. You pay for your own holidays, sick days, insurance, tax and super.'],
        ],
        avoid: ['Agreeing to an ABN only to get the job.', 'Working without insurance for injury.'],
        tools: ['pay-rate', 'gst'], next: ['side-job-tax', 'underpaid', 'super-not-paid'], src: [['Fair Work Ombudsman: Independent contractors', F + 'find-help-for/independent-contractors']],
      },
      {
        id: 'ask-for-raise', t: 'How do I ask for more money at work?', d: 'Bring one number and three facts.', find: 'ask pay rise salary negotiation script new job offer inflation how much market rate',
        short: `Look up what others get for the same job, choose a number, and bring three things that you did well. If prices rise 3% and your pay rises 2%, you really earn less.`,
        fig: x.flow([['Facts', 'Three results'], ['Number', 'From job adverts'], ['Ask', 'Short, then wait'], ['Follow up', 'In writing, with a date']], 'How to do it'),
        body: [
          ['What to say', '“In the last year I did A, B and C. Similar jobs pay about ' + m(92000) + '. I would like to move to that. What do you think?”'],
          ['They say no?', 'Ask what must happen and by when. You can also ask for super, days off or training.'],
        ],
        avoid: ['Talking about your rent. Talk about your work.', 'Threatening to leave if you do not mean it.'],
        tools: ['pay-rise', 'percentage', 'take-home'], next: ['read-my-payslip', 'salary-packaging', 'inflation-explained'], src: [['Fair Work Ombudsman: Pay', F + 'pay-and-wages']],
      },
      {
        id: 'salary-packaging', t: 'Is salary packaging worth it?', d: 'Very good for hospital and charity staff.', find: 'salary sacrifice packaging novated lease hospital charity meal entertainment card fbt electric car worth it',
        short: 'You pay for some things before tax, so you pay less tax. Staff of public hospitals and many charities can use it for rent, a home loan or bills. In other jobs, extra super is the most common use.',
        fig: x.vs('Often good', ['Hospital and charity staff', 'Extra super', 'Some electric cars'], 'Check with care', ['High fees', 'A costlier car than you need', 'You may leave the job soon']),
        body: [
          ['Novated lease', 'Your employer pays the car from your pay. Compare the total cost with buying the same car with a normal loan. If you leave the job, the lease comes with you.'],
          ['Side effect', 'The amount can count as income for study loans, family payments and the Medicare surcharge.'],
        ],
        avoid: ['Looking only at “tax saved”.', 'Signing before you know the last payment at the end of the lease.'],
        tools: ['salary-sacrifice', 'loan'], next: ['grow-my-super', 'car-loans', 'study-loan-tax'], src: [['Moneysmart: Salary packaging', 'https://moneysmart.gov.au/work-and-tax/salary-packaging']],
      },
    ],
  };
};
