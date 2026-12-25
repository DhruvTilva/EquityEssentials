module.exports = (x) => {
  const m = x.inr, loan = (r, n) => x.run('loan', { p: 5000, r, n, x: 0 }), min = x.run('card', { bal: 2000, rate: 24.9, pay: 60, more: 40 });
  return {
    id: 'credit', name: 'Credit score, cards and loans', text: 'Build your score and borrow for less.',
    topics: [
      {
        id: 'credit-score', t: 'What is a credit score, and how do I check mine for free?', d: 'Three companies, three different numbers, all free to see.', find: 'credit score check free experian equifax transunion clearscore credit report good score out of 999',
        short: 'It is a guess of how likely you are to pay money back. Experian, Equifax and TransUnion each keep a file on you and use their own scale, so your numbers differ. Checking is free and does not hurt your score.',
        fig: x.vs('Lenders look at', ['Payments made on time', 'How much of your limits you use', 'How long you have had accounts'], 'They do not see', ['Your salary, unless you tell them', 'Your savings', 'Who you live with, unless you share an account']),
        body: [
          ['Where to look', 'Use the free apps of ClearScore (Equifax), Experian and TotallyMoney (TransUnion). The report matters more than the number, so read every line.'],
          ['There is no blacklist', 'Each lender decides with its own rules. One bank can say no and another yes.'],
        ],
        avoid: ['Paying each month for a score.', 'Comparing 700 from one company with 700 from another. The scales differ.'],
        tools: [], next: ['improve-credit-score', 'credit-report-mistake', 'refused-credit'], src: [['ICO: Your credit file', 'https://ico.org.uk/for-the-public/credit/'], ['MoneyHelper: Credit score', 'https://www.moneyhelper.org.uk/en/everyday-money/credit/how-to-improve-your-credit-score']],
      },
      {
        id: 'improve-credit-score', t: 'How can I improve my credit score quickly?', d: 'Small steps that work, and tricks that do not.', find: 'boost credit score fast electoral roll register to vote credit builder card no credit history',
        short: 'Register to vote at your address, pay every bill on time, and use less than about 30% of your card limits. The first step is free and can help within weeks.',
        fig: x.flow([['Register to vote', 'Free, five minutes'], ['Fix mistakes', 'On all three reports'], ['Pay on time', 'Set a direct debit'], ['Use less of your limit', 'Under about 30%'], ['Wait', 'A few months']], 'In this order'),
        body: [
          ['No credit history?', 'Use a credit card for one small shop a month and clear it in full by direct debit. Paying your phone contract on time can also help. Some services add your rent to your file.'],
          ['Cannot register to vote?', 'People from some countries cannot. Send proof of address to the three companies and ask them to add a note.'],
          ['Old problems', 'Most bad marks, such as a default or a CCJ, leave your report after {{uk-report-years}} years.'],
        ],
        avoid: ['Paying a “credit repair” company.', 'Applying for many cards in one month.', 'Keeping a joint account with an ex. Ask for a “financial disassociation”.'],
        tools: ['card'], next: ['credit-score', 'refused-credit', 'get-mortgage-ready'], src: [['GOV.UK: Register to vote', 'https://www.gov.uk/register-to-vote']],
      },
      {
        id: 'credit-report-mistake', t: 'My credit report is wrong. How do I fix it?', d: 'It is free, and they must answer within 28 days.', find: 'dispute credit report error default not mine wrong address identity fraud notice of correction cifas',
        short: 'Tell the credit company which line is wrong, and also tell the lender that put it there. The credit company must look into it and answer within 28 days.',
        fig: x.flow([['Save the page', 'With the wrong line'], ['Report it', 'To the credit company'], ['Tell the lender', 'Only it can change its record'], ['Still wrong?', 'Complain to the Ombudsman']], 'What to do'),
        body: [
          ['Someone borrowed in your name?', 'Tell the lender the word “fraud”, report it to [[/report-a-scam|Report Fraud]], and think about Cifas protective registration, which makes lenders check more carefully.'],
          ['True, but unfair?', 'You can add a short note of up to 200 words, called a notice of correction, for example that you were ill.'],
        ],
        avoid: ['Ignoring a small old debt that is not yours. It can stop a mortgage.', 'Checking only one of the three companies.'],
        tools: [], next: ['credit-score', 'identity-theft', 'complain-ombudsman'], src: [['ICO: Correct your credit file', 'https://ico.org.uk/for-the-public/credit/']],
      },
      {
        id: 'refused-credit', t: 'Why was I refused credit?', d: 'Stop, look and wait before you try again.', find: 'declined loan credit card application rejected why eligibility checker soft search hard search',
        short: 'The lender does not have to give every detail, but it must tell you which credit company it used. Read that report for free, fix what you can, and use an eligibility checker next time.',
        fig: x.vs('Eligibility check', ['A “soft” search', 'Other lenders cannot see it', 'Use it as often as you like'], 'Real application', ['A “hard” search', 'Others can see it', 'Many in a short time look bad']),
        body: [
          ['Common reasons', ['You are not on the electoral roll.', 'Your address is written in different ways.', 'A missed payment or a very full card.', 'A short time in your job or home.', 'You simply are not the customer that lender wants.']],
        ],
        avoid: ['Applying again the same day somewhere else.', 'Turning to a loan with a very high rate because it says “bad credit welcome”.'],
        tools: ['loan'], next: ['improve-credit-score', 'credit-report-mistake', 'payday-loans-and-loan-sharks'],
      },
      {
        id: 'minimum-payment', t: 'What happens if I only pay the minimum on my credit card?', d: 'A small payment today, for a very long time.', find: 'credit card minimum payment interest how long to clear apr persistent debt',
        short: `It can take many years. On ${m(2000)} at 24.9%, paying ${m(60)} a month costs about ${m(min.rows['Interest you pay'])} in interest. Pay a fixed amount, not the minimum.`,
        fig: x.bars([['£60 a month', min.rows['Interest you pay'], m(min.rows['Interest you pay'])], ['£100 a month', x.run('card', { bal: 2000, rate: 24.9, pay: 100, more: 0 }).rows['Interest you pay'], m(x.run('card', { bal: 2000, rate: 24.9, pay: 100, more: 0 }).rows['Interest you pay'])]], `Interest you pay on ${m(2000)} at 24.9%`),
        body: [
          ['Why it takes so long', 'The minimum gets smaller as the debt gets smaller. Keep paying the same amount as today, and you finish years earlier.'],
          ['Did you get a letter about “persistent debt”?', 'It means you have paid more in interest than off the debt for 18 months. The bank must help you to pay faster. Answer the letter.'],
        ],
        avoid: ['Taking cash out with a credit card. Interest starts the same day.', 'Missing the payment. You can lose a 0% deal.'],
        tools: ['card', 'budget'], next: ['balance-transfer', 'which-debt-first', 'free-debt-help'],
      },
      {
        id: 'balance-transfer', t: 'Is a 0% balance transfer card a good idea?', d: 'A break from interest, if you use it well.', find: 'balance transfer card 0% fee how long move credit card debt money transfer',
        short: 'Yes, if you can clear the debt before the 0% ends. You move the debt from a costly card to a new one and pay a small fee, often around 3%, but no interest for some months.',
        fig: x.flow([['Check your chances', 'With an eligibility checker'], ['Move the debt', 'In the first 60 to 90 days'], ['Divide it', 'Debt ÷ months at 0%'], ['Pay by direct debit', 'And do not spend on it']], 'How to use it'),
        body: [
          ['An example', `${m(3000)} with a 3% fee is ${m(3090)}. Over 18 months at 0%, you pay about ${m(172)} a month and you are free.`],
          ['Rules people miss', ['You usually cannot move debt between cards of the same bank.', 'One late payment can end the 0%.', 'You may get fewer months than the advert says.']],
        ],
        avoid: ['Using the old card again.', 'Choosing the longest deal when a shorter one with no fee is enough.'],
        tools: ['card'], next: ['minimum-payment', 'which-debt-first', 'refused-credit'],
      },
      {
        id: 'personal-loan', t: 'How do I get a cheap personal loan?', d: 'What “representative APR” really means.', find: 'personal loan rates representative apr 51% compare loan cost monthly payments early repayment',
        short: 'Compare the total you pay back, not only the monthly payment. The advertised APR is for only a little more than half of the people who get the loan. Yours can be higher.',
        fig: x.bars([['7%, over 3 years', loan(7, 3).rows['Total interest'], m(loan(7, 3).rows['Total interest'])], ['7%, over 5 years', loan(7, 5).rows['Total interest'], m(loan(7, 5).rows['Total interest'])], ['20%, over 5 years', loan(20, 5).rows['Total interest'], m(loan(20, 5).rows['Total interest'])]], `Interest on ${m(5000)}`),
        body: [
          ['Before you sign', ['Ask for a quote with a soft search.', 'Check whether borrowing a little more has a lower rate. It sometimes does.', 'You have 14 days to change your mind. You pay back the money and the interest for those days.', 'You can pay early, with a small charge at most.']],
          ['Ask your credit union', 'Credit unions lend small amounts with a legal limit on the rate. See [[/payday-loans-and-loan-sharks|safer ways to borrow]].'],
        ],
        avoid: ['Paying a fee before you get a loan. It is a scam.', 'Putting your home behind a loan to pay off cards.'],
        tools: ['loan', 'card'], next: ['refused-credit', 'car-finance-choices', 'loan-fee-scam'],
      },
      {
        id: 'buy-now-pay-later', t: 'Is buy now, pay later safe to use?', d: 'It is a loan, and now it has real rules.', find: 'klarna clearpay paypal pay in 3 bnpl credit score missed payment late fee regulation july 2026',
        short: 'It is free if you pay on time, but it is still a loan. For plans made since 15 July 2026, the firm must check that you can afford it, and you can complain to the Financial Ombudsman.',
        fig: x.vs('It can be fine', ['One plan at a time', 'For something you needed anyway', 'The money is already there'], 'It is a warning sign', ['Several plans at once', 'Food or bills', 'You do not know what you owe']),
        body: [
          ['Late payments', 'You can get a fee, the debt can go to a collector, and it can show on your credit report. Mortgage lenders look at it too.'],
          ['Something wrong with your order?', 'Tell the shop and the pay-later firm. Ask the firm to pause the payments while you sort it out. New plans also give you more protection for things that cost more than £100.'],
        ],
        avoid: ['Buying more because the first payment is small.', 'Using a credit card to pay the plan.'],
        tools: ['budget'], next: ['credit-score', 'section-75-chargeback', 'free-debt-help'], src: [['FCA: Buy now, pay later', 'https://www.fca.org.uk/consumers/buy-now-pay-later']],
      },
      {
        id: 'payday-loans-and-loan-sharks', t: 'Safer ways to borrow than a payday loan', d: 'And what to do about a loan shark.', find: 'payday loan alternative credit union no interest loan loan shark illegal lender help threat borrow bad credit',
        short: 'First try your council’s crisis fund, a Universal Credit advance, or a credit union. A loan shark is a criminal. You have not broken the law, and you can call 0300 555 2222 at any hour.',
        fig: x.scale([['Best', 'Help you do not pay back', 'Grants, council fund'], ['Better', 'Credit union or 0% help', 'Small and fair'], ['Worst', 'Payday loans', 'Up to double what you borrowed']], 'Before you borrow'),
        body: [
          ['Is it a loan shark?', ['No papers.', 'They keep your card, passport or phone.', 'The debt keeps growing and nobody explains why.', 'You are afraid of them.']],
          ['Where to get help', 'In England, Stop Loan Sharks listens and does not judge. Wales, Scotland and Northern Ireland have their own teams. In danger, call 999.'],
          ['Payday loan rules', 'You can never be asked to pay back more than twice what you borrowed.'],
        ],
        avoid: ['Borrowing from someone on social media.', 'Paying one payday loan with another.'],
        tools: ['loan'], next: ['crisis-fund', 'no-money-before-payday', 'free-debt-help'], src: [['Stop Loan Sharks', 'https://www.stoploansharks.co.uk/'], ['Find a credit union', 'https://www.findyourcreditunion.co.uk/']],
      },
    ],
  };
};
