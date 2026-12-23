module.exports = (x) => {
  const m = x.inr, E = 'https://www.canada.ca/en/services/benefits/education/', l = x.run('loan', { p: 20000, r: 0.01, n: 9.5, x: 0 }).main;
  return {
    id: 'student', name: 'Students and student loans', text: 'Pay for studies, and pay back what you can.',
    topics: [
      {
        id: 'student-loans', t: 'How do student loans work?', d: 'Your province first. Part of it is a gift.', find: 'osap student loan apply canada grants how much part time full time province bc student aid alberta interest',
        short: 'You apply once, to your province. It looks at your costs and family income, and gives you a mix of grants and loans. You never pay back grants. Federal student loans have no interest.',
        fig: x.vs('Grants', ['A gift', 'More for low incomes', 'Extra for a disability or children'], 'Loans', ['You pay them back', 'Nothing until 6 months after you leave']),
        body: [
          ['Is all of it free of interest?', 'The federal part is. Some provinces still charge interest on their part.'],
          ['Apply early', 'Even if you think your parents earn too much. It is free to ask, and some scholarships need it.'],
        ],
        avoid: ['Taking more than you need because they offer it.', 'Dropping courses without asking what it does to your loan.'],
        tools: ['budget', 'loan'], next: ['pay-back-student-loan', 'pay-for-school', 'student-money'], src: [['Canada student grants and loans', E + 'student-aid/grants-loans.html']],
      },
      {
        id: 'pay-back-student-loan', t: 'I cannot pay my student loan. What can I do?', d: 'Pay by income, even zero.', find: 'repayment assistance plan rap nslsc payment too high zero payment income threshold forgiveness nurse doctor rural',
        short: 'Ask for the Repayment Assistance Plan. A single person who earns less than about {{ca-rap}} a month before tax pays nothing. You must apply again every six months.',
        fig: x.flow([['6 months free', 'After you leave school'], ['Sign in', 'NSLSC account'], ['Apply for RAP', 'If it is too much'], ['Every 6 months', 'Apply again']], 'How to stay on track'),
        body: [
          ['What is a normal payment?', `A federal loan of ${m(20000)} without interest is about ${m(l)} a month over nine and a half years.`],
          ['Some jobs clear a part', 'For example nurses and doctors in smaller communities, and some other jobs. Look at the list.'],
          ['Bankruptcy?', 'It usually does not end student loans until seven years after you left school.'],
        ],
        avoid: ['Missing payments when zero was possible.', 'Moving it to a bank loan. You lose all these rights.'],
        tools: ['loan', 'budget'], next: ['student-loans', 'help-with-debt', 'improve-credit-score'], src: [['Repayment assistance', E + 'student-aid/grants-loans/repay/assistance/rap.html'], ['NSLSC', 'https://www.csnpe-nslsc.canada.ca/']],
      },
      {
        id: 'pay-for-school', t: 'How do I pay for college or university?', d: 'Free money first.', find: 'scholarships bursaries canada indspire tuition cost how to pay university college co-op trades apprentice grant',
        short: 'Use it in this order: scholarships and bursaries, RESP, grants, a job or co-op, federal and provincial loans, and a bank line of credit last. Thousands of small awards get few applications.',
        fig: x.scale([['Free', 'Scholarships, grants', 'First'], ['Saved', 'RESP, job', 'Next'], ['No interest', 'Federal loan', 'Then'], ['Interest', 'Bank line of credit', 'Last']], 'From best to worst'),
        body: [
          ['Where to look', ['The financial aid office of your school. Ask in person.', 'Your parents’ employers and unions.', 'Local groups. Indigenous students: Indspire.']],
          ['Trades', 'Apprentices earn while they learn, and can get loans without interest. Compare it honestly with a degree.'],
        ],
        avoid: ['Paying for a “scholarship search”.', 'A private college without checking that it is approved and that people find jobs.'],
        tools: ['budget', 'goal'], next: ['student-loans', 'education-savings', 'tuition-tax-credit'], src: [['EduCanada scholarships', 'https://www.educanada.ca/']],
      },
      {
        id: 'student-money', t: 'How do I live on a student budget?', d: 'Divide the term by weeks.', find: 'student budget canada monthly cost groceries rent roommate cheap food textbooks used discount transit',
        short: 'Take the money for the term, pay tuition and rent, and divide what is left by the number of weeks. That is your number for each week.',
        fig: x.flow([['Term money', m(9000)], ['Tuition and rent', '– ' + m(6900)], ['Left', m(2100)], ['÷ 15 weeks', m(140) + ' a week']], 'An example'),
        body: [
          ['Quick wins', ['A free student bank account.', 'Used or library books. Wait for the first class.', 'Opt out of the student health plan if you already have cover.', 'The campus food bank. It is for you.']],
        ],
        avoid: ['Letting the loan sit in the same account as your daily card.', 'A student credit card used as income.'],
        tools: ['budget'], next: ['student-loans', 'build-credit', 'cut-grocery-bill'],
      },
      {
        id: 'tuition-tax-credit', t: 'What can students claim on taxes?', d: 'Tuition, and it can wait for later.', find: 't2202 tuition tax credit carry forward transfer parents student tax return moving expenses scholarship taxable international',
        short: 'You can claim tuition with form T2202 from your school. If you have little tax, save it for later years, or give a part to a parent or partner. File each year, even with no income.',
        fig: x.flow([['T2202', 'Download it from the school'], ['Use it', 'If you owe tax'], ['Give it', `Up to ${m(5000)} to a parent`], ['Keep it', 'For when you earn more']], 'Your choices'),
        body: [
          ['Other things', ['Moving 40 km or more closer to school for a job or award.', 'Interest on government student loans.', 'Most scholarships for full-time study are not taxed.']],
          ['International students', 'You usually file here too. It can start benefits, and you can carry your tuition forward if you stay.'],
        ],
        avoid: ['Not filing because you earned nothing.', 'Losing track of old tuition. It is on your notice of assessment.'],
        tools: ['take-home'], next: ['file-tax-free', 'pay-for-school', 'groceries-benefit'], src: [['CRA: Students', 'https://www.canada.ca/en/revenue-agency/services/tax/individuals/segments/students.html']],
      },
    ],
  };
};
