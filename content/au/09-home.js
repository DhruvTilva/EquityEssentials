module.exports = (x) => {
  const m = x.inr, M = 'https://moneysmart.gov.au/', L = x.P.first, duty = (price, state, buyer) => x.run('stamp-duty', { price, state, buyer, fresh: 'no' }).main, mort = (r, n, o) => x.run('mortgage', { price: 750000, down: 150000, r, n, offset: 0, half: 'no', fee: 0, x: 0, ...o });
  return {
    id: 'home', name: 'Buying a home', text: 'From the first savings to a lower rate.',
    topics: [
      {
        id: 'how-much-home', t: 'How much home can I afford?', d: 'The bank’s number is not your number.', find: 'borrowing power how much can i borrow salary 100k mortgage repayments serviceability buffer 3%',
        short: `Banks test if you could still pay with a rate ${x.P.buffer}% higher than today. Do the same at home: add ${x.P.buffer}% and see if you can still live well. Many people try to keep the home below 30% of their pay before tax.`,
        fig: x.bars([[`At 6%`, mort(6, 30).main, m(mort(6, 30).main)], [`At 7%`, mort(7, 30).main, m(mort(7, 30).main)], [`At 9%`, mort(9, 30).main, m(mort(9, 30).main)]], `Monthly payment on ${m(600000)} over 30 years`),
        body: [
          ['Test it for three months', 'Pay the difference between your rent and the new home loan into savings. If it hurts, buy for less. If not, you have a bigger deposit.'],
          ['Other costs each year', 'Council rates, water, insurance, repairs and strata fees. Plan about 1% to 2% of the price.'],
        ],
        avoid: ['Borrowing the full amount only because they say yes.', 'Forgetting a baby, a study break or a car in your plans.'],
        tools: ['affordability', 'mortgage'], next: ['deposit-needed', 'buying-costs', 'get-ready-home-loan'], src: [['Moneysmart: Home loans', M + 'home-loans']],
      },
      {
        id: 'deposit-needed', t: 'How big a deposit do I need?', d: '20% is best, but 5% can be enough.', find: 'house deposit 5% 10% 20% lmi lenders mortgage insurance save deposit how long genuine savings',
        short: 'With 20%, you pay no lenders mortgage insurance (LMI). With less, LMI can cost many thousands, and it protects the bank, not you. First home buyers can often skip it with the government’s {{au-scheme-one}} scheme.',
        fig: x.bars([['{{au-scheme-one}}', 7000 * x.fact('au-scheme-one'), m(7000 * x.fact('au-scheme-one'))], ['10%', 70000, m(70000)], ['20%', 140000, m(140000)]], 'Deposit for a home of ' + m(700000)),
        body: [
          ['Add the other costs', 'You also need money for [[/buying-costs|stamp duty, a lawyer, checks and moving]].'],
          ['Ways to get there', ['Save on payday, before you spend.', 'Use [[/first-home-super-saver|super to save for a first home]].', 'Ask if family can help. Read [[/guarantor-loan|what a guarantor risks]] first.']],
        ],
        avoid: ['Waiting for a perfect 20% while prices run away, without doing the sum.', 'Putting deposit money in shares if you buy within three years.'],
        tools: ['goal', 'affordability'], next: ['five-percent-deposit', 'first-home-super-saver', 'buying-costs'], src: [['Moneysmart: Save for a house deposit', M + 'saving/save-for-a-house-deposit']],
      },
      {
        id: 'five-percent-deposit', t: 'How does the 5% deposit scheme work?', d: 'The government stands behind part of your loan.', find: 'first home guarantee 5% deposit scheme price caps no income limit eligibility single parent 2% lmi housing australia',
        short: 'First home buyers can buy with {{au-scheme-one}}, and single parents with {{au-scheme-parent}}, and pay no LMI. There is no income limit and no limit on places. The home must cost less than the limit for your area.',
        fig: x.bars([['Sydney', x.fact('au-cap-sydney'), '{{au-cap-sydney}}'], ['Brisbane', x.fact('au-cap-brisbane'), '{{au-cap-brisbane}}'], ['Melbourne', x.fact('au-cap-melbourne'), '{{au-cap-melbourne}}']], 'Highest price in three cities'),
        body: [
          ['How to apply', 'You ask a bank or a broker that takes part, not the government. You must live in the home.'],
          ['The other side', `You borrow more, so you pay more interest. On a home of ${m(700000)}, a {{au-scheme-one}} deposit means a loan of ${m(7000 * (100 - x.fact('au-scheme-one')))}. If prices fall, you may owe more than the home is worth.`],
        ],
        avoid: ['Thinking that the government pays a part. You owe the whole loan.', 'Buying at your limit with no money left for repairs.'],
        tools: ['affordability', 'mortgage'], next: ['help-to-buy', 'first-home-help', 'how-much-home'], src: [['First Home Buyers: 5% Deposit Scheme', 'https://firsthomebuyers.gov.au/']],
      },
      {
        id: 'help-to-buy', t: 'What is Help to Buy?', d: 'The government owns a part of your home.', find: 'help to buy shared equity 40% new 30% existing income limit 2% deposit government own part',
        short: 'The government pays up to {{au-htb-new}} of a new home or up to {{au-htb-old}} of an older one, and owns that part. You need a {{au-htb-deposit}} deposit. Your income must be under {{au-htb-single}} alone, or {{au-htb-couple}} together.',
        fig: x.flow([[`${100 - x.fact('au-htb-new') - x.fact('au-htb-deposit')}%`, 'Your loan'], ['{{au-htb-new}}', 'The government owns this part'], ['{{au-htb-deposit}}', 'Your deposit']], 'A new home with the most help'),
        body: [
          ['What it means later', 'When you sell, the government gets its share, and of the profit too. You can buy its part back step by step.'],
          ['Is it for you?', 'It makes the loan much smaller, which helps with a low income. Compare it with the [[/five-percent-deposit|{{au-scheme-one}} scheme]], where you keep the whole home.'],
        ],
        avoid: ['Building a large extension before you ask about the rules.', 'Forgetting to tell them if your income goes up a lot.'],
        tools: ['mortgage', 'affordability'], next: ['five-percent-deposit', 'first-home-help', 'deposit-needed'], src: [['First Home Buyers: Help to Buy', 'https://firsthomebuyers.gov.au/']],
      },
      {
        id: 'first-home-help', t: 'What help do first home buyers get in my state?', d: 'Lower stamp duty, and sometimes cash.', find: 'first home owner grant stamp duty exemption nsw vic qld wa sa tas act nt concession price limit 2026',
        short: `Most states cut or remove stamp duty for first home buyers under a price limit. Many also give ${m(10000)} or more in cash, usually only for a new home. You must live there, often for 6 to 12 months.`,
        fig: x.bars([['NSW', L.nsw[0], m(L.nsw[0])], ['Victoria', L.vic[0], m(L.vic[0])], ['Queensland', L.qld[0], m(L.qld[0])], ['WA', L.wa[0], m(L.wa[0])]], 'No stamp duty for first buyers up to about this price'),
        body: [
          ['An example', `In NSW, a home of ${m(750000)} costs ${m(duty(750000, 'nsw', 'next'))} in duty for most buyers, and ${m(duty(750000, 'nsw', 'first'))} for a first home buyer.`],
          ['A little above the limit?', `You still pay less, until the second limit: ${m(L.nsw[1])} in NSW and ${m(L.vic[1])} in Victoria.`],
          ['Other states', 'South Australia, Tasmania, the ACT and the NT have their own rules. They change often, so look at the state revenue office.'],
        ],
        avoid: ['Thinking that an old investment property does not count. It often does.', 'Moving out too early. You may have to pay it back.'],
        tools: ['stamp-duty'], next: ['buying-costs', 'five-percent-deposit', 'first-home-super-saver'], src: [['Revenue NSW: First home buyers', 'https://www.revenue.nsw.gov.au/grants-schemes/first-home-buyer'], ['State Revenue Office Victoria', 'https://www.sro.vic.gov.au/']],
      },
      {
        id: 'first-home-super-saver', t: 'Can I use my super to save for a first home?', d: 'Only extra money that you put in yourself.', find: 'fhss first home super saver scheme 50000 15000 per year how to release determination',
        short: `Yes. You can put extra money into super, up to {{au-fhss-year}} a year and {{au-fhss-total}} in total, and take it out for a first home. It is taxed at ${x.P.superTax}% going in, not at your normal rate.`,
        fig: x.flow([['Put extra in', 'Before tax, by your boss'], ['Wait', 'It grows in super'], ['Ask first', 'A “determination” from the ATO'], ['Take it out', 'It can take some weeks']], 'The order matters'),
        body: [
          ['Worth it?', `If your tax rate is 30%, ${m(10000)} of pay becomes about ${m(8500)} in super, or ${m(6800)} in the bank. You pay a little tax when you take it out.`],
          ['For couples', 'Each of you can do it, so you can have twice as much.'],
        ],
        avoid: ['Becoming the owner before you ask for the determination. Then you can lose the scheme.', 'Using it if you need the money within a few weeks.'],
        tools: ['salary-sacrifice', 'goal'], next: ['deposit-needed', 'grow-my-super', 'first-home-help'], src: [['ATO: First home super saver scheme', 'https://www.ato.gov.au/individuals-and-families/super-for-individuals-and-families/super/withdrawing-and-using-your-super/early-access-to-super/first-home-super-saver-scheme']],
      },
      {
        id: 'buying-costs', t: 'What other costs come with buying a home?', d: 'Stamp duty is the big one.', find: 'stamp duty conveyancer building pest inspection costs of buying a house upfront hidden legal fees',
        short: `Plan for about 3% to 6% of the price on top. On ${m(750000)} in NSW, stamp duty alone is ${m(duty(750000, 'nsw', 'next'))}, unless you are a first home buyer under the limit.`,
        fig: x.bars([['NSW', duty(750000, 'nsw', 'next'), m(duty(750000, 'nsw', 'next'))], ['Victoria', duty(750000, 'vic', 'next'), m(duty(750000, 'vic', 'next'))], ['Queensland', duty(750000, 'qld', 'next'), m(duty(750000, 'qld', 'next'))], ['WA', duty(750000, 'wa', 'next'), m(duty(750000, 'wa', 'next'))]], `Stamp duty on ${m(750000)}, not a first home`),
        body: [
          ['The rest', ['Lawyer or conveyancer: about ' + m(1200) + ' to ' + m(2500) + '.', 'Building and pest check: about ' + m(400) + ' to ' + m(800) + '.', 'Bank fees and moving.', 'Insurance from the day the contract says.']],
          ['Do not skip the checks', 'A bad roof or old wiring costs far more than the inspection. For a flat, read the strata report too.'],
        ],
        avoid: ['Using your last dollar as a deposit.', 'Signing before a lawyer has read the contract.'],
        tools: ['stamp-duty', 'budget'], next: ['auction-or-offer', 'first-home-help', 'strata-fees'], src: [['Moneysmart: Buying a house', M + 'home-loans/buying-a-house']],
      },
      {
        id: 'get-ready-home-loan', t: 'How do I get a bank to say yes?', d: 'Start three months before.', find: 'home loan application checklist preapproval mortgage broker documents payslips credit card limits bnpl improve chances',
        short: 'Lower your card limits, close buy now, pay later, stop missing payments and show regular savings for three months. Then ask for a pre-approval, so you know your price before you look.',
        fig: x.flow([['3 months before', 'Tidy cards and spending'], ['Papers', 'Payslips, savings, debts'], ['Pre-approval', 'Good for about 3 months'], ['Look', 'With a clear limit']], 'The order'),
        body: [
          ['Bank or broker?', 'A broker compares many lenders, and the bank pays them. Ask: “How many lenders do you use, and why this one?” Check one bank yourself too.'],
          ['Cards count in full', `A card with a limit of ${m(10000)} lowers what you can borrow, even if you owe nothing on it.`],
        ],
        avoid: ['Changing jobs or buying a car on credit just before.', 'Thinking that a pre-approval is a promise.'],
        tools: ['affordability'], next: ['choose-home-loan', 'credit-score', 'how-much-home'], src: [['Moneysmart: Choosing a home loan', M + 'home-loans/choosing-a-home-loan'], ['Moneysmart: Using a mortgage broker', M + 'home-loans/using-a-mortgage-broker']],
      },
      {
        id: 'choose-home-loan', t: 'Fixed or variable: which home loan?', d: 'One gives calm, the other gives freedom.', find: 'fixed vs variable rate split loan interest only principal comparison rate break fee best home loan',
        short: 'A fixed rate stays the same for one to five years, but leaving early can cost a lot. A variable rate moves up and down, and you can pay extra. Many people split the loan and have both.',
        fig: x.vs('Fixed', ['The same payment', 'Limits on extra payments', 'A break fee if you leave'], 'Variable', ['Moves with the market', 'Extra payments are fine', 'Offset account is common']),
        body: [
          ['A shorter loan saves the most', `On ${m(600000)} at 6%, 25 years instead of 30 costs ${m(mort(6, 25).main - mort(6, 30).main)} more each month, but saves about ${m(mort(6, 30).rows['Total interest'] - mort(6, 25).rows['Total interest'])} in interest.`],
          ['When a fixed rate ends', 'It turns into a normal rate that is often poor. Put the date in your phone, and ask for a better one two months before.'],
        ],
        avoid: ['Choosing by a gift or cashback.', 'Interest-only on your own home, only to get a lower payment.'],
        tools: ['mortgage'], next: ['offset-or-redraw', 'refinance-home-loan', 'rate-rise-home-loan'], src: [['Moneysmart: Choosing a home loan', M + 'home-loans/choosing-a-home-loan']],
      },
      {
        id: 'offset-or-redraw', t: 'What is an offset account?', d: 'Savings that lower your interest.', find: 'offset account vs redraw home loan savings interest saved explained worth the fee',
        short: `It is a normal account linked to your home loan. You pay interest only on the difference. With a ${m(600000)} loan and ${m(20000)} in the offset, you pay interest on ${m(580000)}. At 6%, that saves about ${m(1200)} a year.`,
        fig: x.vs('Offset', ['A bank account of your own', 'Take money out at any time', 'Sometimes a yearly fee'], 'Redraw', ['Extra payments in the loan', 'The bank can set limits', 'Usually free']),
        body: [
          ['Is the fee worth it?', 'Divide the yearly fee by your loan rate. With a fee of ' + m(395) + ' and a rate of 6%, you need more than about ' + m(6600) + ' in the account.'],
          ['May you rent the home out later?', 'An offset is often better for tax. Ask a tax agent.'],
        ],
        avoid: ['Paying for an offset with almost no savings.', 'A “partial” offset. Look for 100%.'],
        tools: ['mortgage'], next: ['choose-home-loan', 'pay-off-home-faster', 'emergency-savings'], src: [['Moneysmart: Mortgage offset accounts', M + 'home-loans/mortgage-offset-accounts']],
      },
      {
        id: 'rate-rise-home-loan', t: 'What does a rate rise do to my home loan?', d: 'See the number, then call your bank.', find: 'rba cash rate increase mortgage repayments 0.25 how much more per month interest rates 2027 forecast',
        short: `A rise of 0.25% on ${m(600000)} costs about ${m(mort(6.25, 30).main - mort(6, 30).main)} more each month. The Reserve Bank raised its rate five times in 2026. You can win some of it back with one phone call.`,
        fig: x.bars([['+0.25%', mort(6.25, 30).main - mort(6, 30).main, m(mort(6.25, 30).main - mort(6, 30).main)], ['+0.50%', mort(6.5, 30).main - mort(6, 30).main, m(mort(6.5, 30).main - mort(6, 30).main)], ['+1.00%', mort(7, 30).main - mort(6, 30).main, m(mort(7, 30).main - mort(6, 30).main)]], `More to pay each month on ${m(600000)}, from 6%`),
        body: [
          ['Who decides?', 'The Reserve Bank sets the cash rate about eight times a year. Then each bank decides what to change.'],
          ['If it gets tight', 'Ask for a lower rate first, then a longer loan, then [[/cannot-pay-home-loan|hardship help]].'],
        ],
        avoid: ['Fixing in panic after rates have already gone up. Do the sum first.', 'Paying with a credit card.'],
        tools: ['switch-loan', 'mortgage'], next: ['refinance-home-loan', 'cannot-pay-home-loan', 'offset-or-redraw'], src: [['RBA: Cash rate', 'https://www.rba.gov.au/statistics/cash-rate/']],
      },
      {
        id: 'refinance-home-loan', t: 'How do I get a lower home loan rate?', d: 'Ask first, then move.', find: 'refinance home loan ask for lower rate loyalty tax switch bank costs discharge fee cashback negotiate',
        short: `Look at what your bank offers new customers, then call and ask for the same. If they say no, compare other banks. On ${m(600000)}, a rate that is 0.5% lower saves about ${m((mort(6.5, 30).main - mort(6, 30).main) * 12)} a year.`,
        fig: x.flow([['Look', 'Rates for new customers'], ['Call', '“Match it, or I leave”'], ['Compare', 'Fees and total cost'], ['Move', 'It takes a few weeks']], 'Once a year'),
        body: [
          ['What to say', '“I am looking at a loan at X% with another bank. What can you do today?” Ask for the discharge form if they do nothing. It often brings a better offer.'],
          ['Costs to move', 'Often ' + m(500) + ' to ' + m(1000) + ' in fees. If you owe more than 80% of the value, you may pay LMI again.'],
        ],
        avoid: ['Starting again with 30 years. Keep the years that you have left.', 'Moving only for the cashback.'],
        tools: ['switch-loan', 'mortgage', 'loan'], next: ['choose-home-loan', 'pay-off-home-faster', 'rate-rise-home-loan'], src: [['Moneysmart: Switching home loans', M + 'home-loans/switching-home-loans']],
      },
      {
        id: 'pay-off-home-faster', t: 'How can I pay off my home loan sooner?', d: 'Small extra payments do a lot.', find: 'pay off mortgage early extra repayments fortnightly lump sum save interest years',
        short: `Pay a little extra from the start. On ${m(600000)} at 6% over 30 years, ${m(300)} more each month can save well over ${m(100000)} in interest and finish the loan years earlier.`,
        fig: x.bars([['No extra', mort(6, 30).rows['Total interest'], m(mort(6, 30).rows['Total interest'])], ['25 years', mort(6, 25).rows['Total interest'], m(mort(6, 25).rows['Total interest'])], ['20 years', mort(6, 20).rows['Total interest'], m(mort(6, 20).rows['Total interest'])]], `Total interest on ${m(600000)}, by length of the loan`),
        body: [
          ['Easy ways', ['Pay half every two weeks. You make one extra month a year.', 'Keep the old payment when rates fall.', 'Put tax refunds into the loan or offset.']],
          ['Loan or super?', 'Extra super can grow more, but you cannot touch it until about 60. Many people do some of both.'],
        ],
        avoid: ['Paying extra while you still have card debt.', 'Leaving yourself with no cash. Use an offset.'],
        tools: ['mortgage'], next: ['offset-or-redraw', 'grow-my-super', 'refinance-home-loan'], src: [['Moneysmart: Pay off your mortgage faster', M + 'home-loans/pay-off-your-mortgage-faster']],
      },
      {
        id: 'cannot-pay-home-loan', t: 'I cannot pay my home loan', d: 'Call before you miss a payment.', find: 'mortgage stress hardship cannot pay home loan default notice repossession bank sell house pause',
        short: 'Call the bank’s hardship team today and say: “I am in financial hardship.” They must answer, normally within 21 days. They can lower or stop payments for a time. If they say no, AFCA can step in for free.',
        fig: x.flow([['Call', 'The hardship team'], ['21 days', 'They must answer'], ['AFCA', 'Free, stops court action'], ['Last choice', 'Sell by yourself, not the bank']], 'What to do'),
        body: [
          ['If a default notice comes', 'You usually have 30 days to catch up before the bank can go to court. Get free help on 1800 007 007 on the same day.'],
          ['More help', 'Queensland and the ACT have help for some people who lost a job. Your super may allow you to take money out, but ask a free counsellor first.'],
          ['If you must sell', 'You normally get a better price than the bank would. Ask the bank for time to do it.'],
        ],
        avoid: ['Taking a loan from a private lender to catch up.', '“We buy your house fast” offers and strangers who help you with super.'],
        tools: ['mortgage', 'budget'], next: ['hardship-request', 'free-debt-help', 'early-super'], src: [['Moneysmart: Problems paying your mortgage', M + 'home-loans/problems-paying-your-mortgage'], ['AFCA', 'https://www.afca.org.au/']],
      },
      {
        id: 'guarantor-loan', t: 'Should parents guarantee a home loan?', d: 'They put their own home at risk.', find: 'guarantor home loan parents risk family guarantee release bank of mum and dad gift deposit',
        short: 'A parent can use a part of their home so that you do not need 20%. If you cannot pay, the bank can ask the parent, and in the end sell the parent’s home. Limit it to a fixed amount.',
        fig: x.vs('Good for the child', ['Buy sooner', 'No LMI'], 'Risk for the parent', ['They may have to pay', 'Harder to borrow or move', 'Can take years to end']),
        body: [
          ['Make it safer', ['A guarantee for a part only, for example 20%.', 'A separate lawyer for the parents.', 'A date to look at it again and end it.']],
          ['A gift or a loan from family?', 'Write down which it is. Banks ask for a letter, and it matters if a couple later separates.'],
        ],
        avoid: ['Saying yes because it is hard to say no.', 'Doing it close to retirement.'],
        tools: ['affordability', 'mortgage'], next: ['deposit-needed', 'family-loans', 'five-percent-deposit'], src: [['Moneysmart: Going guarantor on a loan', M + 'loans/going-guarantor-on-a-loan']],
      },
      {
        id: 'auction-or-offer', t: 'How do auctions and offers work?', d: 'At an auction, you cannot change your mind.', find: 'auction rules cooling off period private treaty offer reserve price bidding tips deposit 10% on the day',
        short: 'If you win at an auction, you sign and pay the deposit that day, and there is no cooling-off time. Do all checks before. With a normal sale, most states give you a few days to change your mind.',
        fig: x.vs('Auction', ['No way back', 'Checks before the day', 'Deposit on the day'], 'Normal sale', ['Often a few days to leave, for a fee', '“Subject to finance” is possible', 'You can talk about the price']),
        body: [
          ['Before you bid', ['A lawyer read the contract.', 'Building and pest check done.', 'Your loan is ready.', 'Your highest price is on paper.']],
          ['The price guide', 'It is often low. Look at what similar homes nearby really sold for.'],
        ],
        avoid: ['Going above your number by “only one more bid”.', 'Paying a deposit into an account from an email. Call the agent to check it. See fake bank details.'],
        tools: ['affordability', 'stamp-duty'], next: ['buying-costs', 'get-ready-home-loan', 'invoice-scam'], src: [['Moneysmart: Buying a house', M + 'home-loans/buying-a-house']],
      },
      {
        id: 'strata-fees', t: 'What are strata fees?', d: 'You share the cost of the building.', find: 'strata levies body corporate fees apartment sinking fund special levy defects report what to check',
        short: 'In a flat or townhouse, all owners pay for the building, the lift, insurance and repairs. The fee can be some hundred dollars or some thousand each quarter. If money is short, there can be a large extra bill.',
        fig: x.flow([['Read', 'The last two years of minutes'], ['Money', 'Is there enough in the fund?'], ['Look for', 'Defects, court cases'], ['Add', 'The fee to your budget']], 'Before you buy a flat'),
        body: [
          ['Cannot pay?', 'Ask for a payment plan in writing. Interest and legal costs grow fast.'],
          ['You can have a say', 'Go to the yearly meeting, or join the committee. Ask for new quotes on insurance and the manager.'],
        ],
        avoid: ['Thinking that a very low fee is good. It may mean that nobody saves for repairs.', 'Buying off the plan without knowing who the builder is.'],
        tools: ['budget'], next: ['buying-costs', 'how-much-home', 'council-and-water'], src: [['NSW Government: Strata', 'https://www.nsw.gov.au/housing-and-construction/strata']],
      },
    ],
  };
};
