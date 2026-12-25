module.exports = (x) => {
  const m = x.inr, S = 'https://www.servicesaustralia.gov.au/';
  return {
    id: 'benefits', name: 'Centrelink and help', text: 'What you may get, and what to do when it goes wrong.',
    topics: [
      {
        id: 'centrelink-help', t: 'What Centrelink help can I get?', d: 'You can check in about ten minutes.', find: 'centrelink payments list am i eligible payment finder services australia what can i claim',
        short: 'It depends on your age, health, children, study, income and savings. Use the free “Payment and Service Finder” on the Services Australia website. It tells you what to claim, and you do not have to sign in.',
        fig: x.scale([['No work', 'JobSeeker', 'Or Youth Allowance'], ['Children', 'Family Tax Benefit', 'And childcare help'], ['Illness or caring', 'Disability or carer', 'Doctor’s form needed'], ['Older', 'Age Pension', 'From 67']], 'The main payments'),
        body: [
          ['You may also get', ['[[/rent-assistance|Rent Assistance]] on top of a payment.', 'A [[/concession-cards|concession card]].', 'Discounts from your state on power, water and transport.']],
          ['Claim even if you are not sure', 'Most payments start from the day you claim, not the day you needed help.'],
        ],
        avoid: ['Waiting for all papers before you start. You can add them later.', 'Paying someone to claim for you.'],
        tools: ['budget'], next: ['jobseeker', 'concession-cards', 'claim-refused'], src: [['Services Australia', S]],
      },
      {
        id: 'mygov-setup', t: 'How do I set up myGov and link Centrelink?', d: 'One login for tax, Medicare and Centrelink.', find: 'mygov account create link centrelink ato medicare crn myid digital id passkey locked out',
        short: 'Create a myGov account at my.gov.au, and then link Centrelink, Medicare and the tax office. To prove who you are, use the myID app with your licence or passport, or visit a service centre.',
        fig: x.flow([['my.gov.au', 'Type the address yourself'], ['Create', 'Email, password, passkey'], ['Prove', 'myID app or service centre'], ['Link', 'Tax, Medicare, Centrelink']], 'How to do it'),
        body: [
          ['Make it hard to steal', 'Turn on a passkey, and turn off sign-in by password if you can. Thieves use myGov to take tax refunds.'],
          ['Locked out?', 'Use “forgot password” first. If you lost your old phone number, call the myGov help desk.'],
        ],
        avoid: ['Opening myGov from a link in a text or email. The real ones have no sign-in link.', 'Sharing the code with anyone, even “support”.'],
        tools: [], next: ['mygov-scam', 'centrelink-help', 'do-my-tax-return'], src: [['myGov', 'https://my.gov.au/']],
      },
      {
        id: 'jobseeker', t: 'I lost my job. What do I get from JobSeeker?', d: 'And how much you can earn on top.', find: 'jobseeker payment rate unemployed centrelink single per fortnight income test savings waiting period mutual obligations',
        short: 'A single person with no children gets up to about {{au-jobseeker}} every two weeks. It is for people from 22 to 67 who look for work, or who are ill and have no paid leave. Claim on the day your work stops.',
        fig: x.flow([['Claim', 'In myGov, on day one'], ['Papers', 'Payslips, ID, rent'], ['Agree', 'A plan to look for work'], ['Report', 'Your income, every two weeks']], 'How it goes'),
        body: [
          ['You may have to wait', ['Savings above some thousands of dollars can mean a wait of up to 13 weeks.', 'Holiday pay and redundancy pay can also delay the first payment.', 'In real hardship, ask for the wait to be dropped.']],
          ['You can work a little', 'You keep the full payment while you earn up to {{au-work-free}} in two weeks. Above that, it goes down step by step, not all at once.'],
        ],
        avoid: ['Forgetting to report. Your payment stops.', 'Leaving a job without talking to Centrelink first. You may wait longer.'],
        tools: ['budget'], next: ['report-income-centrelink', 'lost-my-job', 'rent-assistance'], src: [['Services Australia: JobSeeker Payment', S + 'jobseeker-payment']],
      },
      {
        id: 'report-income-centrelink', t: 'How do I report income to Centrelink?', d: 'Report what you earned before tax.', find: 'report income centrelink fortnight gross pay mistake wrong amount app single touch payroll forgot to report',
        short: 'Report every two weeks in the Express Plus app or myGov, even if you earned nothing. Use the amount before tax. Often the number from your employer is already there, but you must check it.',
        fig: x.flow([['Payslip', 'Amount before tax'], ['App', 'Check or add it'], ['Send', 'On your reporting day'], ['Save', 'A photo of the receipt']], 'Every two weeks'),
        body: [
          ['You made a mistake', 'Fix it in the app or call as soon as you see it. An honest mistake that you fix is not a crime.'],
          ['Tell them about changes', 'You usually have 14 days to say that you moved, started living with a partner, or got a new job.'],
        ],
        avoid: ['Reporting the amount after tax.', 'Guessing the hours. Use your payslip.'],
        tools: ['pay-rate'], next: ['centrelink-debt', 'jobseeker', 'read-my-payslip'], src: [['Services Australia: Reporting employment income', S + 'employment-income-reporting']],
      },
      {
        id: 'centrelink-debt', t: 'Centrelink says I owe money. What can I do?', d: 'You can ask them to look again, for free.', find: 'centrelink debt letter overpayment appeal review repay instalments robodebt waived',
        short: 'Ask how they worked it out, and ask for a review if it looks wrong. You can also pay in small parts. Centrelink usually takes a set amount from your payment, but you can ask for less.',
        fig: x.flow([['Ask', '“Show me the numbers”'], ['Check', 'Your payslips and dates'], ['Review', 'Free, in writing'], ['Pay less', 'Ask for smaller parts']], 'What to do'),
        body: [
          ['Free legal help', 'A community legal centre that works on social security can check the debt. Search for “Economic Justice Australia”.'],
          ['It was their mistake?', 'If you took the money in good faith and it was only their error, some or all of it may be cancelled.'],
        ],
        avoid: ['Paying it all from a loan before you check it.', 'Ignoring it. They can take it from your tax refund.'],
        tools: ['budget'], next: ['claim-refused', 'report-income-centrelink', 'free-debt-help'], src: [['Economic Justice Australia', 'https://www.ejaustralia.org.au/']],
      },
      {
        id: 'claim-refused', t: 'Centrelink refused my claim. How do I appeal?', d: 'Ask within 13 weeks to get back pay.', find: 'appeal centrelink decision review rejected dsp authorised review officer administrative review tribunal art 13 weeks',
        short: 'Ask for a review. It is free. If you ask within 13 weeks and you win, you normally get the money from the first date. If the answer is still no, an independent tribunal can look at it, also for free.',
        fig: x.flow([['Ask why', 'Get the reason'], ['Review', 'Another officer looks'], ['Tribunal', 'Independent and free'], ['Win', 'Often with back pay']], 'The steps'),
        body: [
          ['What helps most', 'New proof: a better letter from your doctor, payslips, or a rent contract. Say which part of the decision is wrong.'],
          ['Short on time?', 'Say it first, prove it later: “I want a review of the decision from (date).”'],
        ],
        avoid: ['Making a new claim and dropping the old one. You may lose the back pay.', 'Only talking on the phone. Ask for a receipt number.'],
        tools: [], next: ['disability-support', 'centrelink-debt', 'centrelink-help'], src: [['Administrative Review Tribunal', 'https://www.art.gov.au/']],
      },
      {
        id: 'rent-assistance', t: 'Can I get help with my rent?', d: 'It comes with another payment.', find: 'rent assistance centrelink maximum rate single share house couple family tax benefit private rent how much',
        short: 'If you get a Centrelink payment and pay private rent, you may get Rent Assistance too. For a single person who lives alone it is up to {{au-rent-help}} every two weeks. In a share house it is less.',
        fig: x.flow([['Get a payment', 'Pension, JobSeeker, family'], ['Pay rent', 'Above a small amount'], ['Tell them', 'Rent form or contract'], ['Added', 'To your payment']], 'How it works'),
        body: [
          ['How it is counted', 'Above a set amount of rent, you get 75 cents for each extra dollar, up to the limit.'],
          ['When rent goes up', 'Tell Centrelink within 14 days. You may get more.'],
          ['Need a bond?', 'Your state may lend you the bond with no interest. Search for “bond loan” and your state.'],
        ],
        avoid: ['Thinking that public housing counts. It usually does not.', 'Forgetting to update your address.'],
        tools: ['budget'], next: ['cannot-pay-rent', 'rent-increase', 'centrelink-help'], src: [['Services Australia: Rent Assistance', S + 'rent-assistance']],
      },
      {
        id: 'concession-cards', t: 'Which concession card can I get?', d: 'Cheaper medicine, power and transport.', find: 'health care card pensioner concession card low income commonwealth seniors health card benefits discounts apply',
        short: 'There are three main cards. A Health Care Card is for people with a low income. A Pensioner Concession Card comes with a pension. The Seniors Health Card is for people of pension age who do not get the pension.',
        fig: x.scale([['Health Care Card', 'Low income', 'Also with JobSeeker'], ['Pensioner card', 'With a pension', 'The most discounts'], ['Seniors Health Card', 'Pension age', 'Single: under {{au-cshc-single}} a year']], 'The three cards'),
        body: [
          ['What you save', ['Medicine costs {{au-pbs-concession}} for each script, not up to {{au-pbs-general}}.', 'Many states lower power, water, car registration and transport.', 'Some doctors and dentists charge less.']],
          ['No payment from Centrelink?', 'You can still get a Low Income Health Care Card if you earn little. Few people know about it.'],
        ],
        avoid: ['Not showing the card. Shops and companies do not ask.', 'Mixing it up with a state Seniors Card. That one has no income test and gives other discounts.'],
        tools: [], next: ['cheaper-medicine', 'cannot-pay-bills', 'age-pension'], src: [['Services Australia: Concession and health care cards', S + 'concession-and-health-care-cards']],
      },
      {
        id: 'disability-support', t: 'How do I get the Disability Support Pension?', d: 'Medical proof decides it.', find: 'disability support pension dsp eligibility 20 points impairment tables 15 hours apply rejected medical evidence',
        short: 'You must have a condition that will last, get at least 20 points on their list, and be unable to work 15 hours or more a week for the next two years. Clear reports from your doctors matter most.',
        fig: x.flow([['Reports', 'From your specialists'], ['Claim', 'Online or on paper'], ['Assessment', 'They may see you'], ['Answer', 'You can appeal']], 'How it goes'),
        body: [
          ['A good medical report says', ['What the condition is, and since when.', 'What you have tried, and that it will not get much better.', 'What you cannot do on a normal day.']],
          ['While you wait', 'Claim JobSeeker with a medical certificate, so you have some money now.'],
          ['NDIS is different', 'It pays for support and equipment, not for living costs. You can have both.'],
        ],
        avoid: ['Sending only a short letter.', 'Giving up after the first no. Many people get it after a review.'],
        tools: [], next: ['claim-refused', 'carer-payments', 'concession-cards'], src: [['Services Australia: Disability Support Pension', S + 'disability-support-pension']],
      },
      {
        id: 'carer-payments', t: 'I look after someone. Is there money for me?', d: 'Two payments, and you may get both.', find: 'carer payment carer allowance difference per fortnight rate look after parent disabled child eligible',
        short: 'Carer Payment is for people who cannot work much because they give constant care. Carer Allowance is a smaller extra payment of about {{au-carer-allowance}} every two weeks. You can get it even if you work.',
        fig: x.vs('Carer Payment', ['Like a pension', 'Low income and savings', 'Constant care'], 'Carer Allowance', ['About {{au-carer-allowance}} every two weeks', 'Family income under {{au-carer-income}}', 'Care every day']),
        body: [
          ['More help', ['A Carer Supplement of {{au-carer-year}} once a year.', 'Carer Gateway: free support and time off. Call 1800 422 737.', 'You can ask your employer for flexible hours.']],
          ['What you need', 'A form filled in by you and one by a doctor. Write down a normal day, hour by hour, before you start.'],
        ],
        avoid: ['Saying “we manage fine”. Describe a bad day too.', 'Waiting for years. Payment starts from the claim.'],
        tools: ['budget'], next: ['disability-support', 'aged-care-costs', 'concession-cards'], src: [['Carer Gateway', 'https://www.carergateway.gov.au/']],
      },
      {
        id: 'leaving-violence', t: 'I need money to leave an unsafe home', d: 'If you are in danger, call 000.', find: 'leaving violence program payment 5000 crisis payment centrelink domestic violence money escape 1800respect',
        short: 'The Leaving Violence Program gives up to {{au-leaving}} in help, with a part in cash. Call 1800RESPECT (1800 737 732) at any time of day. They can help you make a safe plan and find a place to stay.',
        fig: x.flow([['Talk', '1800 737 732, day and night'], ['Crisis Payment', 'Ask Centrelink within 7 days'], ['Leaving Violence', 'Up to {{au-leaving}}'], ['Bank', 'Your own account and code']], 'Where help comes from'),
        body: [
          ['You can also get', ['Paid leave: ten days a year in every job, casual too.', 'A lock change or a way out of a lease in most states.', 'Help from your bank, power and phone company. Ask for the family violence team.']],
          ['Is your phone safe?', 'Someone may see what you search. Use a friend’s phone or a library computer.'],
        ],
        avoid: ['Changing bank details on a phone that they can open.', 'Leaving without ID papers, if you can take them safely.'],
        tools: [], next: ['money-abuse', 'separation-money', 'centrelink-help'], src: [['1800RESPECT', 'https://www.1800respect.org.au/'], ['Leaving Violence Program', 'https://www.dss.gov.au/safety-programs-prevention-and-evidence/leaving-violence-program']],
      },
    ],
  };
};
