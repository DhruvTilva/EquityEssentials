module.exports = (x) => {
  const m = x.inr, S = 'https://www.servicesaustralia.gov.au/', E = 'https://www.studyassist.gov.au/';
  return {
    id: 'student', name: 'Students and new arrivals', text: 'Study costs, first steps in Australia, and money across borders.',
    topics: [
      {
        id: 'pay-for-study', t: 'How do I pay for university or TAFE?', d: 'Most students pay nothing up front.', find: 'hecs help loan apply university cost commonwealth supported place free tafe vet student loans how it works',
        short: 'Australian students at public universities usually pay a part of the cost, and a HELP loan can cover it. You pay it back through tax when you earn enough. Many TAFE courses are free, so look there too.',
        fig: x.flow([['Get a place', 'Commonwealth supported'], ['TFN', 'Give it before the date'], ['Study', 'The loan pays the fee'], ['Later', 'Pay when you earn enough']], 'How it works'),
        body: [
          ['The census date', 'It is an early date in each term. If you leave a subject before it, you owe nothing. One day later, you owe all of it.'],
          ['When do I pay it back?', `Only when you earn more than ${m(x.P.help.from)} a year. See [[/study-loan-tax|how that works]].`],
        ],
        avoid: ['Missing the census date.', 'Private colleges with a hard sell and high fees.'],
        tools: ['take-home'], next: ['youth-allowance', 'study-loan-tax', 'student-budget'], src: [['Study Assist', E]],
      },
      {
        id: 'youth-allowance', t: 'Can I get money while I study?', d: 'Youth Allowance, Austudy or ABSTUDY.', find: 'youth allowance student eligibility parents income independent austudy 25 abstudy rate how much can i earn',
        short: 'If you study full time and are 18 to 24, look at Youth Allowance. From 25 it is Austudy. For Aboriginal and Torres Strait Islander students, it is ABSTUDY. Under 22, your parents’ income usually counts.',
        fig: x.scale([['18 to 24', 'Youth Allowance', 'Parents’ income may count'], ['25 or older', 'Austudy', 'Parents do not count'], ['Aboriginal and Torres Strait Islander', 'ABSTUDY', 'Any age']], 'Which one?'),
        body: [
          ['You may be “independent”', 'If you worked enough, are 22 or older, are married or cannot live at home, your parents’ income does not count.'],
          ['You can work too', 'You may earn some money every two weeks and keep it all. Weeks with low pay build up a credit for busy weeks.'],
          ['Placement', 'Students in teaching, nursing, midwifery and social work can get {{au-prac-pay}} a week while they do unpaid placement.'],
        ],
        avoid: ['Thinking that you get nothing because your parents work. Check the calculator.', 'Dropping to part time without telling Centrelink.'],
        tools: ['budget'], next: ['pay-for-study', 'student-budget', 'report-income-centrelink'], src: [['Services Australia: Youth Allowance for students', S + 'youth-allowance-for-students-and-australian-apprentices']],
      },
      {
        id: 'student-budget', t: 'How do I live on a student budget?', d: 'Rent decides most of it.', find: 'student living costs weekly budget sydney melbourne save money cheap food transport concession textbooks',
        short: 'Write down rent, food, transport and phone for a week, and see what is left. Use every student discount, buy used books, and cook with flatmates. Ask your university about small grants before you use a loan.',
        fig: x.split([['Rent', 50], ['Food', 20], ['Transport and phone', 12], ['Everything else', 18]], 'A normal student week (an example)'),
        body: [
          ['Money you may not know about', ['Equity and hardship grants at your university.', 'Bursaries that few people ask for.', 'Relocation help if you moved to study.']],
          ['International student?', 'In most states, you may not get cheap public transport. Check before you ride, because fines are high.'],
        ],
        avoid: ['Afterpay for food.', 'A credit card with a “student” name and a high rate.'],
        tools: ['budget'], next: ['share-house', 'cheaper-groceries', 'youth-allowance'], src: [['Study Assist', E]],
      },
      {
        id: 'new-in-australia', t: 'I am new in Australia. What should I set up?', d: 'Six things in the first month.', find: 'new migrant checklist moving to australia bank account tfn medicare super phone licence first week',
        short: 'Open a bank account, get a tax file number, a local phone number and Medicare if your visa allows it. Then choose one super fund and change your driving licence. All of these are free or cheap.',
        fig: x.flow([['Bank', 'With your passport'], ['TFN', 'Free, online'], ['Medicare', 'If your visa allows'], ['Super', 'One fund'], ['Licence', 'Ask your state']], 'The first month'),
        body: [
          ['Free help in your language', 'Call TIS National on 131 450. An interpreter can join your call to a bank, Centrelink or a doctor.'],
          ['Credit starts at zero', 'Your history from home does not come with you. A phone plan and bills paid on time help you to build one.'],
          ['Centrelink', 'Most new permanent residents must wait up to four years for many payments. Some family help starts earlier.'],
        ],
        avoid: ['Paying someone for a TFN.', 'Giving your passport to an employer or landlord to keep.'],
        tools: ['transfer', 'budget'], next: ['minimum-wage', 'renting-first-time', 'send-money-overseas'], src: [['Department of Home Affairs: Settle in Australia', 'https://immi.homeaffairs.gov.au/settling-in-australia']],
      },
      {
        id: 'send-money-overseas', t: 'What is the cheapest way to send money overseas?', d: 'Look at what arrives, not at the fee.', find: 'send money overseas cheapest international transfer wise bank fee exchange rate india philippines remittance safe',
        short: 'Compare how much arrives at the other end. A service with “no fee” often hides the cost in a poor exchange rate. Banks are usually not the cheapest.',
        fig: x.bars([['Good service', 990, 'worth ' + m(990)], ['“No fee”, poor rate', 960, 'worth ' + m(960)], ['Costly bank', 940, 'worth ' + m(940)]], `What can arrive when you send ${m(1000)} (an example)`),
        body: [
          ['How to compare', 'Search for the real rate today, and then look at the final amount in the other currency. Try two or three services on the same day.'],
          ['Is it safe?', 'Check that the company is on the AUSTRAC register. Send a small amount first.'],
        ],
        avoid: ['Sending money to someone you have never met.', 'Private “cash” services without a receipt.'],
        tools: ['transfer'], next: ['new-in-australia', 'leaving-australia', 'romance-scam'], src: [['Moneysmart: Sending money overseas', 'https://moneysmart.gov.au/banking/sending-money-overseas']],
      },
      {
        id: 'travel-money', t: 'How do I pay when I travel overseas?', d: 'A card with no foreign fee, and some cash.', find: 'best travel card overseas no foreign transaction fee atm currency conversion pay in local currency travel insurance',
        short: 'Use a debit or credit card with no international fee, and take a second card from another bank. When a machine asks, always pay in the local money, not in Australian dollars.',
        fig: x.vs('Usually cheaper', ['A card with no foreign fee', 'Paying in local money', 'One larger ATM visit'], 'Usually costs more', ['Airport money shops', '“Pay in AUD?”', 'Many small ATM visits']),
        body: [
          ['Travel insurance', 'Do not go without it. A hospital stay overseas can cost more than a house. Tell them about illnesses you have.'],
          ['Before you go', 'Tell your bank, turn on app messages, and look at Smartraveller for your country.'],
        ],
        avoid: ['Taking cash out with a credit card.', 'Insurance “with the card” without reading how to activate it.'],
        tools: ['transfer'], next: ['send-money-overseas', 'flight-cancelled', 'chargeback'], src: [['Smartraveller', 'https://www.smartraveller.gov.au/'], ['Moneysmart: Travel money cards', 'https://moneysmart.gov.au/credit-cards']],
      },
      {
        id: 'leaving-australia', t: 'I am leaving Australia. Can I take my super?', d: 'Yes, if you had a temporary visa.', find: 'departing australia superannuation payment dasp temporary visa claim super backpacker tax 65% 38% leave tax return',
        short: 'If you worked on a temporary visa and have left, you can claim your super online for free. A lot of tax is taken: {{au-leave-holiday}} for working holiday makers and usually {{au-leave-other}} for others. Citizens and permanent residents must wait like everyone else.',
        fig: x.flow([['Leave', 'And your visa has ended'], ['Claim', 'DASP, on the ATO website'], ['Tax', 'Taken before you are paid'], ['Paid', 'Often within 28 days']], 'How to claim'),
        body: [
          ['Before you fly', ['Send your tax return early if you leave for good.', 'Get your bond back.', 'Close phone and power.', 'Keep one bank account open for refunds.', 'Tell the tax office if you have a study loan.']],
          ['Do not wait too long', 'After six months, the fund sends the money to the tax office. You can still claim it there.'],
        ],
        avoid: ['Agents who take a large part for a free form.', 'Closing your email or phone before the money comes.'],
        tools: ['transfer'], next: ['find-lost-super', 'bond-back', 'send-money-overseas'], src: [['ATO: Departing Australia superannuation payment', 'https://www.ato.gov.au/individuals-and-families/super-for-individuals-and-families/super/temporary-residents-and-superannuation/departing-australia-superannuation-payment-dasp']],
      },
    ],
  };
};
