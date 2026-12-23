module.exports = (x) => {
  // Paying a fixed amount on a card that charges 3.5% a month.
  const card = (pay, owe = 50000) => { let b = owe, n = 0, sum = 0; while (b > 0.5 && n < 600) { b += b * 0.035; const p = Math.min(pay, b); b -= p; sum += p; n++; } return { n, sum, cost: sum - owe }; };
  const c1 = card(2500), c2 = card(5000), emi = (n) => x.run('emi', { p: 500000, r: 10, n });
  const flat = x.run('flat-rate', { p: 300000, r: 8, n: 3 }), pre = x.run('prepay', { p: 3000000, r: 8.5, n: 20, extra: 5000 });
  return {
    id: 'loans', name: 'Loans and credit', text: 'What borrowing really costs, before you sign.',
    topics: [
      {
        id: 'what-is-emi', t: 'What is an EMI?', d: 'What is inside your monthly instalment, and why early payments are mostly interest.', find: 'equated monthly instalment home car loan interest principal tenure',
        short: 'EMI means Equated Monthly Instalment. It is the fixed amount you pay every month, made of two parts: interest, and paying back the loan.',
        fig: x.bars([1, 3, 5].map((n) => [`${n} ${n > 1 ? 'years' : 'year'}`, emi(n).rows['Total interest'], x.inr(emi(n).rows['Total interest'])]), `Total interest on ${x.inr(500000)} at 10%, by how long you take`),
        body: [
          ['An example', `Borrow ${x.inr(500000)} at 10%. Over 3 years, the EMI is ${x.inr(emi(3).main)} and the total interest is ${x.inr(emi(3).rows['Total interest'])}. Over 5 years, the EMI drops to ${x.inr(emi(5).main)}, but you pay ${x.inr(emi(5).rows['Total interest'])} in interest.`],
          ['Why the loan falls slowly at first', 'Interest is charged on what you still owe. At the start you owe the most, so most of the EMI is interest. Later, more of it goes to the loan itself. This is why paying extra in the early years saves the most.'],
          ['How much EMI is too much?', 'Try to keep all your EMIs together under about 40% of your take-home pay. Many banks look at this too when they decide how much to lend.'],
        ],
        avoid: ['Choosing the longest loan because the EMI looks small.', 'Looking only at the EMI and not at the total you repay.', 'Missing an EMI. It adds a charge and hurts your credit score.'],
        tools: ['emi', 'loan-limit', 'prepay'], next: ['flat-or-reducing', 'prepay-loan', 'credit-score'],
      },
      {
        id: 'credit-score', t: 'What is a credit score, and how to improve it', d: 'What the 300 to 900 number means and what really moves it.', find: 'cibil score experian equifax crif low score increase check free loan rejected',
        short: 'It is a number, usually from 300 to 900, that tells banks how well you have repaid loans and cards. Many lenders see 750 or more as good.',
        fig: x.scale([['300 to 649', 'Low', 'Loans are hard to get'], ['650 to 749', 'Fair', 'Often a higher rate'], ['750 to 900', 'Good', 'More choice of loans']], 'A rough guide. Each lender has its own rules'),
        body: [
          ['What helps the most', ['Pay every EMI and card bill on time. This matters more than anything else.', 'Use only part of your card limit. Under about 30% is a common guide.', 'Keep an old card open if it has no fee. A longer history helps.', 'Do not apply for many loans or cards in a short time.']],
          ['Check it for free', 'You can get one full report free each year from each of the four credit companies: CIBIL, Experian, Equifax and CRIF High Mark. Checking your own score does not lower it.'],
          ['Is something wrong in the report?', 'Look for loans that are not yours and for closed loans that still show as open. Raise a dispute on that company’s website and tell your bank too. It is free.'],
          ['How long does it take?', 'There is no trick that fixes a score overnight. Paying on time for several months usually starts to show.'],
        ],
        avoid: ['Paying someone who promises to “clean” your score.', 'Settling a loan for less without knowing that it stays on your report.', 'Signing as a guarantor without thinking. If they do not pay, your score falls too.'],
        tools: ['loan-limit', 'emi', 'prepay'], next: ['credit-card-minimum-due', 'what-is-emi', 'loan-apps'], src: [['CIBIL, free yearly report', 'https://www.cibil.com/freecibilscore'], ['RBI', 'https://www.rbi.org.in/']],
      },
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
        tools: ['emi', 'percentage', 'prepay'], next: ['credit-score', 'repay-or-invest', 'monthly-budget'],
      },
      {
        id: 'flat-or-reducing', t: 'Flat or reducing interest rate?', d: 'Why an 8% flat rate can really cost you almost double.', find: 'flat rate car bike loan real interest effective rate',
        short: 'A flat rate charges interest on the full loan until the end, even after you have repaid part of it. A reducing rate charges only on what you still owe. An 8% flat rate is much more expensive than 8% reducing.',
        fig: x.bars([['8% reducing', 8, '8% real cost'], ['8% flat', flat.main, `${x.num(Math.round(flat.main * 10) / 10)}% real cost`]], `${x.inr(300000)} over 3 years`),
        body: [
          ['An example', `On ${x.inr(300000)} for 3 years, 8% flat means ${x.inr(72000)} in interest and an EMI of ${x.inr(flat.rows['EMI at the flat rate'])}. At 8% reducing, the EMI would be ${x.inr(flat.rows['EMI at 8% reducing'])}. The flat loan costs you ${x.inr(flat.rows['Extra interest you pay'])} more.`],
          ['Where you may see flat rates', 'They are common with bike, used car and shop loans, and with some small lenders. Home loans normally use a reducing rate.'],
          ['What to ask before you sign', ['“Is this flat or reducing?”', '“What is the APR?” This one number includes the interest and most fees, so you can compare lenders with it.', '“Can I see the Key Facts Statement?” Lenders have to give it to you before a personal loan.']],
        ],
        avoid: ['Comparing a flat rate from one lender with a reducing rate from another.', 'Ignoring processing fees and insurance added to the loan.', 'Deciding in the showroom without checking your own bank.'],
        tools: ['flat-rate', 'emi', 'loan-limit'], next: ['what-is-emi', 'prepay-loan', 'loan-apps'],
      },
      {
        id: 'prepay-loan', t: 'Should you pay your home loan early?', d: 'How a little extra each month can remove years from your loan.', find: 'prepayment part payment reduce tenure or emi foreclosure charges',
        short: 'Paying a little extra cuts the interest a lot, especially in the first years. Ask the bank to shorten the loan and keep the EMI the same, because that saves the most.',
        fig: x.bars([['No extra payment', pre.rows['Interest without extra'], x.inr(pre.rows['Interest without extra'])], [`${x.inr(5000)} extra a month`, pre.rows['Interest with extra'], x.inr(pre.rows['Interest with extra'])]], `Interest on ${x.inr(3000000)} at 8.5% for 20 years`),
        body: [
          ['Shorter loan or smaller EMI?', 'When you pay extra, the bank can do one of two things. It can keep the EMI and end the loan sooner, or lower the EMI and keep the end date. Ending sooner saves more interest. A lower EMI helps when your monthly budget is tight.'],
          ['Is there a charge?', 'On a floating-rate loan that a person takes for personal use, such as a home loan, banks may not charge you for paying early. A fixed-rate loan can have a charge, so read your agreement.'],
          ['Easy ways to do it', ['Pay one extra EMI every year from your bonus.', 'Raise your EMI by 5% each time your pay goes up.', 'Use a gift, refund or matured deposit for a one-time payment.']],
        ],
        avoid: ['Emptying your emergency fund to pay the loan.', 'Paying extra on a home loan while a costlier loan is still running.', 'Not checking the next statement to see that the loan really became shorter.'],
        tools: ['prepay', 'emi', 'sip'], next: ['repay-or-invest', 'what-is-emi', 'flat-or-reducing'],
      },
      {
        id: 'loan-apps', t: 'Is this loan app safe?', d: 'Five checks before you borrow from an app.', find: 'instant loan app fake harassment contacts rbi registered digital lending',
        short: 'A real loan app always works for a bank or a lender registered with the RBI, and names it before you borrow. If you cannot find that name, do not use the app.',
        fig: x.vs('A real lender', ['Names its bank or NBFC', 'Shows the full cost first', 'Sends money to your bank account', 'Has a complaints officer'], 'A dangerous app', ['Hides who the lender is', 'Asks for your contacts and photos', 'Takes a fee before the loan', 'Gives 7 days to repay']),
        body: [
          ['Five checks', ['Find the name of the bank or NBFC in the app and look it up on the RBI’s website.', 'Check that the app is in the RBI’s list of digital lending apps.', 'Read the Key Facts Statement. It shows the yearly cost (APR), fees and what you repay.', 'Say no if the app wants your contacts, call history or photo gallery.', 'Never pay money first to “release” a loan.']],
          ['Changed your mind?', 'Digital loans must give you a short time to cancel, at least one day. You pay back the amount and the interest for those days, and possibly a processing fee that was shown to you.'],
          ['Being threatened?', 'Do not pay out of fear. Save the messages and numbers, call <b>1930</b>, report it at cybercrime.gov.in and go to the police. If the lender is registered, complain to the RBI too.'],
        ],
        avoid: ['Borrowing from a second app to repay the first.', 'Installing a loan app from a link in a message.', 'Sending a photo of your Aadhaar or PAN to a number you do not know.'],
        tools: ['flat-rate', 'emi', 'emergency'], next: ['lost-money-to-fraud', 'credit-score', 'emergency-fund'], src: [['RBI, Digital Lending Directions', 'https://www.rbi.org.in/Scripts/NotificationUser.aspx?Id=12848'], ['Cyber crime portal', 'https://cybercrime.gov.in/']],
      },
      {
        id: 'loan-rejected', t: 'Why was my loan rejected?', d: 'The usual reasons, and what to do before you apply again.', find: 'personal loan home loan rejected reason low cibil income eligibility apply again',
        short: 'Banks usually say no for one of five reasons: a low credit score, too many EMIs, an income that is too low or unsteady, wrong papers, or many recent applications. Find yours before you apply again.',
        fig: x.bars([['EMIs under 30%', 30, 'Comfortable'], ['EMIs of 40%', 40, 'Many banks’ limit is near here'], ['EMIs of 60%', 60, 'Likely to be refused']], 'How a bank may see your EMIs, as a part of your monthly income'),
        body: [
          ['What to do now', ['Ask the bank for the reason.', 'Get your free credit report and look for mistakes or old unpaid bills.', 'Add up your EMIs. Close a small loan if you can.', 'Wait a few months before you apply again. Many applications in a short time lower your score.']],
          ['Ways to improve your chances', ['Ask for a smaller amount or a longer time.', 'Apply together with a family member who earns.', 'Try the bank where your salary comes in. It already knows you.', 'Pay every bill on time for six months.']],
          ['No credit history at all?', 'A person who has never borrowed can be refused too, because the bank knows nothing about them. A credit card against a small fixed deposit, paid in full every month, is an easy way to start.'],
        ],
        avoid: ['Applying to five banks on the same day.', 'Paying an agent who promises approval.', 'Going to an unknown loan app because the bank said no.'],
        tools: ['loan-limit', 'emi', 'prepay'], next: ['credit-score', 'loan-apps', 'what-is-emi'],
      },
      {
        id: 'loan-guarantor', t: 'Should you be a guarantor for a loan?', d: 'What you promise when you sign for a friend or relative.', find: 'guarantor loan friend relative co-applicant liability default cibil co-borrower',
        short: 'Say yes only if you could pay the whole loan yourself. If the borrower stops paying, the bank can ask you for the money, and your credit score can fall too.',
        fig: x.vs('What people think', ['“It is only a signature”', '“The bank asks them first”', '“I can leave any time”'], 'What you really agree to', ['You may have to repay everything', 'The bank can come to you directly', 'You need the bank’s consent to leave']),
        body: [
          ['Before you sign', ['Read how much you guarantee: the full loan, or only a part.', 'Ask to see the borrower’s income and other loans. It is not rude, it is your money.', 'Remember that the bank may count this loan when you ask for your own.', 'Keep a copy of every paper.']],
          ['Already signed?', 'Ask the borrower to show you the loan statement every few months. If payments stop, talk to the bank early. A new plan is easier to agree on before the loan becomes a bad loan.'],
          ['How to say no kindly', '“I have a rule not to sign for loans, even for family.” If you want to help, giving a small amount that you can afford to lose is often safer than signing for a big one.'],
        ],
        avoid: ['Signing blank papers.', 'Signing at a family function or in a hurry.', 'Giving your house papers as security for another person’s business.'],
        tools: ['emi', 'loan-limit'], next: ['credit-score', 'loan-rejected', 'what-is-emi'],
      },
      {
        id: 'close-credit-card', t: 'How to close a credit card', d: 'Close it cleanly, so no fee or bad mark comes later.', find: 'cancel credit card closure annual fee rbi 7 days 500 per day cibil unused card',
        short: `Pay everything, use your points, then ask the bank in writing to close it. RBI says the bank must do it within 7 working days. If it is late, it owes you ${x.inr(500)} for each day.`,
        fig: x.flow([['Pay it to zero', 'With EMIs and small dues'], ['Use the points', 'They may be lost'], ['Ask in writing', 'App, email or phone'], ['Get proof', 'A closing message or letter']], 'A clean closing'),
        body: [
          ['Before you ask', ['Stop subscriptions and bills that this card pays.', 'Wait for the last statement. A small amount can still come.', 'If the yearly fee is the only problem, ask the bank to remove it or give you a free card.']],
          ['Will my credit score fall?', 'It can fall a little for some time, because your total limit gets smaller. If you have a few cards, close a newer one and keep the oldest. Do not close a card just before you ask for a home loan.'],
          ['After it is closed', 'Cut the card through the chip. After a month or two, look at your free credit report. The card should show as closed, with zero due.'],
        ],
        avoid: ['Just cutting the card. The account stays open, and the fee still comes.', 'Leaving ₹20 unpaid. Late fees grow on it.', 'Keeping a card you never use and never check.'],
        tools: ['percentage'], next: ['credit-card-minimum-due', 'credit-score', 'complain-about-bank'], src: [['RBI, card FAQs', 'https://www.rbi.org.in/Scripts/FAQView.aspx?Id=167']],
      },
      {
        id: 'after-loan-closed', t: 'Loan finished? Papers you must collect', d: 'What to ask for after the last EMI.', find: 'noc no dues certificate home loan closed property papers return cibil hypothecation car loan rc',
        short: `The last EMI is not the last step. Get a “no dues” letter and all your original papers. The lender must return property papers within 30 days, or pay you ${x.inr(5000)} for each day of its delay.`,
        fig: x.flow([['No dues letter', 'Loan number and date'], ['Original papers', 'Check against the list'], ['Remove the bank’s name', 'From the property or car'], ['Credit report', 'It must say “closed”']], 'Finish these four'),
        body: [
          ['Home loan', ['Take the list of papers you gave at the start, and check each one.', 'If the loan was registered on the property, ask the bank to remove that charge at the registrar’s office.', 'Get back unused cheques.', 'Stop the automatic payment.']],
          ['Car or bike loan', 'Ask for the NOC and Form 35. Take them to the transport office or its website, so that the lender’s name is removed from your RC. Tell the insurance company too. The NOC is valid for a limited time, so do it soon.'],
          ['The bank lost my papers', 'It must help you get certified copies and pay the cost. Ask for this in writing.'],
          ['Closed, but still in my credit report', 'Lenders now send updates every week. If it is still wrong after a month, raise a dispute on the credit bureau’s website with your no dues letter.'],
        ],
        avoid: ['Waiting for years. Banks merge and papers get lost.', 'Signing that you received papers before you check them.', 'Keeping the only copy of your no dues letter on your phone.'],
        tools: ['prepay', 'emi'], next: ['prepay-loan', 'credit-score', 'loan-settlement'], src: [['RBI, return of property papers', 'https://www.rbi.org.in/scripts/FS_Notification.aspx?Id=12535']],
      },
      {
        id: 'loan-settlement', t: 'Loan settlement: should you accept it?', d: 'What “settled” does to your credit report, and better choices.', find: 'settled cibil written off settlement offer cannot pay emi recovery agent harass one time settlement',
        short: 'In a settlement, the bank takes less than you owe and closes the loan. It ends the pressure, but your credit report says “settled”, and new loans become hard to get for years. Try other ways first.',
        fig: x.vs('Closed', ['You paid everything', 'Good for your score', 'New loans are easier'], 'Settled', ['You paid only a part', 'A bad mark for years', 'Many banks say no']),
        body: [
          ['Try these first', ['Tell the bank early that you have a problem. Ask for a longer loan with a smaller EMI.', 'Ask for a few months of lower payments.', 'Sell something, or use a deposit that earns less than the loan costs.', 'Pay the most expensive loan first, usually the credit card.']],
          ['If you do settle', ['Get the offer in writing before you pay, with the exact amount and the words “full and final”.', 'Pay only to the bank’s own account, never to an agent.', 'Ask for a closing letter.', 'When you can, pay the rest and ask the bank to change “settled” to “closed”.']],
          ['Recovery agents have limits', 'They may call only between 8 in the morning and 7 in the evening. They may not threaten you, shame you or call your relatives and friends. Note the date and number, and complain to the bank. If it does not help, go to the RBI Ombudsman.'],
        ],
        avoid: ['Paying a company that promises to “erase” your loan or repair your score.', 'Taking a loan app’s money to pay a bank.', 'Hiding. Banks can help more before you miss payments.'],
        tools: ['emi', 'loan-limit'], next: ['credit-score', 'complain-about-bank', 'loan-apps'], src: [['CIBIL, settled status', 'https://www.cibil.com/blog/impact-of-settled-status-on-cibil-score']],
      },
      {
        id: 'gold-loan', t: 'What to check before you take a gold loan', d: 'How much you get, what it costs and how to keep your gold.', find: 'gold loan interest ltv muthoot manappuram bullet repayment auction jewellery pledge',
        short: 'A gold loan is quick and often cheaper than a personal loan. But if you do not pay, your gold is sold. Before you sign, ask for the yearly rate, the last date and how the gold was weighed.',
        fig: x.bars([['Up to ₹2.5 lakh', 85, `Up to ${x.inr(85)}`], ['₹2.5 to ₹5 lakh', 80, `Up to ${x.inr(80)}`], ['Above ₹5 lakh', 75, `Up to ${x.inr(75)}`]], `The most you can borrow for each ${x.inr(100)} of gold, by size of loan`),
        body: [
          ['Ask these questions', ['What is the rate for a full <b>year</b>? “1.5% a month” is 18% a year.', 'Do I pay every month, or everything at the end?', 'What happens to the rate if I am late?', 'What weight and purity did you write? Stones are not counted.']],
          ['Paying everything at the end', `It feels easy, but the interest waits for you. On ${x.inr(100000)} at 18% for a year, you must bring ${x.inr(118000)} on the last day. If you can, pay the interest every month.`],
          ['Getting your gold back', `Under RBI rules, the lender should return it on the day you pay, or within 7 working days at most. For its own delay, it owes you ${x.inr(5000)} a day. Check the weight before you leave.`],
        ],
        avoid: ['Borrowing the highest amount. If the gold price falls, you may be asked for more money.', 'Giving gold to a small lender without a proper receipt.', 'Using it for a holiday or a wedding party.'],
        tools: ['simple-interest', 'emi'], next: ['how-to-buy-gold', 'loan-apps', 'flat-or-reducing'], src: [['RBI, gold loan rules', 'https://www.rbi.org.in/Scripts/BS_ViewMasDirections.aspx?id=12859']],
      },
      {
        id: 'lower-home-loan-rate', t: 'How to lower your home loan rate', d: 'Ask your own bank first, then compare a transfer.', find: 'home loan balance transfer reduce interest rate repo linked mclr eblr spread conversion fee switch bank',
        short: 'New customers often get a lower rate than old ones. Ask your bank to match it. Many do, for a small fee. If it says no, moving the loan to another bank can save a lot, mainly in the early years.',
        fig: x.bars([[9.25, 0], [8.75, 0], [8.5, 0]].map(([r]) => { const v = x.run('emi', { p: 4000000, r, n: 18 }).rows['Total interest']; return [`At ${r}%`, v, x.inr(v)]; }), `Interest still to pay on ${x.inr(4000000)} over 18 years`),
        body: [
          ['Do it in this order', ['Find your rate today in the bank’s app.', 'See what your bank offers new customers with your credit score.', 'Write to the bank: “Please give me this rate.” Ask for the conversion fee.', 'Only if it refuses, ask two other banks for a full offer.']],
          ['Count the cost of moving', 'A new bank can charge for processing, legal checks, valuation and stamp duty. Divide the total by what you save each month. If you get it back within a year or so, moving is usually worth it. You normally pay nothing to leave a floating-rate home loan.'],
          ['Keep the EMI the same', 'When the rate falls, do not lower the EMI. The loan then ends earlier, and you save much more. When rates rise, banks often make the loan longer without asking. Check your end date every year.'],
        ],
        avoid: ['Starting again with a new 20-year loan. The low EMI hides more interest.', 'Moving in the last few years, when little interest is left.', 'Buying insurance that is quietly added to the new loan.'],
        tools: ['emi', 'prepay', 'loan-limit'], next: ['prepay-loan', 'what-is-emi', 'after-loan-closed'], src: [['RBI, charges for early payment', 'https://www.rbi.org.in/Scripts/NotificationUser.aspx?Id=12878']],
      },
    ],
  };
};
