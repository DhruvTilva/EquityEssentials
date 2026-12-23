module.exports = (x) => {
  const m = x.inr, M = 'https://moneysmart.gov.au/', N = [['National Debt Helpline', 'https://ndh.org.au/']];
  return {
    id: 'debt', name: 'Debt', text: 'There is a way out, and the best help is free.',
    topics: [
      {
        id: 'free-debt-help', t: 'Where can I get free help with debt?', d: 'Call 1800 007 007.', find: 'national debt helpline financial counsellor free debt help number mob strong gambling small business',
        short: 'Call the National Debt Helpline on 1800 007 007 on a weekday. A financial counsellor is free, private and works for you, not for the bank. They can talk to the people you owe.',
        fig: x.flow([['Call', '1800 007 007'], ['List', 'What you owe and earn'], ['Plan', 'What to pay first'], ['Letters', 'They can write for you']], 'What happens'),
        body: [
          ['Other free lines', ['Mob Strong Debt Help, for Aboriginal and Torres Strait Islander people: 1800 808 488.', 'Small Business Debt Helpline: 1800 413 828.', 'Gambling Help: 1800 858 858.', 'Feeling very low? Lifeline is open day and night: 13 11 14.']],
          ['Free or not free?', 'Real financial counsellors never charge. Companies that advertise “debt solutions” usually do.'],
        ],
        avoid: ['Paying a company to fix your debt.', 'Waiting for a court letter.'],
        tools: ['budget'], next: ['which-bills-first', 'hardship-request', 'debt-agreement'], src: N,
      },
      {
        id: 'which-bills-first', t: 'I cannot pay everything. What comes first?', d: 'Home, food, power, and then the rest.', find: 'priority debts order pay rent mortgage first overdue bills behind what to pay',
        short: 'Pay first for what keeps you safe: rent or home loan, food, power, medicine and the car if you need it for work. Cards and personal loans come after that, even if they call more often.',
        fig: x.flow([['First', 'Home, food, power, medicine'], ['Next', 'Car, insurance, fines'], ['Then', 'Cards and personal loans'], ['Last', 'Money you owe to family']], 'A safe order'),
        body: [
          ['Tell everyone', 'Ask each company for [[/hardship-request|hardship help]] on the same day. Small payments to all are better than silence.'],
          ['Fines', 'Do not ignore them. You can lose your licence. Every state lets you pay in parts.'],
        ],
        avoid: ['Paying the one who shouts most.', 'Using super or a new loan before you have asked for free advice.'],
        tools: ['budget'], next: ['hardship-request', 'free-debt-help', 'cannot-pay-rent'], src: [['Moneysmart: Get debt under control', M + 'managing-debt/get-debt-under-control']],
      },
      {
        id: 'hardship-request', t: 'How do I ask a bank for hardship help?', d: 'They must answer within 21 days.', find: 'financial hardship notice bank loan pause repayments letter template 21 days credit report afca',
        short: 'Say or write: “I am in financial hardship and cannot make my payments because…” Tell them what you can pay, and for how long. By law, the lender must answer, normally within 21 days.',
        fig: x.flow([['Tell them', '“I am in hardship”'], ['Offer', 'What you can pay'], ['21 days', 'They answer'], ['AFCA', 'Free, if they say no']], 'How it works'),
        body: [
          ['What you can ask for', ['Smaller payments for some months.', 'A break from payments.', 'A longer loan.', 'No late fees.']],
          ['Will it hurt my credit report?', 'It can show that you have an arrangement, for one year. That is much better than missed payments, and it does not change your score by itself.'],
        ],
        avoid: ['Promising too much because you feel bad.', 'Stopping payments before you ask.'],
        tools: ['budget', 'loan'], next: ['cannot-pay-home-loan', 'complain-about-bank', 'free-debt-help'], src: [['Moneysmart: Financial hardship', M + 'managing-debt/financial-hardship'], ['AFCA: Financial hardship', 'https://www.afca.org.au/make-a-complaint/financial-hardship-complaints']],
      },
      {
        id: 'pay-off-cards', t: 'What is the fastest way to pay off cards?', d: 'One card at a time.', find: 'pay off credit card debt snowball avalanche which first multiple cards plan',
        short: 'Pay the minimum on all cards, and put every extra dollar on one. Choose the highest rate to save the most money, or the smallest debt to see a quick win. Both work if you keep going.',
        fig: x.vs('Highest rate first', ['Costs the least', 'The first win may take longer'], 'Smallest debt first', ['A quick win', 'Costs a little more']),
        body: [
          ['An example', `On ${m(5000)} at 20%, paying ${m(250)} instead of ${m(150)} a month saves about ${m(x.run('card', { bal: 5000, rate: 20, pay: 150, more: 0 }).rows['Interest you pay'] - x.run('card', { bal: 5000, rate: 20, pay: 250, more: 0 }).rows['Interest you pay'])} in interest.`],
          ['Make it easy', 'Cancel each card when it is clear. Send the same amount to the next one.'],
        ],
        avoid: ['Saving at 4% while a card costs 20%.', 'Going on using the card that you are paying off.'],
        tools: ['debt-order', 'card', 'budget'], next: ['balance-transfer', 'debt-consolidation', 'credit-card-interest'], src: [['Moneysmart: Pay off your credit card', M + 'credit-cards/pay-off-your-credit-card']],
      },
      {
        id: 'debt-consolidation', t: 'Should I put all my debts into one loan?', d: 'It helps only if the total cost falls.', find: 'debt consolidation loan refinance into mortgage one payment good or bad',
        short: 'It is good if the new rate is lower, the time is not much longer, and you close the old cards. Moving a card into a 30-year home loan has a low rate, but you may pay for it for 30 years.',
        fig: x.bars([[`Card debt, 3 years at 12%`, x.run('loan', { p: 20000, r: 12, n: 3, x: 0 }).rows['Total interest'], m(x.run('loan', { p: 20000, r: 12, n: 3, x: 0 }).rows['Total interest'])], ['In a home loan, 25 years at 6%', x.run('loan', { p: 20000, r: 6, n: 25, x: 0 }).rows['Total interest'], m(x.run('loan', { p: 20000, r: 6, n: 25, x: 0 }).rows['Total interest'])]], `Total interest on ${m(20000)}`),
        body: [
          ['If you use your home loan', 'Pay the extra part off fast, as if it were still a three-year loan.'],
          ['Before you sign', 'Add up all the fees, old and new. Ask a [[/free-debt-help|free counsellor]] to look at it.'],
        ],
        avoid: ['Using the cards again.', 'Companies that promise to “wipe” debt.'],
        tools: ['debt-order', 'loan', 'card'], next: ['pay-off-cards', 'refinance-home-loan', 'debt-agreement'], src: [['Moneysmart: Consolidating and refinancing debts', M + 'managing-debt/debt-consolidation-and-refinancing']],
      },
      {
        id: 'debt-collectors', t: 'A debt collector is calling. What are my rights?', d: 'Ask for proof before you pay.', find: 'debt collector harassment calls rights contact hours old debt six years statute barred proof letter',
        short: 'Ask them to send the details in writing before you agree to anything. They may not threaten you, shout, or talk about your debt to others. They should not contact you more than three times a week.',
        fig: x.vs('They may', ['Call on weekdays 7:30 am to 9 pm', 'Ask for payment'], 'They may not', ['Threaten or shame you', 'Take things from your home without a court', 'Tell your family or boss']),
        body: [
          ['Is it very old?', 'In most states, they cannot win in court after six years without a payment or a written promise from you (three years in NT). Get advice before you pay even a dollar, because that can start the clock again.'],
          ['Stop the bad behaviour', 'Write down dates and words. Then complain to the company, and to AFCA for free.'],
        ],
        avoid: ['Saying “yes, that is mine” on the first call.', 'Giving them your card details by phone.'],
        tools: [], next: ['free-debt-help', 'court-letter-debt', 'complain-about-bank'], src: [['Moneysmart: Dealing with debt collectors', M + 'managing-debt/dealing-with-debt-collectors']],
      },
      {
        id: 'court-letter-debt', t: 'I got a court letter about a debt. What now?', d: 'You have a few weeks, so act this week.', find: 'statement of claim default judgment court debt 28 days defence garnishee wages sheriff',
        short: 'Do not ignore it. You usually have 21 to 28 days to answer. If you do nothing, the other side wins without a hearing, and can then take money from your pay or bank account.',
        fig: x.flow([['Read', 'Who, how much, by when'], ['Get free advice', 'The same week'], ['Answer', 'Pay, agree a plan, or defend'], ['Go to court', 'If there is a date']], 'What to do'),
        body: [
          ['Who can help', ['The National Debt Helpline: 1800 007 007.', 'Legal Aid or a community legal centre in your state.', 'AFCA: if it is a bank or lender, a complaint can stop the court case if you make it in time.']],
          ['It is already decided?', 'You can still ask the court to let you pay in parts, or to look at it again if you never got the letter.'],
        ],
        avoid: ['Thinking that a call to the lender is enough. The court needs a written answer.', 'Moving money to hide it.'],
        tools: ['budget'], next: ['debt-collectors', 'free-debt-help', 'bankruptcy'], src: [['Moneysmart: Judgment debt', M + 'managing-debt/judgment-debt']],
      },
      {
        id: 'debt-agreement', t: 'What is a debt agreement?', d: 'It is not a small thing. It is a kind of insolvency.', find: 'part 9 ix debt agreement cost credit report five years ads one low payment administrator',
        short: 'It is a legal deal to pay a part of what you owe, usually over three years. It is on your credit report for at least five years, and on a public list. Try hardship help first, because it is free.',
        fig: x.vs('It can help if', ['You have steady income', 'You want to avoid bankruptcy'], 'The price', ['Fees of thousands of dollars', 'Hard to borrow for years', 'Your name on a public list']),
        body: [
          ['Those adverts', '“Combine your debts into one easy payment” often means this. Ask: “Is this a debt agreement?” and “What will your fees be?”'],
          ['Before you sign', 'Call 1800 007 007. Many people who are offered an agreement have a better choice.'],
        ],
        avoid: ['Signing something that you do not understand.', 'Paying a fee before you have had free advice.'],
        tools: ['budget'], next: ['bankruptcy', 'free-debt-help', 'hardship-request'], src: [['AFSA', 'https://www.afsa.gov.au/']],
      },
      {
        id: 'bankruptcy', t: 'What happens if I go bankrupt?', d: 'It usually lasts three years and one day.', find: 'bankruptcy australia what do i lose house car super income limit travel overseas hecs fines how long',
        short: 'Most debts end, and collectors must stop. You can keep normal household things, tools up to a limit, a simple car up to a limit, and your super in most cases. You may lose a house. It is free to apply.',
        fig: x.vs('Usually goes away', ['Cards and personal loans', 'Unpaid bills', 'Most tax debts'], 'Stays', ['Court fines', 'Child support', 'Study loans']),
        body: [
          ['Rules while it lasts', ['You need permission to travel overseas.', 'If you earn more than about {{au-bankrupt-income}} a year after tax, with nobody to support, you pay a part of the rest.', 'It is on your credit report for five years or more, and on a public list for ever.']],
          ['Talk to someone first', 'A free financial counsellor can tell you if it fits, or if you can simply ask lenders to stop.'],
        ],
        avoid: ['Giving away a car or money first. It can be taken back.', 'Paying someone to fill in the form.'],
        tools: [], next: ['debt-agreement', 'free-debt-help', 'court-letter-debt'], src: [['AFSA: Bankruptcy', 'https://www.afsa.gov.au/i-cant-pay-my-debts/bankruptcy']],
      },
    ],
  };
};
