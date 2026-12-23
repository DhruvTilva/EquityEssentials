module.exports = (x) => {
  const m = x.inr, M = 'https://moneysmart.gov.au/', car = (n) => x.run('loan', { p: 30000, r: 8, n, x: 0 });
  return {
    id: 'cars', name: 'Cars and insurance', text: 'Buy, insure and claim without bad surprises.',
    topics: [
      {
        id: 'car-loans', t: 'How do I get a fair car loan?', d: 'Do not ask only “how much a week?”', find: 'car loan rate dealer finance balloon payment secured compare bank how much car can i afford',
        short: `Get an offer from a bank or credit union before you visit the dealer. Compare the total cost, not the weekly payment. On ${m(30000)} at 8%, seven years cost ${m(car(7).rows['Total interest'] - car(4).rows['Total interest'])} more in interest than four.`,
        fig: x.bars([3, 4, 5, 7].map((n) => [n + ' years', car(n).rows['Total interest'], m(car(n).rows['Total interest'])]), `Interest on ${m(30000)} at 8%`),
        body: [
          ['The balloon', 'Some loans have a large last payment. The weekly amount looks small, but you may owe thousands at the end, more than the car is worth.'],
          ['“1% finance”', 'The price of the car may be higher. Ask: “What do you charge if I pay cash?”'],
        ],
        avoid: ['Signing for extra insurance at the dealer on the same day.', 'Borrowing for longer than you will keep the car.'],
        tools: ['loan'], next: ['buy-used-car', 'car-running-costs', 'personal-loans'], src: [['Moneysmart: Car loans', M + 'loans/car-loans']],
      },
      {
        id: 'buy-used-car', t: 'How do I buy a used car safely?', d: 'A small check can save thousands.', find: 'used car checklist ppsr check finance owing written off inspection private seller dealer warranty roadworthy',
        short: 'Do a PPSR check for about ' + m(2) + ' at ppsr.gov.au. It shows if money is still owed on the car, or if it was stolen or written off. Then pay a mechanic to look at it before you pay the seller.',
        fig: x.flow([['Price', 'Look at ten similar cars'], ['PPSR check', 'With the VIN'], ['Mechanic', 'Before you pay'], ['Transfer', 'Papers on the same day']], 'The steps'),
        body: [
          ['Why the check matters', 'If the old owner still has a loan on it, the lender can take the car from you.'],
          ['Dealer or private?', 'A dealer costs more, but you have stronger rights, and often a legal warranty that depends on age and distance. A private sale has almost none.'],
        ],
        avoid: ['PPSR links in a text. Fake sites charge more.', 'Paying a deposit for a car you have not seen.'],
        tools: ['loan', 'budget'], next: ['car-loans', 'faulty-car', 'car-insurance'], src: [['PPSR', 'https://www.ppsr.gov.au/'], ['Moneysmart: Buying a car', M + 'buying-a-car']],
      },
      {
        id: 'car-running-costs', t: 'What does a car really cost each year?', d: 'Fuel is only one part.', find: 'cost of owning a car per year rego insurance fuel servicing depreciation budget cheaper petrol',
        short: 'Add registration, insurance, fuel, service, tyres and the value that the car loses. A normal car can easily cost ' + m(8000) + ' to ' + m(12000) + ' a year, before a loan.',
        fig: x.bars([['Loses value', 3000, m(3000)], ['Fuel', 2600, m(2600)], ['Registration and insurance', 2300, m(2300)], ['Service and tyres', 1200, m(1200)]], 'One year with an average car (an example)'),
        body: [
          ['Pay less', ['Fuel: use a free app such as FuelCheck or PetrolSpy.', 'Insurance: compare each year.', 'Registration: ask about a concession, and pay yearly if you can.']],
          ['Electric?', 'It is cheaper to run if you can charge at home. Compare the price of insurance too.'],
        ],
        avoid: ['Missing a service. It can end the warranty.', 'Letting registration run out. The fine is large, and your insurance may not pay.'],
        tools: ['car-cost', 'budget', 'loan'], next: ['car-insurance', 'car-loans', 'make-a-budget'], src: [['Moneysmart: Buying a car', M + 'buying-a-car']],
      },
      {
        id: 'car-insurance', t: 'Which car insurance do I need?', d: 'CTP does not pay for damage to cars.', find: 'car insurance ctp third party comprehensive difference cheaper compare agreed value excess young driver',
        short: 'CTP is compulsory and pays only for injured people. Take at least “third party property”, which pays if you damage another car. Comprehensive also pays for yours. Without it, one crash with a costly car can ruin you.',
        fig: x.scale([['CTP', 'People only', 'Compulsory'], ['Third party', 'Other people’s cars', 'The least you should have'], ['Comprehensive', 'Your car too', 'If you cannot replace it']], 'Three levels'),
        body: [
          ['Pay less', ['Compare three prices each year.', 'Choose a higher excess that you can really pay.', 'Say how far you drive and where the car sleeps, and be honest.', 'Pay once a year.']],
          ['Agreed or market value?', 'With agreed value, you know what you get if the car is lost. Market value costs less.'],
        ],
        avoid: ['Letting it renew by itself. Loyal customers often pay more.', 'Hiding a young driver. They may refuse the claim.'],
        tools: ['budget'], next: ['car-accident', 'insurance-refused', 'car-running-costs'], src: [['Moneysmart: Car insurance', M + 'car-insurance']],
      },
      {
        id: 'car-accident', t: 'What do I do after a car accident?', d: 'Photos, names, and no long debate.', find: 'car crash what to do exchange details not my fault other driver no insurance claim demand letter damage',
        short: 'Stop, help, and call 000 if someone is hurt. Take photos of both cars, the plates, the licence and the road. Swap names and insurers. Then call your insurer, even if it was not your fault.',
        fig: x.flow([['Safe', 'Is anyone hurt? 000'], ['Photos', 'Cars, plates, road'], ['Details', 'Name, licence, insurer'], ['Call', 'Your insurer, the same day']], 'In this order'),
        body: [
          ['You have no insurance and it was not your fault', 'You can ask the other driver or their insurer to pay for the repair and a rental car. Write to them with two quotes.'],
          ['You have no insurance and it was your fault', 'Do not ignore the letter. Ask for proof of the cost, and [[/free-debt-help|free help]] to pay in parts. Letters often start with too high a number.'],
        ],
        avoid: ['Saying “it was all my fault” on the road.', 'Signing with a tow truck driver before you call your insurer.'],
        tools: [], next: ['car-insurance', 'insurance-refused', 'cannot-work-ill'], src: [['Moneysmart: Car insurance', M + 'car-insurance']],
      },
      {
        id: 'home-insurance', t: 'How do I choose home insurance?', d: 'Check flood, and the cost to build again.', find: 'home building insurance flood cover underinsured premium too expensive compare sum insured storm bushfire',
        short: 'Insure for what it costs to build the home again today, not for its market price. Look for the words on flood, fire and storm. If the price jumps, ask why, and compare with two others.',
        fig: x.flow([['Rebuild cost', 'Use an online calculator'], ['Flood', 'Is it included?'], ['Excess', 'What can you pay?'], ['Compare', 'Each year']], 'What to look at'),
        body: [
          ['Too little cover', 'Building costs rose a lot. If you are covered for ' + m(500000) + ' and it costs ' + m(700000) + ', you must find ' + m(200000) + '.'],
          ['Make it cheaper', 'Ask for a discount for work that lowers the risk, such as clean gutters, a new roof or shutters. A higher excess helps too.'],
        ],
        avoid: ['Taking out flood cover without looking at your council’s flood map.', 'Paying monthly if it costs more than yearly.'],
        tools: ['percentage'], next: ['insurance-refused', 'contents-insurance', 'after-disaster'], src: [['Moneysmart: Home insurance', M + 'home-insurance']],
      },
      {
        id: 'after-disaster', t: 'Flood, fire or storm: what help is there?', d: 'Call your insurer before you throw things away.', find: 'disaster recovery payment flood bushfire cyclone centrelink 1000 insurance claim emergency grant what to do',
        short: 'Get safe first. Take photos before you clean. Call your insurer, and ask about emergency money. If the government names your area, Centrelink can pay {{au-disaster-adult}} for each adult and {{au-disaster-child}} for each child.',
        fig: x.flow([['Safe', 'Listen to the SES'], ['Photos', 'All rooms, all things'], ['Insurer', 'Ask for quick money'], ['Government', '180 22 66']], 'The first days'),
        body: [
          ['Other help', ['A state grant for food, clothes and repairs.', 'A pause on the home loan, power and phone.', 'Free legal help with your insurer: search “disaster legal help” and your state.']],
          ['Be careful with builders', 'Some come to your door after a storm and ask for cash. Check the licence, and never pay it all first.'],
        ],
        avoid: ['Signing away your claim to a repair company.', 'Taking a quick cash offer before you know the full damage.'],
        tools: [], next: ['insurance-refused', 'home-insurance', 'hardship-request'], src: [['Services Australia: Help in an emergency', 'https://www.servicesaustralia.gov.au/natural-disaster']],
      },
      {
        id: 'insurance-refused', t: 'My insurer said no. What can I do?', d: 'Complain, then go to AFCA for free.', find: 'insurance claim denied rejected dispute afca complaint delay insurer 30 days wear and tear expert report',
        short: 'Ask for the reason and all reports in writing. Send a complaint and say which words in the policy cover you. They have 30 days. Then AFCA can decide for free, and the insurer must follow it if you accept.',
        fig: x.flow([['Reason', 'In writing, with reports'], ['Complain', 'To the insurer'], ['30 days', 'They must answer'], ['AFCA', 'Free, 1800 931 678']], 'The steps'),
        body: [
          ['Your own expert', 'If they say “wear and tear”, ask a builder or mechanic for a short letter with photos. It often changes the result.'],
          ['It takes too long?', 'Delay is also a reason to complain. You do not have to wait for the final answer.'],
        ],
        avoid: ['Taking a small cash offer because you are tired.', 'Hiring a company that takes a part of the claim. AFCA is free.'],
        tools: [], next: ['complain-about-bank', 'home-insurance', 'car-insurance'], src: [['AFCA', 'https://www.afca.org.au/']],
      },
      {
        id: 'life-insurance', t: 'Do I need life insurance?', d: 'Only if someone needs your income.', find: 'life insurance how much cover do i need tpd trauma worth it cost through super parents mortgage',
        short: 'If nobody lives on your income, probably not. If you have children or a home loan with a partner, yes. Check first what you already have in your super.',
        fig: x.flow([['Debts', 'Home loan and others'], ['Living costs', 'For how many years?'], ['Take away', 'Super, savings, cover'], ['The gap', 'What you need']], 'How much?'),
        body: [
          ['An example', `Home loan ${m(400000)}, plus ${m(40000)} a year for ten years, is ${m(800000)}. With ${m(300000)} in super and cover, the gap is ${m(500000)}.`],
          ['Be honest about your health', 'If you leave something out, they may refuse the claim years later.'],
        ],
        avoid: ['Cover sold on TV with no questions. It often costs more and pays in fewer cases.', 'Cancelling old cover before the new one starts.'],
        tools: ['life-cover', 'goal'], next: ['insurance-in-super', 'income-protection', 'make-a-will'], src: [['Moneysmart: Life insurance', M + 'how-life-insurance-works/life-insurance']],
      },
      {
        id: 'income-protection', t: 'Is income protection worth it?', d: 'It pays you if you are ill for a long time.', find: 'income protection insurance worth it 70% salary waiting period benefit period tax deductible inside super self employed',
        short: 'It can pay up to about 70% of your income if you cannot work. It matters most if you have a loan, children or your own business, and little paid sick leave.',
        fig: x.flow([['Ill', 'You stop work'], ['Wait', '30 to 90 days'], ['Paid', 'Up to 70% of income'], ['Until', 'Two years, five, or 65']], 'How it works'),
        body: [
          ['Make it cheaper', 'Choose a longer wait, such as 90 days, if your savings can carry you. You can usually claim the price on tax if you buy it outside super.'],
          ['Look in your super first', 'Many funds have a simple version.'],
        ],
        avoid: ['Buying it before you have a small emergency fund.', 'Two policies. They normally do not pay twice.'],
        tools: ['budget'], next: ['insurance-in-super', 'cannot-work-ill', 'life-insurance'], src: [['Moneysmart: Income protection insurance', M + 'how-life-insurance-works/income-protection-insurance']],
      },
    ],
  };
};
