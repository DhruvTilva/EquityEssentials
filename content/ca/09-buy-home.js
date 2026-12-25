module.exports = (x) => {
  const m = x.inr, U = x.P, F = 'https://www.canada.ca/en/financial-consumer-agency/services/mortgages/', lo = U.down.low, a = (i) => x.run('affordability', { income: i, debts: 400, down: 60000, rate: 4.5, years: 25, home: 450 }).main, mo = (n) => x.run('mortgage', { price: 500000, down: 100000, r: 4.5, n, fixed: 5, half: 'yes', x: 0 });
  const lt = (place, first) => x.run('land-transfer-tax', { price: 600000, place, first, fresh: 'no' }).main;
  return {
    id: 'home', name: 'Buying a home and mortgages', text: 'From the first saving to the renewal letter.',
    topics: [
      {
        id: 'rent-or-buy-home', t: 'Is it better to rent or buy?', d: 'Buying is not always the winner.', find: 'rent vs buy canada toronto vancouver should i buy house now worth it five years',
        short: 'Buying usually makes sense if you will stay five years or more and can pay the costs without stress. If you may move soon, renting and investing the difference is often better.',
        fig: x.vs('Buying', ['You build ownership', 'You pay repairs and tax', 'Moving is costly'], 'Renting', ['You can leave easily', 'No repair bills', 'Rent can rise']),
        body: [
          ['Costs that people forget', 'Property tax, insurance, repairs of about 1% of the price a year, condo fees, legal fees, and tax when you buy.'],
          ['Do the sum', 'Our [[rent-or-buy|rent or buy calculator]] compares both with your own numbers.'],
        ],
        avoid: ['Buying because everyone else does.', 'Thinking that rent is “wasted”. Interest, tax and repairs do not come back either.'],
        tools: ['rent-or-buy', 'affordability'], next: ['how-much-home', 'save-down-payment', 'closing-costs'],
      },
      {
        id: 'how-much-home', t: 'How much house can I afford?', d: 'The bank’s limit is not your limit.', find: 'how much mortgage can i get income 100000 stress test 39% 44% gds tds approval affordability',
        short: `Banks test if you could still pay at a higher rate: your rate plus ${U.stress.add} points, or ${U.stress.floor}% if that is higher. That is the stress test. Many families can borrow about four times their income, or less.`,
        fig: x.bars([[m(80000), a(80000), m(a(80000))], [m(110000), a(110000), m(a(110000))], [m(150000), a(150000), m(a(150000))]], `Highest price by family income, with ${m(60000)} down and ${m(400)} of other debts`),
        body: [
          ['What do they count?', 'Your home costs should be under about {{ca-ratio-home}} of your income, and all debts together under {{ca-ratio-all}}.'],
          ['Test it yourself', 'For three months, live as if you already paid the mortgage. Save the difference. If it hurts, choose a cheaper home.'],
        ],
        avoid: ['Buying a car just before you apply.', 'Using the whole amount that they offer.'],
        tools: ['affordability', 'mortgage'], next: ['save-down-payment', 'get-a-mortgage', 'fixed-or-variable'], src: [['FCAC: Preparing for a mortgage', F + 'preparing-mortgage.html']],
      },
      {
        id: 'save-down-payment', t: 'How much down payment do I need?', d: 'From {{ca.down.first}}, but more costs less.', find: 'minimum down payment canada 5% 10% 20% first home cmhc insurance 1.5 million gift from parents',
        short: `At least {{ca.down.first}} of the first ${m(lo)}, and {{ca.down.next}} of the part above it. Homes of ${m(U.down.high)} or more need {{ca.down.full}}. If you put in less than {{ca.down.full}}, you also pay for mortgage insurance.`,
        fig: x.bars([[m(400000), 20000, m(20000)], [m(600000), 35000, m(35000)], [m(900000), 65000, m(65000)]], 'The least you need, by price of the home'),
        body: [
          ['Best place to save', ['First the [[/first-home-account|FHSA]].', 'Then the [[/rrsp-home-buyers-plan|RRSP plan for a first home]].', 'Then your TFSA.']],
          ['Money from family', 'It is allowed. The bank wants a letter that says it is a gift and not a loan.'],
          ['What is mortgage insurance?', 'It protects the bank, not you. It is added to your loan, often 3% to 4% of it.'],
        ],
        avoid: ['Putting money you need in two years into shares.', 'Using every dollar. You also need closing costs.'],
        tools: ['goal', 'fhsa', 'affordability'], next: ['first-home-account', 'closing-costs', 'first-time-buyer-help'], src: [['FCAC: Down payment', F + 'down-payment.html']],
      },
      {
        id: 'rrsp-home-buyers-plan', t: 'Can I use my RRSP to buy a first home?', d: 'Yes. You borrow from yourself.', find: 'home buyers plan hbp rrsp withdraw 60000 repay 15 years two years fhsa together 90 days',
        short: 'Yes. Each first-time buyer can take out up to {{ca-hbp}} from an RRSP without tax. You put it back over 15 years. A couple can each do it, and you can use an FHSA too.',
        fig: x.flow([['Money sits 90 days', 'In your RRSP'], ['Form T1036', 'You take it out'], ['Buy the home', 'By October 1 next year'], ['Pay it back', 'Over 15 years']], 'How it works'),
        body: [
          ['If I miss a payment?', 'That part is added to your income for the year, and you pay tax on it. There is no fine.'],
          ['FHSA or this plan?', 'Use the FHSA first, because you never have to pay it back.'],
        ],
        avoid: ['Taking it out before 90 days have passed.', 'Forgetting to mark the repayment on your tax return.'],
        tools: ['rrsp', 'fhsa'], next: ['first-home-account', 'save-down-payment', 'what-is-rrsp'], src: [['CRA: Home Buyers’ Plan', 'https://www.canada.ca/en/revenue-agency/services/tax/individuals/topics/rrsps-related-plans/what-home-buyers-plan.html']],
      },
      {
        id: 'first-time-buyer-help', t: 'What help is there for first-time buyers?', d: 'Tax back, and special accounts.', find: 'first time home buyer incentive canada gst rebate new home 50000 land transfer rebate tax credit 10000 programs',
        short: 'Five things can help: the FHSA, the RRSP plan, a tax credit when you buy, a lower land transfer tax in some places, and the federal GST back on many new homes, up to {{ca-gst-home}}.',
        fig: x.scale([['Before', 'FHSA and RRSP plan', 'Save tax'], ['When you buy', 'Land transfer rebate', 'Some provinces'], ['New home', 'GST rebate', 'Up to {{ca-gst-home}}'], ['After', 'Home buyers’ tax credit', 'On your return']], 'When you get it'),
        body: [
          ['The GST rebate', 'It is for a newly built home, up to ${{ca-new-home-full}} million, and gets smaller up to ${{ca-new-home-end}} million. The agreement with the builder must be from March 20, 2025 or later. A used home normally has no GST.'],
          ['The tax credit', 'You claim a {{ca-buyer-amount}} “home buyers’ amount” on your return, worth up to about $1,400.'],
          ['What counts as “first-time”?', 'Each program has its own rule. Often it means no home of your own in this year and the last four.'],
        ],
        avoid: ['Forgetting the credit. Many people miss it.', 'Old lists on the internet. Some programs have ended.'],
        tools: ['fhsa', 'land-transfer-tax'], next: ['closing-costs', 'first-home-account', 'rrsp-home-buyers-plan'], src: [['CRA: Buying a home', 'https://www.canada.ca/en/revenue-agency/services/tax/individuals/topics/about-your-tax-return/tax-return/completing-a-tax-return/deductions-credits-expenses/line-31270-home-buyers-amount.html']],
      },
      {
        id: 'closing-costs', t: 'What are closing costs, and how much are they?', d: 'Money you need on top of the down payment.', find: 'closing costs canada 1.5% 4% lawyer fee land transfer tax toronto home inspection title insurance',
        short: 'Plan for about 1.5% to 4% of the price. The largest part is often land transfer tax. Then come the lawyer or notary, the inspection, insurance and moving.',
        fig: x.bars([['Toronto', lt('toronto', 'no'), m(lt('toronto', 'no'))], ['Rest of Ontario', lt('on', 'no'), m(lt('on', 'no'))], ['BC', lt('bc', 'no'), m(lt('bc', 'no'))]], `Land transfer tax on ${m(600000)}, if it is not your first home`),
        body: [
          ['First home?', `You may pay much less. In Ontario, the discount is up to ${m(U.first.on)}, and Toronto adds up to ${m(U.first.toronto)}.`],
          ['Is it the same everywhere?', 'No. Alberta and Saskatchewan have only small registration fees.'],
        ],
        avoid: ['Skipping the inspection to win.', 'Paying the lawyer by e-Transfer to a new address from an email. Call first.'],
        tools: ['land-transfer-tax', 'affordability'], next: ['first-time-buyer-help', 'save-down-payment', 'get-a-mortgage'],
      },
      {
        id: 'get-a-mortgage', t: 'How do I get a mortgage?', d: 'Get the paper before you look at homes.', find: 'mortgage pre approval documents broker or bank first time process rate hold 120 days steps',
        short: 'Ask your bank and a mortgage broker, and compare. A pre-approval tells you a price range and holds a rate, often for 90 to 120 days. The final yes comes only for a specific home.',
        fig: x.flow([['Papers', 'Pay, T4, debts, savings'], ['Pre-approval', 'Bank and broker'], ['Offer', 'With a financing condition'], ['Final yes', 'Then the lawyer']], 'The steps'),
        body: [
          ['Broker or bank?', 'A broker looks at many lenders and is usually paid by the lender. A bank only offers its own. Ask both.'],
          ['Ask these questions', ['What does it cost to leave early?', 'How much extra can I pay each year?', 'Can I take the mortgage to a new home?']],
        ],
        avoid: ['Changing jobs or taking new loans before the closing day.', 'An offer without conditions if you are not sure of the money.'],
        tools: ['mortgage', 'affordability'], next: ['fixed-or-variable', 'amortization', 'closing-costs'], src: [['FCAC: Getting a mortgage', F + 'preapproval-qualify-mortgage.html']],
      },
      {
        id: 'fixed-or-variable', t: 'Fixed or variable mortgage?', d: 'Calm, or a bet on rates.', find: 'fixed vs variable rate mortgage canada 2027 bank of canada prime penalty three year five year which',
        short: 'With a fixed rate, the payment stays the same until the term ends. A variable rate moves with the bank’s prime rate. Choose fixed if a higher payment would hurt you.',
        fig: x.vs('Fixed', ['You know the payment', 'Leaving early can cost a lot'], 'Variable', ['Can go up or down', 'Leaving usually costs 3 months of interest']),
        body: [
          ['Which one is cheaper?', 'Nobody knows in advance. Ask what a rise of one point would do to your payment, and then decide.'],
          ['How long should the term be?', 'Three and five years are common. If you may sell soon, choose shorter or variable.'],
        ],
        avoid: ['Choosing by a guess in the news.', 'Not asking about the penalty.'],
        tools: ['mortgage'], next: ['mortgage-penalty', 'mortgage-renewal', 'get-a-mortgage'], src: [['FCAC: Interest rates', F + 'choose-mortgage.html']],
      },
      {
        id: 'amortization', t: 'Should I take 25 or 30 years?', d: 'Term and amortization are not the same.', find: 'amortization vs term 25 or 30 year mortgage first time buyers difference total interest biweekly accelerated',
        short: 'Amortization is how long until the whole loan is paid. The term is how long your present deal lasts, often five years. A longer amortization has lower payments, but you pay much more interest.',
        fig: x.bars([['25 years', mo(25).rows['Total interest'], m(mo(25).rows['Total interest'])], ['30 years', mo(30).rows['Total interest'], m(mo(30).rows['Total interest'])]], `Total interest on ${m(400000)} at 4.5%`),
        body: [
          ['The monthly payment', `It is about ${m(mo(25).main)} with 25 years and ${m(mo(30).main)} with 30.`],
          ['Who can get 30 years with less than {{ca.down.full}} down?', 'First-time buyers, and buyers of a new home.'],
          ['A small trick', 'Pay every two weeks with the “accelerated” option. It is like one extra month each year.'],
        ],
        avoid: ['Looking only at the monthly payment.', 'Making it longer at every renewal.'],
        tools: ['mortgage', 'loan'], next: ['pay-mortgage-faster', 'fixed-or-variable', 'how-much-home'],
      },
      {
        id: 'mortgage-renewal', t: 'My mortgage is up for renewal. What should I do?', d: 'Do not just sign the letter.', find: 'mortgage renewal higher payment 2027 switch lender stress test renewal shock negotiate broker 120 days',
        short: 'Start four months before. Ask two other lenders, and take the best offer to your bank. If you only move the same loan to a new lender, most do not have to do the stress test again.',
        fig: x.flow([['4 months before', 'Ask others for a rate'], ['Call your bank', 'Show the better offer'], ['Choose', 'Stay or move'], ['Before the date', 'Sign']], 'Your plan'),
        body: [
          ['The payment is too high?', ['Ask to make the amortization longer.', 'Pay a lump sum on the renewal day. There is no penalty.', 'Look at a shorter term or variable rate.']],
          ['What does moving cost?', 'Often a few hundred dollars. The new lender may pay it.'],
        ],
        avoid: ['Signing the first letter. It is often not their best rate.', 'Missing the date. You may be moved to an expensive open mortgage.'],
        tools: ['switch-loan', 'mortgage', 'budget'], next: ['fixed-or-variable', 'job-lost-mortgage', 'pay-mortgage-faster'], src: [['FCAC: Renewing your mortgage', F + 'renew-mortgage.html']],
      },
      {
        id: 'mortgage-penalty', t: 'What does it cost to break my mortgage?', d: 'From a few thousand to very much.', find: 'mortgage prepayment penalty ird three months interest calculator break early sell house porting',
        short: 'With a variable rate, it is usually three months of interest. With a fixed rate, it is that or the “interest rate differential”, whichever is higher. That second one can be more than ' + m(10000) + '.',
        fig: x.vs('Variable', ['About 3 months of interest', m(400000) + ' at 4.5%: about ' + m(4500)], 'Fixed', ['The higher of two sums', 'Can be several times more']),
        body: [
          ['Ways to pay less', ['Use your yearly extra payment first.', 'Take the mortgage to the new home (“porting”).', 'Wait until the renewal date.']],
          ['Ask for it in writing', 'Banks must tell you how they work it out. Most have a calculator on their website.'],
        ],
        avoid: ['Breaking it for a slightly lower rate without doing the sum.', 'Forgetting that you may have to give back a cash-back bonus.'],
        tools: ['switch-loan', 'mortgage', 'percentage'], next: ['mortgage-renewal', 'pay-mortgage-faster', 'fixed-or-variable'], src: [['FCAC: Prepayment penalties', F + 'reduce-prepayment-penalties.html']],
      },
      {
        id: 'pay-mortgage-faster', t: 'Is it worth paying my mortgage faster?', d: 'Small extras, large savings.', find: 'pay off mortgage early lump sum prepayment privilege 10% 15% 20% extra payment or invest tfsa',
        short: 'Often yes, after costly debts are gone and you have emergency savings. Most mortgages let you pay 10% to 20% extra each year without a penalty.',
        fig: x.bars([['Usual payment', mo(25).rows['Total interest'], m(mo(25).rows['Total interest'])], [m(200) + ' more a month', x.run('mortgage', { price: 500000, down: 100000, r: 4.5, n: 25, fixed: 5, half: 'yes', x: 200 }).rows['Total interest'], m(x.run('mortgage', { price: 500000, down: 100000, r: 4.5, n: 25, fixed: 5, half: 'yes', x: 200 }).rows['Total interest'])]], `Total interest on ${m(400000)} at 4.5% over 25 years`),
        body: [
          ['Or invest?', 'If your mortgage costs 4.5%, paying it is like a safe 4.5% return after tax. An RRSP match, or a TFSA for the long term, may do better but is not certain.'],
        ],
        avoid: ['Paying more than your yearly limit.', 'Leaving yourself with no cash. You cannot easily get it back.'],
        tools: ['mortgage', 'loan'], next: ['mortgage-penalty', 'amortization', 'which-goal-first'],
      },
      {
        id: 'job-lost-mortgage', t: 'I cannot pay my mortgage. What should I do?', d: 'Call before you miss one.', find: 'mortgage arrears missed payment power of sale foreclosure deferral hardship bank help canada charter',
        short: 'Call your lender now. Banks are expected to help people in serious trouble: a longer amortization, a pause, or no late fees. The sooner you call, the more they can do.',
        fig: x.flow([['Call', 'Before the payment date'], ['Show your budget', 'What can you pay?'], ['Get a plan', 'In writing'], ['Still too much?', 'Sell it yourself']], 'In this order'),
        body: [
          ['What to ask', ['Can I make the amortization longer?', 'Can I use extra payments from past years?', 'Will you drop the fees and the interest on interest?']],
          ['You get legal papers?', 'See a lawyer or legal clinic the same week. In Ontario, a “power of sale” can go quickly.'],
        ],
        avoid: ['Private lenders at 12% that “save” your home.', 'Signing your home over to someone who promises to help.'],
        tools: ['budget', 'mortgage'], next: ['help-with-debt', 'ei-regular', 'mortgage-renewal'], src: [['FCAC: Help with your mortgage', 'https://www.canada.ca/en/financial-consumer-agency/services/mortgages.html']],
      },
      {
        id: 'heloc-explained', t: 'What is a HELOC, and is it risky?', d: 'A credit card with your house behind it.', find: 'home equity line of credit heloc 65% interest only rate prime renovation debt risk reverse mortgage',
        short: 'It is a line of credit against your home. The rate is much lower than a card, and you can pay only the interest. That is the danger: many people never pay it down, and the home is the guarantee.',
        fig: x.vs('Can be fine', ['Repairs with a plan', 'A bridge for a short time'], 'Risky', ['Holidays and daily costs', 'Buying investments', 'Paying only interest']),
        body: [
          ['How much?', 'Up to {{ca-heloc}} of the value of your home. Together with the mortgage, up to {{ca-heloc-all}}.'],
          ['The rate can move', 'It follows prime. If prime goes up, your payment goes up the next month.'],
        ],
        avoid: ['Using it because it is there.', 'Signing up for one with your mortgage without wanting it.'],
        tools: ['loan', 'mortgage'], next: ['debt-consolidation', 'which-goal-first', 'mortgage-renewal'], src: [['FCAC: Home equity line of credit', F + 'home-equity-line-credit.html']],
      },
      {
        id: 'condo-fees', t: 'What should I check before I buy a condo?', d: 'The fee and the reserve fund.', find: 'condo fees status certificate strata documents reserve fund special assessment form b buying apartment',
        short: 'Read the condo papers before you are bound: the fees, the savings for repairs, and any court cases. A low fee is not always good. It can mean a large bill later.',
        fig: x.flow([['Ask for papers', 'Status certificate or strata forms'], ['Reserve fund', 'Enough for the roof?'], ['Rules', 'Pets, rentals, parking'], ['Lawyer', 'Reads it']], 'Before you say yes'),
        body: [
          ['What is a special assessment?', 'A large extra bill for all owners, when the savings are not enough. It can be thousands of dollars.'],
          ['Your insurance', 'The building’s policy does not cover your things or its deductible. You need your own.'],
        ],
        avoid: ['An offer with no time to read the papers.', 'Forgetting the fee when you work out what you can afford.'],
        tools: ['affordability', 'mortgage'], next: ['how-much-home', 'home-insurance', 'closing-costs'],
      },
    ],
  };
};
