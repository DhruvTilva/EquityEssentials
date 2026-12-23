module.exports = (x) => {
  const m = x.inr, S = 'https://www.servicesaustralia.gov.au/', H = 'https://www.health.gov.au/';
  return {
    id: 'health', name: 'Health costs', text: 'Medicare, medicine and private cover.',
    topics: [
      {
        id: 'medicare-covers', t: 'What does Medicare pay for?', d: 'And what it does not.', find: 'medicare what is covered public hospital free gp specialist dental glasses physio not covered card enrol',
        short: 'It pays for treatment in a public hospital, and all or part of the cost of doctors, tests and scans. It usually does not pay for dentists, glasses, physio or the ambulance.',
        fig: x.vs('Medicare pays', ['Public hospital', 'All or a part of a doctor visit', 'Many tests and scans', 'Eye tests'], 'Usually not', ['Dentist', 'Glasses', 'Ambulance', 'Most physio']),
        body: [
          ['Get your money faster', 'Add your bank account in the Medicare app. Refunds often come the next day.'],
          ['The safety net', 'If you spend a lot on doctors in a year, Medicare pays more for the rest of it. Couples and families must register. It is free.'],
        ],
        avoid: ['Not registering as a family for the safety net.', 'Going without care because you fear the bill. Ask for the price first.'],
        tools: [], next: ['bulk-billing', 'ambulance-cost', 'cheaper-medicine'], src: [['Services Australia: Medicare', S + 'medicare']],
      },
      {
        id: 'bulk-billing', t: 'How do I find a doctor who does not charge?', d: 'Ask: “Do you bulk bill?”', find: 'bulk billing gp near me free doctor out of pocket gap fee urgent care clinic free telehealth',
        short: 'Bulk billing means that you pay nothing. Many more clinics do it since November 2025, for adults without a card too. Use the free Service Finder on healthdirect, and ask when you book.',
        fig: x.vs('Bulk billed', ['You pay ' + m(0), 'You show your Medicare card'], 'With a gap', ['You pay the bill', 'Medicare gives a part back', 'Often ' + m(40) + ' or more is left']),
        body: [
          ['Urgent but not life-threatening?', 'Medicare Urgent Care Clinics are free, open late, and you need no appointment.'],
          ['At night', 'Call healthdirect on 1800 022 222. A nurse helps you for free, at any time.'],
        ],
        avoid: ['Thinking that all doctors in one clinic charge the same.', 'Using the emergency room for a cold. You may wait for hours.'],
        tools: [], next: ['medicare-covers', 'specialist-costs', 'cheaper-medicine'], src: [['healthdirect: Find a service', 'https://www.healthdirect.gov.au/australian-health-services']],
      },
      {
        id: 'cheaper-medicine', t: 'How do I pay less for medicine?', d: 'Ask for the generic and a 60-day script.', find: 'pbs cost prescription 25 dollars concession 7.70 safety net generic 60 day chemist cheap',
        short: 'Medicine on the government list costs up to {{au-pbs-general}}, or {{au-pbs-concession}} with a concession card. Ask for the cheaper brand with the same content, and ask your doctor if you can have 60 days on one script.',
        fig: x.bars([['12 scripts at the full price', 12 * x.fact('au-pbs-general'), m(12 * x.fact('au-pbs-general'))], ['6 scripts of 60 days', 6 * x.fact('au-pbs-general'), m(6 * x.fact('au-pbs-general'))]], 'One medicine for a year'),
        body: [
          ['The PBS safety net', 'After your family has paid {{au-net-general}} in a year, or {{au-net-concession}} with a card, the rest of the year is much cheaper or free. Ask the chemist to keep your record. These limits change each January.'],
          ['Compare shops', 'Chemists can charge less than the limit. Ask for the price before they fill the script.'],
        ],
        avoid: ['Skipping doses to save money. Talk to the chemist.', 'Going to a different chemist each time without a record of what you paid.'],
        tools: ['budget'], next: ['concession-cards', 'bulk-billing', 'medicare-covers'], src: [['PBS', 'https://www.pbs.gov.au/']],
      },
      {
        id: 'private-health-worth-it', t: 'Is private health insurance worth it?', d: 'Compare it with the extra tax.', find: 'private health insurance worth it hospital cover extras cheapest compare privatehealth.gov.au lifetime loading age 31 no claim',
        short: 'You can use public hospitals without it. It gives you a choice of doctor and a shorter wait for planned operations. If you earn more than {{au-mls-single}} alone, basic cover may cost less than the extra tax.',
        fig: x.vs('It may be worth it', ['Your income is over the limit', 'You plan a baby or an operation', 'You want your own doctor'], 'Maybe not', ['Low income and healthy', 'You only want “extras”', 'You cannot pay the gap']),
        body: [
          ['The age rule', 'If you join hospital cover after 30, the price goes up {{au-cover-load}} for each year that you waited. It goes away after ten years of cover.'],
          ['Extras: do the sum', 'Add up what you got back last year for teeth and glasses. If it is less than the price, put the money in savings.'],
          ['Compare for free', 'Use privatehealth.gov.au. It shows all funds. Many other sites do not. Prices usually change on 1 April.'],
        ],
        avoid: ['Paying for years without reading what is not covered.', 'Changing funds without asking them to count your waiting time.'],
        tools: ['budget', 'percentage'], next: ['medicare-surcharge', 'specialist-costs', 'ambulance-cost'], src: [['privatehealth.gov.au', 'https://www.privatehealth.gov.au/']],
      },
      {
        id: 'ambulance-cost', t: 'Does an ambulance cost money?', d: 'It depends on your state.', find: 'ambulance bill cost cover membership victoria nsw queensland free medicare not covered subscription',
        short: 'Often yes, and Medicare does not pay. It is free for people who live in Queensland and Tasmania. In other states, a bill can be some hundred dollars to more than ' + m(1000) + '. Cover costs much less.',
        fig: x.flow([['Queensland, Tasmania', 'Free for residents'], ['Other states', 'You may get a bill'], ['Get cover', 'A yearly membership'], ['Card holders', 'Often free']], 'Who pays?'),
        body: [
          ['How to get cover', ['Victoria, South Australia, the NT and country WA have a membership.', 'In other places, ask a health fund for “ambulance only” cover.', 'Check if it works in other states too.']],
          ['You got a bill', 'Ask for hardship help or time to pay. With a concession card, send it in, because the bill may be cancelled.'],
        ],
        avoid: ['Not calling 000 because of the price. Call first, and sort out the bill later.', 'Thinking that extras cover always includes it.'],
        tools: [], next: ['medicare-covers', 'private-health-worth-it', 'concession-cards'], src: [['privatehealth.gov.au: Ambulance', 'https://www.privatehealth.gov.au/health_insurance/what_is_covered/ambulance.htm']],
      },
      {
        id: 'cheap-dentist', t: 'How can I get cheaper dental care?', d: 'Children may get it for free.', find: 'free dentist child dental benefits schedule public dental waiting list concession card payment plan dental school teeth cost',
        short: 'Children in families that get some Centrelink help can have up to {{au-child-dental}} of basic care over two years. Adults with a concession card can use public dentists, but there is often a waiting list.',
        fig: x.scale([['Children', 'Medicare scheme', 'Up to {{au-child-dental}}'], ['Card holders', 'Public dental clinic', 'Low cost, long wait'], ['Everyone', 'University clinics', 'Cheaper, takes longer']], 'Where to look'),
        body: [
          ['Pain now?', 'Tell the public clinic. Urgent cases go first.'],
          ['Ask for a plan', 'Ask the dentist for a written price and what can wait. Get a second price for large work.'],
        ],
        avoid: ['Taking money out of super for teeth because a clinic says it is easy.', 'Waiting until it hurts. A check is much cheaper than a root canal.'],
        tools: ['budget'], next: ['medicare-covers', 'private-health-worth-it', 'early-super'], src: [['Services Australia: Child Dental Benefits Schedule', S + 'child-dental-benefits-schedule']],
      },
      {
        id: 'specialist-costs', t: 'Why is the specialist so expensive?', d: 'You can ask for the price first.', find: 'specialist fees gap out of pocket surgery cost medical costs finder informed financial consent public waiting list',
        short: 'Specialists choose their own price, and Medicare pays only a set part. Ask for the fee before you book, and ask your GP for two or three names. You can also ask to be sent to a public hospital clinic, which is free.',
        fig: x.flow([['GP', 'Ask for more names'], ['Call', '“What will I pay myself?”'], ['Compare', 'Medical Costs Finder'], ['Public', 'Free, but you may wait']], 'Before you book'),
        body: [
          ['Before an operation', 'Ask for a written price from the surgeon, the anaesthetist and the hospital. They are three bills.'],
          ['Too much?', 'Say so. Many doctors lower the fee, or let you pay in parts.'],
        ],
        avoid: ['Thinking that a higher price means a better doctor.', 'Missing the date on the referral. It is often good for 12 months.'],
        tools: ['budget'], next: ['bulk-billing', 'private-health-worth-it', 'medicare-covers'], src: [['Medical Costs Finder', 'https://medicalcostsfinder.health.gov.au/']],
      },
      {
        id: 'cannot-work-ill', t: 'I am too ill to work. How will I pay my bills?', d: 'Look at five places for money.', find: 'sick no sick leave left income protection workers compensation jobseeker medical certificate super tpd ill long term',
        short: 'Use your sick leave first. Then check insurance in your super, workers’ compensation if work caused it, and JobSeeker with a medical certificate. Tell your bank and landlord early.',
        fig: x.flow([['Sick leave', '10 days a year, if not casual'], ['Work injury?', 'Workers’ compensation'], ['Super', 'Insurance for your income'], ['Centrelink', 'With a certificate']], 'Where money can come from'),
        body: [
          ['Hurt at work', 'Report it in writing, see a doctor, and make a claim with your employer’s insurer. Casuals can claim too.'],
          ['After a car accident', 'The compulsory insurance of a car (CTP) can pay for care and lost income. There are short time limits, so ask in the first weeks.'],
        ],
        avoid: ['Leaving the job before you ask about insurance.', 'Waiting until your savings are gone.'],
        tools: ['budget'], next: ['insurance-in-super', 'jobseeker', 'hardship-request'], src: [['Services Australia', S], ['Safe Work Australia: Workers’ compensation', 'https://www.safeworkaustralia.gov.au/workers-compensation']],
      },
    ],
  };
};
