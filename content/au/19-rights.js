module.exports = (x) => {
  const m = x.inr, A = 'https://www.accc.gov.au/consumers', L = [['ACCC: Consumers', A]];
  return {
    id: 'rights', name: 'Your rights when you buy', text: 'Refunds, complaints and getting your money back.',
    topics: [
      {
        id: 'refund-rights', t: 'When must a shop give me a refund?', d: '“No refunds” signs do not decide it.', find: 'refund rights australia consumer guarantee faulty no refund sign change of mind sale item repair replace receipt',
        short: 'If something has a major problem, you choose: refund, new one or money off. If the problem is small, the shop can fix it first, in a fair time. If you only changed your mind, the shop decides.',
        fig: x.vs('Major problem', ['You would not have bought it', 'It is not safe', 'Not as shown', 'You choose'], 'Small problem', ['It can be fixed', 'The shop chooses how', 'In a fair time']),
        body: [
          ['Good to know', ['The shop must help you. It cannot send you only to the maker.', 'It is true for sale items too.', 'You need proof that you bought it there. A bank record is enough.']],
          ['What to say', '“Under the Australian Consumer Law, this is a major problem, and I choose a refund.”'],
        ],
        avoid: ['Taking a store credit when you have the right to money.', 'Waiting for months after you see the problem.'],
        tools: [], next: ['warranty-over', 'online-order', 'small-claims'], src: [['ACCC: Repair, replace, refund', A + '/problem-with-a-product-or-service-you-bought/repair-replace-refund-cancel']],
      },
      {
        id: 'warranty-over', t: 'It broke after the warranty ended. Can I still ask?', d: 'Yes. The law lasts longer than the paper.', find: 'warranty expired consumer guarantee fridge tv phone broke after 13 months extended warranty worth it',
        short: 'Things must last for a fair time, for their price. A fridge for ' + m(2000) + ' should not die after 14 months. Ask the shop for a free repair or a refund under the consumer law, not under the warranty.',
        fig: x.flow([['Ask the shop', 'In writing'], ['Say why', 'Price, age, normal use'], ['Report', 'What broke?'], ['Next', 'State fair trading']], 'How to ask'),
        body: [
          ['What to write', '“I paid ' + m(2000) + ' for this 14 months ago. A fair buyer expects it to last many years. Please repair it for free under the Australian Consumer Law.”'],
          ['Extended warranty', 'It often sells you rights that you already have. Ask what it gives you beyond the law.'],
        ],
        avoid: ['Accepting “it is one month too late”.', 'Letting someone else open it first. The shop should look at it.'],
        tools: [], next: ['refund-rights', 'small-claims', 'faulty-car'], src: [['ACCC: Warranties', A + '/buying-products-and-services/warranties']],
      },
      {
        id: 'online-order', t: 'My online order did not come', d: 'The seller must fix it, not the post.', find: 'online order never arrived refund seller ignores delivery late overseas website shop gone chargeback',
        short: 'The seller must get it to you, or give the money back. Write to them with a date. If they do not answer, ask your bank for a chargeback. Do it soon, because there are time limits.',
        fig: x.flow([['Track it', 'And ask your neighbours'], ['Write', '“Send it or refund by Friday”'], ['Dispute', 'Bank, PayPal or the website'], ['Report', 'Scamwatch, if fake']], 'What to do'),
        body: [
          ['Is the shop real?', 'Many “closing down” sites with Australian city names send cheap things from overseas. Look for an ABN, a street address and reviews on other sites.'],
          ['Marked as delivered', 'Ask for the photo and the place. If you did not say “leave it there”, it is usually their problem.'],
        ],
        avoid: ['Waiting for four months because they say “next week”.', 'Accepting 20% back and keeping a bad product.'],
        tools: [], next: ['chargeback', 'refund-rights', 'marketplace-scam'], src: L,
      },
      {
        id: 'chargeback', t: 'How do I get my money back through my card?', d: 'Ask your bank for a chargeback.', find: 'chargeback dispute transaction visa mastercard debit bank time limit how to refund company closed gym',
        short: 'If you paid by Visa or Mastercard, credit or debit, your bank can ask for the money back. It works when something did not come, was not as shown, or was charged twice. Ask within about 90 days if you can.',
        fig: x.flow([['Seller first', 'Keep the messages'], ['Bank', '“I want to dispute this”'], ['Proof', 'Order, photos, chat'], ['Answer', 'Often some weeks']], 'How it works'),
        body: [
          ['PayPal, Afterpay and others', 'They have their own dispute page. Use that first.'],
          ['The bank says no', 'Ask for the reason, and then complain. AFCA is free.'],
        ],
        avoid: ['Using it because you changed your mind.', 'Bank transfers and gift cards for things from strangers. They have no chargeback.'],
        tools: [], next: ['online-order', 'complain-about-bank', 'refund-rights'], src: [['Moneysmart: Unauthorised and mistaken transactions', 'https://moneysmart.gov.au/banking/unauthorised-and-mistaken-transactions']],
      },
      {
        id: 'wrong-transfer', t: 'I sent money to the wrong account', d: 'Tell your bank within 10 working days.', find: 'mistaken payment wrong bsb account number get money back bank transfer payid recover',
        short: 'Call your bank at once. If you tell them within 10 working days and the money is still there, the other bank should send it back. Later it takes longer, and the other person may have to agree.',
        fig: x.scale([['Within 10 days', 'Best chance', 'Bank can return it'], ['Up to 7 months', 'Slower', 'The person has time to object'], ['After 7 months', 'Hard', 'They must agree']], 'How fast you act'),
        body: [
          ['Next time', 'Use PayID, because it shows the name. Send ' + m(1) + ' first for large amounts.'],
          ['You got money by mistake?', 'Do not spend it and do not send it back yourself. Call your bank. It may be a trick.'],
        ],
        avoid: ['Waiting to see if it comes back.', 'Contacting the stranger with threats.'],
        tools: [], next: ['complain-about-bank', 'invoice-scam', 'chargeback'], src: [['Moneysmart: Unauthorised and mistaken transactions', 'https://moneysmart.gov.au/banking/unauthorised-and-mistaken-transactions']],
      },
      {
        id: 'complain-about-bank', t: 'How do I complain about a bank, lender or super fund?', d: 'They have 30 days. Then AFCA.', find: 'afca complaint bank ombudsman how to complain free insurer super fund internal dispute resolution 30 days',
        short: 'Write to the company and use the word “complaint”. A bank or insurer has 30 days to answer, a super fund usually 45. Then the Australian Financial Complaints Authority (AFCA) can decide. It is free for you.',
        fig: x.flow([['Complain', 'In writing, say what you want'], ['30 days', '45 for super'], ['AFCA', '1800 931 678'], ['Decision', 'They must follow it if you accept']], 'The steps'),
        body: [
          ['A good complaint is short', 'What happened, on which date, what it cost you, and what you want. Add copies, not originals.'],
          ['Time limits', 'Do not wait. You usually have two years after their final answer, and six years after you knew of the problem.'],
        ],
        avoid: ['Being angry on the phone with no record.', 'Paying a company to go to AFCA for you.'],
        tools: [], next: ['bank-refused-refund', 'insurance-refused', 'hardship-request'], src: [['AFCA: Make a complaint', 'https://www.afca.org.au/make-a-complaint']],
      },
      {
        id: 'faulty-car', t: 'The car I bought has problems. What are my rights?', d: 'A dealer must sell a car that works.', find: 'faulty car dealer lemon refund major failure new used car consumer law statutory warranty tribunal',
        short: 'From a dealer, the consumer law is for new and used cars. If the problem is major, you can ask for your money back. Write to the dealer soon, stop driving if it is not safe, and get a mechanic’s report.',
        fig: x.flow([['Write', 'To the dealer, today'], ['Report', 'From your own mechanic'], ['Ask', 'Repair or refund'], ['Tribunal', 'If they say no']], 'What to do'),
        body: [
          ['Many small faults', 'Together, they can be a major problem if you would not have bought the car.'],
          ['A private seller', 'You have few rights, unless they lied. That is why a [[/buy-used-car|check before you buy]] matters.'],
        ],
        avoid: ['Letting the dealer fix the same thing five times.', 'Stopping the loan payments. Tell the lender about the problem instead.'],
        tools: [], next: ['refund-rights', 'small-claims', 'buy-used-car'], src: [['ACCC: Buying a car', A]],
      },
      {
        id: 'door-to-door-sales', t: 'Can I cancel what I signed at my door?', d: 'You have 10 working days.', find: 'door to door sales cooling off period 10 business days cancel contract telemarketing solar unsolicited do not knock',
        short: 'Yes. If they came to your door or called you, and it costs more than ' + m(100) + ', you can cancel within 10 working days. You do not need a reason. Write it down and keep a copy.',
        fig: x.flow([['Day 0', 'You sign'], ['10 working days', 'You can cancel'], ['Write', 'Email or letter'], ['Refund', 'They must pay back']], 'Your time to think'),
        body: [
          ['They must also', ['Show ID and say that they want to sell.', 'Leave at once if you ask.', 'Wait 10 working days before they take money, in most cases.']],
          ['Stop the visits', 'A “Do Not Knock” sign works by law. Put your phone on the Do Not Call Register for free.'],
        ],
        avoid: ['“This price is only for today.”', 'Letting them start the work on the same day.'],
        tools: [], next: ['solar-and-battery', 'refund-rights', 'spot-a-scam'], src: L,
      },
      {
        id: 'flight-cancelled', t: 'My flight was cancelled or late. What can I get?', d: 'If the airline cancels, ask for the choice.', find: 'flight cancelled refund rights qantas virgin jetstar delay compensation airline ombudsman voucher expired',
        short: 'If the airline cancels, ask for another flight or your money back, not only a voucher. For long delays, ask for meals and a hotel. There is no fixed payment for delays in Australia, but consumer law still helps.',
        fig: x.flow([['Ask', 'New flight or refund?'], ['Keep', 'Receipts for food and hotel'], ['Write', 'To the airline'], ['Dispute', 'Card, insurance, tribunal']], 'What to do'),
        body: [
          ['A flight from Europe or the UK?', 'Their rules can pay you some hundred dollars for a long delay. Check them too.'],
          ['New rules are planned', 'The government wants minimum rights for passengers and a new ombudsperson. When we checked in December 2026, we could not confirm that they had started.'],
        ],
        avoid: ['Cancelling by yourself before the airline does. You may lose the refund.', 'Taking a voucher with a short end date.'],
        tools: [], next: ['chargeback', 'travel-money', 'small-claims'], src: [['ACCC: Travel delays and cancellations', A]],
      },
      {
        id: 'small-claims', t: 'How do I take someone to a small claims court?', d: 'Low cost, and you do not need a lawyer.', find: 'small claims tribunal ncat vcat qcat sacat how much fee apply owed money tradie landlord limit letter of demand',
        short: 'First send a “letter of demand” with the amount and a last date, usually 14 days. If they do not pay, apply to the tribunal or court in your state. The fee is often under a few hundred dollars, and you speak for yourself.',
        fig: x.flow([['Letter', '14 days to pay'], ['Free help', 'State fair trading'], ['Apply', 'Tribunal or local court'], ['Hearing', 'Bring your proof']], 'The steps'),
        body: [
          ['Where to go', ['NSW: NCAT. Victoria: VCAT. Queensland: QCAT.', 'ACT: ACAT. South Australia, WA and Tasmania: usually the Magistrates Court.', 'Rent problems: the tribunal in most states.']],
          ['What to bring', 'A one-page timeline, the contract, messages, photos and two quotes. Three copies of each.'],
          ['The highest amount', 'Each state has its own limit. Check it on the website before you apply.'],
        ],
        avoid: ['Suing someone who has nothing. You may win and never be paid.', 'Not going on the day. You usually lose.'],
        tools: [], next: ['refund-rights', 'bond-back', 'tradie-problems'], src: [['ACCC: Where to go for help', A]],
      },
      {
        id: 'tradie-problems', t: 'The tradie did bad work or disappeared', d: 'Pay in steps, not all at once.', find: 'builder bad work not finished deposit too high licence check refund tradie dispute renovation contract insurance',
        short: 'Write down each problem with photos and give a date to fix it. If nothing happens, call your state’s building or fair trading office. Do not pay the last part until the work is done.',
        fig: x.split([['Deposit', 10], ['As the work is done', 65], ['At the end', 25]], 'A safer way to pay'),
        body: [
          ['Before the next job', ['Check the licence online.', 'Get three written quotes.', 'Ask for a contract and proof of insurance.', 'In many states, the deposit for home work has a legal limit, often 5% to 10%.']],
          ['The company closed', 'Large jobs often have home building insurance that pays you. Look at your contract for the name.'],
        ],
        avoid: ['Cash with no invoice.', 'Paying most of it because “I need to buy materials”.'],
        tools: ['gst', 'percentage'], next: ['small-claims', 'refund-rights', 'chargeback'], src: L,
      },
    ],
  };
};
