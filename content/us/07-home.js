module.exports = (x) => {
  const m = x.inr, g = (o) => x.run('mortgage', { price: 350000, down: 35000, r: 6.5, n: 30, tax: 1.1, ins: 1800, pmi: 0.6, hoa: 0, x: 0, ...o }), a = g({}), short = g({ n: 15, pmi: 0.6 }), li = 'Loan and interest', ti = 'Total interest', af = x.run('affordability', { income: 90000, debts: 400, down: 30000, rate: 6.5, years: 30, extra: 1.5 });
  return {
    id: 'home', name: 'Buying and owning a home', text: 'From first savings to closing day, and the years after.',
    topics: [
      {
        id: 'ready-to-buy-a-home', t: 'How much house can I afford?', d: 'The bank’s answer is the most you can borrow, not what you should.', find: 'afford house income mortgage 28 36 rule first time home buyer ready rent or buy',
        short: `A common guide is to keep housing under 28% of your pay before tax, and all debts under 36%. With ${m(90000)} a year, ${m(400)} of other monthly debts and ${m(30000)} down, that is about a ${m(Math.round(af.main / 1000) * 1000)} home at 6.5%.`,
        fig: x.split([['Housing', 28], ['Other debts', 8], ['Everything else', 64]], 'The 28/36 guide, as a share of pay before tax'),
        body: [
          ['Are you ready?', ['You plan to stay at least five years.', 'You will still have an emergency fund after closing.', 'Your job is steady.', 'You have looked at the full monthly cost, not only the loan.']],
          ['Costs renters forget', 'Property tax, insurance, repairs and perhaps HOA fees. Plan about 1% of the home’s price each year for repairs.'],
          ['Is renting a waste?', 'No. In expensive cities or for short stays, renting and investing the difference can leave you with more. The [[rent-or-buy|rent or buy calculator]] shows when buying wins.'],
        ],
        avoid: ['Using every dollar for the down payment.', 'Buying with “I will refinance later” as your plan.', 'Rushing because prices might rise.'],
        tools: ['affordability', 'rent-or-buy', 'mortgage'], next: ['down-payment', 'mortgage-preapproval', 'closing-costs'], src: [['CFPB: Buying a house', 'https://www.consumerfinance.gov/owning-a-home/']],
      },
      {
        id: 'down-payment', t: 'Do I need 20% down to buy a home?', d: 'No. Many people start with 3% to 5%, and some with nothing.', find: 'down payment assistance first time buyer grant 3% 3.5% fha gift money how much',
        short: 'No. Some normal loans start at 3% down, FHA loans at {{us-fha-down}}, and VA and USDA loans can need nothing. With less than 20%, you usually pay for mortgage insurance as well.',
        fig: x.bars([['VA or USDA', 0, '$0'], ['Conventional, 3%', 10500, m(10500)], ['FHA, {{us-fha-down}}', 12250, m(12250)], ['20%', 70000, m(70000)]], `Lowest down payment on a ${m(350000)} home`),
        body: [
          ['Get help with it', ['Search “[your state] housing finance agency”. Most have grants or low-cost loans.', 'A gift from family is allowed, with a signed letter.', 'Ask your employer and your credit union.']],
          ['More or less down?', 'More down means a smaller payment and less interest. But an empty savings account is a bigger danger than mortgage insurance.'],
        ],
        avoid: ['Moving large sums between accounts just before you apply. Lenders ask where each one came from.', 'Keeping a down payment for next year in shares.'],
        tools: ['goal', 'mortgage', 'affordability'], next: ['mortgage-types', 'mortgage-insurance', 'closing-costs'], src: [['HUD: Local home buying programs', 'https://www.hud.gov/helping-americans/buying-a-home']],
      },
      {
        id: 'mortgage-types', t: 'FHA, VA or conventional: which mortgage fits me?', d: 'Four loans, and who each one is for.', find: 'fha loan va loan usda conventional fixed adjustable arm 15 year 30 year difference 580 credit score',
        short: 'Served in the military? Start with VA. Rural area and modest income? Try USDA. Score under about 680? Compare FHA. Good credit? A conventional loan is often the cheapest.',
        fig: x.bars([['30 years', a.rows[ti], m(a.rows[ti])], ['15 years', short.rows[ti], m(short.rows[ti])]], `Total interest on ${m(a.rows['You borrow'])} at 6.5%`),
        body: [
          ['Each loan in a line', ['<b>FHA:</b> {{us-fha-down}} down with a score of 580 or more, or 10% down from 500. Mortgage insurance often stays for the whole loan.', '<b>VA:</b> no down payment and no monthly mortgage insurance, but there is usually a one-time fee.', '<b>USDA:</b> no down payment, in rural areas and under an income limit.', '<b>Conventional:</b> from 3% down. Mortgage insurance can be removed later.']],
          ['15 or 30 years?', `For this loan, the payment is ${m(a.rows[li])} a month over 30 years, or ${m(short.rows[li])} over 15. You can take 30 years and pay extra when you are able.`],
          ['Fixed or adjustable?', 'A fixed rate never changes. An adjustable one starts lower and can rise later. Choose it only if you are sure to sell or refinance before that.'],
        ],
        avoid: ['Taking an adjustable rate because it is the only one you can afford.', 'Asking just one lender about one type of loan.'],
        tools: ['mortgage', 'affordability'], next: ['mortgage-preapproval', 'mortgage-insurance', 'down-payment'], src: [['CFPB: Loan options', 'https://www.consumerfinance.gov/owning-a-home/loan-options/']],
      },
      {
        id: 'mortgage-preapproval', t: 'How do I get the best mortgage rate?', d: 'Compare at least three lenders in the same two weeks.', find: 'preapproval prequalified points shop lenders loan estimate credit check compare rate broker',
        short: 'Ask three or more lenders for a Loan Estimate, on the same day if you can. Credit checks for a mortgage within a short time, about 14 days or more, normally count as one, so comparing does not hurt your score.',
        fig: x.bars([['At 7%', g({ r: 7 }).rows[li], `${m(g({ r: 7 }).rows[li])} a month`], ['At 6.5%', a.rows[li], `${m(a.rows[li])} a month`]], `Half a point on ${m(a.rows['You borrow'])} saves ${m(g({ r: 7 }).rows[ti] - a.rows[ti])} over 30 years`),
        body: [
          ['What to compare', ['The rate and the APR.', 'The lender’s own fees, in section A.', 'Points. One point costs 1% of the loan and lowers the rate a little.', 'How long the rate is locked.']],
          ['Papers you need', ['Two years of W-2s or tax returns.', 'Your last 30 days of pay stubs.', 'Two months of bank statements.', 'ID.']],
          ['Then ask them to beat it', 'Show each lender the best offer you have. It often works.'],
        ],
        avoid: ['Buying a car or opening a card before closing.', 'Confusing prequalified with preapproved. Sellers want the second.', 'Paying points if you may move within a few years.'],
        tools: ['mortgage', 'refinance'], next: ['closing-costs', 'home-inspection', 'raise-credit-score'], src: [['CFPB: Loan Estimate', 'https://www.consumerfinance.gov/owning-a-home/loan-estimate/']],
      },
      {
        id: 'closing-costs', t: 'What are closing costs, and who pays them?', d: 'Plan for about 2% to 5% of the price, on top of the down payment.', find: 'closing costs title insurance escrow appraisal seller concessions realtor commission buyer agent agreement cash to close',
        short: 'They are the fees to finish the purchase: lender, appraisal, title, taxes and prepaid insurance. Buyers often pay about 2% to 5% of the price. You can ask the seller to cover some of it.',
        fig: x.bars([['Down payment, 10%', 35000, m(35000)], ['Closing costs, 3%', 10500, m(10500)]], `Cash you need for a ${m(350000)} home (example)`),
        body: [
          ['Lower the bill', ['Choose your own title company, where allowed.', 'Ask the seller for help, more likely when the home has been listed for long.', 'Ask what each fee is for. Some can be removed.']],
          ['Your agent’s fee', 'You now sign an agreement with your agent before you tour homes together. It must say what the agent is paid. The fee can be negotiated, and the seller may still offer to pay it.'],
          ['Three days before closing', 'You get the Closing Disclosure. Compare it line by line with your Loan Estimate, and ask about every change.'],
        ],
        avoid: ['Sending the money after an email with “new bank details”. Call the title company on a number you already know.', 'Skipping owner’s title insurance without understanding it.'],
        tools: ['mortgage', 'affordability'], next: ['down-payment', 'home-inspection', 'mortgage-payment-up'], src: [['CFPB: Closing Disclosure', 'https://www.consumerfinance.gov/owning-a-home/closing-disclosure/']],
      },
      {
        id: 'home-inspection', t: 'Should I skip the home inspection?', d: 'A few hundred dollars that can save you thousands.', find: 'inspection waive contingency appraisal low offer roof foundation repair negotiate',
        short: 'No. An inspection usually costs a few hundred dollars and can find a bad roof, wiring or foundation. If the market is hot, do one before your offer or keep it short, but do not go without.',
        fig: x.flow([['Hire your own inspector', 'Not one the seller picks'], ['Go along', 'Ask questions, take photos'], ['Get repair prices', 'For the big items'], ['Decide', 'Ask, accept or walk away']], 'How to use it'),
        body: [
          ['Worth a separate check', ['Sewer pipe, for older homes.', 'Radon and mold.', 'Pests, in warm states.', 'Flood risk. Normal insurance does not cover floods.']],
          ['The bank’s appraisal is not an inspection', 'It only checks the value. If it comes in low, you can ask for a lower price, pay the difference or leave, if your contract allows it.'],
        ],
        avoid: ['Arguing over small things such as a loose handle, and missing the roof.', 'Learning the insurance price after you sign. Get a quote first.'],
        tools: ['mortgage'], next: ['closing-costs', 'home-insurance', 'ready-to-buy-a-home'],
      },
      {
        id: 'mortgage-insurance', t: 'How do I get rid of PMI?', d: 'Ask at {{us-pmi-ask}}. Do not wait for it to stop by itself.', find: 'private mortgage insurance remove pmi 20% equity fha mip cancel request',
        short: 'On a conventional loan, ask in writing when you owe {{us-pmi-ask}} of the home’s original price. It should end by itself at {{us-pmi-end}}. If your home has gained value, a new appraisal may let you stop sooner.',
        fig: x.scale([['Above {{us-pmi-ask}}', 'You pay PMI', `About ${m((a.rows['You borrow'] * 0.006) / 12)} a month in our example`], ['At {{us-pmi-ask}}', 'Ask to cancel', 'In writing, with on-time payments'], ['At {{us-pmi-end}}', 'It must end', 'If your payments are up to date']], 'How much of the original price you still owe'),
        body: [
          ['Get there faster', 'Extra payments go straight to the loan. Even $100 a month can end PMI a year or more earlier.'],
          ['FHA loans are different', 'With less than 10% down, the insurance normally lasts for the whole loan. The way out is to refinance into a conventional loan, when the rate makes sense.'],
        ],
        avoid: ['Paying for an appraisal before you ask the lender which one it accepts.', 'Confusing PMI with home insurance. PMI protects the lender, not you.'],
        tools: ['mortgage', 'refinance'], next: ['refinance-or-not', 'mortgage-types', 'home-insurance'], src: [['CFPB: Remove PMI', 'https://www.consumerfinance.gov/ask-cfpb/when-can-i-remove-private-mortgage-insurance-pmi-from-my-loan-en-202/']],
      },
      {
        id: 'mortgage-payment-up', t: 'Why did my mortgage payment go up?', d: 'With a fixed rate, it is almost always tax or insurance.', find: 'escrow shortage analysis property tax increase insurance fixed rate payment changed',
        short: 'Most payments include property tax and insurance, held in an escrow account. When those bills rise, so does your payment, even on a fixed rate. Your lender must send you a yearly statement that shows why.',
        fig: x.bars([[li, a.rows[li], m(a.rows[li])], ['Property tax', a.rows['Property tax'], m(a.rows['Property tax'])], ['Home insurance', a.rows['Home insurance'], m(a.rows['Home insurance'])]], 'Only the first part stays the same'),
        body: [
          ['What you can do', ['Check the statement against your real tax and insurance bills.', 'Pay the shortage at once, if you can, so the monthly rise is smaller.', 'Get new insurance quotes.', 'Check that you have the homestead exemption, if your state has one.']],
          ['Is the home valued too high?', 'You can appeal your property tax value. Look up what similar homes nearby are valued at, and send it before the deadline on the notice. It is free or cheap.'],
        ],
        avoid: ['Stopping your automatic payment without telling the lender.', 'Paying a company a share of your savings for a simple appeal.'],
        tools: ['mortgage', 'budget'], next: ['home-insurance', 'cannot-pay-mortgage', 'refinance-or-not'],
      },
      {
        id: 'refinance-or-not', t: 'When does refinancing make sense?', d: 'Find the month when you earn the cost back.', find: 'refinance mortgage lower rate break even cash out closing costs worth it',
        short: 'When the monthly saving pays back the closing costs well before you plan to move. Divide the cost by the saving. $6,000 in costs and $200 saved each month takes 30 months.',
        fig: x.scale([['Today', '−$6,000', 'You pay the closing costs'], ['Month 30', '$0', 'You are even'], ['Month 60', '+$6,000', 'Now you are really saving']], 'Saving $200 a month'),
        body: [
          ['Do not start again from 30 years', 'If you have 24 years left, a new 30-year loan can cost more in total, even at a lower rate. Ask for a shorter loan, or keep paying the old amount.'],
          ['“No closing costs”?', 'The cost is usually added to the loan or hidden in a higher rate. That can still be fine if you will move soon.'],
          ['Taking cash out', 'You borrow more against your home. Use it for repairs that add value, not for a vacation or shopping.'],
        ],
        avoid: ['Refinancing because of a letter that looks official.', 'Looking only at the new payment.'],
        tools: ['refinance', 'mortgage'], next: ['home-equity', 'mortgage-preapproval', 'mortgage-insurance'],
      },
      {
        id: 'home-equity', t: 'Home equity loan or HELOC?', d: 'Both use your house as the guarantee.', find: 'heloc home equity line of credit second mortgage borrow against house renovation',
        short: 'A home equity loan gives one sum at a fixed rate. A HELOC works like a card with a changing rate. Choose the loan for one known cost, and the HELOC for work in stages. Miss payments on either, and you can lose your home.',
        fig: x.vs('Home equity loan', ['One sum, once', 'Fixed rate and payment', 'Good for a new roof'], 'HELOC', ['Borrow when you need it', 'Rate can rise', 'Payment jumps when the borrowing time ends']),
        body: [
          ['How much can I borrow?', 'Many lenders stop when all home loans together reach about 80% to 85% of the home’s value.'],
          ['You can change your mind', 'For most of these loans on the home you live in, you have three business days after signing to cancel.'],
        ],
        avoid: ['Paying off cards with it and then using the cards again.', 'A contractor who brings his own lender.', 'Selling a share of your home to a company without a lawyer reading the contract.'],
        tools: ['loan', 'refinance'], next: ['refinance-or-not', 'debt-consolidation', 'hire-a-contractor'],
      },
      {
        id: 'cannot-pay-mortgage', t: 'I cannot pay my mortgage. How do I keep my home?', d: 'Call before you miss one. Free help is real.', find: 'foreclosure forbearance loan modification behind mortgage hud counselor missed payment',
        short: 'Call your loan company now and ask for “loss mitigation”. You may get a pause, a new plan or a changed loan. A HUD-approved counselor helps you free: 800-569-4287.',
        fig: x.scale([['Before you miss one', 'Most choices', 'Ask for a pause or a plan'], ['1 to 3 months late', 'Still fixable', 'Send the full application'], ['After 120 days', 'Foreclosure can start', 'Get a counselor or lawyer today']], 'The sooner, the better'),
        body: [
          ['What to ask for', ['<b>Forbearance:</b> smaller or no payments for a time. You owe them later.', '<b>Repayment plan:</b> spread the missed amount over months.', '<b>Modification:</b> change the loan itself.', '<b>Sell:</b> if you have equity, this protects your credit and your money.']],
          ['Send everything, and keep copies', 'A complete application, sent early enough, normally stops the lender from moving ahead while it decides.'],
        ],
        avoid: ['Paying anyone up front to “save your home”. That is illegal in most cases, and a common scam.', 'Signing over the deed to a “helper”.', 'Moving out before you must.'],
        tools: ['budget', 'refinance'], next: ['find-help', 'mortgage-payment-up', 'bankruptcy'], src: [['HUD: Find a counselor', 'https://www.hud.gov/findacounselor'], ['CFPB: Mortgage help', 'https://www.consumerfinance.gov/consumer-tools/mortgages/']],
      },
      {
        id: 'home-insurance', t: 'What does home insurance not cover?', d: 'Floods, earthquakes and old age. Check before the storm.', find: 'homeowners insurance flood deductible replacement cost claim denied expensive cancelled dropped',
        short: 'Normal policies do not cover floods or earthquakes. They also do not cover wear, pests or poor upkeep. Make sure that you are covered for the cost to rebuild, not for the price you paid.',
        fig: x.vs('Usually covered', ['Fire, wind and hail', 'Theft', 'A burst pipe', 'Someone hurt at your home'], 'Usually not', ['Floods', 'Earthquakes', 'Slow leaks and mold', 'Sewer backup, unless added']),
        body: [
          ['Pay less', ['Compare three quotes every year or two.', 'Raise the deductible to an amount you really have.', 'Buy home and car together, if it is cheaper.', 'Do not claim for small repairs.']],
          ['Your company dropped you?', 'Ask why, and fix what you can. Then ask an independent agent. As a last step, most states have a plan for homes that nobody else will insure.'],
          ['Flood insurance', 'You can buy it even outside a flood zone. It usually starts 30 days later, so do not wait for the forecast.'],
        ],
        avoid: ['Letting it lapse. Your lender will buy a far more expensive one for you.', 'Having no photos of your things. Walk through the house with your phone today.'],
        tools: ['budget'], next: ['mortgage-payment-up', 'renters-insurance', 'hire-a-contractor'], src: [['FloodSmart', 'https://www.floodsmart.gov/']],
      },
      {
        id: 'selling-a-home', t: 'Do I pay tax when I sell my home?', d: 'Most people pay nothing, thanks to one big exclusion.', find: 'capital gains home sale exclusion 250000 500000 two years five sell house tax inherited',
        short: 'Usually not. If you owned and lived in it for two of the last five years, up to {{us-home-one}} of profit is tax-free, or {{us-home-two}} for a couple filing together.',
        fig: x.bars([['Bought for', 280000, '$280,000'], ['Improvements', 40000, '$40,000'], ['Sold for, after fees', 470000, '$470,000'], ['Profit', 150000, '$150,000, no tax']], 'An example for a single owner'),
        body: [
          ['Lower your profit on paper', 'Add the cost of real improvements, such as a new kitchen or roof. Repairs and painting do not count. Keep the receipts for as long as you own the home.'],
          ['You had to move early?', 'A new job far away, illness or another big change can give you part of the exclusion.'],
          ['You inherited the home?', 'Its value normally starts again from the day the person died, so there is often little profit to tax.'],
        ],
        avoid: ['Using the exclusion twice within two years.', 'Renting it out for years first. You can lose it.', 'Taking a “cash for your house” offer without a second price.'],
        tools: ['capital-gains'], next: ['when-someone-dies', 'tax-on-investments', 'refinance-or-not'], src: [['IRS: Sale of your home', 'https://www.irs.gov/taxtopics/tc701']],
      },
      {
        id: 'hire-a-contractor', t: 'How do I hire a contractor without being cheated?', d: 'Three quotes, a small deposit and a written contract.', find: 'home repair roof storm chaser deposit contractor scam license permit renovation',
        short: 'Get three written quotes, check the license and insurance yourself, and pay as the work is done. Never pay the full price at the start.',
        fig: x.split([['Deposit', 10], ['As work is done', 65], ['At the end', 25]], 'A safe way to pay (example)'),
        body: [
          ['Put this in the contract', ['What will be done, and with which materials.', 'Start and end dates.', 'Payments linked to finished steps.', 'Who gets the permit. It should be the contractor.']],
          ['After a storm', 'Be careful with people who knock on your door. Call your insurer first, and do not sign over your insurance claim.'],
        ],
        avoid: ['Cash only, or “today only” prices.', 'Paying the last part before the inspection has passed.', 'Hiring by the lowest price alone.'],
        tools: ['budget', 'loan'], next: ['home-equity', 'home-insurance', 'small-claims'], src: [['FTC: Home improvement scams', 'https://consumer.ftc.gov/articles/how-avoid-home-improvement-scam']],
      },
    ],
  };
};
