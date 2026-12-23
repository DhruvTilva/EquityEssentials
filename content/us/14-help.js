module.exports = (x) => {
  const m = x.inr;
  return {
    id: 'help', name: 'Government help', text: 'Food, health, rent and energy help, and who can get it.',
    topics: [
      {
        id: 'find-help', t: 'I need help with bills now. Who do I call?', d: 'One free number and two websites cover most programs.', find: 'stimulus check 211 emergency cash assistance benefits finder help paying bills food bank churches grants',
        short: 'Call 211, or go to 211.org. It is free, private and open day and night, and it knows the help in your area for rent, food, power and more. Then use the free benefit finder on USA.gov to see bigger programs.',
        fig: x.flow([['Today', 'Call 211 and a food bank'], ['This week', 'Apply for SNAP and Medicaid'], ['This week', 'Call each company you owe'], ['This month', 'Ask about energy and rent help']], 'Where to begin'),
        body: [
          ['What to say on the call', '“I am behind on rent and power, and I have two children. What can I apply for today?” Ask for more than one name, and write down each number.'],
          ['Keep these ready', ['ID and Social Security numbers.', 'Pay stubs, or a letter about losing your job.', 'The bill or notice.', 'Your lease.']],
          ['Free government grants?', 'The government does not give people free grants to pay bills. Anyone who offers one is after your money.'],
        ],
        avoid: ['Paying a fee to apply for any benefit.', 'Waiting for the final notice.', 'Thinking you earn too much. Many programs help working families.'],
        tools: ['budget'], next: ['food-stamps', 'energy-bill-help', 'cannot-pay-rent'], src: [['211', 'https://www.211.org/'], ['USAGov: Benefits', 'https://www.usa.gov/benefits']],
      },
      {
        id: 'food-stamps', t: 'How do I get SNAP food benefits?', d: 'Income limits, how to apply, and the work rules.', find: 'food stamps ebt snap apply income limit work requirement 80 hours how much emergency snap',
        short: 'Apply with your state, online or at a local office. In most states, a family of four can earn up to about {{snap-four}} a month before tax, and one person about {{snap-one}}. Many states allow more.',
        fig: x.bars([['1 person', x.fact('snap-one'), `${m(x.fact('snap-one'))} a month`], ['4 people', x.fact('snap-four'), `${m(x.fact('snap-four'))} a month`]], 'Income limit before tax, 48 states, until September 2027'),
        body: [
          ['How much, and how fast?', 'A family of four can get up to {{snap-max}} a month. Most get less, depending on income and rent. The answer takes up to 30 days, or 7 days if you have almost no money. Ask for “expedited” SNAP.'],
          ['Work rules', 'Adults from 18 to 64 who can work, and have no child under 14 at home, usually need 80 hours a month of work, training or volunteering. Without it, they get only 3 months in 3 years. Pregnancy, illness and some other reasons are exceptions.'],
          ['Refused?', 'You can ask for a hearing, usually within 90 days.'],
        ],
        avoid: ['Missing the interview call.', 'Forgetting to send your renewal.', 'Sharing your card PIN. Stolen benefits are often not replaced.'],
        tools: ['budget'], next: ['wic', 'medicaid', 'find-help'], src: [['USDA: SNAP', 'https://www.fns.usda.gov/snap/supplemental-nutrition-assistance-program']],
      },
      {
        id: 'medicaid', t: 'Can I get Medicaid?', d: 'Free or low-cost health cover, and the new work rules.', find: 'medicaid eligibility income limit work requirement 2027 80 hours chip children expansion renew',
        short: 'It depends on your state, income and family. In most states, adults with a low income can get it. Children can often join at a higher income through CHIP. You can apply at any time of the year.',
        fig: x.vs('Often covered', ['Children and pregnant women', 'Low-income adults, in most states', 'People with a disability', 'Older people who need long care'], 'What you may be asked', ['Income and family size', 'Where you live', 'Your immigration status', 'Work hours, for some adults']),
        body: [
          ['New work rules from January 2027', 'In most states, many adults from 19 to 64 who joined through the expansion must show 80 hours a month of work, study or volunteering, or earn at least {{us-work-pay}} a month. Pregnant women, people who are seriously ill, many parents and others are exempt.'],
          ['Do not lose it because of paper', 'Update your address and phone with the state. Open every letter, and answer by the date. Ask for an exemption if you are ill.'],
          ['Income too high?', 'Try the [[/marketplace-insurance|Marketplace]]. The same form checks both.'],
        ],
        avoid: ['Dropping it before other cover starts.', 'Not reporting a new job. You may have to pay money back.'],
        tools: ['budget'], next: ['marketplace-insurance', 'food-stamps', 'long-term-care'], src: [['Medicaid.gov', 'https://www.medicaid.gov/'], ['InsureKidsNow', 'https://www.insurekidsnow.gov/']],
      },
      {
        id: 'wic', t: 'What is WIC, and who can get it?', d: 'Food, formula and advice for young families.', find: 'wic program pregnant baby formula children under 5 apply income food',
        short: 'WIC gives healthy food, formula and advice to pregnant women, new mothers, babies and children under 5. The income limit is higher than for SNAP, and fathers and guardians can apply for a child.',
        fig: x.flow([['Call your clinic', 'Find it on the WIC website'], ['Bring proof', 'ID, address, income'], ['Short health check', 'Free'], ['Get your card', 'Use it at the store']], 'How to join'),
        body: [
          ['You may already qualify', 'If you get SNAP, Medicaid or cash assistance, you normally meet the income rule. You can have WIC and SNAP together.'],
          ['What it pays for', 'Milk, eggs, fruit, vegetables, cereal, beans, bread and infant formula. A free app shows which brands are allowed.'],
        ],
        avoid: ['Thinking it is only for mothers without a job.', 'Stopping at the first birthday. Children can stay until they turn 5.'],
        tools: ['budget'], next: ['food-stamps', 'having-a-baby', 'medicaid'], src: [['USDA: WIC', 'https://www.fns.usda.gov/wic']],
      },
      {
        id: 'energy-bill-help', t: 'How do I get help with my power or heating bill?', d: 'LIHEAP, payment plans, and rules against shutoff.', find: 'liheap utility bill assistance shut off notice electric gas heating winter weatherization',
        short: 'Apply for LIHEAP, a federal program that pays part of heating or cooling bills for lower incomes. Call the company the same day and ask for a payment plan. Many states limit shutoffs in extreme weather.',
        fig: x.flow([['Call the company', 'Ask for a plan and a hold'], ['Apply for LIHEAP', 'Through your state or 211'], ['Ask for average billing', 'The same amount each month'], ['Fix the leaks', 'Free weatherization help']], 'Four steps'),
        body: [
          ['A shutoff notice?', 'Say so. Emergency help is usually faster. If someone at home is seriously ill or uses medical equipment, ask your doctor for a letter, which can delay a shutoff.'],
          ['Money runs out', 'LIHEAP opens in the fall in many states and can end early. Apply as soon as it opens.'],
        ],
        avoid: ['Callers who say your power goes off in 30 minutes unless you pay by gift card. That is always a scam.', 'Using an oven to heat the home.'],
        tools: ['budget'], next: ['find-help', 'paycheck-to-paycheck', 'imposter-scams'], src: [['LIHEAP: Find help', 'https://www.acf.hhs.gov/ocs/low-income-home-energy-assistance-program-liheap']],
      },
      {
        id: 'housing-help', t: 'How do I get help with housing costs?', d: 'Vouchers, public housing and lower-rent apartments.', find: 'homeless shelter section 8 voucher public housing low income apartment waiting list hud apply',
        short: 'Contact your local public housing agency about vouchers, often called Section 8. Lists are long, so join several. At the same time, look for “income-restricted” apartments, which you can apply to directly.',
        fig: x.vs('Voucher', ['You choose the home', 'You usually pay about 30% of your income', 'Long waiting lists'], 'Income-restricted', ['Rent is set lower', 'Apply at the building', 'Often faster']),
        body: [
          ['Improve your chances', ['Join lists in nearby towns too. Many allow it.', 'Ask about priority for veterans, families without a home, older or disabled people.', 'Answer every letter. One missed letter can take you off the list.']],
          ['No place to sleep tonight?', 'Call 211 and ask for “coordinated entry”.'],
        ],
        avoid: ['Paying to join a list. Applying to a housing agency is free or nearly free.', 'Social media posts that sell vouchers.'],
        tools: ['budget'], next: ['cannot-pay-rent', 'find-help', 'rental-scams'], src: [['HUD: Find your housing agency', 'https://www.hud.gov/contactus/public-housing-contacts']],
      },
      {
        id: 'disability-benefits', t: 'SSDI or SSI: which disability benefit can I get?', d: 'One is for workers, the other for people with little money.', find: 'social security disability ssdi ssi apply denied appeal how long waiting period lawyer',
        short: 'SSDI is for people who worked and paid Social Security. SSI is for people with very low income and savings, whether they worked or not. Your condition must stop you from working for at least a year, or be expected to end in death.',
        fig: x.vs('SSDI', ['Based on your work record', 'Medicare after 24 months', 'Five-month wait'], 'SSI', ['Based on need', 'Medicaid in most states', 'Also for children']),
        body: [
          ['Apply today', 'It takes many months. Apply at ssa.gov or call 800-772-1213. List every doctor, test and medicine, and describe what you cannot do on a bad day.'],
          ['Most people are refused the first time', 'Appeal within 60 days. Do not start a new claim. Many win at the hearing. A lawyer is paid only if you win, and the fee is limited by law.'],
          ['Can I work a little?', 'Yes, there are limits and trial months. Ask first.'],
        ],
        avoid: ['Stopping medical treatment. Without records, there is no proof.', 'Saying “I am fine” on the forms.'],
        tools: ['budget'], next: ['medicaid', 'find-help', 'medicare-parts'], src: [['SSA: Disability', 'https://www.ssa.gov/disability']],
      },
    ],
  };
};
