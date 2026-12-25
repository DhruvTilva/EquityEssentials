module.exports = (x) => {
  const m = x.inr;
  return {
    id: 'rights', name: 'Your rights and everyday problems', text: 'Refunds, complaints, delays, and settling in the UK.',
    topics: [
      {
        id: 'faulty-goods', t: 'Can I get a refund for something faulty?', d: '30 days, one repair, six months.', find: 'consumer rights act refund faulty 30 days repair replace receipt broken after months shop refuses online return 14 days',
        short: 'Yes. Within 30 days you can ask for all your money back. After that, the shop gets one chance to repair or replace it. It is the shop that must help you, not the maker.',
        fig: x.scale([['30 days', 'Full refund', 'If it is faulty'], ['Up to 6 months', 'One repair or a new one', 'Then a refund'], ['Up to 6 years', 'You show it was faulty', '5 years in Scotland']], 'Time since you bought it'),
        body: [
          ['Bought online?', 'You can also change your mind: 14 days to tell them, and 14 more to send it back. It does not work for things made for you, food, or opened films and games.'],
          ['No receipt?', 'A bank statement is enough proof.'],
          ['What to say', '“Under the Consumer Rights Act 2015, this is not of satisfactory quality. I want a refund.”'],
        ],
        avoid: ['Accepting “you must call the manufacturer”.', 'Buying an extra warranty without thinking. You already have these rights.'],
        tools: [], next: ['section-75-chargeback', 'small-claims', 'purchase-scams'], src: [['Citizens Advice: Faulty goods', 'https://www.citizensadvice.org.uk/consumer/somethings-gone-wrong-with-a-purchase/return-faulty-goods/'], ['Which? Consumer rights', 'https://www.which.co.uk/consumer-rights']],
      },
      {
        id: 'section-75-chargeback', t: 'Section 75 or chargeback: how does my card protect me?', d: 'Pay a bit by credit card, and the bank stands behind it.', find: 'section 75 claim credit card £100 30000 chargeback debit card refund company gone bust not delivered',
        short: 'For something that costs over {{uk-card-from}} and up to {{uk-card-to}}, your credit card company is as responsible as the shop. For smaller amounts or a debit card, ask your bank for a chargeback.',
        fig: x.vs('Section 75', ['Credit card', 'Item over {{uk-card-from}}, up to {{uk-card-to}}', 'It is the law'], 'Chargeback', ['Debit or credit card', 'Any amount', 'A card rule, often 120 days']),
        body: [
          ['The £1 trick', 'If you pay only the deposit by credit card, the whole price is protected.'],
          ['How to ask', ['Ask the shop first, and keep the answer.', 'Call the card company and say “Section 75 claim”.', 'Send the order, photos and messages.', 'Refused? Complain, and then the Ombudsman.']],
        ],
        avoid: ['Thinking that {{uk-card-from}} is for the whole basket. One item must cost more than {{uk-card-from}}.', 'Paying through a middleman, such as some marketplaces. It can break the protection.'],
        tools: [], next: ['faulty-goods', 'complain-ombudsman', 'purchase-scams'], src: [['Financial Ombudsman: Goods and services', 'https://www.financial-ombudsman.org.uk/consumers/complaints-can-help/credit-borrowing-money/goods-services-bought-credit']],
      },
      {
        id: 'complain-ombudsman', t: 'How do I complain so that it works?', d: 'Eight weeks, and then someone neutral decides.', find: 'how to complain bank ombudsman financial ombudsman service energy ombudsman eight weeks deadlock letter free',
        short: 'Write one clear email: what happened, what it cost you, and what you want. If they say no or eight weeks pass, go to the Ombudsman for that kind of company. It is free for you.',
        fig: x.flow([['Write', 'With the word “complaint”'], ['Wait', 'Up to 8 weeks'], ['Ombudsman', 'Usually within 6 months'], ['Decision', 'The company must follow it']], 'How it works'),
        body: [
          ['Who helps with what', ['Bank, card, insurance, loan: Financial Ombudsman.', 'Gas, electricity: Energy Ombudsman.', 'Broadband, mobile: Communications Ombudsman or CISAS.', 'Pension: Pensions Ombudsman.', 'Council or social housing: Housing Ombudsman, or the Ombudsman for your country.']],
          ['Five lines are enough', 'Dates, names and one number: “I ask for a refund of £148 and £50 for the time I lost.”'],
        ],
        avoid: ['Long, angry letters.', 'Missing the six months after the final answer.', 'Paying a company to write it.'],
        tools: [], next: ['small-claims', 'section-75-chargeback', 'insurance-claim-refused'], src: [['Financial Ombudsman', 'https://www.financial-ombudsman.org.uk/'], ['Citizens Advice: Ombudsmen', 'https://www.citizensadvice.org.uk/consumer/get-more-help/how-to-use-an-ombudsman-in-england/']],
      },
      {
        id: 'small-claims', t: 'Someone owes me money. How does small claims work?', d: 'You can do it online, without a lawyer.', find: 'small claims court online money claim cost fee letter before action how much unpaid invoice builder landlord scotland simple procedure',
        short: 'In England and Wales, you can claim up to {{uk-claim-most}} online. First send a letter and give them time to pay. The fee starts at {{uk-claim-fee}}, and you get it back if you win and they pay.',
        fig: x.bars([['Claim up to £300', x.fact('uk-claim-fee'), '{{uk-claim-fee}}'], ['£501 to £1,000', 70, '£70'], ['£1,501 to £3,000', 115, '£115'], ['£3,001 to {{uk-claim-scot}}', 205, '£205']], 'Fee to start a claim'),
        body: [
          ['Before you start', ['Send a “letter before claim” and give 14 days (30 if you are a business and they are a person).', 'Think: do they have money? Winning does not always mean that you get paid.', 'Offer mediation. For small claims, it is free and now part of the process.']],
          ['Scotland and Northern Ireland', 'Scotland has “simple procedure” up to {{uk-claim-scot}}. Northern Ireland has its own small claims court.'],
        ],
        avoid: ['Waiting more than six years (five in Scotland).', 'Suing the person when a company owes you the money.'],
        tools: ['percentage'], next: ['faulty-goods', 'get-deposit-back', 'complain-ombudsman'], src: [['GOV.UK: Make a claim', 'https://www.gov.uk/make-court-claim-for-money']],
      },
      {
        id: 'flight-delay', t: 'My flight or train was late. Can I get money?', d: 'Often yes, and you can ask for it yourself.', find: 'flight delay compensation three hours 220 350 520 cancelled train delay repay how to claim airline refuses',
        short: 'If you arrive three hours late or more and it was the airline’s fault, you can get {{uk-flight-least}} to {{uk-flight-most}}. For trains, many companies pay back part of the ticket from 15 or 30 minutes.',
        fig: x.bars([['Up to 1,500 km', x.fact('uk-flight-least'), '{{uk-flight-least}}'], ['Up to 3,500 km', 350, '£350'], ['Longer, 4 hours or more late', x.fact('uk-flight-most'), '{{uk-flight-most}}']], 'For each person on a late flight'),
        body: [
          ['Which flights?', 'Flights that leave the UK, and flights to the UK with a UK or EU airline. Bad weather and airport strikes usually do not count, but a broken plane does.'],
          ['While you wait', 'The airline must give you food, and a hotel if you wait overnight. If it does not, keep the receipts.'],
          ['How to claim', 'Use the airline’s own form. It is free. If they refuse, ask which dispute service they belong to, or go to the Civil Aviation Authority.'],
          ['It may change', 'The government has looked at lower amounts. Check the CAA website.'],
        ],
        avoid: ['Taking a voucher when you want money.', 'Giving a claims firm a third of it before you have asked yourself.'],
        tools: [], next: ['travel-insurance', 'complain-ombudsman', 'money-abroad'], src: [['CAA: Delays', 'https://www.caa.co.uk/air-passengers/travel-problems-and-rights/flight-delays-and-cancellations/delays/'], ['National Rail: Compensation', 'https://www.nationalrail.co.uk/help-and-assistance/compensation-and-refunds/']],
      },
      {
        id: 'parking-ticket', t: 'I got a parking ticket. Must I pay it?', d: 'First look at who sent it.', find: 'parking fine pcn penalty charge notice council private company supermarket appeal popla ias ignore bus lane',
        short: 'It depends who sent it. A council fine is the law: pay half if you pay quickly, or challenge it. A private company’s ticket is a bill, not a fine, but do not just ignore it. Appeal if it is wrong.',
        fig: x.vs('From the council', ['“Penalty Charge Notice”', 'Usually half price for 14 days', 'Appeal to a free tribunal'], 'From a private company', ['“Parking Charge Notice”', 'Usually cheaper for 14 days', 'Appeal to them, then POPLA or IAS']),
        body: [
          ['Good reasons to appeal', ['The signs were missing or hidden.', 'You paid, and have the proof.', 'You broke down or were ill.', 'You were only a few minutes over. There must be a short grace period.']],
          ['Collect proof the same day', 'Photos of the signs, the meter, your ticket and the car. Appeal in writing, and keep a copy.'],
        ],
        avoid: ['Paying first and appealing later. Paying usually ends the case.', 'Ignoring court letters. That can become a CCJ.', 'Paying through a QR code stuck on a machine. It can be a scam.'],
        tools: [], next: ['complain-ombudsman', 'ccj', 'car-running-costs'], src: [['Citizens Advice: Parking tickets', 'https://www.citizensadvice.org.uk/law-and-courts/parking-tickets/'], ['GOV.UK: Parking tickets', 'https://www.gov.uk/parking-tickets']],
      },
      {
        id: 'money-abroad', t: 'What is the cheapest way to pay or send money abroad?', d: 'Always choose the local currency.', find: 'best card abroad fee free travel card pay in pounds or euros send money overseas wise transfer exchange rate',
        short: 'On holiday, use a card without foreign fees, and always choose the local currency on the machine. To send money, compare how much arrives, not the fee.',
        fig: x.vs('“Pay in euros”', ['Your card sets the rate', 'Usually the better one'], '“Pay in pounds”', ['The shop’s machine sets the rate', 'Often 3% to 6% worse']),
        body: [
          ['Sending to family', `Ask two or three companies: “If I send ${m(500)} now, how much arrives?” The same amount can differ by £20.`],
          ['Is the company real?', 'Look it up on the FCA register. For large amounts, send a small one first.'],
        ],
        avoid: ['Changing money at the airport.', 'Taking cash from a machine with a credit card that has fees.', 'Sending money to someone you have not met.'],
        tools: ['transfer'], next: ['travel-insurance', 'new-to-the-uk', 'romance-scam'], src: [['MoneyHelper: Sending money abroad', 'https://www.moneyhelper.org.uk/en/everyday-money/banking/sending-money-abroad']],
      },
      {
        id: 'new-to-the-uk', t: 'I am new in the UK. What should I do first?', d: 'eVisa, NI number, bank, doctor, credit.', find: 'moving to uk immigrant national insurance number apply share code evisa bank account gp credit history international student worker',
        short: 'Set up your eVisa account so that you can prove your rights. Then apply for a National Insurance number, open a bank account and register with a doctor. You can start work before the number comes.',
        fig: x.flow([['eVisa', 'Get a share code'], ['NI number', 'Free on GOV.UK'], ['Bank', 'An app is often quickest'], ['GP', 'Free, no address papers needed'], ['Credit', 'Start small']], 'The first month'),
        body: [
          ['Already on your eVisa?', 'Your National Insurance number may be there already. Look before you apply.'],
          ['No credit history here', 'Nobody sees your record from home. Pay a phone contract and a small credit card on time. See [[/improve-credit-score|how to build it]].'],
          ['Can I get benefits?', 'Look at your eVisa for “no public funds”. If it is there, ask Citizens Advice before you claim anything.'],
        ],
        avoid: ['Paying someone for an NI number. It is free.', 'Paying rent for a room you have not seen.', 'Giving your passport to an employer to keep.'],
        tools: ['budget', 'take-home', 'transfer'], next: ['open-bank-account', 'tax-code', 'before-you-rent'], src: [['GOV.UK: Apply for a National Insurance number', 'https://www.gov.uk/apply-national-insurance-number'], ['GOV.UK: eVisa', 'https://www.gov.uk/evisa']],
      },
      {
        id: 'nhs-costs', t: 'How do I pay less for prescriptions, dentists and glasses?', d: 'Many people get them free and do not know.', find: 'prescription prepayment certificate cost dentist nhs charges free eye test low income scheme hc2 universal credit fine',
        short: 'Prescriptions are free in Scotland, Wales and Northern Ireland. In England, one costs {{uk-prescription}}. If you need more than 11 in a year, a prepayment certificate is cheaper.',
        fig: x.bars([['12 separate items', 118.8, '£118.80'], ['One-year certificate', 114.5, '£114.50']], 'In England, 2026 to 2027'),
        body: [
          ['Who pays nothing in England?', ['Under 16, or 60 and over.', 'Under 19 and in full-time education.', 'Pregnant, or a baby in the last 12 months, with a card.', 'Some illnesses, such as diabetes treated with medicine, with a card.', 'Some benefits, and Universal Credit with low pay.']],
          ['Low income, no benefits?', 'Ask for the NHS Low Income Scheme with form HC1. It can also help with the dentist, glasses and travel to hospital.'],
        ],
        avoid: ['Ticking “free” on the form when you are not sure. The fine can be up to {{uk-nhs-fine}}. Use the NHS eligibility checker.', 'Paying a private dentist without asking for an NHS price.'],
        tools: ['budget'], next: ['what-benefits-can-i-get', 'having-a-baby', 'no-money-before-payday'], src: [['NHSBSA: Check if you can get help', 'https://www.nhsbsa.nhs.uk/check-if-youre-eligible-help'], ['NHSBSA: Prepayment certificates', 'https://www.nhsbsa.nhs.uk/help-nhs-prescription-costs/nhs-prescription-prepayment-certificate-ppc']],
      },
    ],
  };
};
