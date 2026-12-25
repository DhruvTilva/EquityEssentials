module.exports = (x) => {
  const m = x.inr, F = 'https://www.canada.ca/en/financial-consumer-agency/services/', c = (pay) => x.run('card', { bal: 3000, rate: 21, pay, more: 0 }).rows['Interest you pay'], l = (r) => x.run('loan', { p: 10000, r, n: 4, x: 0 }).rows['Total interest'];
  return {
    id: 'credit', name: 'Credit score, cards and loans', text: 'How lenders see you, and how to borrow for less.',
    topics: [
      {
        id: 'credit-score', t: 'What is a good credit score in Canada?', d: 'From 300 to 900. Higher is better.', find: 'credit score range good 660 700 760 equifax transunion check free borrowell credit karma',
        short: 'Scores go from 300 to 900. Many lenders like to see 660 or more, and above 760 you usually get the best offers. Looking at your own score is free and never lowers it.',
        fig: x.scale([['300 to 559', 'Weak', 'Hard to borrow'], ['560 to 659', 'Fair', 'Higher rates'], ['660 to 759', 'Good', 'Most loans'], ['760 to 900', 'Very good', 'Best rates']], 'A rough guide. Each lender decides'),
        body: [
          ['Where can I see it?', ['Your report: free online from Equifax and TransUnion. Get both.', 'Your score: many bank apps show it for free.', 'In Quebec, both companies must show you your score for free.']],
          ['Why two numbers?', 'The two companies do not always have the same information. A small difference is normal.'],
        ],
        avoid: ['Paying a monthly fee to see your score.', 'Worrying about ten points.'],
        tools: ['loan', 'card'], next: ['improve-credit-score', 'credit-report-mistake', 'build-credit'], src: [['FCAC: Credit report and score', F + 'credit-reports-score.html']],
      },
      {
        id: 'improve-credit-score', t: 'How can I improve my credit score?', d: 'Two things matter most.', find: 'raise credit score fast tips utilization 30 percent pay on time how long',
        short: 'Pay everything on time, and use less than about 30% of your card limit. Set up automatic payment of the minimum, so that you never miss one. Most people see a change in a few months.',
        fig: x.split([['Paying on time', 35], ['How much you use', 30], ['Length of history', 15], ['Kinds of credit', 10], ['New requests', 10]], 'About how much each part counts'),
        body: [
          ['This month', ['Pay the card before the statement date, not only before the due date.', 'Ask for a higher limit, and do not use it.', 'Keep your oldest card open if it is free.']],
          ['Bad marks go away', 'Late payments and collections usually disappear {{ca-report-years}} years after they happened.'],
        ],
        avoid: ['Companies that promise to “fix” your credit. Nobody can remove true facts.', 'Applying for many cards in one month.'],
        tools: ['card'], next: ['credit-score', 'credit-report-mistake', 'build-credit'], src: [['FCAC: Improving your credit score', F + 'credit-reports-score/improve-credit-score.html']],
      },
      {
        id: 'build-credit', t: 'How do I build credit from nothing?', d: 'One small card is enough.', find: 'no credit history secured credit card newcomer student first credit card build score canada',
        short: 'Get one card: a student or newcomer card, or a secured card where you leave a deposit. Buy one small thing each month and pay all of it. After about six months you have a score.',
        fig: x.flow([['One card', 'Deposit of ' + m(300) + ' or so'], ['One small bill', 'On the card'], ['Pay in full', 'Automatically'], ['6 to 12 months', 'Ask for a normal card']], 'A calm way to start'),
        body: [
          ['Does rent count?', 'Usually not, but some services report rent to the credit companies. Ask your landlord.'],
          ['Phone plans', 'A plan on a contract can appear on your report. Pay it on time.'],
        ],
        avoid: ['Prepaid cards. They do not build credit.', 'Expensive “credit builder” loans when a secured card would do.'],
        tools: ['budget'], next: ['improve-credit-score', 'credit-card-interest', 'new-to-canada'], src: [['FCAC: Secured credit cards', F + 'credit-cards.html']],
      },
      {
        id: 'credit-report-mistake', t: 'My credit report has a mistake. How do I fix it?', d: 'It is free, and you can do it yourself.', find: 'dispute credit report error equifax transunion wrong debt not mine collection remove',
        short: 'Tell Equifax or TransUnion, online or by mail, and send proof. They must check with the lender and correct what is wrong. Do it at both companies.',
        fig: x.flow([['Get both reports', 'Free'], ['Mark the mistake', 'And collect proof'], ['Send a dispute', 'About 30 days'], ['Still wrong?', 'Lender, then regulator']], 'How to do it'),
        body: [
          ['Common mistakes', ['A debt that you paid still shows as open.', 'Someone with a similar name.', 'Accounts you never opened. That can be [[/identity-theft|identity theft]].']],
          ['They disagree?', 'You can add a short statement to your report. You can also complain to the consumer office of your province.'],
        ],
        avoid: ['Paying a company to do it.', 'Checking only one report.'],
        tools: [], next: ['credit-score', 'identity-theft', 'debt-collectors'], src: [['FCAC: Errors on your report', F + 'credit-reports-score.html']],
      },
      {
        id: 'credit-card-interest', t: 'How does credit card interest really work?', d: 'Pay in full, and it costs nothing.', find: 'credit card interest 20.99 21% grace period 21 days minimum payment trap cash advance',
        short: `If you pay the whole statement by the due date, you pay no interest. If you leave even a part, you pay on all of it. On ${m(3000)} at 21%, paying ${m(100)} a month costs about ${m(c(100))} in interest.`,
        fig: x.bars([[m(100) + ' a month', c(100), m(c(100))], [m(150) + ' a month', c(150), m(c(150))], [m(300) + ' a month', c(300), m(c(300))]], `Interest to clear ${m(3000)} at 21%`),
        body: [
          ['You have at least 21 days', 'That is the grace period for new purchases. It does not work for cash advances, where interest starts the same day.'],
          ['Ask for a lower rate', 'Call and ask for a low-rate card. Some are near 9% to 13%.'],
        ],
        avoid: ['Paying only the minimum.', 'Taking cash with a credit card, or sending money to a betting site with it.'],
        tools: ['card'], next: ['pay-off-credit-cards', 'balance-transfer', 'credit-card-chargeback'], src: [['FCAC: Credit card interest', F + 'credit-cards.html']],
      },
      {
        id: 'balance-transfer', t: 'Is a balance transfer card a good idea?', d: 'Only with a plan and an end date.', find: 'balance transfer 0% credit card canada fee 3% mbna low interest line of credit consolidate',
        short: 'It can save a lot. You move the debt to a card with a very low rate for some months and pay a fee of about 1% to 5%. Divide the debt by the months, and pay that amount every month.',
        fig: x.bars([['Stay at 21%', 525, m(525)], ['Move it, 3% fee', 90, m(90)]], `Rough cost for ${m(3000)} over 10 months, if you pay only at the end`),
        body: [
          ['Before you move', ['What is the rate after the offer?', 'Do new purchases cost full interest? Usually yes.', 'What happens if you pay late once?']],
          ['Cannot get one?', 'A line of credit at your bank is often much cheaper than a card.'],
        ],
        avoid: ['Buying new things with the card.', 'Moving the debt again and again without paying it.'],
        tools: ['card', 'loan'], next: ['pay-off-credit-cards', 'debt-consolidation', 'credit-card-interest'],
      },
      {
        id: 'personal-loan', t: 'How do I get a cheap personal loan?', d: 'The rate matters more than the payment.', find: 'personal loan best rate bank credit union line of credit apr 35% pre approved bad credit lender',
        short: 'Ask your bank and a credit union first, and compare the APR, not the monthly payment. A longer loan has smaller payments, but costs more. By law, most loans may not cost more than {{ca-apr}} a year.',
        fig: x.bars([['8%', l(8), m(l(8))], ['15%', l(15), m(l(15))], ['30%', l(30), m(l(30))]], `Interest on ${m(10000)} over 4 years`),
        body: [
          ['Loan or line of credit?', 'A loan ends on a date. A line of credit is flexible, but many people never finish it.'],
          ['Is the lender real?', 'Look for a licence in your province, and never pay a fee before you get the money. See [[/loan-fee-scam|loan scams]].'],
        ],
        avoid: ['Insurance on the loan that you did not ask for.', 'Lenders that say “no credit check” and charge {{ca-apr}}.'],
        tools: ['loan', 'budget'], next: ['debt-consolidation', 'loan-fee-scam', 'payday-loans'], src: [['FCAC: Loans', F + 'loans.html']],
      },
      {
        id: 'payday-loans', t: 'What does a payday loan really cost?', d: 'A small fee that is a huge rate.', find: 'payday loan cost $14 per $100 money mart alternatives cancel two business days loop',
        short: `The limit is {{ca-payday}} for each $100 you borrow. For two weeks, that is about ${Math.round((x.fact('ca-payday') * 365) / 14)}% a year. Borrow $300, and you pay back ${m(300 + 3 * x.fact('ca-payday'))} on your next payday, when you need that money again.`,
        fig: x.bars([['Payday loan', 42, '$42'], ['Card cash advance', 7.65, '$7.65'], ['Line of credit', 5.92, '$5.92']], 'Cost of $300 for 14 days, by the FCAC'),
        body: [
          ['Try these first', ['An advance from your employer.', 'A small loan from a credit union.', 'More time from your landlord or power company.', '[[/no-money-before-payday|Free local help]] through 211.']],
          ['Already took one?', 'In many provinces, you can cancel within two business days for free. If you borrow again and again, ask for an extended payment plan.'],
        ],
        avoid: ['Taking a second loan to pay the first.', 'Giving a lender your online banking password.'],
        tools: ['loan', 'budget'], next: ['no-money-before-payday', 'help-with-debt', 'nsf-overdraft'], src: [['FCAC: Payday loans', F + 'loans/payday-loans.html']],
      },
      {
        id: 'co-signing', t: 'Should I co-sign a loan for someone?', d: 'Only if you could pay all of it.', find: 'co-sign loan guarantor friend family risk mortgage remove cosigner',
        short: 'If they stop paying, you owe the whole loan, not half. It also counts as your debt when you want a mortgage. Say yes only if you can pay it alone and still sleep well.',
        fig: x.vs('What people think', ['“It is only a signature”', '“They will pay”'], 'What it means', ['You owe 100%', 'Late payments hit your credit', 'It can take years to get out']),
        body: [
          ['If you want to help', 'Lend a small amount that you can lose, or pay one bill for them.'],
          ['Already signed?', 'Ask for access to the account so that you can see each payment. Ask the lender what is needed to take your name off.'],
        ],
        avoid: ['Signing in a hurry.', 'Relying on a promise between friends. The bank does not care about it.'],
        tools: ['loan'], next: ['personal-loan', 'credit-score', 'help-with-debt'],
      },
      {
        id: 'buy-now-pay-later', t: 'Is buy now, pay later safe to use?', d: 'Four small payments are easy to lose count of.', find: 'klarna afterpay affirm sezzle paybright buy now pay later canada credit score interest',
        short: 'It can cost nothing if you pay each part on time. The risk is having five at once. Some plans charge interest up to 32%, and missed payments can go to collections.',
        fig: x.vs('Fine', ['One plan', 'You have the money already', 'No interest'], 'Not fine', ['Food and bills', 'Several plans', 'You do not know the total']),
        body: [
          ['Use this test', 'If you would not buy it with the money in your account today, do not split it.'],
          ['Returns', 'Return the item to the shop, and tell the payment company the same day. Keep paying until it is cancelled.'],
        ],
        avoid: ['Linking it to a credit card. You could pay interest twice.', 'Ignoring emails about a failed payment.'],
        tools: ['budget', 'loan'], next: ['credit-card-interest', 'make-a-budget', 'debt-collectors'],
      },
    ],
  };
};
