module.exports = (x) => {
  const m = x.inr, l = (n, r = 7) => x.run('loan', { p: 30000, r, n, x: 0 }), i = 'Total interest';
  return {
    id: 'vehicle', name: 'Cars', text: 'Buy, borrow and insure without paying too much.',
    topics: [
      {
        id: 'car-loan', t: 'How do I get a good car loan?', d: 'Get the loan before you go to the dealer.', find: 'auto loan rate preapproval credit union 72 84 months dealer financing apr down payment',
        short: 'Ask a credit union or bank for an approved rate first. Then let the dealer try to beat it. Keep the loan to 60 months or less, and talk about the full price, never only the monthly payment.',
        fig: x.bars([48, 60, 84].map((n) => [`${n} months`, l(n / 12).rows[i], `${m(l(n / 12).rows[i])} interest`]), `Interest on ${m(30000)} at 7%`),
        body: [
          ['Why the monthly payment is a trap', `Over 60 months you pay ${m(l(5).main)} a month. Over 84, it is only ${m(l(7).main)}, but the car costs ${m(l(7).rows[i] - l(5).rows[i])} more. A long loan can hide almost any price.`],
          ['A simple guide', 'Put 10% to 20% down if you can. Keep the payment, insurance and gas together under about 15% of your take-home pay.'],
          ['Bought already at a bad rate?', 'You can refinance a car loan. After six to twelve months of on-time payments, ask a credit union.'],
        ],
        avoid: ['Answering “what payment do you want?”. Say that you want the out-the-door price.', 'Driving home before the loan is final. Some buyers are called back to sign a worse one.', 'Letting your own bank’s offer run out.'],
        tools: ['loan', 'budget'], next: ['new-or-used-car', 'dealer-tricks', 'owe-more-than-car'], src: [['CFPB: Auto loans', 'https://www.consumerfinance.gov/consumer-tools/auto-loans/']],
      },
      {
        id: 'new-or-used-car', t: 'New, used or lease?', d: 'Which one costs least over the years.', find: 'buy new or used car lease vs buy depreciation certified pre-owned inspection vin carfax',
        short: 'A used car that is two to five years old is often the best value. Buy new if you will keep it for ten years or more. A lease costs least each month, but you never stop paying.',
        fig: x.bars([['New', 100, '100%'], ['After 1 year', 80, 'about 80%'], ['After 5 years', 45, 'about 45%']], 'What a car is worth over time (typical, varies by model)'),
        body: [
          ['Before you buy used', ['Pay a mechanic of your own choice to check it.', 'Run the VIN for accidents and open recalls. Recall checks are free at nhtsa.gov.', 'Read the Buyers Guide in the window. “As is” means that repairs are your problem.', 'Drive it on a fast road too.']],
          ['There is no three-day return', 'You normally cannot take a car back because you changed your mind. Get any return offer in writing.'],
          ['When a lease fits', 'You want a new car every three years, drive few miles, and keep it clean. Extra miles and damage cost money at the end.'],
        ],
        avoid: ['Paying a private seller before you see a clear title in their name.', 'Buying the same day under pressure.'],
        tools: ['lease-or-buy', 'loan', 'budget'], next: ['car-loan', 'dealer-tricks', 'car-insurance-cost'], src: [['FTC: Buying a used car', 'https://consumer.ftc.gov/buying-used-car-dealer'], ['Check for recalls', 'https://www.nhtsa.gov/recalls']],
      },
      {
        id: 'dealer-tricks', t: 'Which dealer fees and add-ons can I refuse?', d: 'Almost all of them, except tax, title and registration.', find: 'extended warranty gap insurance doc fee out the door price negotiate dealership add ons',
        short: 'Tax, title and registration are real. Paint protection, nitrogen in the tires, window etching and most warranties are optional. Ask for the “out-the-door price” by email, before you visit.',
        fig: x.vs('You must pay', ['Sales tax', 'Title and registration', 'Document fee, which some states limit'], 'You can say no', ['Extended warranty', 'Paint or fabric protection', 'Window etching', 'Credit insurance']),
        body: [
          ['Three separate deals', 'Settle the car’s price first, then your trade-in, then the loan. Mixed together, a good price on one hides a bad price on another.'],
          ['In the finance office', 'Read the contract yourself. Check the price, the rate, the months and the add-ons. “It is already printed” is not a reason to pay.'],
          ['Gap insurance', 'It can be useful with a small down payment. Your own car insurer often sells it for much less.'],
        ],
        avoid: ['Saying how much you love the car.', 'Signing a contract with empty spaces.', 'Trading in without a second offer from an online buyer.'],
        tools: ['loan', 'sales-tax'], next: ['car-loan', 'owe-more-than-car', 'new-or-used-car'],
      },
      {
        id: 'owe-more-than-car', t: 'I owe more than my car is worth. What now?', d: 'Being “upside down” is common, and there are ways out.', find: 'negative equity upside down car loan trade in repo repossession repossessed voluntary surrender behind payments',
        short: 'Keep the car and pay extra until you owe less than it is worth. Do not roll the old debt into a new car loan. If you cannot make the payment, call the lender before you are late.',
        fig: x.bars([['You owe', 22000, '$22,000'], ['The car is worth', 17000, '$17,000'], ['The gap', 5000, '$5,000']], 'An example'),
        body: [
          ['Ways out', ['Pay a little extra each month toward the loan itself.', 'Refinance to a lower rate for fewer months.', 'Sell it yourself, which pays more than a trade-in, and cover the gap with savings or a small loan.']],
          ['Can they take the car?', 'Yes. In many states, the lender can take it soon after you miss a payment, with no court order. You may still owe the rest after it is sold. Handing it back yourself only avoids some fees.'],
        ],
        avoid: ['Trading it in every three years with the debt added on.', 'Stopping insurance to save money. That breaks your loan contract.'],
        tools: ['loan', 'budget'], next: ['car-loan', 'debt-collector', 'car-insurance-cost'],
      },
      {
        id: 'car-insurance-cost', t: 'How can I lower my car insurance?', d: 'Comparing is the one step that nearly always works.', find: 'cheap auto insurance quotes liability full coverage deductible rates went up compare',
        short: 'Get at least three quotes for the same cover, every year. Prices for the same person can differ by hundreds of dollars. Then raise the deductible, and drop extras on an old car.',
        fig: x.vs('Keep', ['Liability well above your state’s minimum', 'Uninsured driver cover', 'Full cover while you have a loan'], 'Think about dropping', ['Collision on a car worth little', 'Rental car, if you have another', 'Roadside help you already get elsewhere']),
        body: [
          ['Ask about discounts', ['Home and car together.', 'Low miles, or a safe-driving app.', 'Good grades for a student driver.', 'Paying for six months at once.']],
          ['How much liability?', 'State minimums are often far too low for one serious crash. Higher limits usually cost less than people expect.'],
          ['When is collision not worth it?', 'When a year of that part costs more than about 10% of what the car is worth.'],
        ],
        avoid: ['Letting your insurance stop, even for a week. The next one will cost more.', 'Leaving out a driver who lives with you. A claim can be refused.'],
        tools: ['budget'], next: ['after-a-car-accident', 'new-or-used-car', 'renters-insurance'],
      },
      {
        id: 'after-a-car-accident', t: 'What should I do after a car accident?', d: 'Safety, photos, police, insurer. In that order.', find: 'crash claim totaled total loss insurance adjuster settlement hit police report not my fault',
        short: 'Check for injuries and call 911 if anyone is hurt. Swap details, take photos of everything, and tell your insurer the same day. Say what happened, but do not say that it was your fault.',
        fig: x.flow([['Make it safe', 'Call 911 if needed'], ['Swap details', 'Name, plate, insurer'], ['Take photos', 'Cars, road, signs, damage'], ['Tell your insurer', 'The same day']], 'At the scene'),
        body: [
          ['The other driver was at fault?', 'You can claim from their insurer, or use your own and let it get the money back. You choose the repair shop in most states.'],
          ['“Your car is a total loss”', 'The first offer is not final. Send three ads for the same car, age and miles near you, and ask for more. Ask them to include sales tax too.'],
          ['You feel fine?', 'See a doctor within a day or two anyway. Some injuries show up later, and a late visit is hard to prove.'],
        ],
        avoid: ['Taking cash at the scene.', 'Giving a recorded statement to the other insurer before you are ready.', 'Signing a final settlement while you are still in treatment.'],
        tools: [], next: ['car-insurance-cost', 'medical-bill', 'owe-more-than-car'],
      },
    ],
  };
};
