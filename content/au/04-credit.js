module.exports = (x) => {
  const m = x.inr, M = 'https://moneysmart.gov.au/', card = (pay) => x.run('card', { bal: 5000, rate: 20, pay, more: 0 });
  return {
    id: 'credit', name: 'Credit, cards and loans', text: 'What borrowing really costs, and how to pay less.',
    topics: [
      {
        id: 'credit-score', t: 'What is my credit score, and how do I see it?', d: 'It is free, and looking does not lower it.', find: 'credit report free check equifax experian illion good score australia number range',
        short: 'It is a number that tells lenders how you have handled debt. In Australia it goes up to 1,000 or 1,200, depending on the company. You can see your report for free every three months.',
        fig: x.scale([['Low', 'Below about 500', 'Lenders may say no'], ['Good', 'About 660', 'Most loans are open to you'], ['Excellent', 'Above about 850', 'The best rates']], 'A rough guide on the Equifax scale'),
        body: [
          ['Where to ask', 'There are three companies: Equifax, Experian and illion. Ask one, and tick the box so that it asks the others too.'],
          ['What is in it', ['Loans and cards you have.', 'Whether you paid on time in the last {{au-late-years}} years.', 'Each time you asked for credit.', 'Defaults and court judgments.']],
        ],
        avoid: ['Paying for a report. The free one has everything.', 'Asking five lenders in one week. Each one leaves a mark.'],
        tools: [], next: ['improve-credit-score', 'credit-report-mistake', 'personal-loans'], src: [['Moneysmart: Credit scores and credit reports', M + 'managing-debt/credit-scores-and-credit-reports']],
      },
      {
        id: 'improve-credit-score', t: 'How can I improve my credit score?', d: 'Pay on time, and ask for less.', find: 'raise credit score fast bad credit australia fix default how long stay repayment history',
        short: 'Pay every loan and card on time, lower your card limits, and stop asking for new credit for a while. Late payments stay for {{au-late-years}} years and defaults for five, but they matter less as time passes.',
        fig: x.flow([['Pay on time', 'Set up automatic payments'], ['Lower limits', 'Even on unused cards'], ['Wait', 'No new applications'], ['Check', 'In three months']], 'What works'),
        body: [
          ['Behind now?', 'Ask for a [[/hardship-request|hardship arrangement]] before you miss a payment. It is better than a missed payment on your report.'],
          ['Buy now, pay later counts', 'These companies now need a credit licence, and some check or report to the credit companies.'],
        ],
        avoid: ['“Credit repair” companies. They charge a lot for things you can do for free.', 'Taking a loan only to build a score.'],
        tools: ['card'], next: ['credit-report-mistake', 'credit-score', 'hardship-request'], src: [['Moneysmart: Credit repair', M + 'managing-debt/credit-repair']],
      },
      {
        id: 'credit-report-mistake', t: 'My credit report has a mistake. How do I fix it?', d: 'It is free, and they have 30 days.', find: 'dispute default wrong listing credit report remove not mine debt fraud correction',
        short: 'Write to the credit company or the lender, say what is wrong, and add proof. They must answer within 30 days. If they say no, the free ombudsman, AFCA, can look at it.',
        fig: x.flow([['Get the report', 'From all three'], ['Write', 'What is wrong, with proof'], ['30 days', 'They must answer'], ['AFCA', 'If they say no']], 'How to fix it'),
        body: [
          ['A default you did not know about', 'They must have written to you first, and the debt must be at least {{au-listed}} and {{au-default-days}} days late. If they did not, ask them to remove it.'],
          ['Not your loan?', 'Someone may have used your name. Ask for a free [[/identity-theft|credit ban]] today.'],
        ],
        avoid: ['Paying a company to remove a listing that is correct. They cannot.', 'Fixing it at only one of the three.'],
        tools: [], next: ['credit-score', 'identity-theft', 'complain-about-bank'], src: [['OAIC: Credit reporting', 'https://www.oaic.gov.au/privacy/your-privacy-rights/more-privacy-rights/credit-reporting']],
      },
      {
        id: 'credit-card-interest', t: 'How does credit card interest really work?', d: 'The minimum payment keeps you in debt.', find: 'minimum repayment interest free days 55 days credit card explained cash advance how long to pay off',
        short: `Pay the full amount by the due date, and you pay no interest. If you leave a part, interest starts on everything. On ${m(5000)} at 20%, paying ${m(150)} a month takes ${card(150).main} and costs ${m(card(150).rows['Interest you pay'])} in interest.`,
        fig: x.bars([[m(120) + ' a month', card(120).rows['Interest you pay'], m(card(120).rows['Interest you pay'])], [m(200) + ' a month', card(200).rows['Interest you pay'], m(card(200).rows['Interest you pay'])], [m(400) + ' a month', card(400).rows['Interest you pay'], m(card(400).rows['Interest you pay'])]], `Interest you pay in total on ${m(5000)} at 20%`),
        body: [
          ['Cash from a card', 'Never use it to take out cash or to gamble. There is a fee, and interest starts on the same day.'],
          ['Close a card', 'You must be able to cancel a card or lower its limit online. You owe only what is left.'],
        ],
        avoid: ['Paying only the minimum.', 'Buying more to get points while you owe money.'],
        tools: ['card'], next: ['pay-off-cards', 'balance-transfer', 'buy-now-pay-later'], src: [['Moneysmart: Credit cards', M + 'credit-cards']],
      },
      {
        id: 'balance-transfer', t: 'Is a 0% balance transfer a good idea?', d: 'Only if you clear it in time.', find: 'balance transfer credit card 0% fee months revert rate trap move debt',
        short: 'It can save a lot if you divide the debt by the number of 0% months, pay that amount every month, and buy nothing with the new card. When the time ends, the rate jumps, often to more than 20%.',
        fig: x.flow([['Move the debt', 'Fee of about 1% to 3%'], ['Divide', m(5000) + ' ÷ 20 months'], ['Pay', m(250) + ' each month'], ['Close', 'The old card']], 'How to use it well'),
        body: [
          ['New shopping is different', 'It usually has no 0% rate and no interest-free days. Put the card in a drawer.'],
          ['They said no?', 'Stop there. More applications lower your score. Try [[/pay-off-cards|a simple plan]] or a free counsellor.'],
        ],
        avoid: ['Keeping the old card “just in case”.', 'Paying only the minimum during the 0% time.'],
        tools: ['card'], next: ['pay-off-cards', 'credit-card-interest', 'debt-consolidation'], src: [['Moneysmart: Credit card balance transfers', M + 'credit-cards/credit-card-balance-transfers']],
      },
      {
        id: 'personal-loans', t: 'How do I get a fair personal loan?', d: 'Look at the comparison rate.', find: 'personal loan comparison rate secured unsecured fees bad credit best rate how much borrow',
        short: 'The comparison rate shows the interest and most fees in one number. Use it to compare loans of the same size and length. Then look at the total you pay back, not only the amount each month.',
        fig: x.bars([3, 5, 7].map((n) => { const v = x.run('loan', { p: 15000, r: 11, n, x: 0 }).rows['Total interest']; return [n + ' years', v, m(v)]; }), `Interest on ${m(15000)} at 11%`),
        body: [
          ['Longer is not cheaper', 'A longer loan has a smaller payment, but you pay much more in the end.'],
          ['Ask before you sign', ['Can I pay extra without a fee?', 'Is there a fee to finish early?', 'What do you charge if I am late?']],
        ],
        avoid: ['Borrowing for a holiday.', 'Adding insurance to the loan that you did not ask for.'],
        tools: ['loan'], next: ['car-loans', 'credit-score', 'payday-loans'], src: [['Moneysmart: Personal loans', M + 'loans/personal-loans']],
      },
      {
        id: 'payday-loans', t: 'What does a payday loan really cost?', d: 'Much more than it looks.', find: 'payday loan small loan cash converters nimble wallet wizard fees 20% 4% month pay advance app',
        short: 'A small loan up to {{au-small-loan}} can cost {{au-small-fee}} at the start and {{au-small-month}} more each month. Borrow ' + m(500) + ' for six months, and you pay back about ' + m(720) + '.',
        fig: x.bars([['You get', 500, m(500)], ['You pay back', 720, m(720)]], 'Six months, at the highest legal fees'),
        body: [
          ['Try these first', ['A [[/no-interest-loans|No Interest Loan]].', 'A Centrelink advance.', 'More time from the company that you owe.']],
          ['You already have one', 'If you could not afford it when they gave it to you, they may have broken the law. A free financial counsellor can ask for fees back.'],
        ],
        avoid: ['Taking a new loan to pay the last one.', 'Pay advance apps each week. A 5% fee for one week is a very high rate.'],
        tools: ['loan', 'budget'], next: ['no-interest-loans', 'no-money-before-payday', 'free-debt-help'], src: [['Moneysmart: Payday loans', M + 'loans/payday-loans']],
      },
      {
        id: 'no-interest-loans', t: 'What is a No Interest Loan?', d: 'You pay back only what you borrow.', find: 'nils good shepherd no interest loan fridge car rego bond low income apply 2000 3000',
        short: 'It is a safe loan from Good Shepherd and local charities for people with a low income. You can usually borrow up to about ' + m(2000) + ' for things like a fridge or car repairs, and more for a bond or a car. There is no interest and no fee.',
        fig: x.vs('No Interest Loan', ['Borrow ' + m(1000), 'Pay back ' + m(1000)], 'Payday loan', ['Borrow ' + m(1000), 'Pay back up to about ' + m(1440) + ' in six months']),
        body: [
          ['Who can get it?', 'People with a concession card, or an income under a limit, or who have lived with family violence. You must be able to pay it back over up to two years.'],
          ['How to ask', 'Search for “Good Shepherd NILS”, or call 13 64 57. They pay the shop, not you.'],
        ],
        avoid: ['Websites with a similar name that charge interest.', 'Waiting until the last day. It can take a week or two.'],
        tools: ['budget'], next: ['payday-loans', 'no-money-before-payday', 'centrelink-help'], src: [['Good Shepherd: No Interest Loans', 'https://goodshep.org.au/services/nils/']],
      },
      {
        id: 'buy-now-pay-later', t: 'Is buy now, pay later safe to use?', d: 'Small payments that are easy to lose count of.', find: 'afterpay zip klarna late fees debt credit check new rules home loan application bnpl',
        short: 'It costs nothing if every payment is on time. The danger is having several at once. Since June 2025, these companies need a credit licence and must check that you can afford it.',
        fig: x.vs('Fine', ['One at a time', 'You have the money already'], 'A warning sign', ['You use it for food', 'You pay one with another']),
        body: [
          ['Buying a home soon?', 'Lenders look at it. Close the accounts some months before you ask for a home loan.'],
          ['Cannot pay?', 'Tell them before the date. They must have hardship help, and you can complain to AFCA for free.'],
        ],
        avoid: ['Linking it to a credit card. Then you may pay interest too.', 'Shopping because “it is only $25 today”.'],
        tools: ['budget'], next: ['credit-card-interest', 'hardship-request', 'get-ready-home-loan'], src: [['Moneysmart: Other ways to borrow', M + 'other-ways-to-borrow']],
      },
    ],
  };
};
