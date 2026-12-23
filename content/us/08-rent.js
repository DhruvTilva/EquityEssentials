module.exports = (x) => {
  const m = x.inr, pay = x.run('take-home', { salary: 48000, state: 'OH', status: 'single', per: '12', give: 0, health: 0, local: 0 });
  return {
    id: 'rent', name: 'Renting', text: 'Get approved, keep your deposit and know your rights.',
    topics: [
      {
        id: 'how-much-rent', t: 'How much rent can I afford?', d: 'Landlords use one rule. Your budget needs another.', find: '30% rule 3 times rent income apartment afford roommates 40x',
        short: `Many landlords want you to earn three times the rent before tax. For your own budget, look at take-home pay. On ${m(48000)} a year in Ohio you take home about ${m(pay.main)} a month, so ${m(1200)} is already a large part.`,
        fig: x.bars([['Pay before tax', 4000, m(4000)], ['Take-home pay', pay.main, m(pay.main)], ['30% of pay before tax', 1200, m(1200)]], `Each month on ${m(48000)} a year`),
        body: [
          ['Add these to the rent', ['Power, water, gas and internet.', 'Parking and pet fees.', 'Renters insurance.', 'The cost of getting to work.']],
          ['Rent is too high everywhere?', 'A roommate, a longer lease, or a move in winter often cuts the price. Ask for one free month and spread it over the year.'],
        ],
        avoid: ['Taking a cheaper home far away and spending the difference on the car.', 'Forgetting the move itself: first month, deposit and truck.'],
        tools: ['budget', 'take-home', 'rent-or-buy'], next: ['get-approved-apartment', 'make-a-budget', 'ready-to-buy-a-home'],
      },
      {
        id: 'get-approved-apartment', t: 'How do I rent with bad credit or no credit?', d: 'Show proof that you pay, in other ways.', find: 'apartment application denied credit check cosigner guarantor eviction record rental history',
        short: 'Bring proof: pay stubs, bank statements and a letter from your last landlord. Offer a larger deposit where the law allows it, or a cosigner. Small landlords are often more flexible than big companies.',
        fig: x.flow([['Check your reports', 'Credit and rental history'], ['Prepare a folder', 'ID, pay, references'], ['Be open first', 'Explain before they find it'], ['Offer something', 'Cosigner or bigger deposit']], 'Before you apply'),
        body: [
          ['You were refused?', 'If a report was the reason, the landlord must tell you which company it came from. You can then get a free copy and dispute mistakes.'],
          ['Save on application fees', 'Ask for the minimum score and income before you pay. Some states limit the fee.'],
        ],
        avoid: ['Sending money before you have seen the place and met someone who can prove they own or manage it.', 'Using someone else’s name or fake pay stubs.'],
        tools: ['budget'], next: ['rental-scams', 'build-credit', 'read-a-lease'], src: [['CFPB: Tenant screening', 'https://www.consumerfinance.gov/consumer-tools/']],
      },
      {
        id: 'read-a-lease', t: 'What should I check before I sign a lease?', d: 'Ten minutes of reading that saves months of trouble.', find: 'lease agreement rental contract break lease clause rent increase fees renewal',
        short: 'Check the full monthly cost, how to end the lease early, who repairs what, and what happens when it ends. Anything the landlord promised must be written in it.',
        fig: x.flow([['Money', 'Rent, fees, late charges'], ['Ending', 'Notice, early exit, renewal'], ['Repairs', 'Who pays, and how fast'], ['Rules', 'Guests, pets, subletting']], 'Read these four parts twice'),
        body: [
          ['Ask these questions', ['How much did the rent rise last year?', 'Does the lease renew by itself?', 'What does it cost to leave early?', 'Which bills are not included?']],
          ['On the day you move in', 'Film every room, open every tap, and email the video to the landlord. It is your best proof when you [[/get-deposit-back|want your deposit back]].'],
          ['Need to leave early?', 'Offer to find a new tenant. In most states, the landlord must try to rent the place again. People on active military duty, and in many states victims of abuse, have special rights to leave.'],
        ],
        avoid: ['Signing on a phone screen without reading.', 'Trusting “we never charge that fee”.', 'Paying in cash without a receipt.'],
        tools: ['budget'], next: ['get-deposit-back', 'how-much-rent', 'renters-insurance'],
      },
      {
        id: 'get-deposit-back', t: 'How do I get my security deposit back?', d: 'Photos, a forwarding address and one firm letter.', find: 'security deposit landlord kept return days normal wear and tear demand letter',
        short: 'Clean, take photos, and give your new address in writing. States set a deadline, often 14 to 60 days, and the landlord must usually list every cost. Normal wear is not your bill.',
        fig: x.vs('Normal wear', ['Small nail holes', 'Faded paint', 'Worn carpet'], 'Damage', ['Large holes', 'Broken doors or windows', 'Burns and stains']),
        body: [
          ['No money by the deadline?', 'Send a short letter: the address, the dates, the amount and a new date, such as 10 days. Say that you will go to small claims court. In many states, a landlord who keeps it unfairly must pay two or three times the amount.'],
          ['Before you leave', ['Give notice in writing, on time.', 'Ask for a walk-through together.', 'Film the empty rooms.', 'Return all keys and get that in writing.']],
        ],
        avoid: ['Using the deposit as your last month’s rent without permission.', 'Leaving without giving an address.'],
        tools: [], next: ['small-claims', 'read-a-lease', 'cannot-pay-rent'], src: [['USAGov: Tenant rights', 'https://www.usa.gov/tenant-rights']],
      },
      {
        id: 'cannot-pay-rent', t: 'I cannot pay rent this month. What can I do?', d: 'Talk early, get help fast, and never skip a court date.', find: 'eviction notice rent assistance late rent help 211 court landlord lockout',
        short: 'Tell your landlord before the due date and offer a plan in writing. Call 211 the same day for rent help near you. A notice is not an eviction. Only a court can make you leave.',
        fig: x.flow([['Talk', 'Offer part now, the rest by a date'], ['Call 211', 'Ask for rent assistance'], ['Get a lawyer', 'Free at many legal aid offices'], ['Go to court', 'Always, with your papers']], 'What to do, in order'),
        body: [
          ['What a landlord may not do', ['Change the locks or remove your things without a court order.', 'Cut off power, water or heat.', 'Evict you because you asked for repairs. Most states ban this.']],
          ['You got court papers?', 'Answer by the date and go. Many people win more time or a payment plan simply because they came.'],
        ],
        avoid: ['Moving out because of one letter.', 'Paying in cash without a receipt.', 'Taking a payday loan for rent.'],
        tools: ['budget'], next: ['find-help', 'paycheck-to-paycheck', 'housing-help'], src: [['211: Local help', 'https://www.211.org/'], ['LawHelp.org', 'https://www.lawhelp.org/']],
      },
      {
        id: 'renters-insurance', t: 'Is renters insurance worth it?', d: 'Usually yes. It often costs less than a pizza a month.', find: 'renters insurance cost cover theft fire liability apartment landlord requires',
        short: 'Yes, for most people. It often costs around $15 to $25 a month. It pays for your things after fire or theft, a hotel if you cannot live at home, and claims if someone gets hurt at your place.',
        fig: x.vs('It covers', ['Your things, even away from home', 'A hotel after a fire', 'A guest who is hurt', 'Water damage you cause next door'], 'It does not cover', ['Floods and earthquakes', 'Your roommate’s things', 'The building itself']),
        body: [
          ['Choose well', ['Pick “replacement cost”, so you get the price of a new item, not a used one.', 'Choose a deductible you could pay tomorrow.', 'Ask your car insurer for a joint price.']],
          ['Your landlord’s insurance', 'It covers the building only. Nothing of yours.'],
        ],
        avoid: ['Guessing what your things are worth. Add up your phone, laptop, clothes and furniture.', 'Forgetting to add an expensive ring or bike.'],
        tools: ['budget'], next: ['read-a-lease', 'home-insurance', 'car-insurance-cost'],
      },
    ],
  };
};
