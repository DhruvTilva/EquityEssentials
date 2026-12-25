module.exports = (x) => {
  const m = x.inr;
  return {
    id: 'rights', name: 'Your rights, travel and newcomers', text: 'Complain, claim and settle in.',
    topics: [
      {
        id: 'new-to-canada', t: 'I am new to Canada. What should I do with money first?', d: 'Your first month, step by step.', find: 'sin newcomer canada first steps bank account credit benefits immigrant student work permit rc151 rc66 tax',
        short: 'Get your SIN, open a bank account, apply for benefits, and get a small credit card. You can ask for benefits right after you arrive. You do not have to wait for your first tax return.',
        fig: x.flow([['SIN', 'Free, Service Canada'], ['Bank account', 'Ask for a newcomer offer'], ['Benefits', 'Forms RC151 or RC66'], ['Credit', 'One small card']], 'In the first month'),
        body: [
          ['Free help', 'Settlement agencies help with forms, language and jobs. They are paid by the government and cost you nothing.'],
          ['Your first tax return', 'Tell the CRA your date of arrival. Property and accounts abroad worth over {{ca-abroad-report}} must usually be reported from your second return.'],
          ['Health card', 'Apply at once. In some provinces, you may wait up to three months, so buy cover for that time.'],
        ],
        avoid: ['Consultants who are not licensed.', 'Showing your SIN to a landlord or a shop.'],
        tools: ['budget', 'child-benefit'], next: ['build-credit', 'open-bank-account', 'send-money-abroad'], src: [['New immigrants: Your money', 'https://www.canada.ca/en/immigration-refugees-citizenship/services/settle-canada.html'], ['CRA: Newcomers', 'https://www.canada.ca/en/revenue-agency/services/tax/international-non-residents/individuals-leaving-entering-canada-non-residents/newcomers-canada-immigrants.html']],
      },
      {
        id: 'send-money-abroad', t: 'What is the cheapest way to send money home?', d: 'Look at the exchange rate, not only the fee.', find: 'send money abroad from canada wise remitly western union cheapest exchange rate india philippines bank wire fee',
        short: 'Compare how much arrives after all costs. “No fee” often hides a bad exchange rate. Online services are usually much cheaper than a bank wire.',
        fig: x.bars([['Bank wire', 45, '$45'], ['Online service', 9, '$9']], 'An example of the total cost to send $1,000'),
        body: [
          ['Check the company', 'It must be registered with FINTRAC. Search the name before the first transfer.'],
          ['Is there tax?', 'A normal gift to family is not taxed. Companies report transfers of {{ca-report-from}} or more. That is routine.'],
        ],
        avoid: ['Splitting a large transfer to stay under the limit. That is illegal.', 'Sending money for someone else.'],
        tools: ['transfer'], next: ['new-to-canada', 'card-abroad', 'money-mule'], src: [['FINTRAC: Registry search', 'https://fintrac-canafe.canada.ca/']],
      },
      {
        id: 'card-abroad', t: 'How do I pay less when I travel?', d: 'Always choose the local money.', find: 'foreign transaction fee 2.5% credit card no fx fee travel atm pay in canadian dollars dynamic currency conversion',
        short: 'Most cards add about 2.5% to each payment in another currency. Some have no such fee. When the machine asks, always choose the local currency, not Canadian dollars.',
        fig: x.bars([['Usual card', 75, m(75)], ['No-fee card', 0, m(0)]], `Extra cost if you spend ${m(3000)} abroad`),
        body: [
          ['Cash', 'Use a bank machine and not an exchange desk at the airport. Take more at a time, because each use can cost about $5.'],
          ['Shops abroad on the internet', 'The same fee applies, and you may have to pay tax or duty when the parcel arrives.'],
        ],
        avoid: ['Taking cash with a credit card.', 'Only one card. Take a second one and keep it apart.'],
        tools: ['percentage'], next: ['travel-insurance', 'flight-delay', 'send-money-abroad'],
      },
      {
        id: 'flight-delay', t: 'My flight was late or cancelled. What can I get?', d: 'Sometimes up to {{ca-flight-most}}.', find: 'flight delay compensation canada appr air canada westjet 3 hours 6 hours 9 hours claim one year cta refund baggage',
        short: 'If it was the airline’s fault and not about safety, a large airline must pay {{ca-flight-least}} to {{ca-flight-most}}, depending on how late you arrive. You have one year to ask. For any long delay, they must give you food and drink.',
        fig: x.bars([['3 to 6 hours', x.fact('ca-flight-least'), '{{ca-flight-least}}'], ['6 to 9 hours', 700, '$700'], ['9 hours or more', x.fact('ca-flight-most'), '{{ca-flight-most}}']], 'Large airline, its own fault. Small airlines pay less'),
        body: [
          ['How to ask', 'Use the form on the airline’s site, with your ticket and times. They have 30 days to answer.'],
          ['Refused?', 'Complain to the Canadian Transportation Agency. It is free, but there is a long queue. New rules are planned, so check the site.'],
          ['Cancelled', 'If the new flight does not suit you, you can often ask for your money back, even when the airline is not at fault.'],
        ],
        avoid: ['Taking a voucher if you want money.', 'Companies that keep a third for filling in one form.'],
        tools: [], next: ['travel-insurance', 'card-abroad', 'small-claims'], src: [['CTA: Air passenger protection', 'https://rppa-appr.ca/eng']],
      },
      {
        id: 'credit-card-chargeback', t: 'How do I get my money back from a shop?', d: 'Shop first, then your card.', find: 'chargeback credit card refund not received wrong item company bankrupt dispute 60 days return policy canada',
        short: 'Write to the shop and give a date. If that fails and you paid by card, ask the bank for a “chargeback”. It works when goods did not come, are broken or are not what you ordered. Do it soon.',
        fig: x.flow([['Shop', 'In writing, with a date'], ['Card company', 'Ask for a chargeback'], ['Send proof', 'Order, photos, emails'], ['Result', 'Often in weeks']], 'Step by step'),
        body: [
          ['Must a shop take things back?', 'Not if you only changed your mind, unless its policy says so. But the thing must work and be as described.'],
          ['How long do I have?', 'Often 60 to 120 days, depending on the card. Ask the first week.'],
          ['Bought online?', 'If it does not come within 30 days after the date they promised, many provinces let you cancel.'],
        ],
        avoid: ['Paying strangers by e-Transfer. There is no chargeback.', 'Saying it was fraud if you did buy it.'],
        tools: [], next: ['small-claims', 'cancel-subscriptions', 'marketplace-scams'], src: [['Office of Consumer Affairs', 'https://ised-isde.canada.ca/site/office-consumer-affairs/en']],
      },
      {
        id: 'complain-about-bank', t: 'How do I complain about my bank?', d: 'Three steps, all free.', find: 'complain bank canada obsi ombudsman 56 days fcac complaint process rbc td scotiabank bmo cibc',
        short: 'Tell the branch, then the bank’s complaint office, in writing. If it is not solved in 56 days, or you do not accept the answer, go to OBSI. It is free and independent.',
        fig: x.flow([['Branch', 'What do you want?'], ['Complaint office', 'In writing'], ['56 days', 'Ask for a final letter'], ['OBSI', 'Within 180 days']], 'The way up'),
        body: [
          ['Write it short', 'What happened, when, how much, and what you want them to do. One page is enough.'],
          ['What about the FCAC?', 'It checks that banks follow the law, so tell it too. But it does not get your own money back.'],
          ['Credit unions', 'They follow provincial rules. Ask which office handles complaints.'],
        ],
        avoid: ['Giving up after the first no.', 'Missing the 180 days after the final letter.'],
        tools: [], next: ['bank-refused-refund', 'small-claims', 'nsf-overdraft'], src: [['OBSI: How to complain', 'https://www.obsi.ca/en/consumer-complaint-process.aspx'], ['FCAC: Filing a complaint', 'https://www.canada.ca/en/financial-consumer-agency/services/complaints.html']],
      },
      {
        id: 'small-claims', t: 'How do I go to small claims court?', d: 'For money, without a lawyer.', find: 'small claims court limit ontario 50000 bc 35000 alberta 100000 quebec 15000 how to sue fee steps demand letter',
        short: 'First send a letter that says what they owe and gives a date. If they do not pay, you can file a claim yourself. The limit is about {{ca-claims-on}} in Ontario, {{ca-claims-bc}} in BC and {{ca-claims-qc}} in Quebec.',
        fig: x.flow([['Letter', 'Sum and date'], ['File', 'Online or at the court'], ['Talk', 'Many settle here'], ['Judge', 'Bring your proof']], 'How it goes'),
        body: [
          ['BC has an online way', 'For up to {{ca-claims-small-bc}}, use the Civil Resolution Tribunal. It is online and has no courtroom.'],
          ['If you win', 'The court does not collect the money for you. Ask first if they have a job, a bank account or a house.'],
          ['No money for the fee?', 'Ask for a fee waiver.'],
        ],
        avoid: ['Waiting too long. In many provinces, you have two years.', 'Spending ' + m(2000) + ' to win ' + m(500) + '.'],
        tools: [], next: ['credit-card-chargeback', 'wages-not-paid', 'security-deposit'],
      },
      {
        id: 'indigenous-tax', t: 'Tax and benefits for First Nations people', d: 'Status can change what you pay.', find: 'first nations status card tax exempt reserve income gst section 87 indigenous benefits inuit metis file taxes',
        short: 'If you are registered under the Indian Act, income from work on a reserve is often not taxed, and you may not pay GST on things you buy there. File a return anyway, because benefits such as the child benefit depend on it.',
        fig: x.vs('Often no tax', ['Work on a reserve', 'Goods bought or delivered there'], 'Usually taxed', ['Work off reserve', 'Most income of Inuit and Métis people']),
        body: [
          ['Part of the work on a reserve?', 'Then a part of the income may be free of tax. Ask your employer for form TD1-IN.'],
          ['Free help', 'Many band offices and friendship centres have free tax clinics.'],
        ],
        avoid: ['Not filing because you owe nothing. You can lose thousands in child benefit.', 'Letting someone else use your status card.'],
        tools: ['child-benefit'], next: ['do-i-need-to-file', 'missing-benefits', 'pay-for-school'], src: [['CRA: Indigenous peoples', 'https://www.canada.ca/en/revenue-agency/services/indigenous-peoples.html']],
      },
      {
        id: 'leaving-canada', t: 'I am leaving Canada. What about my money?', d: 'Tell the CRA the day you go.', find: 'moving out of canada departure tax non resident tfsa rrsp ccb stop bank account oas cpp abroad',
        short: 'File a last return with your leaving date, and stop benefits that you can no longer get. You can keep your TFSA and RRSP, but do not add to the TFSA. If you own shares, you may owe “departure tax”.',
        fig: x.flow([['Tell the CRA', 'The date'], ['Stop benefits', 'Child and grocery'], ['Last return', 'By April 30'], ['Keep', 'RRSP, CPP, OAS rights']], 'Before you go'),
        body: [
          ['CPP and OAS abroad', 'CPP is paid anywhere. OAS is paid abroad if you lived in Canada for 20 years or more after 18.'],
          ['Adding to a TFSA from abroad', 'It costs 1% a month.'],
        ],
        avoid: ['Keeping the child benefit after you leave. You will pay it back.', 'Closing your only Canadian account before the last refund.'],
        tools: ['capital-gains'], next: ['do-i-need-to-file', 'oas-explained', 'what-is-tfsa'], src: [['CRA: Leaving Canada', 'https://www.canada.ca/en/revenue-agency/services/tax/international-non-residents/individuals-leaving-entering-canada-non-residents/leaving-canada-emigrants.html']],
      },
    ],
  };
};
