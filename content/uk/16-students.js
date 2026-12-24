module.exports = (x) => {
  const m = x.inr, L = x.P.work.loans, t = (s, plan) => x.run('take-home', { salary: s, pension: 0, loan: plan, scot: 'no' }), rep = (s, th) => Math.max(0, (s - th) * 0.09 / 12);
  return {
    id: 'students', name: 'Students and young people', text: 'Student loans, living costs and the first year on your own.',
    topics: [
      {
        id: 'student-finance', t: 'How does student finance work?', d: 'Two loans: one for the fees, one for living.', find: 'student finance england tuition fee loan maintenance loan how much apply parents income deadline sfe scotland saas wales',
        short: 'The tuition loan pays the university, up to {{uk-tuition}} a year in England. The maintenance loan helps with rent and food, and depends on your family’s income. Apply in spring, even without a final place.',
        fig: x.flow([['Spring', 'Apply online'], ['Parents', 'Send their income'], ['August', 'Tell them if your course changed'], ['Term starts', 'The first money comes']], 'When to do what'),
        body: [
          ['Will it be enough?', 'Often not. The loan expects parents to add money, but nobody tells them. Do the sum together before you choose a room.'],
          ['Money you do not pay back', 'Look for university bursaries, hardship funds and scholarships. Disabled students can get an extra allowance.'],
          ['Not in England?', 'Apply to SAAS in Scotland, Student Finance Wales or Student Finance NI. Fees and grants differ a lot. Scottish students usually pay no fees in Scotland.'],
        ],
        avoid: ['Any email that asks you to “confirm your bank details” before the loan is paid.', 'Applying in September and waiting for money.'],
        tools: ['budget', 'student-loan'], next: ['repay-student-loan', 'student-budget', 'open-bank-account'], src: [['GOV.UK: Student finance', 'https://www.gov.uk/student-finance'], ['UCAS: Money', 'https://www.ucas.com/money-and-student-life']],
      },
      {
        id: 'repay-student-loan', t: 'How much student loan do I pay back?', d: 'It works more like a tax than a debt.', find: 'student loan repayment threshold plan 2 plan 5 plan 1 plan 4 how much per month salary written off interest',
        short: `You pay {{uk-loan-part}} of what you earn above a limit, and nothing below it. On Plan 5 the limit is ${m(L['5'] || L[5])} a year. If your pay falls, the payment falls or stops.`,
        fig: x.bars([[m(27000) + ' salary', rep(27000, L[5]), m(rep(27000, L[5]))], [m(32000) + ' salary', rep(32000, L[5]), m(rep(32000, L[5]))], [m(40000) + ' salary', rep(40000, L[5]), m(rep(40000, L[5]))]], 'Each month on Plan 5'),
        body: [
          ['Which plan am I on?', ['Plan 5: started in England from August 2023.', 'Plan 2: England 2012 to 2023, and Wales since 2012.', 'Plan 4: Scotland.', 'Plan 1: Northern Ireland, and England or Wales before 2012.']],
          ['Does it end?', 'Yes. What is left is written off after 40 years on Plan 5, and 30 years on Plan 2.'],
          ['Does it hurt my credit score?', 'No, it is not on your credit report. A mortgage lender does look at the monthly payment.'],
        ],
        avoid: ['Being afraid of the big total. Look at the monthly payment.', 'Moving abroad without telling the Student Loans Company.'],
        open: { 'take-home': [{ salary: 32000, loan: '5' }, { salary: 32000, loan: '0' }] }, tools: ['student-loan', 'take-home'], next: ['pay-off-student-loan', 'payslip', 'student-finance'], src: [['GOV.UK: Repaying your loan', 'https://www.gov.uk/repaying-your-student-loan']],
      },
      {
        id: 'pay-off-student-loan', t: 'Should I pay off my student loan early?', d: 'For most people, no.', find: 'overpay student loan early worth it interest written off lump sum mortgage deposit instead',
        short: 'Usually not. Many people never repay it all before it is written off, so extra payments are lost money. It can make sense if you earn a lot and would clear it anyway.',
        fig: x.vs('Usually no', ['You will not clear it in time', 'You need a deposit or emergency money', 'You have card debt'], 'Perhaps yes', ['High pay for many years', 'A small balance left', 'You already save for everything else']),
        body: [
          ['Find out in one minute', 'Put your balance, plan and pay in the student loan calculator. If something is written off at the end, do not pay extra.'],
          ['You cannot get it back', 'An extra payment is final. Ask yourself what else that money could do first.'],
        ],
        avoid: ['Using savings for this and then borrowing on a card.', 'Paying too much in the last two years. Change to direct debit near the end.'],
        tools: ['student-loan', 'lumpsum'], next: ['repay-student-loan', 'emergency-savings', 'house-deposit'],
      },
      {
        id: 'student-budget', t: 'How do I make my student money last?', d: 'Your loan comes three times a year. Rent does not wait.', find: 'student budget weekly living costs cheap food railcard discount overdraft student account council tax exempt',
        short: 'Take off the rent first. Divide what is left by the weeks until the next payment, and send yourself that amount every Monday. It stops the empty weeks at the end of term.',
        fig: x.flow([['Loan arrives', `${m(3200)}`], ['Take off rent', `${m(2000)}`], ['Left', `${m(1200)}`], ['12 weeks', `${m(100)} a week`]], 'An example for one term'),
        body: [
          ['Easy wins', ['A student bank account with a 0% overdraft. Use it only as a cushion.', 'No [[/lower-council-tax|council tax]] if everyone at home is a full-time student.', 'A railcard, a student discount card and cooking with others.', 'A part-time job: you pay no tax on normal student pay.']],
          ['In trouble?', 'Go to the student money team before you miss the rent. They have a hardship fund.'],
        ],
        avoid: ['Letting someone use your account for “easy money”. It is a crime.', 'Buy now, pay later for food.'],
        tools: ['budget'], next: ['money-mules', 'student-finance', 'overdraft-costs'], src: [['Save the Student', 'https://www.savethestudent.org/']],
      },
    ],
  };
};
