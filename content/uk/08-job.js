module.exports = (x) => {
  const m = x.inr, U = x.P, t = x.run('take-home', { salary: 30000, pension: 5, loan: 'none', scot: 'no' }), rd = x.run('redundancy', { age: 40, years: 6, week: 600 });
  return {
    id: 'job', name: 'Work and pay', text: 'Payslips, minimum wage, sick pay, leaving and losing a job.',
    topics: [
      {
        id: 'payslip', t: 'How do I read my payslip?', d: 'From gross to net, line by line.', find: 'payslip explained gross net paye ni pension student loan deductions p60 p45 wrong pay',
        short: 'Gross pay is before anything is taken. Net pay is what reaches your bank. Between them are income tax (PAYE), National Insurance (NI), your pension and perhaps a student loan.',
        fig: x.bars([['You keep', t.rows['Take-home pay each year'], m(t.rows['Take-home pay each year'])], ['Income tax', t.rows['Income tax, per year'], m(t.rows['Income tax, per year'])], ['National Insurance', t.rows['National Insurance, per year'], m(t.rows['National Insurance, per year'])], ['Your pension', 1500, m(1500)]], `${m(30000)} a year with 5% to a pension`),
        body: [
          ['Check these five things', ['Your name and National Insurance number.', 'Your [[/tax-code|tax code]].', 'Hours and hourly rate, with overtime.', 'That the pension is really paid in.', 'Your student loan plan, if you have one.']],
          ['Papers to keep', 'The P60 comes by 31 May and shows the whole year. The P45 comes when you leave. Keep them for at least two years, or longer if you do tax returns.'],
        ],
        avoid: ['Waiting months to report a mistake. Tell payroll in writing the same week.', 'Working with no payslip. You have a legal right to one.'],
        open: { 'take-home': [{ salary: 30000, pension: 5, loan: '0' }] }, tools: ['payslip', 'pay-rise', 'take-home', 'pay-rate'], next: ['tax-code', 'national-insurance', 'wages-not-paid'], src: [['GOV.UK: Payslips', 'https://www.gov.uk/payslips']],
      },
      {
        id: 'national-insurance', t: 'What is National Insurance for?', d: 'It builds your State Pension, year by year.', find: 'national insurance number contributions what does it pay for rate 8% how much lost ni number',
        short: `It is taken from your pay, and it builds your right to the State Pension and some benefits. Employees pay ${U.work.ni[2]}% on pay between ${m(U.work.ni[0])} and ${m(U.work.ni[1])}, and ${U.work.ni[3]}% above that.`,
        fig: x.scale([[`Up to ${m(U.work.ni[0])}`, '0%', 'Nothing to pay'], [`To ${m(U.work.ni[1])}`, '{{uk.work.ni.2}}', 'The main rate'], ['Above', '{{uk.work.ni.3}}', 'On that part only']], 'For most employees in a year'),
        body: [
          ['Lost your number?', 'Look at a payslip, a P60 or the HMRC app. You can add it to your phone’s wallet. You do not need a card.'],
          ['When do you stop?', 'At State Pension age, even if you go on working. Tell your employer if it is still taken.'],
          ['No pay this year?', 'You may still get a year if you claim Child Benefit, some benefits, or care for someone.'],
        ],
        avoid: ['Sharing your number on social media or with a “job” you found in a chat.'],
        tools: ['take-home'], next: ['state-pension-gaps', 'payslip', 'state-pension'], src: [['GOV.UK: National Insurance', 'https://www.gov.uk/national-insurance']],
      },
      {
        id: 'minimum-wage', t: 'What is the minimum wage, and am I getting it?', d: 'Your real hours count, also the ones before opening time.', find: 'national living wage 12.71 age 21 apprentice 18 under paid below minimum wage report hmrc',
        short: 'From age 21, it is {{uk-wage}} an hour. For ages 18 to 20 it is {{uk-wage-young}}, and for under 18 and new apprentices {{uk-wage-teen}}. It changes every April.',
        fig: x.bars([['21 or over', x.fact('uk-wage'), '£' + x.fact('uk-wage').toFixed(2)], ['18 to 20', x.fact('uk-wage-young'), '£' + x.fact('uk-wage-young').toFixed(2)], ['Under 18, or apprentice', x.fact('uk-wage-teen'), '£' + x.fact('uk-wage-teen').toFixed(2)]], 'The least you can be paid for an hour'),
        body: [
          ['How to check', 'Divide your pay before tax by the hours you really worked. Count opening up, closing, training and waiting that your boss asks for.'],
          ['What often makes it illegal', ['Paying for a uniform or tools.', 'Travel between customers without pay.', 'A “trial shift” that lasts for days.', 'Counting tips.']],
          ['It is too low', 'Call Acas on 0300 123 1100, or report it to HMRC, without your name if you want. You can get back up to six years.'],
        ],
        avoid: ['Believing “you are self-employed” when they decide your hours. Ask Acas.'],
        tools: ['pay-rate', 'take-home'], next: ['wages-not-paid', 'holiday-pay', 'payslip'], src: [['GOV.UK: Minimum wage rates', 'https://www.gov.uk/national-minimum-wage-rates'], ['Acas', 'https://www.acas.org.uk/']],
      },
      {
        id: 'sick-pay', t: 'What do I get if I am too ill to work?', d: 'Pay from day one, and no lower limit on earnings.', find: 'statutory sick pay ssp how much first day fit note seven days zero hours long term illness',
        short: 'Your employer must pay at least Statutory Sick Pay: {{uk-sick}} a week or {{uk-sick-share}} of your normal pay, whichever is lower, for up to 28 weeks. Since April 2026, it starts on the first day you are ill.',
        fig: x.flow([['Tell your boss', 'On the first day if you can'], ['Days 1 to 7', 'You can say it yourself'], ['After 7 days', 'Get a fit note'], ['After 28 weeks', 'Look at benefits']], 'If you fall ill'),
        body: [
          ['Your contract may give more', 'Many employers pay full pay for some time. Look for “sick pay” in your contract.'],
          ['Self-employed?', 'You do not get it. Look at Universal Credit and “new style” Employment and Support Allowance.'],
          ['Refused?', 'Ask for form SSP1, which must say why. Then call HMRC’s Statutory Payments team.'],
        ],
        avoid: ['Resigning because you are ill. Get advice first.', 'Thinking that zero-hours workers get nothing. Many do.'],
        tools: ['take-home', 'budget'], next: ['universal-credit', 'pip', 'income-protection'], src: [['GOV.UK: Statutory Sick Pay', 'https://www.gov.uk/statutory-sick-pay']],
      },
      {
        id: 'holiday-pay', t: 'How much paid holiday should I get?', d: '5.6 weeks a year, also part-time and zero hours.', find: 'holiday entitlement 28 days part time zero hours holiday pay when leaving bank holidays 12.07',
        short: 'Almost every worker gets 5.6 weeks a year with pay. That is 28 days if you work five days a week. Bank holidays can be part of the 28.',
        fig: x.bars([['5 days a week', 28, '28 days'], ['3 days a week', 16.8, '16.8 days'], ['2 days a week', 11.2, '11.2 days']], 'The legal minimum each year'),
        body: [
          ['Different hours each week?', 'You usually earn holiday at {{uk-holiday}} of the hours you work. 100 hours give you about 12 hours of paid holiday.'],
          ['Leaving your job?', 'Your boss must pay you for holiday you have earned and not used. Check the last payslip.'],
        ],
        avoid: ['Losing it. Usually you cannot take it all next year.', 'Accepting money instead of holiday while you still work there. It is not allowed for the legal minimum.'],
        tools: ['pay-rate'], next: ['leaving-a-job', 'minimum-wage', 'payslip'], src: [['GOV.UK: Holiday entitlement', 'https://www.gov.uk/holiday-entitlement-rights']],
      },
      {
        id: 'made-redundant', t: 'I am being made redundant. What money should I get?', d: 'Redundancy pay, notice, holiday, and a benefit at once.', find: 'laid off lost my job redundancy pay statutory how much two years notice pay tax free 30000 company bust insolvent',
        short: `After two years in the job, you get redundancy pay by law. It depends on your age, your years and your weekly pay, up to ${m(U.leave.week)} a week. You also get notice pay and pay for unused holiday.`,
        fig: x.bars([['Redundancy pay', rd.main, m(rd.main)], ['6 weeks of notice', 3600, m(3600)]], `Age 40, 6 years, ${m(600)} a week`),
        body: [
          ['Tax', 'Up to {{uk-redundant-free}} of redundancy pay is tax-free. Notice and holiday pay are taxed as usual.'],
          ['The company has no money?', 'You can claim from the government on GOV.UK. Ask the person who runs the closing for a case number.'],
          ['The first week', ['Claim “new style” Jobseeker’s Allowance and check Universal Credit.', 'Call your mortgage lender or landlord before you miss anything.', 'Ask if the process was fair. Acas helps for free.']],
        ],
        avoid: ['Signing a settlement agreement without a lawyer. The employer usually pays for one.', 'Clearing all your debts and leaving yourself with no cash.'],
        tools: ['redundancy', 'budget'], next: ['savings-and-benefits', 'universal-credit-first-payment', 'cannot-pay-mortgage'], src: [['GOV.UK: Redundancy', 'https://www.gov.uk/redundancy-your-rights']],
      },
      {
        id: 'wages-not-paid', t: 'My employer has not paid me. What can I do?', d: 'Four steps, and the first is one email.', find: 'unpaid wages boss owes me money final pay deduction tribunal acas early conciliation',
        short: 'Write to your employer today with the dates, the hours and the amount. If that fails, start free “early conciliation” with Acas. After that you can go to an employment tribunal, with no fee.',
        fig: x.flow([['Write', 'Ask for the reason'], ['Formal complaint', 'A “grievance” in writing'], ['Acas', 'Free, online form'], ['Tribunal', 'Usually within 6 months']], 'What to do'),
        body: [
          ['Time limit', 'Usually six months from the day you should have been paid. Before October 2026 it was three. Acas stops the clock while they help.'],
          ['Can they take money from my pay?', 'Only if the law or your contract allows it, or if you agreed in writing. Shops have a limit of 10% of gross pay for missing till money, except in the last pay.'],
        ],
        avoid: ['Waiting for months out of kindness.', 'Leaving without copies of your rota, messages and contract.'],
        tools: ['pay-rate'], next: ['payslip', 'leaving-a-job', 'minimum-wage'], src: [['Acas: Not paid', 'https://www.acas.org.uk/if-your-wages-are-not-paid'], ['GOV.UK: Employment tribunals', 'https://www.gov.uk/employment-tribunals']],
      },
      {
        id: 'leaving-a-job', t: 'Leaving or losing a job: what are my rights?', d: 'Notice, last pay and unfair dismissal.', find: 'unfair dismissal six months january 2027 fired sacked notice period resign p45 last pay probation',
        short: 'You usually get at least one week of notice after a month in the job. From 1 January 2027, you are protected from unfair dismissal after six months, not two years.',
        fig: x.bars([['1 month to 2 years', 1, '1 week'], ['5 years', 5, '5 weeks'], ['12 years or more', 12, '12 weeks']], 'The least notice your employer must give'),
        body: [
          ['When you leave, get', ['Your P45.', 'Pay for unused holiday.', 'The name of your pension company.', 'A copy of your payslips.']],
          ['Sacked and it was not fair?', 'Appeal in writing, and call Acas. You usually have six months to start a claim. Some reasons, such as pregnancy or asking for your rights, are unfair from the first day.'],
          ['You resign', 'Give your notice in writing. If you leave a job without a good reason, Universal Credit can be lower for some time.'],
        ],
        avoid: ['Walking out in anger. You may lose pay and rights.', 'Losing the pension papers of a small job.'],
        tools: ['redundancy', 'take-home'], next: ['made-redundant', 'wages-not-paid', 'find-lost-pension'], src: [['Acas: Dismissal', 'https://www.acas.org.uk/dismissals'], ['GOV.UK: Dismissal', 'https://www.gov.uk/dismissal']],
      },
    ],
  };
};
