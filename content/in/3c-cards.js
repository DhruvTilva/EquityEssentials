module.exports = (x) => {
  const card = (pay, owe = 50000) => { let b = owe, n = 0, sum = 0; while (b > 0.5 && n < 600) { b += b * 0.035; const p = Math.min(pay, b); b -= p; sum += p; n++; } return { n, sum, cost: sum - owe }; };
  const c1 = card(2500), c2 = card(5000);
  return {
    id: 'cards', name: 'Credit and debit cards', text: 'Use them without paying extra.',
    topics: [
      {
        id: 'credit-card-minimum-due', t: 'What happens if you pay only the minimum due?', d: 'Why a small card payment can keep you in debt for years.', find: 'credit card bill interest minimum amount due debt trap',
        short: 'You avoid a late fee, but interest runs on the rest at a very high rate. New purchases also lose their interest-free days. Pay the full bill whenever you can.',
        fig: x.bars([[`${x.inr(2500)} a month`, c1.cost, `${x.inr(c1.cost)} interest, ${c1.n} months`], [`${x.inr(5000)} a month`, c2.cost, `${x.inr(c2.cost)} interest, ${c2.n} months`], ['Full bill now', 0, 'No interest']], `Paying off a ${x.inr(50000)} card bill at 3.5% a month`),
        body: [
          ['An example', `You owe ${x.inr(50000)} and stop using the card. At 3.5% a month, the first month’s interest is ${x.inr(1750)}. If you pay ${x.inr(2500)}, only ${x.inr(750)} goes towards the bill. It would take ${c1.n} months to finish, and you would pay ${x.inr(c1.cost)} in interest. GST on the interest would add more.`],
          ['How to get out', ['Stop using the card until it is paid off.', 'Pay as much as you can above the minimum, every month.', 'Ask the bank to turn the bill into EMIs, and compare the rate and fee. It is often lower than card interest.', 'If you have several cards, clear the one with the highest rate first.']],
          ['How to use a card well', 'Set up auto-pay for the <b>total</b> amount due, not the minimum. Then a card costs you nothing extra and helps your credit score.'],
        ],
        avoid: ['Taking cash from an ATM with a credit card. Interest usually starts on the same day.', 'Thinking “minimum due” means the bill is settled.', 'Paying one card with another.'],
        tools: ['card', 'emi', 'percentage'], next: ['credit-score', 'repay-or-invest', 'monthly-budget'],
      },
      {
        id: 'close-credit-card', t: 'How to close a credit card', d: 'Close it cleanly, so no fee or bad mark comes later.', find: 'cancel credit card closure annual fee rbi 7 days 500 per day cibil unused card',
        short: `Pay everything, use your points, then ask the bank in writing to close it. RBI says the bank must do it within 7 working days. If it is late, it owes you {{card-close-late}} for each day.`,
        fig: x.flow([['Pay it to zero', 'With EMIs and small dues'], ['Use the points', 'They may be lost'], ['Ask in writing', 'App, email or phone'], ['Get proof', 'A closing message or letter']], 'A clean closing'),
        body: [
          ['Before you ask', ['Stop subscriptions and bills that this card pays.', 'Wait for the last statement. A small amount can still come.', 'If the yearly fee is the only problem, ask the bank to remove it or give you a free card.']],
          ['Will my credit score fall?', 'It can fall a little for some time, because your total limit gets smaller. If you have a few cards, close a newer one and keep the oldest. Do not close a card just before you ask for a home loan.'],
          ['After it is closed', 'Cut the card through the chip. After a month or two, look at your free credit report. The card should show as closed, with zero due.'],
        ],
        avoid: ['Just cutting the card. The account stays open, and the fee still comes.', 'Leaving ₹20 unpaid. Late fees grow on it.', 'Keeping a card you never use and never check.'],
        tools: ['debt-order', 'percentage'], next: ['credit-card-minimum-due', 'credit-score', 'complain-about-bank'], src: [['RBI, card FAQs', 'https://www.rbi.org.in/Scripts/FAQView.aspx?Id=167']],
      },
      {
        id: 'choose-credit-card', t: 'Which credit card should you take?', d: 'Choose by how you spend, not by the free gift.', find: 'best first credit card lifetime free cashback annual fee rewards lounge beginner student',
        short: 'Take a card with no yearly fee, simple cashback, and a use that matches your real spending. A card is only useful if you pay the full bill every month.',
        fig: x.flow([['Can you pay in full?', 'If no, do not take one'], ['Where do you spend?', 'Shopping, fuel or travel'], ['What is the fee?', 'Free is best to begin'], ['Read the limits', 'Rewards often have a cap']], 'Four questions'),
        body: [
          ['Is a fee worth it?', `A card costs ${x.inr(1000)} a year and gives 1% back. You must spend ${x.inr(100000)} a year only to cover the fee. If you spend less than that, a free card is better.`],
          ['Your first card', 'If you have no credit history, ask the bank where you have your salary account. Or take a card against a fixed deposit. It is easy to get, and it builds your [[/credit-score|credit score]].'],
          ['Things that cost a lot', ['Paying only the [[/credit-card-minimum-due|minimum due]].', 'Taking cash from an ATM with a credit card. There is a fee, and interest starts the same day.', 'Paying in foreign money. Many cards add 2% to 3.5%, plus tax.', 'Paying late, even by a few days.']],
          ['Set it up safely', ['Turn on automatic payment of the <b>full</b> amount.', 'Turn off foreign and tap payments if you do not use them.', 'Set a limit in the app that is comfortable for you.']],
        ],
        avoid: ['Spending more only to earn points.', 'Taking four cards in one month.', 'Taking a card you never asked for because the caller insists.'],
        tools: ['percentage'], next: ['credit-card-minimum-due', 'no-cost-emi', 'credit-score'],
      },
      {
        id: 'no-cost-emi', t: 'Is no-cost EMI really free?', d: 'Three small costs that the shop does not show first.', find: 'zero cost emi credit card phone flipkart amazon processing fee gst hidden charges discount',
        short: 'Not completely. You usually pay a fee and the tax on the interest, and you may lose the discount for paying at once. Ask for the full-payment price first, then compare.',
        fig: x.vs('Pay at once', [`Phone price ${x.inr(60000)}`, `Discount ${x.inr(3000)}`, `You pay ${x.inr(57000)}`], 'No-cost EMI', [`Phone price ${x.inr(60000)}`, 'No discount', `Fee and tax about ${x.inr(600)}`, `You pay about ${x.inr(60600)}`]),
        body: [
          ['How does it work?', 'The bank does charge interest. The shop gives you a discount of the same amount, so the two cancel out. The numbers above are an example.'],
          ['What you still pay', ['<b>A processing fee,</b> often a few hundred rupees.', '<b>GST at {{in.gst}}</b> on that fee and on the interest.', '<b>The lost discount,</b> which is often the biggest part.']],
          ['Other effects', 'The full amount is blocked from your card limit and comes back slowly. If you miss a payment, you pay late fees and high interest.'],
          ['When is it fine?', 'When there is no discount for paying at once, the fee is small, and you already have the money. Then you can keep your cash for some months.'],
        ],
        avoid: ['Buying a more expensive phone because the EMI looks small.', 'Having three or four EMIs at the same time.', 'Forgetting to check your card bill for the fee.'],
        tools: ['emi', 'percentage', 'gst'], next: ['credit-card-minimum-due', 'what-is-emi', 'choose-credit-card'],
      },
      {
        id: 'wrong-card-charge', t: 'A payment on your card that is not yours?', d: 'How to dispute it, and why speed matters.', find: 'unauthorised transaction credit card dispute chargeback unknown debit refund merchant double charged',
        short: 'Block the card in your app now, then report the payment to the bank and get a number. The sooner you report it, the less you can lose. If it is fraud, also call 1930.',
        fig: x.flow([['Block the card', 'In the app, 1 minute'], ['Tell the bank', 'Get a complaint number'], ['Fraud? Call 1930', 'As fast as you can'], ['Send the form', 'With your proof']], 'Do this in order'),
        body: [
          ['Is it really wrong?', ['Shops often show a different company name. Search the name first.', 'Ask your family if they used the card.', 'Look for a free trial that has turned into a paid plan.']],
          ['Will you get the money back?', 'If you did not share a code and the fault was not yours, reporting quickly protects you. New RBI rules start on 1 January 2027. They give you 5 days to report many kinds of fraud and lose nothing. After that, it depends on your bank’s policy.'],
          ['The shop took it twice, or did not deliver', 'Write to the shop first. If it does not help, ask your bank for a “chargeback”. The bank then asks the shop’s bank for the money. There is a time limit, so ask within a few weeks. Send your order, messages and proof.'],
          ['What about this month’s bill?', 'Ask the bank in writing to hold the disputed amount while it checks. Pay the rest of the bill on time, so you do not get late fees.'],
        ],
        avoid: ['Waiting for the monthly statement to tell the bank.', 'Not paying the whole bill because of one wrong charge.', 'Giving a code to a caller who promises to “cancel” the payment.'],
        tools: [], next: ['lost-money-to-fraud', 'lost-bank-card', 'fake-shopping-sites'], src: [['Cyber crime portal', 'https://cybercrime.gov.in/'], ['RBI, complaints', 'https://cms.rbi.org.in/']],
      },
      {
        id: 'lost-bank-card', t: 'Lost your debit or credit card? Do this now', d: 'Block it in one minute, then get a new one.', find: 'card stolen wallet lost atm card block hotlist replacement tap to pay misuse',
        short: 'Block it in your bank’s app or by phone at once. A thief can tap a card for small amounts without any PIN. After you have told the bank, new misuse is the bank’s problem.',
        fig: x.flow([['Block', 'App, phone or SMS'], ['Check payments', 'Report any you did not make'], ['Ask for a new card', 'Small fee'], ['Update', 'Subscriptions and bills']], 'After you lose a card'),
        body: [
          ['How to block it', ['<b>App or net banking:</b> cards, then block.', '<b>Phone:</b> the number on the bank’s own website.', '<b>Not sure it is lost?</b> Many apps let you lock it for a while and unlock it later.']],
          ['If money has already gone', 'Report each payment to the bank, call 1930, and file a complaint at cybercrime.gov.in. Keep all the complaint numbers.'],
          ['If your whole wallet is gone', ['Block all the cards first.', 'Report the loss on your state police website or at the station. Keep the copy.', 'Then replace your [[/lost-documents|PAN, licence and other papers]].']],
          ['Get ready before it happens', ['Turn off tap, online and foreign payments that you do not use.', 'Keep the bank’s number in your phone.', 'Never keep the PIN in your wallet.']],
        ],
        avoid: ['Waiting a day in the hope of finding it.', 'Telling the PIN or OTP to someone who says they found the card.', 'Forgetting that EMIs and subscriptions on the old card will fail.'],
        tools: [], next: ['wrong-card-charge', 'lost-documents', 'lost-money-to-fraud'],
      },
    ],
  };
};
