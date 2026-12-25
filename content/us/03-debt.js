module.exports = (x) => {
  const m = x.inr, c = (pay) => x.run('card', { bal: 6000, rate: 22, pay, more: 0 }), pay = x.run('card', { bal: 6000, rate: 22, pay: 200, more: 100 });
  return {
    id: 'debt', name: 'Credit cards and debt', text: 'Pay less interest, deal with collectors, and know your rights.',
    topics: [
      {
        id: 'how-card-interest-works', t: 'How does credit card interest work?', d: 'When you pay nothing extra, and when it gets expensive.', find: 'apr grace period minimum payment why interest charge statement balance',
        short: 'Pay the full statement balance by the due date and you normally pay no interest on purchases. Pay less than that, and interest is charged every day on what you owe, often above 20% a year.',
        fig: x.bars([['$150 a month', c(150).rows['Interest you pay'], m(c(150).rows['Interest you pay'])], ['$200 a month', c(200).rows['Interest you pay'], m(c(200).rows['Interest you pay'])], ['$300 a month', c(300).rows['Interest you pay'], m(c(300).rows['Interest you pay'])]], `Interest on a ${m(6000)} balance at 22%, by what you pay`),
        body: [
          ['Three numbers on your statement', ['<b>Statement balance:</b> pay this and there is normally no interest.', '<b>Minimum payment:</b> stops a late fee, but the debt hardly moves.', '<b>APR:</b> the yearly rate. Divide by 12 for a rough monthly cost.']],
          ['Cash advances are different', 'Taking cash from a card has a fee, a higher rate, and interest from the first day.'],
          ['Ask for a lower rate', 'Call and ask. If you have paid on time for a year, the answer is often yes.'],
        ],
        avoid: ['Paying only the minimum.', 'Paying late once. You may lose a low offer rate and pay a fee.', 'Using a card to take out cash.'],
        open: { card: [{ bal: 6000, rate: 22, pay: 200, more: 100 }] }, tools: ['card'], next: ['pay-off-card-debt', 'balance-transfer', 'raise-credit-score'], src: [['CFPB: Credit cards', 'https://www.consumerfinance.gov/consumer-tools/credit-cards/']],
      },
      {
        id: 'pay-off-card-debt', t: 'What is the fastest way to pay off credit cards?', d: 'Snowball or avalanche: pick one and keep going.', find: 'snowball avalanche method credit card debt payoff plan get out of debt',
        short: 'Pay the minimum on every card, and put all extra money on one. Choose the highest rate to save the most, or the smallest balance for a quick win. When it is clear, move that payment to the next card.',
        fig: x.vs('Avalanche', ['Highest rate first', 'Costs the least', 'Best if you like numbers'], 'Snowball', ['Smallest balance first', 'A quick win keeps you going', 'Best if you have given up before']),
        body: [
          ['How much does extra help?', `You owe ${m(6000)} at 22%. At ${m(200)} a month, it takes ${pay.main}. At ${m(300)}, it takes ${pay.rows['Paying $300 a month']}, and you save ${m(pay.rows['Interest you save'])}.`],
          ['Make it stick', ['Take the cards out of your phone and shopping sites.', 'Set the extra payment to go out on payday.', 'Put tax refunds and overtime on the card.']],
          ['Cannot cover the minimums?', 'Call a nonprofit credit counselor. They can often get lower rates from card companies and give you one monthly payment.'],
        ],
        avoid: ['Spreading extra money over all cards.', 'Using the cleared card again.', 'Stopping payments because a company told you to.'],
        tools: ['debt-order', 'card', 'budget'], next: ['balance-transfer', 'debt-help-companies', 'how-card-interest-works'], src: [['National Foundation for Credit Counseling', 'https://www.nfcc.org/']],
      },
      {
        id: 'balance-transfer', t: 'Is a 0% balance transfer worth it?', d: 'Yes, if you can clear it before the offer ends.', find: 'balance transfer card 0 apr fee 3% 5% consolidate credit card',
        short: 'It moves your debt to a card with 0% interest for a time, often 12 to 21 months, for a fee of about 3% to 5%. It saves money only if you pay the debt down during that time.',
        fig: x.bars([['Stay at 22% for 15 months', c(463).rows['Interest you pay'], m(c(463).rows['Interest you pay'])], ['Move it, 4% fee', 240, '$240 fee']], `Clearing ${m(6000)} in 15 months`),
        body: [
          ['Do this sum first', `Add the fee to your balance and divide by the number of 0% months. ${m(6000)} plus a 4% fee is ${m(6240)}. Over 15 months, that is ${m(416)} a month. If you cannot pay that, choose a longer offer.`],
          ['Rules people miss', ['The 0% often covers only the moved debt, not new shopping.', 'You must move the debt within the first weeks.', 'One late payment can end the offer.', 'You normally cannot move debt between cards of the same bank.']],
        ],
        avoid: ['Shopping on the new card.', 'Moving the debt again and again instead of paying it.', 'Forgetting the date when the normal rate starts.'],
        tools: ['card', 'loan'], next: ['debt-consolidation', 'pay-off-card-debt', 'raise-credit-score'],
      },
      {
        id: 'debt-consolidation', t: 'Should I take one loan to pay off my debts?', d: 'It helps only when the rate is lower and the cards stay empty.', find: 'debt consolidation loan personal loan home equity combine debts',
        short: 'It makes sense if the new loan has a clearly lower rate, fees included, and ends at about the same time or sooner. A smaller payment over many more years can cost you more.',
        fig: x.bars([['Cards at 22%, 3 years', x.run('loan', { p: 10000, r: 22, n: 3, x: 0 }).rows['Total interest'], m(x.run('loan', { p: 10000, r: 22, n: 3, x: 0 }).rows['Total interest'])], ['Loan at 12%, 3 years', x.run('loan', { p: 10000, r: 12, n: 3, x: 0 }).rows['Total interest'], m(x.run('loan', { p: 10000, r: 12, n: 3, x: 0 }).rows['Total interest'])], ['Loan at 12%, 7 years', x.run('loan', { p: 10000, r: 12, n: 7, x: 0 }).rows['Total interest'], m(x.run('loan', { p: 10000, r: 12, n: 7, x: 0 }).rows['Total interest'])]], `Interest on ${m(10000)}`),
        body: [
          ['Compare offers safely', 'Many lenders show you a rate with a soft check, which does not touch your score. Try a credit union as well. Compare the APR, because it includes the starting fee.'],
          ['Think twice about using your home', 'A home equity loan has a lower rate, but it turns card debt into debt on your house. If you cannot pay, you could lose it.'],
        ],
        avoid: ['Filling the cards again. Then you have both debts.', 'Choosing by monthly payment only.', 'Paying any fee before you receive a loan. That is a scam.'],
        tools: ['debt-order', 'loan', 'card'], next: ['balance-transfer', 'debt-help-companies', 'home-equity'],
      },
      {
        id: 'debt-collector', t: 'A debt collector is calling. What should I do?', d: 'Make them prove it, in writing, before you pay a dollar.', find: 'collections agency phone calls validation letter harassment rights fdcpa collector threat',
        short: 'Do not pay or agree that you owe it on the first call. Ask for the details in writing. If you dispute the debt in writing within 30 days of that notice, they must stop collecting until they send you proof.',
        fig: x.flow([['Say little', 'Get the company’s name and address'], ['Wait for the notice', 'It must come within 5 days'], ['Dispute in writing', 'Within 30 days'], ['Then decide', 'Pay, settle or refuse']], 'Do this first'),
        body: [
          ['What they may not do', ['Call before 8 a.m. or after 9 p.m.', 'Call more than seven times in seven days about one debt.', 'Threaten you with arrest, or pretend to be the police or a court.', 'Tell your family, friends or boss about the debt.']],
          ['Is it a very old debt?', 'After some years, often three to six, a collector can no longer win in court if you raise it. In some states, a small payment or a written promise starts the clock again. Check your state’s rule before you pay anything.'],
          ['Want them to stop calling?', 'Tell them in writing. They must stop, but the debt remains and they may still sue.'],
          ['You agree to pay less?', 'Get the deal on paper before you send money, and never give them open access to your bank account.'],
        ],
        avoid: ['Giving your bank or Social Security number to a caller.', 'Paying “just $20 to show good faith” on an old debt.', 'Ignoring a court paper. That is different from a letter.'],
        tools: ['budget'], next: ['sued-for-debt', 'medical-debt', 'fix-credit-report'], src: [['CFPB: Debt collection', 'https://www.consumerfinance.gov/consumer-tools/debt-collection/'], ['FTC: Debt collection FAQs', 'https://consumer.ftc.gov/articles/debt-collection-faqs']],
      },
      {
        id: 'sued-for-debt', t: 'I am being sued for a debt. What now?', d: 'Answer in time. Most people lose only because they do not.', find: 'summons court complaint judgment answer lawsuit credit card collector default',
        short: 'Send a written answer to the court by the date on the papers, which is often only 20 to 30 days away. If you do nothing, the collector usually wins automatically and may take part of your wages.',
        fig: x.flow([['Read the date', 'On the summons'], ['Get free legal help', 'lawhelp.org'], ['File an answer', 'With the court, on time'], ['Go to the hearing', 'Ask for their proof']], 'Four things that protect you'),
        body: [
          ['What to say in the answer', 'You can deny what you do not know to be true, and list your defenses: it is not your debt, the amount is wrong, it is already paid, or it is too old. Many courts have a simple form.'],
          ['Make them prove it', 'Debts are sold many times. Ask for the agreement, the full payment history, and papers that show they own the debt.'],
          ['You do owe it?', 'You can still settle, even after the case starts. Get the deal in writing and make sure that the case is closed.'],
        ],
        avoid: ['Thinking that calling the collector counts as an answer. Only the court paper does.', 'Missing the hearing.', 'Throwing the papers away because the name looks strange.'],
        tools: [], next: ['debt-collector', 'wages-taken', 'bankruptcy'], src: [['LawHelp.org: Free legal help', 'https://www.lawhelp.org/'], ['CFPB: Sued by a collector', 'https://www.consumerfinance.gov/ask-cfpb/what-should-i-do-if-im-sued-by-a-debt-collector-or-creditor-en-334/']],
      },
      {
        id: 'wages-taken', t: 'Can they take money from my paycheck?', d: 'How much can be taken, and what is protected.', find: 'wage garnishment bank levy 25% social security protected student loan child support',
        short: 'For most debts, only after winning in court. Federal law then limits it to 25% of your pay after required taxes, or less if you earn little. Taxes, child support and federal student loans have their own rules.',
        fig: x.bars([['Pay after required taxes', 700, '$700 a week'], ['The most they can take', 175, '$175'], ['You keep at least', 525, '$525']], 'An example for a normal debt'),
        body: [
          ['When nothing can be taken', 'For most debts, if your pay after required taxes is {{us-pay-safe}} a week or less, nothing can be taken. Some states protect much more, and a few do not allow it at all for these debts.'],
          ['Money that is protected', 'Social Security, SSI, veterans’ benefits and most other federal benefits are normally safe from ordinary debts. Keep them in a separate account, so it is easy to prove.'],
          ['How to fight it', 'Ask the court for a hearing, and claim your exemptions quickly. The papers show the deadline.'],
        ],
        avoid: ['Quitting your job to escape it.', 'Waiting. Money already taken is hard to get back.', 'Mixing protected benefits with other money.'],
        tools: ['take-home', 'budget'], next: ['sued-for-debt', 'bankruptcy', 'student-loan-default'], src: [['Department of Labor: Garnishment', 'https://www.dol.gov/agencies/whd/fact-sheets/30-cppa']],
      },
      {
        id: 'debt-help-companies', t: 'Are debt relief companies safe?', d: 'Nonprofit counseling is. Many “settlement” offers are not.', find: 'debt settlement debt relief program nonprofit credit counseling scam national debt forgiveness',
        short: 'A nonprofit credit counselor is a good first call and often costs little or nothing. For-profit settlement companies usually tell you to stop paying, which brings late fees, lawsuits and a lower score.',
        fig: x.vs('Nonprofit counseling', ['Pays your debts in full, at lower rates', 'Small monthly fee', 'Usually 3 to 5 years'], 'Settlement company', ['Asks lenders to accept less', 'Large fee', 'You may be sued while you wait']),
        body: [
          ['Red flags', ['They ask for money before they settle anything. That is against the law for phone sales.', 'They promise to remove most of your debt.', 'They talk about a new “government card relief program”. There is none.', 'They tell you to stop talking to your lenders.']],
          ['Forgiven debt can be taxed', 'If a lender cancels {{us-cancelled}} or more, you may get Form 1099-C, and it can count as income. There are exceptions, for example if you owed more than you owned.'],
        ],
        avoid: ['Signing up from a phone call, text or radio ad.', 'Paying a company to do what your card company offers free: a hardship plan.'],
        tools: ['card', 'budget'], next: ['pay-off-card-debt', 'bankruptcy', 'debt-collector'], src: [['FTC: Get out of debt', 'https://consumer.ftc.gov/articles/how-get-out-debt'], ['NFCC: Find a counselor', 'https://www.nfcc.org/']],
      },
      {
        id: 'bankruptcy', t: 'When does bankruptcy make sense?', d: 'It is a legal fresh start, with a real cost.', find: 'chapter 7 chapter 13 file bankruptcy lawyer cost keep house car',
        short: 'Think about it when you could not clear your debts within about five years, or when you are being sued and cannot pay. It stops most collection at once. The mark stays on your report for 7 to 10 years.',
        fig: x.vs('Chapter 7', ['Clears many debts in months', 'For lower incomes', 'Some property may be sold'], 'Chapter 13', ['A 3 to 5 year payment plan', 'For people with steady income', 'Can help you keep your home']),
        body: [
          ['Debts that usually stay', 'Child support, most recent taxes, and student loans in most cases.'],
          ['Before you file', ['Talk to a bankruptcy lawyer. The first meeting is often free.', 'Complete an approved credit counseling course. It is required.', 'Ask a legal aid office if you cannot pay a lawyer.']],
          ['Life afterwards', 'You can start rebuilding soon, often with a secured card. Many people see their score rise within a year or two.'],
        ],
        avoid: ['Taking money from retirement savings to pay debts that bankruptcy would clear. Those savings are often protected.', 'Giving property to relatives first. It can be taken back.', 'Running up cards before you file.'],
        tools: ['budget', 'card'], next: ['debt-help-companies', 'sued-for-debt', 'build-credit'], src: [['US Courts: Bankruptcy', 'https://www.uscourts.gov/court-programs/bankruptcy']],
      },
      {
        id: 'payday-loans', t: 'Why are payday loans so expensive?', d: 'A $15 fee sounds small. It is about 390% a year.', find: 'payday loan cash advance app title loan quick cash alternative 400% earnin dave',
        short: 'A typical loan costs $15 for each $100, for two weeks. That is about 390% a year. Most people cannot repay it all at once, so they pay the fee again and again.',
        fig: x.bars([['Payday loan', 390, 'about 390%'], ['Credit card', 22, 'about 22%'], ['Credit union small loan', x.fact('us-union-rate'), 'up to {{us-union-rate}}']], 'Yearly cost of borrowing'),
        body: [
          ['Try these first', ['Ask your employer for an advance.', 'Ask the company you owe for more time.', 'Ask a credit union about a “payday alternative loan”. Federal credit unions can charge at most {{us-union-rate}}.', 'Call 211 for help with rent, food or power.']],
          ['What about cash advance apps?', 'Fees for quick transfer and “tips” can add up to a very high rate too. Use one only for a real emergency, and turn off automatic borrowing.'],
          ['Already stuck?', 'Ask for an extended payment plan before the due date. Many states require lenders to offer one.'],
        ],
        avoid: ['Rolling the loan over.', 'Using your car title. You could lose the car.', 'Online lenders that are not licensed in your state.'],
        tools: ['payday', 'loan', 'budget'], next: ['paycheck-to-paycheck', 'find-help', 'emergency-fund'], src: [['CFPB: Payday loans', 'https://www.consumerfinance.gov/consumer-tools/payday-loans/']],
      },
      {
        id: 'buy-now-pay-later', t: 'Is buy now, pay later a good idea?', d: 'Fine for one thing you planned. Risky as a habit.', find: 'klarna affirm afterpay bnpl pay in 4 installments late fee credit score',
        short: 'Four payments with no interest can be fine if the money is already there. The danger is having many small plans at once, late fees, and automatic payments that empty your account.',
        fig: x.bars([['One plan', 25, '$25 every 2 weeks'], ['Six plans', 150, '$150 every 2 weeks']], 'Small plans add up'),
        body: [
          ['Before you press the button', ['Would you buy it today with cash?', 'How many plans are still open?', 'Is it really 0%? Longer plans can charge up to about 36%.', 'What happens if you return it?']],
          ['Does it touch my credit?', 'It can. Some companies now report plans to the bureaus, and unpaid ones can go to a collector.'],
        ],
        avoid: ['Paying for groceries and bills this way each month.', 'Linking it to an account that can go below zero.', 'Buying more because the first payment looks small.'],
        tools: ['budget', 'card'], next: ['make-a-budget', 'how-card-interest-works', 'overdraft-fees'],
      },
    ],
  };
};
