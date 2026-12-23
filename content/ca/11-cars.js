module.exports = (x) => {
  const m = x.inr, l = (n) => x.run('loan', { p: 30000, r: 7, n, x: 0 });
  return {
    id: 'cars', name: 'Cars and insurance', text: 'Buy, insure and claim without paying too much.',
    topics: [
      {
        id: 'car-insurance-cheaper', t: 'Why is my car insurance so expensive?', d: 'And how to pay less for the same cover.', find: 'cheap car insurance ontario alberta bc icbc saaq mpi high premium lower quote new driver winter tires bundle',
        short: 'Your province, address, age, car and history set the price. In BC, Saskatchewan and Manitoba, basic cover comes from a public insurer. Elsewhere, compare at least three quotes each year.',
        fig: x.flow([['60 days before', 'Look at your renewal'], ['3 quotes', 'Website, broker, direct'], ['Ask', 'Winter tires, two cars, home'], ['Raise', 'The deductible, if you have savings']], 'How to pay less'),
        body: [
          ['Quebec is mixed', 'The public plan covers injuries. You buy the cover for damage from a private company.'],
          ['Questions for the broker', ['What if I drive less?', 'What if I use the app that watches my driving?', 'Is there a discount for a group or a union?']],
        ],
        avoid: ['Lying about your address or who drives. They can refuse to pay.', 'Letting the policy end. A gap makes the next one more expensive.'],
        tools: ['budget', 'percentage'], next: ['car-insurance-cover', 'car-accident', 'car-total-cost'], src: [['Insurance Bureau of Canada: Auto insurance', 'https://www.ibc.ca/']],
      },
      {
        id: 'car-insurance-cover', t: 'What car insurance do I really need?', d: 'Liability is a must. The rest is a choice.', find: 'liability collision comprehensive accident benefits optional ontario july 2026 what covers deductible direct compensation',
        short: 'The law makes you have liability and some cover for injuries. Collision and comprehensive pay for your own car. Many people choose $1 million or $2 million of liability, because it costs only a little more.',
        fig: x.scale([['Liability', 'You hurt others or their car', 'Must have'], ['Accident benefits', 'Your own injuries', 'Check your choices'], ['Collision', 'You hit something', 'For newer cars'], ['Comprehensive', 'Theft, hail, fire', 'Often cheap']], 'What each part pays for'),
        body: [
          ['Ontario changed in July 2026', 'Medical and care cover stays. Lost income, caregiving, funeral and some other benefits are now a choice. If you have no such cover at work, think twice before you drop them to save a few dollars.'],
          ['An old car?', 'If it is worth less than about ten times the yearly cost of collision, you may not need it.'],
        ],
        avoid: ['Choosing only by price.', 'A deductible that you could not pay tomorrow.'],
        tools: ['budget'], next: ['car-insurance-cheaper', 'car-accident', 'income-protection'], src: [['FSRA: Ontario auto insurance changes', 'https://www.fsrao.ca/industry/auto-insurance/changes-statutory-accident-benefits-coverage-ontario-july-1-2026']],
      },
      {
        id: 'car-accident', t: 'What do I do after a car accident?', d: 'Safe first, then photos, then the call.', find: 'car accident steps canada police report insurance claim at fault premium increase rental tow truck collision centre',
        short: 'Get safe, call 911 if anyone is hurt, take photos and swap details. Call your insurer the same day. Do not argue about whose fault it is.',
        fig: x.flow([['Safe', '911 if hurt'], ['Photos', 'Cars, plates, road'], ['Details', 'Name, licence, insurer'], ['Call', 'Your insurer, today']], 'At the scene'),
        body: [
          ['Tow trucks', 'Ask your insurer which one to use. Do not sign a paper that you do not understand.'],
          ['Hurt?', 'See a doctor even if it feels small, and keep every receipt. There are time limits for claims.'],
          ['Will my price go up?', 'Usually if you were at fault. Small damage may be cheaper to pay yourself, but you must still tell the insurer in many cases.'],
        ],
        avoid: ['Agreeing on cash at the roadside.', 'Posting about it online.'],
        tools: [], next: ['insurance-claim-refused', 'car-insurance-cover', 'car-insurance-cheaper'],
      },
      {
        id: 'car-loan', t: 'How do I get a fair car loan?', d: 'Agree on the price first.', find: 'car loan canada dealer financing bank rate 84 months 96 months negative equity bad credit lease or finance',
        short: 'Ask your bank for a rate before you go to the dealer. Talk about the full price, not the monthly payment. A loan of seven or eight years looks cheap, but costs more, and you can owe more than the car is worth.',
        fig: x.bars([['4 years', l(4).rows['Total interest'], m(l(4).rows['Total interest'])], ['6 years', l(6).rows['Total interest'], m(l(6).rows['Total interest'])], ['8 years', l(8).rows['Total interest'], m(l(8).rows['Total interest'])]], `Interest on ${m(30000)} at 7%`),
        body: [
          ['Lease or buy?', 'A lease has lower payments, but you own nothing at the end and pay for extra kilometres. If you keep cars for a long time, buy.'],
          ['Extras at the last desk', 'Rust protection, etching and insurance on the loan are often not needed. You can say no to each.'],
        ],
        avoid: ['Adding the old loan to the new one.', 'Buying the same day because “the offer ends tonight”.'],
        tools: ['loan', 'budget'], next: ['used-car', 'car-total-cost', 'personal-loan'], src: [['FCAC: Financing a car', 'https://www.canada.ca/en/financial-consumer-agency/services/loans/financing-car.html']],
      },
      {
        id: 'used-car', t: 'How do I buy a used car safely?', d: 'Two checks save thousands.', find: 'used car carfax canada lien check private sale curbsider inspection tax facebook marketplace vin',
        short: 'Get a history report with a lien check, and let your own mechanic look at the car. If there is a lien, the lender can take the car from you, even if you paid the seller.',
        fig: x.flow([['Check the VIN', 'Same on car and papers'], ['History', 'Accidents and liens'], ['Mechanic', 'Yours, not theirs'], ['Pay', 'At the bank, with a receipt']], 'Before you pay'),
        body: [
          ['Private seller', 'The name on their ID must be the name on the registration. If not, walk away.'],
          ['Tax', 'In most provinces, you pay sales tax when you register it, even from a private seller.'],
        ],
        avoid: ['Sending a deposit for a car that you have not seen.', 'Sellers who meet you only in a parking lot and have many cars.'],
        tools: ['loan', 'gst-hst'], next: ['car-loan', 'car-total-cost', 'marketplace-scams'],
      },
      {
        id: 'car-total-cost', t: 'What does a car really cost me?', d: 'The payment is only a part.', find: 'cost of owning a car per month canada gas insurance maintenance depreciation electric vs gas one car family',
        short: 'Add the loan, insurance, gas, repairs, tires, parking and the value it loses. For many people, it is ' + m(800) + ' to ' + m(1200) + ' a month. That number helps you choose a smaller car, or one car fewer.',
        fig: x.bars([['Loan', 450, m(450)], ['Insurance', 180, m(180)], ['Gas', 170, m(170)], ['Repairs and tires', 100, m(100)], ['Parking and fees', 60, m(60)]], 'An example for one month'),
        body: [
          ['Electric?', 'It costs more to buy in many cases, and less to run. Look at the price of power at home, winter range and the present government help before you decide.'],
        ],
        avoid: ['Buying a truck for two trips a year. Rent one.', 'Forgetting winter tires.'],
        tools: ['car-cost', 'budget', 'loan'], next: ['car-loan', 'car-insurance-cheaper', 'make-a-budget'],
      },
      {
        id: 'home-insurance', t: 'What does home insurance not cover?', d: 'Water is where people get surprised.', find: 'home insurance flood overland water sewer backup earthquake not covered price increase claim denied vacant',
        short: 'Usually not: floods from rivers or heavy rain, sewer backup and earthquakes, unless you add them. Also not slow leaks and old roofs. Read the part called “exclusions”.',
        fig: x.vs('Usually covered', ['Fire', 'Theft', 'A pipe that bursts', 'Someone falls on your steps'], 'Usually extra', ['Sewer backup', 'Overland flood', 'Earthquake']),
        body: [
          ['Check these', ['Is the amount enough to build the house again?', 'Do you rent out a room or work from home? Tell them.', 'Away in winter? Someone must check the heat, or a frozen pipe may not be covered.']],
          ['Lower the price', 'A higher deductible, an alarm, a new roof, or home and car together.'],
        ],
        avoid: ['Claiming for small things. It can raise the price for years.', 'Hiding an old oil tank or a basement flat.'],
        tools: ['budget'], next: ['insurance-claim-refused', 'tenant-insurance', 'condo-fees'], src: [['Insurance Bureau of Canada: Home insurance', 'https://www.ibc.ca/']],
      },
      {
        id: 'insurance-claim-refused', t: 'The insurance company refused my claim. What now?', d: 'A first no is not the last word.', find: 'insurance claim denied appeal canada gio general insurance ombudservice olhi complaint life health travel',
        short: 'Ask for the reason in writing and the exact line in your policy. Then complain inside the company. If it does not change, a free national service can look at it.',
        fig: x.flow([['In writing', 'Which line in the policy?'], ['Send proof', 'Photos, bills, letters'], ['Company’s complaint office', 'Final letter'], ['Free service', 'GIO or OLHI']], 'What to do'),
        body: [
          ['Which service?', 'Home and car: the General Insurance OmbudService (GIO). Life, health and travel: the OmbudService for Life and Health Insurance (OLHI). In Quebec, the AMF.'],
          ['There is a time limit', 'For court, it can be only one or two years. If the sum is large, talk to a lawyer early.'],
        ],
        avoid: ['Cashing a cheque marked “full and final” if you do not agree.', 'Throwing away damaged things before they have seen them.'],
        tools: [], next: ['small-claims', 'home-insurance', 'travel-insurance'], src: [['GIO', 'https://giocanada.org/'], ['OLHI', 'https://olhi.ca/']],
      },
      {
        id: 'travel-insurance', t: 'Do I need travel insurance?', d: 'Your health card pays very little abroad.', find: 'travel medical insurance usa trip credit card covers ohip abroad pre existing condition snowbird other province',
        short: 'Yes, if you leave Canada, even for a day in the US. Your province pays only a small part, and one night in a US hospital can cost thousands. Check first if your card or your work already covers you.',
        fig: x.flow([['Check your card', 'Days and age limit'], ['Check work', 'Family too?'], ['Fill the gap', 'Buy only what is missing'], ['Ill abroad?', 'Call them first']], 'Before you go'),
        body: [
          ['An illness you already have', 'Answer every health question truthfully. A change of medicine in the last months can end your cover.'],
          ['Inside Canada', 'Ambulances and medicine in another province are often not paid. It is worth a look.'],
        ],
        avoid: ['Buying it after you leave.', 'Paying the hospital before you call the insurer, if you can wait.'],
        tools: [], next: ['insurance-claim-refused', 'flight-delay', 'card-abroad'], src: [['Travel insurance advice', 'https://travel.gc.ca/']],
      },
      {
        id: 'life-insurance', t: 'Do I need life insurance?', d: 'Only if someone needs your income.', find: 'term life insurance vs whole life how much cover family mortgage insurance bank cheaper quote canada',
        short: 'If a partner or children live on your income, yes. Simple “term” insurance is enough for most families, and is usually much cheaper than whole life. Cover the years until the children and the mortgage are done.',
        fig: x.vs('Term', ['Low price', 'For 10, 20 or 30 years', 'Enough for most families'], 'Whole life', ['Much more expensive', 'For life', 'For special cases']),
        body: [
          ['How much?', 'Add the mortgage, other debts and about ten years of the income that the family needs. Take off what you have.'],
          ['Mortgage insurance from the bank', 'It pays the bank, not your family, and gets smaller as you pay. Your own term policy is often better. You can say no.'],
        ],
        avoid: ['Mixing insurance and investing because someone sells it well.', 'Hiding that you smoke.'],
        tools: ['life-cover', 'budget'], next: ['income-protection', 'having-a-baby', 'wills-explained'], src: [['FCAC: Life insurance', 'https://www.canada.ca/en/financial-consumer-agency/services/insurance/life.html']],
      },
      {
        id: 'income-protection', t: 'What if I cannot work for a long time?', d: 'Your income is your biggest asset.', find: 'disability insurance long term own occupation self employed critical illness cost canada group benefits',
        short: 'Look at your work benefits today: do they pay if you are ill for months, and how much? If there is nothing and people depend on you, ask for a price for disability insurance.',
        fig: x.scale([['Weeks', 'Sick days, EI', 'Up to 26 weeks'], ['Months to years', 'Disability insurance', 'Often 60% to 70% of pay'], ['Severe, long', 'CPP disability', 'A small sum']], 'Who pays, and for how long'),
        body: [
          ['Two words to look for', '“Own occupation” means it pays if you cannot do your own job. “Any occupation” is much harder to claim.'],
          ['Who pays the premium?', 'If you pay all of it yourself, the money you get is usually tax-free. If your employer pays, it is taxed.'],
        ],
        avoid: ['Thinking that only accidents cause it. Back pain and mental illness are common.', 'Working for yourself with no plan at all.'],
        tools: ['budget'], next: ['ei-sickness', 'disability-benefits', 'life-insurance'],
      },
    ],
  };
};
