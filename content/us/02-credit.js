module.exports = (x) => {
  const m = x.inr, car = (r) => x.run('loan', { p: 25000, r, n: 5, x: 0 });
  return {
    id: 'credit', name: 'Credit scores and reports', text: 'Build a good score, fix mistakes and keep thieves out.',
    topics: [
      {
        id: 'what-is-a-credit-score', t: 'What is a credit score, and what is a good one?', d: 'A number from 300 to 850 that lenders use to judge you.', find: 'fico vantagescore good score 670 700 ranges what counts utilization',
        short: 'It is a number, usually from 300 to 850, that says how likely you are to pay on time. About 670 or more is called good, and 740 or more usually gets you the better rates.',
        fig: x.bars([['Paying on time', 35, '35%'], ['How much of your limits you use', 30, '30%'], ['Age of your accounts', 15, '15%'], ['New applications', 10, '10%'], ['Mix of loans and cards', 10, '10%']], 'What makes up a FICO score'),
        body: [
          ['What it is worth', `On a ${m(25000)} car loan for 5 years, 6% costs ${m(car(6).rows['Total interest'])} in interest. At 14%, it costs ${m(car(14).rows['Total interest'])}. A better score is how you get the lower rate.`],
          ['Why do I have several scores?', 'There are three credit bureaus and several scoring formulas, so numbers differ a little. Follow one of them over time, and do not worry about small moves.'],
          ['Where to see it free', 'Many banks and card companies show a score in their app. Checking your own score never lowers it.'],
        ],
        avoid: ['Paying a company to see your score.', 'Thinking your income counts. It is not part of the score.', 'Carrying a balance to “help” your score. It only costs interest.'],
        tools: ['loan', 'mortgage'], next: ['raise-credit-score', 'build-credit', 'read-credit-report'], src: [['CFPB: Credit reports and scores', 'https://www.consumerfinance.gov/consumer-tools/credit-reports-and-scores/']],
      },
      {
        id: 'build-credit', t: 'How do I build credit from nothing?', d: 'Three safe ways to start, without going into debt.', find: 'no credit history first credit card secured card authorized user credit builder loan student 18',
        short: 'Open one account that reports to the credit bureaus, use it for a small bill, and pay it in full each month. A score usually appears after about six months.',
        fig: x.flow([['Pick one starter', 'Secured card or credit-builder loan'], ['Use it a little', 'One small bill a month'], ['Pay in full', 'Set up automatic payment'], ['Wait 6 months', 'Your first score appears']], 'The simple path'),
        body: [
          ['Your three choices', ['<b>Secured card:</b> you leave a deposit, such as $200, and that becomes your limit. You get it back later.', '<b>Credit-builder loan:</b> many credit unions offer it. You pay first and receive the money at the end.', '<b>Authorized user:</b> a family member with good habits adds you to their card.']],
          ['Does rent count?', 'Usually not by itself. Some landlords and services report rent payments, but check the cost before you sign up.'],
        ],
        avoid: ['Applying for many cards in one month.', 'Choosing a secured card with high yearly fees, or one that does not report to all three bureaus.', 'Closing your first card as soon as you get a better one.'],
        tools: ['card'], next: ['raise-credit-score', 'credit-for-newcomers', 'how-card-interest-works'], src: [['CFPB: Build credit', 'https://www.consumerfinance.gov/consumer-tools/credit-reports-and-scores/']],
      },
      {
        id: 'raise-credit-score', t: 'How can I raise my credit score quickly?', d: 'What helps in one month, and what takes longer.', find: 'improve credit score fast boost increase 100 points utilization repair',
        short: 'The fastest help is lowering your card balances before the statement date. Paying on time matters most, but it takes months to show. Fix any mistakes on your report as well.',
        fig: x.scale([['1 month', 'Lower balances', 'Use under 30% of each limit, or better, under 10%'], ['1 to 2 months', 'Fix mistakes', 'Dispute anything wrong on your report'], ['6 months or more', 'Pay on time', 'Every payment, every month']], 'How soon each step can help'),
        body: [
          ['How much of my limit do I use?', `Divide your balance by your limit. ${m(900)} on a card with a ${m(3000)} limit is 30%. The amount on your statement is usually what gets reported, so pay some of it before that date.`],
          ['You missed a payment?', 'Pay as soon as you can. A payment is normally reported late only after 30 days. If you have a good history, ask the company to remove one late mark. They do not have to, but some will.'],
          ['Before a mortgage', 'Do not open or close cards for about six months before you apply.'],
        ],
        avoid: ['Paying a “credit repair” company up front. That is against the law, and you can do the same steps free.', 'Closing old cards. That lowers your total limit.', 'Believing anyone who promises to remove correct information.'],
        tools: ['card', 'budget'], next: ['fix-credit-report', 'what-is-a-credit-score', 'mortgage-preapproval'], src: [['FTC: Credit scores', 'https://consumer.ftc.gov/articles/credit-scores']],
      },
      {
        id: 'read-credit-report', t: 'How do I get my free credit report?', d: 'One official website, free every week, from all three bureaus.', find: 'annualcreditreport equifax experian transunion free report check credit',
        short: 'Go to AnnualCreditReport.com. You can see your reports from Equifax, Experian and TransUnion free every week. It is the official site, and it does not need a card number.',
        fig: x.flow([['Open the site', 'AnnualCreditReport.com'], ['Answer questions', 'To prove it is you'], ['Save each report', 'All three bureaus'], ['Check four parts', 'Name, accounts, lates, inquiries']], 'It takes about 15 minutes'),
        body: [
          ['What to look for', ['Accounts you never opened.', 'A late payment that was on time.', 'A paid debt that still shows as unpaid.', 'A wrong name or address, which can mean your file is mixed with another person’s.']],
          ['How long do bad marks stay?', 'Most stay for {{us-report-years}} years. A Chapter 7 bankruptcy can stay for 10. Their effect gets smaller with time.'],
          ['The report does not show your score', 'That is normal. Look for the score in your bank or card app.'],
        ],
        avoid: ['Look-alike sites that ask for a card for a “free” trial.', 'Checking only one bureau. A mistake may be on just one of them.', 'Answering an email that says it comes from the report site. It does not ask for your details by email.'],
        tools: [], next: ['fix-credit-report', 'freeze-your-credit', 'raise-credit-score'], src: [['AnnualCreditReport.com', 'https://www.annualcreditreport.com/'], ['FTC: Free credit reports', 'https://consumer.ftc.gov/articles/free-credit-reports']],
      },
      {
        id: 'fix-credit-report', t: 'How do I fix a mistake on my credit report?', d: 'The most common money complaint in the country, solved step by step.', find: 'dispute error wrong account not mine equifax experian transunion letter 30 days cfpb complaint',
        short: 'Send a dispute to each bureau that shows the mistake, and to the company that reported it. Add proof. It is free, and the bureau usually has to look into it within 30 days.',
        fig: x.flow([['Mark the mistake', 'On your saved report'], ['Gather proof', 'Statement, receipt or letter'], ['Dispute it', 'With the bureau and the company'], ['Check the answer', 'Usually within 30 days'], ['Still wrong?', 'Complain to the CFPB']], 'From mistake to fix'),
        body: [
          ['What to write', 'Say which account is wrong, why, and what you want: “This account is not mine. Please delete it.” Attach copies, never originals. One mistake for each point is easier to check.'],
          ['Send it so you can prove it', 'You can dispute online. For a serious error, certified mail gives you a dated record.'],
          ['The bureau says it is correct?', 'Send stronger proof, complain at consumerfinance.gov/complaint, and ask for a short statement to be added to your file. A consumer lawyer may take a clear case at no cost to you.'],
          ['It is really identity theft?', 'Start at IdentityTheft.gov instead. An identity theft report gets false accounts blocked faster.'],
        ],
        avoid: ['Paying someone to send the same letters.', 'Disputing things that are true. They will come back.', 'Forgetting the other two bureaus.'],
        tools: [], next: ['identity-theft', 'read-credit-report', 'medical-debt'], src: [['CFPB: Dispute an error', 'https://www.consumerfinance.gov/ask-cfpb/how-do-i-dispute-an-error-on-my-credit-report-en-314/'], ['CFPB: Make a complaint', 'https://www.consumerfinance.gov/complaint/']],
      },
      {
        id: 'freeze-your-credit', t: 'Should I freeze my credit?', d: 'Free, quick, and the best guard against new accounts in your name.', find: 'credit freeze lock fraud alert data breach protect identity',
        short: 'Yes, for most people. A freeze stops lenders from seeing your file, so a thief cannot easily open an account in your name. It is free, does not change your score, and can be lifted when you need credit.',
        fig: x.vs('Credit freeze', ['Blocks new credit checks', 'Ask all three bureaus', 'Stays until you lift it'], 'Fraud alert', ['Tells lenders to check it is you', 'Ask one bureau, which tells the others', 'Lasts one year']),
        body: [
          ['How to do it', ['Open a free account on the websites of Equifax, Experian and TransUnion.', 'Choose “freeze”, not a paid “lock”.', 'Save each login. You need it to lift the freeze.']],
          ['Applying for a loan or an apartment?', 'Ask which bureau they use and lift the freeze for a few days. Online, it must be lifted within an hour.'],
          ['Children too', 'You can freeze a child’s credit. A child’s number is attractive to thieves because nobody checks it for years.'],
        ],
        avoid: ['Freezing only one bureau.', 'Paying monthly for what the law gives you free.', 'Thinking a freeze protects your existing cards. Keep checking those statements.'],
        tools: [], next: ['identity-theft', 'read-credit-report', 'lost-wallet'], src: [['FTC: Freezes and fraud alerts', 'https://consumer.ftc.gov/articles/credit-freezes-and-fraud-alerts']],
      },
      {
        id: 'cosign-a-loan', t: 'Should I cosign a loan for someone?', d: 'You promise to pay all of it, not half.', find: 'cosigner family friend car student loan risk co-sign remove',
        short: 'Only if you could pay the whole loan yourself, and would be willing to. If the other person misses a payment, the lender can come to you first, and the late mark goes on your report too.',
        fig: x.vs('What you take on', ['The full debt, plus late fees', 'Late marks on your own report', 'Less room to borrow yourself'], 'What you do not get', ['The car or the home', 'Control of the payments', 'An easy way out']),
        body: [
          ['Safer ways to help', ['Give a smaller amount as a gift.', 'Help them save for a bigger down payment.', 'Add them as an authorized user on a card with a low limit.']],
          ['If you still say yes', 'Ask for online access to the loan, set your own alert before each due date, and ask in writing how a cosigner can be released.'],
        ],
        avoid: ['Cosigning because it is “only a signature”.', 'Finding out about a missed payment months later.'],
        tools: ['loan', 'affordability'], next: ['raise-credit-score', 'car-loan', 'private-or-federal-loans'], src: [['FTC: Cosigning a loan', 'https://consumer.ftc.gov/articles/cosigning-loan-faqs']],
      },
    ],
  };
};
