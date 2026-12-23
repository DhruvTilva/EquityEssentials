module.exports = (x) => {
  const m = x.inr, f = x.fact, on = f('ca-rent-on'), up = Math.round(2000 * on) / 100;
  return {
    id: 'rent', name: 'Renting', text: 'Deposits, rent increases, repairs and notices.',
    topics: [
      {
        id: 'rent-increase', t: 'How much can my rent go up?', d: 'It depends on your province.', find: 'rent increase guideline 2027 ontario bc quebec manitoba nova scotia alberta limit notice 90 days exempt building',
        short: 'Some provinces set a limit for each year. For 2027, it is {{ca-rent-on}} in Ontario and {{ca-rent-bc}} in BC. Alberta, Saskatchewan and some others have no limit, but there are rules about notice.',
        fig: x.bars([['Nova Scotia', f('ca-rent-ns'), '{{ca-rent-ns}}'], ['Manitoba', f('ca-rent-mb'), '{{ca-rent-mb}}'], ['BC', f('ca-rent-bc'), '{{ca-rent-bc}}'], ['Ontario', on, '{{ca-rent-on}}']], 'The most a landlord may add in 2027'),
        body: [
          ['An example', `In Ontario, rent of ${m(2000)} can go up by ${m(up)}, once in 12 months, with 90 days’ written notice.`],
          ['Is my home covered?', 'In Ontario, homes first lived in after November 15, 2018 have no limit. Ask when the building was first used.'],
          ['Quebec', 'You can refuse the increase and keep your home. Answer in writing within one month.'],
        ],
        avoid: ['Paying more because of a text message. Ask for the proper form.', 'Thinking that the limit is for new tenants too. It usually is not.'],
        tools: ['percentage', 'budget'], next: ['repairs-not-done', 'eviction-notice', 'renting-first-time'], src: [['Ontario: Residential rent increases', 'https://www.ontario.ca/page/residential-rent-increases'], ['BC: Rent increases', 'https://www2.gov.bc.ca/gov/content/housing-tenancy/residential-tenancies/rent-rtb/rent-increases']],
      },
      {
        id: 'renting-first-time', t: 'What should I check before I rent a home?', d: 'Look at it, then sign, then pay.', find: 'rent apartment checklist lease deposit first last month documents landlord ask credit check sin',
        short: 'See the home, check that the person may rent it, read the lease and take photos on the first day. Never send money before you have seen it and signed.',
        fig: x.flow([['See it', 'In person or by live video'], ['Check', 'Who owns it?'], ['Read', 'The standard lease'], ['Photos', 'On the first day']], 'Before you move in'),
        body: [
          ['What may they ask for?', 'Income, references and a credit check. You do not have to give your SIN.'],
          ['Is it all included?', 'Ask about heat, power, water, internet, parking and laundry.'],
        ],
        avoid: ['A great home at a very low price, with an owner who is “abroad”. It is a scam.', 'Paying cash without a receipt.'],
        tools: ['budget', 'rent-or-buy'], next: ['security-deposit', 'rental-scam', 'tenant-insurance'], src: [['CMHC: Renting a home', 'https://www.cmhc-schl.gc.ca/']],
      },
      {
        id: 'security-deposit', t: 'How do I get my deposit back?', d: 'Each province has its own limit.', find: 'damage deposit security deposit return days bc alberta ontario last month rent quebec illegal half month',
        short: 'It depends on where you live. In Ontario, a landlord can only take last month’s rent, not a damage deposit. In Quebec, deposits are not allowed. In BC, it is up to half a month, returned within 15 days.',
        fig: x.scale([['Ontario', 'Last month’s rent only', 'No damage deposit'], ['Quebec', 'None', 'They may not ask for it'], ['BC', 'Half a month', 'Back in 15 days'], ['Alberta', 'One month', 'Back in 10 days']], 'What a landlord may take'),
        body: [
          ['Protect it', ['Photos on the first and last day.', 'Walk through with the landlord, and sign the list.', 'Give your new address in writing.']],
          ['They keep it?', 'Send a short letter with a date. Then apply to the rental board. In BC, you may get double if they missed the date.'],
        ],
        avoid: ['Leaving the last month unpaid because you think the deposit covers it, where that is not allowed.', 'Paying for normal wear, such as old paint.'],
        tools: [], next: ['moving-out', 'small-claims', 'renting-first-time'],
      },
      {
        id: 'cannot-pay-rent', t: 'I cannot pay my rent this month', d: 'Talk first. A notice is not an eviction.', find: 'behind on rent arrears help rent bank n4 notice seven days ontario eviction prevention late payment',
        short: 'Tell your landlord now and offer a date and a sum. Then call 211 and ask for the rent bank or eviction help. If you get a notice, you still have time: only a board or court can order you to leave.',
        fig: x.flow([['Write', 'A date and a sum'], ['211', 'Rent bank'], ['Pay all of it', 'It often stops the case'], ['Hearing', 'Always go']], 'What to do'),
        body: [
          ['Time is short', 'In Ontario, a notice for unpaid rent now gives you only seven days to pay before the landlord can apply to the board. In BC, you have five days to pay or to dispute it.'],
          ['Get free legal help', 'Community legal clinics and tenant lines help with forms and hearings.'],
        ],
        avoid: ['Moving out because of a letter.', 'Stopping the rent because of repairs. You can lose your home.'],
        tools: ['budget'], next: ['eviction-notice', 'no-money-before-payday', 'social-assistance'], src: [['211 Canada', 'https://211.ca/'], ['Steps to Justice (Ontario)', 'https://stepstojustice.ca/']],
      },
      {
        id: 'eviction-notice', t: 'My landlord wants me to leave. Do I have to?', d: 'Not without the right reason and form.', find: 'eviction notice n12 landlord own use renoviction rights compensation 60 days fixed term month to month ontario bc',
        short: 'Not at once. They need a legal reason, the right form and enough time. If you do not agree, you can stay until a board or court decides. They may not change the locks.',
        fig: x.vs('They may not', ['Change the locks', 'Cut power or heat', 'Throw out your things'], 'They must', ['Use the right form', 'Give enough notice', 'Get an order']),
        body: [
          ['“My family will move in”', 'In most provinces, this needs two or more months of notice, and often money for you. Check the rules, because Ontario changed them in 2026.'],
          ['The lease ends. Must I go?', 'In Ontario, BC and Quebec, usually not. It goes on by the month, or is renewed.'],
          ['Offered cash to leave?', 'You can say no, or ask for more. Never sign on the same day.'],
        ],
        avoid: ['Missing the hearing. They can decide without you.', 'Missing the short time to dispute a notice in BC and other provinces.'],
        tools: [], next: ['cannot-pay-rent', 'moving-out', 'rent-increase'], src: [['Ontario Landlord and Tenant Board', 'https://tribunalsontario.ca/ltb/'], ['BC Residential Tenancy Branch', 'https://www2.gov.bc.ca/gov/content/housing-tenancy/residential-tenancies']],
      },
      {
        id: 'repairs-not-done', t: 'My landlord does not fix things. What can I do?', d: 'Write it down, then go to the city.', find: 'landlord won’t repair heat mold bed bugs broken property standards inspector rent reduction tenant rights',
        short: 'Send a message with photos and a date. For no heat, water or safe locks, call the city’s bylaw office at once. If it still is not fixed, the rental board can order repairs or money back.',
        fig: x.flow([['Write', 'Photos and a date'], ['City inspector', 'Free'], ['Rental board', 'Repairs or lower rent'], ['Keep paying', 'Always']], 'What to do'),
        body: [
          ['How fast?', 'Heat in winter: the same day. A dripping tap can take some weeks.'],
          ['Can I fix it and take it off the rent?', 'Only in a few cases, and with rules. Ask the board or a tenant line first.'],
        ],
        avoid: ['Only calling. Leave a written trail.', 'Stopping the rent.'],
        tools: [], next: ['rent-increase', 'eviction-notice', 'security-deposit'],
      },
      {
        id: 'moving-out', t: 'How do I end my lease early?', d: 'Find someone, or agree in writing.', find: 'break lease early sublet assign notice 60 days one month penalty ontario bc alberta move out job',
        short: 'Ask the landlord to agree in writing. If not, look for someone to take over the lease (“assign”) or to rent for a time (“sublet”). The landlord must also try to find a new tenant.',
        fig: x.scale([['Month to month', 'Ontario 60 days, BC 1 month', 'Just give notice'], ['Fixed term', 'Agree, assign or sublet', 'Or pay until re-rented'], ['Violence at home', 'Special short notice', 'In most provinces']], 'What you need'),
        body: [
          ['Leaving to be safe', 'If you leave because of violence, most provinces let you end the lease quickly without a penalty. See [[/money-abuse|money and abuse]].'],
          ['On the last day', 'Clean, take photos, give back the keys and ask for a receipt.'],
        ],
        avoid: ['Just leaving. You can owe months of rent.', 'A notice by text only, where the law wants paper.'],
        tools: ['budget'], next: ['security-deposit', 'renting-first-time', 'eviction-notice'],
      },
      {
        id: 'tenant-insurance', t: 'Do I need tenant insurance?', d: 'About the price of two coffees a week.', find: 'renters insurance tenant insurance cost canada what covers liability fire water damage roommate',
        short: 'Yes, in most cases. It often costs about ' + m(25) + ' to ' + m(40) + ' a month. It covers your things, a hotel after a fire, and damage that you cause to others. The landlord’s insurance does not cover you.',
        fig: x.vs('It covers', ['Your things', 'A place to stay', 'Damage you cause by accident'], 'It often does not', ['A roommate’s things', 'Floods, unless you add it', 'Expensive bikes or rings, above a limit']),
        body: [
          ['Why is liability important?', 'If your bath runs over and damages three flats below, the bill can be tens of thousands of dollars.'],
          ['Make a list', 'Film each room with your phone and save it online.'],
        ],
        avoid: ['Choosing “actual cash value” without knowing it. You get the price of old things.', 'Thinking that your parents’ policy always covers you.'],
        tools: ['budget'], next: ['home-insurance', 'renting-first-time', 'insurance-claim-refused'],
      },
    ],
  };
};
