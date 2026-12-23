module.exports = (x) => {
  const m = x.inr, T = [['Tenants’ unions and advice in each state', 'https://www.tenants.org.au/']];
  return {
    id: 'rent', name: 'Renting', text: 'Your rights as a renter, from the first look to the bond.',
    topics: [
      {
        id: 'renting-first-time', t: 'How do I get a rental home?', d: 'Have your papers ready before you look.', find: 'rental application tips first time no rental history documents rent bidding 100 points id share house',
        short: 'Prepare one folder: ID, payslips, bank savings and one or two people who can speak for you. Send your application on the day you see the home. Plan about 30% of your income for rent, if you can.',
        fig: x.flow([['Folder', 'ID, pay, references'], ['See it', 'In person'], ['Apply', 'The same day'], ['Sign', 'Then pay bond and rent']], 'The steps'),
        body: [
          ['What you pay at the start', 'Usually four weeks of rent as a bond and two weeks of rent. For ' + m(600) + ' a week, that is about ' + m(3600) + '.'],
          ['No rental history?', 'Ask a boss or teacher to write for you, show savings, or start with a room in a share house.'],
          ['They want too much', 'In most states, agents may not ask for offers above the price, and may not make you pay for a rental app.'],
        ],
        avoid: ['Paying before you have seen the home. It may be a scam.', 'Giving your bank password to an app.'],
        tools: ['budget'], next: ['bond-back', 'share-house', 'rental-scam'], src: T,
      },
      {
        id: 'rent-increase', t: 'How much can my rent go up?', d: 'Once in 12 months in every state.', find: 'rent increase rules notice 60 days how often nsw victoria queensland challenge unfair tribunal limit',
        short: 'In every state, rent can normally go up only once in 12 months, and you must get written notice, often 60 to 90 days. There is no limit on the amount in most places, but you can ask the tribunal to say if it is too much.',
        fig: x.flow([['Notice', 'Is it in writing? How many days?'], ['Compare', 'Similar homes nearby'], ['Answer', 'Offer a lower amount'], ['Tribunal', 'Within the time limit']], 'What to do'),
        body: [
          ['What to write', `“Similar homes here cost ${m(580)}. I pay on time and look after the home. I can pay ${m(585)} and sign for 12 months.”`],
          ['ACT', 'It has a real limit that is linked to prices. Above that, the landlord must ask the tribunal or you.'],
          ['In a fixed contract?', 'Rent can go up during it only if the contract says so, and how much.'],
        ],
        avoid: ['Stopping the old rent. Keep paying it while you ask.', 'Missing the short time limit to go to the tribunal.'],
        tools: ['percentage', 'budget'], next: ['rent-assistance', 'eviction-notice', 'repairs-not-done'], src: T,
      },
      {
        id: 'cannot-pay-rent', t: 'I cannot pay my rent this week', d: 'Tell them today, and offer a plan.', find: 'rent arrears behind on rent 14 days eviction payment plan help pay rent emergency bond loan state',
        short: 'Write to the agent today, say when you can pay, and offer small extra payments. Then ask your state’s housing office for help with rent that is late. In most states, they cannot evict you if you catch up in time.',
        fig: x.flow([['Write', 'Today, with a date'], ['Pay a part', 'It shows good will'], ['Ask the state', 'Rent help or a loan'], ['Advice', 'Call your tenants’ union']], 'What to do'),
        body: [
          ['When can they act?', 'Usually after 14 days late, and then they still need a notice and, if you stay, a tribunal order.'],
          ['Where to ask', ['State housing: “rent arrears help” or “RentAssist”.', 'The Salvation Army and Vinnies.', '[[/rent-assistance|Rent Assistance]] if you get Centrelink.']],
        ],
        avoid: ['Moving out in the night. You still owe the rent and lose the bond.', 'Paying rent with a payday loan.'],
        tools: ['budget'], next: ['eviction-notice', 'no-money-before-payday', 'rent-assistance'], src: T,
      },
      {
        id: 'eviction-notice', t: 'I got an eviction notice. Must I leave?', d: 'A notice is not an order.', find: 'eviction notice no grounds notice to vacate days tribunal ncat vcat stay longer locks changed',
        short: 'Not yet. Check the reason and the date. Many states no longer allow a landlord to end a lease without a reason. Only a tribunal or court can order you to go, and only police or a sheriff can remove you.',
        fig: x.flow([['Read', 'Reason, date, signature'], ['Call', 'Your tenants’ union, free'], ['Go', 'To the tribunal hearing'], ['Ask', 'For more time']], 'What to do'),
        body: [
          ['Common reasons that may be allowed', ['The owner sells or moves in.', 'Large repairs.', 'Rent is late.']],
          ['Go to the hearing', 'If you do not go, you usually lose. Tell them about children, illness and what you have tried.'],
          ['The locks were changed?', 'That is not legal. Call the police and the tenants’ union.'],
        ],
        avoid: ['Leaving because of a phone call or a text.', 'Stopping the rent.'],
        tools: [], next: ['cannot-pay-rent', 'moving-out', 'rent-increase'], src: T,
      },
      {
        id: 'bond-back', t: 'How do I get my bond back?', d: 'Photos on the first day decide it.', find: 'rental bond refund claim agent wants cleaning dispute fair wear and tear condition report days lodged authority',
        short: 'Clean, take photos of every room, and claim the bond online yourself. You do not have to wait for the agent. If they want to keep some of it, they must prove why at the tribunal.',
        fig: x.vs('You do not pay for', ['Faded paint', 'Worn carpet', 'Small marks from use'], 'You may pay for', ['Holes and stains', 'Dirt', 'Unpaid rent']),
        body: [
          ['On the first day', 'Fill in the condition report with care, add photos and send it by email. It is your best proof.'],
          ['Is my bond safe?', 'The agent must give it to a state office, and you should get a number. If not, call the state bond office.'],
          ['Must I pay a carpet cleaner?', 'In most states only if the home needs it, or if you had a pet and agreed to it.'],
        ],
        avoid: ['Using the bond as the last rent. It is not allowed.', 'Signing an empty refund form.'],
        tools: [], next: ['moving-out', 'renting-first-time', 'small-claims'], src: T,
      },
      {
        id: 'repairs-not-done', t: 'The landlord does not fix things', d: 'Urgent repairs have special rules.', find: 'urgent repairs rental landlord not fixing hot water heating mould tenant pay and claim back limit tribunal',
        short: 'Ask in writing with photos. For urgent things such as no hot water, gas leaks or a broken toilet, call at once. If nobody helps, you can often pay for the repair up to a limit and get the money back.',
        fig: x.flow([['Write', 'Photos and a date'], ['Urgent?', 'Call and email'], ['Pay yourself', 'Up to your state’s limit'], ['Tribunal', 'Repairs, less rent']], 'What to do'),
        body: [
          ['Mould', 'If it comes from a leak or bad air flow, it is the owner’s job. Tell them early, and keep the room open and dry.'],
          ['Minimum rules', 'Many states say that a home must have safe power, locks, hot water and, in some states, heating.'],
        ],
        avoid: ['Stopping the rent. You can lose the home.', 'Paying for a repair without checking the limit first.'],
        tools: [], next: ['rent-increase', 'eviction-notice', 'small-claims'], src: T,
      },
      {
        id: 'moving-out', t: 'How do I leave a rental the right way?', d: 'Give notice on paper, on time.', find: 'end lease early break lease fee notice period 21 days 28 days moving out checklist relet',
        short: 'In a contract without an end date, you usually give 21 to 28 days’ notice in writing. If you leave a fixed contract early, you may have to pay a fee, often one to four weeks of rent. Ask how it is counted.',
        fig: x.flow([['Notice', 'In writing, keep a copy'], ['Bills', 'Power, internet, mail'], ['Clean', 'And take photos'], ['Keys', 'Get a receipt']], 'The last weeks'),
        body: [
          ['Pay less when you leave early', 'Help the agent find a new person fast. The owner must try too, and cannot take rent from two people.'],
          ['When you may leave without a fee', 'In many states: family violence, a home that is not safe, or an offer of public or aged care housing.'],
        ],
        avoid: ['Giving notice by phone only.', 'Leaving things behind. You may pay to remove them.'],
        tools: ['budget'], next: ['bond-back', 'renting-first-time', 'share-house'], src: T,
      },
      {
        id: 'share-house', t: 'How do we share costs in a share house?', d: 'Look whose name is on the lease.', find: 'share house bills split flatmate not paying rent co tenant sub tenant bond leave lease',
        short: 'If all names are on the lease, each of you can be asked for the whole rent. If only one is, you rent from that person. Write down who pays what, and put bills in more than one name.',
        fig: x.vs('All on the lease', ['The same rights', 'You can owe for others'], 'You rent a room from one', ['You owe only your part', 'Fewer rights in some states']),
        body: [
          ['One page is enough', 'Rent for each room, who pays the bills, how much notice to leave, and who holds which part of the bond.'],
          ['A flatmate does not pay', 'Talk early. Pay the full rent if you can, so you keep the home, and claim it back later.'],
        ],
        avoid: ['Moving out without taking your name off the lease and the bond.', 'Giving cash for a bond without a receipt.'],
        tools: ['budget'], next: ['renting-first-time', 'bond-back', 'contents-insurance'], src: T,
      },
      {
        id: 'contents-insurance', t: 'Do I need insurance as a renter?', d: 'The owner’s insurance does not cover your things.', find: 'renters contents insurance worth it cost what does it cover flood theft laptop outside home',
        short: 'It pays if your things are stolen, burned or damaged. Add up what it would cost to buy everything again. If you could not pay that, it is worth a look. The liability part also helps if you damage someone else’s home.',
        fig: x.bars([['Phone and laptop', 3000, m(3000)], ['Furniture', 6000, m(6000)], ['Clothes', 3500, m(3500)], ['Kitchen', 2500, m(2500)]], 'What it can cost to start again (an example)'),
        body: [
          ['Ask before you buy', ['Is flood covered?', 'Is my bike or laptop covered outside the home?', 'Are my flatmate’s things covered? Usually not.']],
          ['Pay less', 'Choose a higher excess, and pay once a year if you can.'],
        ],
        avoid: ['Insuring for too little. You get less when you claim.', 'Letting it renew without comparing.'],
        tools: ['budget'], next: ['home-insurance', 'insurance-refused', 'share-house'], src: [['Moneysmart: Contents insurance', 'https://moneysmart.gov.au/home-insurance/contents-insurance']],
      },
    ],
  };
};
