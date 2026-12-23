module.exports = (x) => {
  const m = x.inr;
  return {
    id: 'cars', name: 'Cars and insurance', text: 'Car finance, cheaper cover and claims that get paid.',
    topics: [
      {
        id: 'cheaper-car-insurance', t: 'How do I get cheaper car insurance?', d: 'When you ask matters as much as whom you ask.', find: 'car insurance quotes compare renewal auto renew young driver black box add driver excess job title save',
        short: 'Compare prices about three to four weeks before the renewal date. Waiting until the last day usually costs more. Then ask your own insurer to match the best price.',
        fig: x.flow([['26 days before', 'Compare two or three sites'], ['Change one thing', 'Excess, miles, second driver'], ['Call your insurer', 'Ask for a better price'], ['Stop auto-renewal', 'If you leave']], 'What to do'),
        body: [
          ['Things that can lower the price', ['Pay for the year in one go. Monthly payments are a loan with interest.', 'Give your real mileage.', 'Add a careful driver who really uses the car.', 'Try a higher excess, but only one you could pay tomorrow.', 'Young driver? Ask about a policy with a black box.']],
          ['Already renewed by itself?', 'You have 14 days to cancel. You pay for the days used and perhaps a small fee.'],
        ],
        avoid: ['Saying that a parent is the main driver when it is you. It is fraud, and a claim can be refused.', 'Cover from someone on Instagram or WhatsApp. It is often fake.'],
        tools: ['budget'], next: ['car-accident', 'insurance-claim-refused', 'car-running-costs'], src: [['MoneyHelper: Car insurance', 'https://www.moneyhelper.org.uk/en/everyday-money/insurance/car-insurance-what-you-need-to-know']],
      },
      {
        id: 'car-accident', t: 'I had a car accident. What should I do?', d: 'What to say, what to photograph, whom to call.', find: 'written off write-off total loss crash accident steps exchange details report police 24 hours insurance whiplash claim not my fault hit parked car',
        short: 'Stop, check that everyone is safe, and call 999 if someone is hurt or the road is blocked. Swap names, addresses, number plates and insurers. Take photos. Tell your insurer soon, even if you do not claim.',
        fig: x.flow([['Stop', 'It is the law'], ['Safe?', '999 if someone is hurt'], ['Swap details', 'And take photos'], ['Tell your insurer', 'Often within 24 hours']], 'At the scene'),
        body: [
          ['Must I tell the police?', 'If someone is hurt, or you could not swap details, report it within 24 hours. Hit a parked car? Leave a note, and report it.'],
          ['Not your fault?', 'Call your own insurer first. Be careful with a “free” hire car from a claims company. If the case is lost, you may have to pay for it.'],
          ['Hurt?', 'For small injuries in England and Wales, you can use the free Official Injury Claim website without a lawyer.'],
        ],
        avoid: ['Saying “it was my fault” at the roadside.', 'Accepting cash on the spot.', 'Answering strangers who call about your accident.'],
        tools: [], next: ['cheaper-car-insurance', 'insurance-claim-refused', 'complain-ombudsman'], src: [['Official Injury Claim', 'https://www.officialinjuryclaim.org.uk/']],
      },
      {
        id: 'car-finance-choices', t: 'PCP, HP or a loan: how should I pay for a car?', d: 'The lowest monthly payment is rarely the cheapest.', find: 'pcp vs hp vs lease personal loan balloon payment gmfv car finance explained hand back voluntary termination',
        short: 'With HP, you own the car after the last payment. With PCP, you pay less each month, but there is a big payment at the end if you want to keep it. With a personal loan, it is yours from the first day.',
        fig: x.vs('PCP', ['Lower monthly payment', 'Mileage limit', 'Big final payment to keep it', 'Or give it back'], 'HP', ['Higher monthly payment', 'No mileage limit', 'Yours at the end']),
        body: [
          ['Ask for one number', '“What is the total I pay, with deposit, fees and final payment?” Then compare it with a bank loan.'],
          ['Cannot keep up?', 'On PCP and HP you can usually hand the car back when you have paid half of the total amount due. On PCP, the big final payment counts in that total, so it takes longer than you think.'],
          ['Lease', 'You only rent it. You never own it, and leaving early is costly.'],
        ],
        avoid: ['Adding GAP insurance or paint protection in the shop without comparing.', 'Going over the miles.', 'Selling a car that still has finance on it.'],
        tools: ['lease-or-buy', 'loan', 'budget'], next: ['car-finance-complaint', 'buying-used-car', 'personal-loan'], src: [['MoneyHelper: Car finance', 'https://www.moneyhelper.org.uk/en/everyday-money/buying-and-running-a-car/ways-to-finance-buying-a-car']],
      },
      {
        id: 'car-finance-complaint', t: 'Can I still claim for mis-sold car finance?', d: 'The big scheme was dropped, but you can still complain for free.', find: 'car finance claim fca scheme scrapped december 2026 commission pcp hp 2007 2024 compensation how to complain lender',
        short: 'Yes. On 15 December 2026, the regulator gave up its payment scheme for everyone. You can still complain to your lender yourself, for free. It can take some time, so keep all your papers.',
        fig: x.flow([['Find the lender', 'On old papers or statements'], ['Write to it', 'Use the free FCA letter'], ['Keep the answer', 'With the date'], ['Ombudsman', 'If you do not agree']], 'What to do now'),
        body: [
          ['Who could be affected?', 'People who took PCP or HP finance between 2007 and 2024, when the dealer’s commission was hidden or unfair.'],
          ['When will I hear more?', 'Court cases are on hold until 16 February 2027, and lenders may make their own offers. Look at the FCA website for news.'],
          ['You do not need a claims company', 'They can take a large part of what you get. If you already signed with one, read how to leave.'],
        ],
        avoid: ['Calls that say “you are owed £800, pay a fee first”.', 'Taking a quick offer without asking how it was worked out.'],
        tools: [], next: ['complain-ombudsman', 'car-finance-choices', 'refund-company-scam'], src: [['FCA: Car finance complaints', 'https://www.fca.org.uk/consumers/car-finance-complaints']],
      },
      {
        id: 'buying-used-car', t: 'How do I buy a used car safely?', d: 'Three free checks before you see it.', find: 'used car check mot history v5c hpi finance outstanding dealer private seller faulty car 30 days reject refund',
        short: 'Look up the MOT history on GOV.UK for free, pay a few pounds for a check on theft and unpaid finance, and see the car at the seller’s home. From a dealer, you can reject a faulty car within 30 days.',
        fig: x.vs('From a dealer', ['30 days to reject a faulty car', 'Six months of strong rights', 'Costs more'], 'From a private seller', ['Cheaper', 'It only has to be as described', 'Very hard to get money back']),
        body: [
          ['At the viewing', ['Compare the name and address on the V5C log book.', 'Start it cold, and drive at least 15 minutes.', 'Compare the mileage with the MOT history.', 'Take someone who knows cars, or pay for an inspection.']],
          ['Paying', 'Pay part of it by credit card with a dealer. See [[/section-75-chargeback|Section 75]].'],
          ['Before you drive home', 'You need insurance and car tax from that minute. The old owner’s tax does not move to you.'],
        ],
        avoid: ['Meeting in a car park.', 'Sending a deposit for a car you have not seen.', 'A car with unpaid finance. The lender can take it back.'],
        tools: ['loan', 'budget'], next: ['car-finance-choices', 'cheaper-car-insurance', 'section-75-chargeback'], src: [['GOV.UK: Check MOT history', 'https://www.gov.uk/check-mot-history'], ['Citizens Advice: Used cars', 'https://www.citizensadvice.org.uk/consumer/buying-or-repairing-a-car/']],
      },
      {
        id: 'car-running-costs', t: 'What does a car really cost each month?', d: 'Fuel is only a part of it.', find: 'sorn mot car tax ved cost of running a car per month road tax mot service depreciation electric vs petrol',
        short: 'Add insurance, tax, MOT, service, tyres, fuel, parking and the value the car loses. For many people it is £200 to £400 a month, even without finance.',
        fig: x.split([['Lost value', 35], ['Fuel', 28], ['Insurance', 20], ['Tax, MOT, repairs', 17]], 'An example. Yours will differ'),
        body: [
          ['Electric car?', 'Cheap to run if you charge at home at night. Public fast chargers can cost as much as petrol. Electric cars now pay car tax too.'],
          ['Put money aside', '£50 a month covers the MOT, tyres and a small repair, so that they are not a surprise.'],
        ],
        avoid: ['Skipping the service to save money.', 'Driving without an MOT. Your insurance may not pay.'],
        tools: ['car-cost', 'budget'], next: ['cheaper-car-insurance', 'buying-used-car', 'make-a-budget'], src: [['GOV.UK: Vehicle tax', 'https://www.gov.uk/check-if-a-vehicle-is-taxed']],
      },
      {
        id: 'home-insurance', t: 'What home insurance do I need?', d: 'Buildings, contents, or both.', find: 'buildings insurance contents insurance renters underinsured rebuild cost flood theft bike phone cover',
        short: 'Own a house with a mortgage? You need buildings insurance. Rent? You need only contents insurance, for your own things. In a leasehold flat, the building is usually insured by the owner of the block.',
        fig: x.vs('Buildings', ['Walls, roof, kitchen, bathroom', 'Use the cost to rebuild', 'Not the market price'], 'Contents', ['Furniture, clothes, devices', 'What falls out if you turn the house over', 'Good for renters too']),
        body: [
          ['Check these limits', ['The highest amount for one item, such as a ring or a bike.', 'Cover away from home for a phone.', 'Accidental damage.', 'Water leaks and the excess for them.']],
          ['Do not guess too low', 'If your things are worth £40,000 and you insure £20,000, the insurer may pay only half of any claim.'],
        ],
        avoid: ['Having no photos or receipts.', 'Not saying that you have a lodger, work at home or leave it empty for a month.'],
        tools: ['budget'], next: ['insurance-claim-refused', 'cheaper-car-insurance', 'before-you-rent'], src: [['MoneyHelper: Home insurance', 'https://www.moneyhelper.org.uk/en/everyday-money/insurance/home-insurance']],
      },
      {
        id: 'life-insurance', t: 'Do I need life insurance?', d: 'Only if someone needs your income.', find: 'life insurance how much cost term decreasing level trust joint policy over 50s plan children mortgage critical illness',
        short: 'If a partner, children or a joint mortgage depend on your pay, yes. If nobody does, probably not. Simple “term” cover for a fixed number of years is cheap, above all when you are young.',
        fig: x.vs('Level term', ['The amount stays the same', 'For children and living costs'], 'Decreasing term', ['Falls with your mortgage', 'Costs less']),
        body: [
          ['How much?', 'Add the mortgage, other debts and a few years of living costs. Then take off what your job would pay. Many jobs pay two to four times your salary.'],
          ['Two small steps that matter', ['Put the policy “in trust”. It is free, it pays faster, and it usually stays out of inheritance tax.', 'Tell the whole truth about smoking and your health.']],
          ['Over-50s plans', 'You can pay in more than the family gets back. Compare it with saving the same money.'],
        ],
        avoid: ['Buying the first one from your bank.', 'Stopping an old policy before the new one has started.'],
        tools: ['life-cover', 'mortgage', 'budget'], next: ['income-protection', 'make-a-will', 'inheritance-tax-explained'], src: [['MoneyHelper: Life insurance', 'https://www.moneyhelper.org.uk/en/everyday-money/insurance/what-is-life-insurance']],
      },
      {
        id: 'income-protection', t: 'What if I am ill for a year? Income protection', d: 'The cover that many people have never heard of.', find: 'income protection insurance critical illness difference sick pay self employed cover how much deferred period',
        short: 'It pays part of your salary every month if illness or injury stops you from working, until you return or the cover ends. It is most useful if you are self-employed or your job has little sick pay.',
        fig: x.vs('Income protection', ['Pays each month', 'For almost any illness', 'Can last until retirement'], 'Critical illness', ['Pays one large sum', 'Only for illnesses on a list', 'Ends after it pays']),
        body: [
          ['Make it cheaper', 'Choose a longer wait before it pays. If your employer pays you for six months, start the cover after six months.'],
          ['Ask for “own occupation”', 'Then it pays if you cannot do your own job, not only if you cannot do any job.'],
        ],
        avoid: ['Mixing it up with short cover that pays for only 12 months.', 'Not telling them about an old back problem.'],
        tools: ['budget', 'take-home'], next: ['sick-pay', 'life-insurance', 'emergency-savings'], src: [['MoneyHelper: Income protection', 'https://www.moneyhelper.org.uk/en/everyday-money/insurance/what-is-income-protection-insurance']],
      },
      {
        id: 'travel-insurance', t: 'Do I need travel insurance in Europe?', d: 'Yes, even with the free health card.', find: 'travel insurance ghic ehic medical conditions holiday cancel when to buy annual single trip ski cruise',
        short: 'Yes. The free UK GHIC card gives you state health care in the EU, but it does not bring you home, pay for a rescue or refund a holiday. Buy insurance on the day you book.',
        fig: x.vs('GHIC card', ['State hospitals in the EU', 'Free from the NHS', 'You may still pay a part'], 'Travel insurance', ['Private care and flights home', 'Cancelled trips', 'Lost bags']),
        body: [
          ['A health problem?', 'Say it, even if it is well controlled. If the price is very high, use the MoneyHelper list of special insurers.'],
          ['Two trips or more?', 'A yearly policy is often cheaper. Check the longest trip it allows.'],
        ],
        avoid: ['Websites that charge for a GHIC. It is free on the NHS website.', 'Buying it at the airport, after the illness that stops your trip.', 'Riding a scooter without cover or a helmet.'],
        tools: ['budget'], next: ['flight-delay', 'money-abroad', 'insurance-claim-refused'], src: [['NHS: Apply for a GHIC', 'https://www.nhs.uk/using-the-nhs/healthcare-abroad/apply-for-a-free-uk-global-health-insurance-card-ghic/']],
      },
      {
        id: 'insurance-claim-refused', t: 'My insurance claim was refused. What can I do?', d: 'Eight weeks, and then a free Ombudsman.', find: 'claim rejected insurer declined underpaid complaint ombudsman loss adjuster non disclosure wear and tear',
        short: 'Ask for the exact rule they used, in writing. Then complain. If you do not agree with the final answer, or eight weeks pass, go to the Financial Ombudsman. It is free.',
        fig: x.flow([['Ask why', 'Which words in the policy?'], ['Complain', 'Send your proof'], ['Final answer', 'Within 8 weeks'], ['Ombudsman', 'Within 6 months, free']], 'What to do'),
        body: [
          ['You made a mistake on the form?', 'If it was honest and careful, they often must still pay. If it was careless, they may pay a part. Only a lie can cancel everything.'],
          ['The offer is too low?', 'Send three prices for the same item or repair. For a car, send adverts for similar ones.'],
        ],
        avoid: ['Taking “final settlement” money while you still disagree.', 'Paying a claims company a part of your money.'],
        tools: [], next: ['complain-ombudsman', 'home-insurance', 'car-accident'], src: [['Financial Ombudsman: Insurance', 'https://www.financial-ombudsman.org.uk/consumers/complaints-can-help/insurance']],
      },
    ],
  };
};
