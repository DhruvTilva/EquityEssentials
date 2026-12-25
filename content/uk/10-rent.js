module.exports = (x) => {
  const m = x.inr;
  return {
    id: 'rent', name: 'Renting', text: 'Your rights, your deposit and what to do when things go wrong.',
    topics: [
      {
        id: 'renters-rights', t: 'What changed for renters in England in 2026?', d: 'No more eviction without a reason.', find: 'renters rights act section 21 abolished may 2026 periodic tenancy pets rent in advance bidding what changed',
        short: 'Since 1 May 2026, a private landlord in England must have a legal reason to make you leave. Your tenancy runs month to month, and you can leave with two months’ notice.',
        fig: x.vs('Before', ['Eviction with no reason', 'Fixed terms', 'Months of rent up front'], 'Now', ['Only for reasons in the law', 'You stay until you or a court end it', 'One month in advance at most']),
        body: [
          ['Also new', ['Rent can go up only once a year.', 'Landlords cannot ask for or take more than the advertised rent.', 'You can ask for a pet, and they need a good reason to say no.', 'They cannot refuse you because you have children or get benefits.']],
          ['Not in England?', 'Scotland already has open-ended tenancies. Wales has “occupation contracts” with usually six months’ notice. Northern Ireland has its own rules.'],
        ],
        avoid: ['Leaving because of a “Section 21” letter that came after 1 May 2026. It is not valid.', 'Thinking that lodgers have the same rights. They do not.'],
        tools: ['budget'], next: ['eviction-notice', 'rent-increase', 'get-deposit-back'], src: [['GOV.UK: Private renting', 'https://www.gov.uk/private-renting'], ['Shelter', 'https://england.shelter.org.uk/housing_advice']],
      },
      {
        id: 'before-you-rent', t: 'What should I check before I rent a home?', d: 'Ten minutes that can save you thousands.', find: 'renting first flat checklist fees holding deposit guarantor references inventory rental scam openrent spareroom',
        short: 'See the home yourself, find out who the landlord is, and never pay before a viewing. A holding deposit can be at most one week’s rent, and the main deposit usually at most five weeks’ rent.',
        fig: x.vs('They may ask for', ['Rent, one month ahead', 'Deposit, up to 5 weeks', 'Holding deposit, 1 week'], 'They may not ask for', ['Viewing or admin fees', 'Paying for references', 'Check-in or check-out fees']),
        body: [
          ['At the viewing', ['Turn on taps and the heating. Look for damp behind the furniture.', 'Ask what you pay for energy and council tax.', 'Check your phone signal.', 'Ask who repairs things, and how fast.']],
          ['On the first day', 'Take photos and a video of every room, with the meters, and send them to the agent by email. It is your best proof later.'],
          ['No guarantor?', 'Ask your council, your university or a charity. Some companies do it for a fee.'],
        ],
        avoid: ['A great flat, a landlord who is “abroad”, and a payment to hold it. It is a scam.', 'Signing without reading how it ends.'],
        tools: ['budget', 'rent-or-buy'], next: ['get-deposit-back', 'renters-rights', 'purchase-scams'], src: [['GOV.UK: How to rent', 'https://www.gov.uk/government/publications/how-to-rent']],
      },
      {
        id: 'get-deposit-back', t: 'How do I get my deposit back?', d: 'A free service decides if you do not agree.', find: 'tenancy deposit protection scheme landlord wont return deposit deductions wear and tear dispute cleaning dps tds mydeposits',
        short: 'Your landlord must protect it in an official scheme within 30 days. When you leave, ask for it in writing. If you do not agree on the amount, the scheme decides for free.',
        fig: x.flow([['Leave it clean', 'And take photos'], ['Ask in writing', 'For the full amount'], ['They must pay', '10 days after you agree'], ['No agreement?', 'The scheme decides, free']], 'When you leave'),
        body: [
          ['What they cannot take money for', 'Normal use: faded paint, a worn carpet, small marks. They cannot ask for new things in place of old ones.'],
          ['It was never protected?', 'You can ask a court for one to three times the deposit. Check the websites of the three schemes: DPS, MyDeposits and TDS.'],
        ],
        avoid: ['Not paying the last month’s rent “from the deposit”.', 'Leaving without a photo of the empty rooms and meters.'],
        tools: [], next: ['before-you-rent', 'renters-rights', 'small-claims'], src: [['GOV.UK: Tenancy deposit protection', 'https://www.gov.uk/tenancy-deposit-protection']],
      },
      {
        id: 'rent-increase', t: 'Can my landlord put my rent up?', d: 'Once a year, with two months’ notice, and you can object.', find: 'rent increase section 13 how much notice challenge tribunal too high market rent form 4a',
        short: 'In England, once a year at most, with the official form and at least two months’ notice. If it is more than similar homes nearby, you can ask a tribunal to decide before the new rent starts.',
        fig: x.flow([['Check the form', 'A text is not enough'], ['Compare', 'Similar homes near you'], ['Talk', 'Offer a fair amount'], ['Tribunal', 'Apply before the start date']], 'You got a notice'),
        body: [
          ['Is it a risk to object?', 'No. The tribunal cannot set more than the landlord asked for, and the new rent usually starts only after its decision.'],
          ['Scotland, Wales, Northern Ireland', 'Also once a year in most cases, but with other notice times and another place to complain.'],
        ],
        avoid: ['Paying the new rent if you do not agree. It can look like you said yes.', 'Stopping the rent completely.'],
        tools: ['percentage', 'budget'], next: ['renters-rights', 'behind-on-rent', 'what-benefits-can-i-get'], src: [['GOV.UK: Rent increases', 'https://www.gov.uk/private-renting/rent-increases'], ['Shelter', 'https://england.shelter.org.uk/housing_advice/private_renting/rent_increases']],
      },
      {
        id: 'behind-on-rent', t: 'I am behind with my rent. Will I lose my home?', d: 'Not at once. Act in the first month.', find: 'rent arrears help eviction three months universal credit housing discretionary council homeless prevention',
        short: 'Not overnight. Talk to your landlord, pay what you can, and offer a small extra amount each month. Then ask your council for help with the gap. Rent is a debt to pay before cards.',
        fig: x.flow([['Tell the landlord', 'Offer a plan in writing'], ['Check benefits', 'You may be missing some'], ['Ask the council', 'Crisis fund or housing help'], ['Get advice', 'Shelter or Citizens Advice']], 'This week'),
        body: [
          ['When does it become very serious?', 'In England, if you owe three months of rent, a court can have to make you leave. Try to stay below that, even with a small payment.'],
          ['Universal Credit is late?', 'Show the landlord your claim. Months that you owe only because a payment had not come yet may not count.'],
          ['Could you lose your home in 56 days?', 'The council must help you to stop it. Ask for the homelessness team.'],
        ],
        avoid: ['Moving out before you get advice. The council may say that you chose to leave.', 'Paying with a payday loan.'],
        tools: ['budget'], next: ['eviction-notice', 'crisis-fund', 'priority-debts'], src: [['Shelter: Rent arrears', 'https://england.shelter.org.uk/housing_advice/eviction/how_to_deal_with_rent_arrears']],
      },
      {
        id: 'eviction-notice', t: 'I got an eviction notice. What happens now?', d: 'You do not have to leave on the date in the letter.', find: 'eviction section 8 possession order notice to quit how long court bailiffs landlord locks changed illegal eviction',
        short: 'Do not move out yet. In England, only a court can make you leave, and that takes months. Check that the notice is right, get free advice, and keep paying the rent.',
        fig: x.flow([['Notice', 'Often 4 months if you did nothing wrong'], ['Court', 'You can answer and go'], ['Court order', 'Usually 14 to 28 days'], ['Bailiffs', 'Only they can remove you']], 'The legal way in England'),
        body: [
          ['Common mistakes that stop it', ['The wrong form or date.', 'Less notice than the law says.', 'No reason from the legal list.', 'In your first year, a landlord cannot use “I want to sell” or “I want to move in”.']],
          ['Changed locks, threats, no water?', 'That is illegal eviction, and a crime. Call the council and, if you are in danger, the police.'],
        ],
        avoid: ['Ignoring the court papers. You usually have 14 days to answer.', 'Going without a place to stay. Ask the council for help before the date.'],
        tools: [], next: ['behind-on-rent', 'renters-rights', 'get-deposit-back'], src: [['GOV.UK: Evictions', 'https://www.gov.uk/private-renting-evictions'], ['Shelter helpline', 'https://england.shelter.org.uk/get_help/helpline']],
      },
      {
        id: 'landlord-repairs', t: 'My landlord will not fix damp, mould or the boiler', d: 'Write it down, then go to the council.', find: 'repairs damp mould boiler broken landlord ignores awaabs law council environmental health disrepair compensation',
        short: 'Report it in writing with photos and a date. The landlord must fix the building, heating, water and electricity, and should fix lost heating very fast. No answer? Ask the council to inspect.',
        fig: x.flow([['Report it', 'Email with photos'], ['Remind them', 'With a date'], ['Council', 'Environmental health team'], ['Ombudsman or court', 'For the money you lost']], 'What to do'),
        body: [
          ['Keep proof', 'Write down each call, the room temperature, doctor visits, and what you spent on heaters.'],
          ['Council or housing association?', 'Use its complaint steps, and then the Housing Ombudsman, free. There are strict time limits for dangerous damp and mould.'],
        ],
        avoid: ['Stopping the rent. You can lose your home for that.', 'Accepting “you must open the windows more” as the only answer.'],
        tools: [], next: ['renters-rights', 'rent-increase', 'complain-ombudsman'], src: [['Shelter: Repairs', 'https://england.shelter.org.uk/housing_advice/repairs'], ['Housing Ombudsman', 'https://www.housing-ombudsman.org.uk/']],
      },
    ],
  };
};
