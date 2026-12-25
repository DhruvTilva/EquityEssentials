module.exports = (x) => {
  const m = x.inr;
  return {
    id: 'papers', name: 'Papers, complaints and new arrivals', text: 'Lost cards, small claims, and starting out in the US.',
    topics: [
      {
        id: 'lost-wallet', t: 'I lost my wallet. What should I do?', d: 'A short list for the next hour.', find: 'stolen wallet lost purse cancel cards drivers license replace debit card',
        short: 'Lock your cards in each app, then call to report them lost. Freeze your credit if your Social Security card or license was inside. Order a new license from your state, and file a police report if it was stolen.',
        fig: x.flow([['Lock the cards', 'In the app, right now'], ['Report them', 'Debit card first'], ['Freeze your credit', 'If ID was inside'], ['Order a new ID', 'On your state’s DMV website']], 'In the next hour'),
        body: [
          ['Why the debit card first?', 'With a credit card, the law limits your loss to {{us-card-loss}}, and most banks take nothing. With a debit card, the money leaves your own account, and your limit depends on how fast you report it.'],
          ['Do not forget', ['Your health insurance card.', 'Transit, work and gym cards.', 'Automatic bills that used the old card.', 'House keys, if your address was with them.']],
        ],
        avoid: ['Waiting a day “in case it turns up”. You can unlock a card again.', 'Carrying your Social Security card.'],
        tools: [], next: ['lost-social-security-card', 'freeze-your-credit', 'identity-theft'], src: [['FTC: Lost or stolen cards', 'https://consumer.ftc.gov/articles/lost-or-stolen-credit-atm-and-debit-cards']],
      },
      {
        id: 'lost-social-security-card', t: 'How do I replace my Social Security card?', d: 'It is free, and many people can do it online.', find: 'social security card replacement lost ssn card name change free online ssa form ss-5',
        short: 'Go to ssa.gov. It is free, and many adults can do it online. Often you do not need the card at all, because knowing the number is enough.',
        fig: x.flow([['Start at ssa.gov', 'Answer a few questions'], ['Prove who you are', 'License, state ID or passport'], ['Wait for the mail', 'Usually 1 to 2 weeks']], 'How it works'),
        body: [
          ['Limits', 'You can get up to 3 cards in a year and 10 in your life. Name changes do not count.'],
          ['New name after a wedding or divorce?', 'Tell Social Security first, with the certificate. Then change your license, bank, employer and passport.'],
          ['It was stolen?', 'Freeze your credit, and get an IRS Identity Protection PIN. You rarely get a new number, only a new card.'],
        ],
        avoid: ['Websites that charge a fee for the form.', 'Keeping it in your wallet.'],
        tools: [], next: ['lost-wallet', 'identity-theft', 'fake-irs-calls'], src: [['SSA: Your card', 'https://www.ssa.gov/number-card']],
      },
      {
        id: 'small-claims', t: 'How does small claims court work?', d: 'Get your money back without a lawyer.', find: 'sue small claims court limit how to file landlord deposit contractor owed money demand letter',
        short: 'It is a simple court for smaller amounts, often up to $5,000 to $12,500, depending on the state. You pay a small fee, explain what happened in a few minutes, and show your proof. You do not need a lawyer.',
        fig: x.flow([['Send a last letter', 'Amount, reason and a date'], ['File the claim', 'At the local court or online'], ['Deliver the papers', 'In the way the court allows'], ['Go to the hearing', 'With three copies of everything']], 'The four steps'),
        body: [
          ['What to bring', ['Contract, texts and emails.', 'Photos and receipts.', 'A list of dates on one page.', 'A witness, if you have one.']],
          ['You won. Now what?', 'The court does not collect for you. If they do not pay, you can ask for part of their wages or bank account, for a small extra fee.'],
        ],
        avoid: ['Suing the wrong name. Use the full legal name of the business.', 'Waiting for years. Every state has a time limit.', 'Telling a long story. Begin with the amount and the reason.'],
        tools: [], next: ['get-deposit-back', 'hire-a-contractor', 'complain-about-a-bank'], src: [['USAGov: Legal help', 'https://www.usa.gov/legal-aid']],
      },
      {
        id: 'complain-about-a-bank', t: 'How do I complain about a bank or company?', d: 'The free complaint that companies really answer.', find: 'cfpb complaint attorney general report company bank refuses customer service dispute charge',
        short: 'Write to the company first. If that fails, complain at consumerfinance.gov/complaint about a bank, card, loan, credit report or collector. The company usually answers within 15 days.',
        fig: x.flow([['Write to the company', 'Say what you want'], ['CFPB', 'For money companies'], ['State attorney general', 'For shops and services'], ['Small claims', 'If it is worth the time']], 'Where to go, in order'),
        body: [
          ['Write it well', ['What happened, with dates.', 'What it cost you.', 'What you want: a refund, a correction or an answer.', 'Copies of proof. Hide full account numbers.']],
          ['Other places', ['Insurance: your state insurance department.', 'Phone or internet: the FCC.', 'Airline: the Department of Transportation.', 'Investments: the SEC or FINRA.']],
        ],
        avoid: ['Only complaining on social media. Fake “support” accounts look for those posts.', 'Writing in anger. Facts work better.'],
        tools: [], next: ['small-claims', 'fix-credit-report', 'overdraft-fees'], src: [['CFPB: Make a complaint', 'https://www.consumerfinance.gov/complaint/'], ['USAGov: Complaints', 'https://www.usa.gov/consumer-complaints']],
      },
      {
        id: 'cancel-subscription', t: 'How do I cancel a subscription that will not let me go?', d: 'Find them all, cancel in writing, then stop the payment.', find: 'cancel membership gym free trial charged automatic renewal stop recurring payment refund',
        short: 'Cancel in the account, and take a photo of the page. If they make it hard, write to them. Then tell your bank to stop future payments. Many states require an easy way to cancel online.',
        fig: x.flow([['Find them', 'Read two months of statements'], ['Cancel', 'Save the proof'], ['Tell the bank', 'Stop future payments'], ['Dispute', 'Any new charge']], 'Four steps'),
        body: [
          ['What to tell your bank', '“I took back my permission for this company to charge me.” For a payment from your bank account, say it at least three business days before the next one.'],
          ['Free trials', 'Set a reminder for two days before the end on the day you sign up.'],
          ['How much does it cost you?', `Five services at ${m(12)} a month are ${m(720)} a year.`],
        ],
        avoid: ['Only blocking the card. The company may send the debt to a collector if a contract is still running.', 'Paying an app a share of your savings to cancel for you.'],
        tools: ['budget'], next: ['complain-about-a-bank', 'make-a-budget', 'paycheck-to-paycheck'], src: [['FTC: Free trials', 'https://consumer.ftc.gov/articles/getting-and-out-free-trials-auto-renewals-and-negative-option-subscriptions']],
      },
      {
        id: 'bank-without-ssn', t: 'Can I open a bank account without a Social Security number?', d: 'Yes, at many banks and credit unions.', find: 'immigrant itin passport bank account no ssn international student visa open account',
        short: 'Yes. Many banks accept a passport or a consular ID, plus an ITIN or another ID number, and proof of address. Ask the branch before you go, because each bank has its own rules.',
        fig: x.flow([['Choose a bank', 'Ask what it accepts'], ['Bring ID', 'Passport, visa or consular card'], ['Bring your address', 'Lease or a bill'], ['Start simple', 'No-fee checking']], 'What to bring'),
        body: [
          ['What is an ITIN?', 'A tax number from the IRS for people who need to file taxes but cannot get a Social Security number. Apply with Form W-7. A certified agent can check your passport, so you do not have to mail it.'],
          ['Is my money safe?', 'Yes. FDIC and NCUA insurance covers everyone, citizen or not.'],
        ],
        avoid: ['Keeping large amounts of cash at home.', 'Using a made-up or borrowed Social Security number.'],
        tools: ['budget'], next: ['credit-for-newcomers', 'send-money-abroad', 'open-bank-account'], src: [['IRS: ITIN', 'https://www.irs.gov/tin/itin/individual-taxpayer-identification-number-itin'], ['FDIC: Get banked', 'https://www.fdic.gov/getbanked/']],
      },
      {
        id: 'credit-for-newcomers', t: 'How do I build credit when I am new to the US?', d: 'Your history at home usually does not come with you.', find: 'immigrant credit history new to us h1b student visa nova credit no credit score green card',
        short: 'You start from zero, even with a perfect record at home. Open a bank account, get a secured card or one for newcomers, and pay it in full each month. A few lenders can also look at your record from some countries.',
        fig: x.scale([['Month 1', 'Bank account', 'And a secured or newcomer card'], ['Month 6', 'First score', 'If you paid on time'], ['Year 1 to 2', 'Better cards and loans', 'Keep the first card open']], 'What to expect'),
        body: [
          ['Until then', ['Renting: offer a larger deposit, a job letter or a guarantor.', 'Phone: choose a prepaid plan, with no credit check.', 'Car: save more for the down payment, and ask a credit union.']],
          ['Taxes', 'Your first year can have special rules. In general, a resident for tax pays on income from the whole world, and may have to report accounts at home if they total over {{us-abroad-report}}. Ask a tax expert in the first year.'],
        ],
        avoid: ['Companies that sell a new “credit number”. That is a crime.', 'Taking a very costly loan “to build credit”.'],
        tools: ['card', 'budget'], next: ['build-credit', 'bank-without-ssn', 'send-money-abroad'], src: [['CFPB: Newcomers', 'https://www.consumerfinance.gov/consumer-tools/']],
      },
      {
        id: 'send-money-abroad', t: 'What is the cheapest way to send money home?', d: 'Look at what arrives, not at the fee.', find: 'remittance wire transfer western union wise remitly exchange rate india mexico philippines tax 1%',
        short: 'Compare the amount your family receives on the same day, from the same dollars. A service with “no fee” often hides its cost in a poor exchange rate.',
        fig: x.vs('Service A', ['“$0 fee”', 'Rate is 3% worse', '$1,000 costs you $30'], 'Service B', ['$6 fee', 'Rate is 0.5% worse', '$1,000 costs you $11']),
        body: [
          ['Your rights', 'The company must show the fee, the rate and the amount that arrives before you pay. You can normally cancel free within 30 minutes, if the money has not been picked up.'],
          ['The {{us-remit}} tax', 'Since 2026, there is a {{us-remit}} federal tax on money sent abroad when you pay with cash, a money order or a cashier’s check. Paying from a US bank account or with a US card avoids it.'],
        ],
        avoid: ['Paying with a credit card, which can count as a cash advance.', 'Sending money to someone you have only met online.'],
        tools: ['transfer'], next: ['bank-without-ssn', 'zelle-scams', 'credit-for-newcomers'], src: [['CFPB: Sending money abroad', 'https://www.consumerfinance.gov/consumer-tools/money-transfers/']],
      },
    ],
  };
};
