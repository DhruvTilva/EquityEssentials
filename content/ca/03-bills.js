module.exports = (x) => {
  const m = x.inr;
  return {
    id: 'bills', name: 'Household bills', text: 'Phone, power, food and fees: how to pay less.',
    topics: [
      {
        id: 'cheaper-phone-internet', t: 'How do I pay less for phone and internet?', d: 'New rules make it free to leave.', find: 'cheap cell phone plan bell rogers telus switch cancel fee internet crtc unlock retention',
        short: 'Compare the smaller brands, then call your company and say you are leaving. Since June 2026, most companies may not charge you to start, change or cancel a plan. You still pay off a phone that you got with it.',
        fig: x.flow([['Check your use', 'How many GB do you need?'], ['Compare', 'Smaller brands too'], ['Call', '“I want to cancel”'], ['Switch', 'Keep your number']], 'About one hour of work'),
        body: [
          ['Keep your number', 'Do not cancel first. Ask the new company to move the number, and the old plan ends by itself.'],
          ['Low income?', 'Ask about “Connecting Families”. Some companies offer internet for about $10 to $20 a month to families and older people with low income.'],
          ['A fee you do not accept?', 'Complain to the company, and then to the CCTS. It is free.'],
        ],
        avoid: ['Paying for a new phone inside the plan without doing the sum.', 'Staying after the discount ends.'],
        tools: ['budget'], next: ['telecom-complaint', 'cancel-subscriptions', 'save-each-month'], src: [['CRTC: Fees for changing plans', 'https://www.canada.ca/en/radio-television-telecommunications/news/2026/03/crtc-eliminates-fees-to-make-it-easier-to-switch-internet-and-cellphone-plans.html'], ['CCTS', 'https://www.ccts-cprst.ca/']],
      },
      {
        id: 'telecom-complaint', t: 'My phone or internet bill is wrong. What can I do?', d: 'A free service can decide for you.', find: 'ccts complaint wrong bill extra charge roaming price increase contract telus rogers bell',
        short: 'Call the company, write down the name, date and answer, and give them 30 days or less. If it is not fixed, complain to the CCTS. It is free, and most cases are solved.',
        fig: x.flow([['Company', 'Say what you want'], ['Write it down', 'Name, date, number'], ['CCTS', 'Online, free'], ['Answer', 'Often in weeks']], 'How it works'),
        body: [
          ['Your basic rights', ['No unlocking fee for your phone.', 'Data limits: they need your consent above certain amounts.', 'A clear contract that you can read before you agree.']],
          ['Keep paying the part that is right', 'If you stop everything, it can hurt your credit.'],
        ],
        avoid: ['Only calling. Use chat or email, so you have proof.', 'Waiting more than a year.'],
        tools: [], next: ['cheaper-phone-internet', 'complain-about-bank', 'cancel-subscriptions'], src: [['CCTS: Make a complaint', 'https://www.ccts-cprst.ca/']],
      },
      {
        id: 'cannot-pay-power-bill', t: 'I cannot pay my power or heating bill', d: 'Call before they cut it off.', find: 'hydro bill help cannot pay disconnected winter ban oesp leap energy assistance gas heating',
        short: 'Call the company today and ask for a payment plan. In many provinces, they may not cut off heating in the coldest months. Then ask 211 about emergency energy money in your province.',
        fig: x.flow([['Call', 'Ask for a plan'], ['Ask 211', 'Emergency energy funds'], ['Apply', 'Low-income discount'], ['Save', 'Free home upgrades']], 'What to do'),
        body: [
          ['Some programs', ['Ontario: OESP lowers the bill each month, and LEAP is emergency help.', 'BC: the BC Hydro crisis fund.', 'Other provinces: ask your company for “low income” and “hardship” programs.']],
          ['Cut off already?', 'Tell them if you have children, are ill or use medical equipment. Ask what amount turns it back on.'],
        ],
        avoid: ['Using a gas stove or barbecue to heat your home. It can kill you.', 'Signing with someone at your door who promises lower bills.'],
        tools: ['budget'], next: ['lower-energy-bill', 'no-money-before-payday', 'door-to-door-contracts'], src: [['211 Canada', 'https://211.ca/'], ['Ontario Energy Board: Help with bills', 'https://www.oeb.ca/']],
      },
      {
        id: 'lower-energy-bill', t: 'What really cuts my heating and power bill?', d: 'Heat first, small things later.', find: 'save energy hydro bill thermostat insulation heat pump time of use cheap hours',
        short: 'Heating is the largest part. Turn it down at night and when you are out, and close the gaps around doors and windows. Unplugging chargers saves almost nothing.',
        fig: x.scale([['Large', 'Heating, hot water', 'Start here'], ['Medium', 'Dryer, old fridge', 'Next'], ['Small', 'Chargers, lights', 'Last']], 'Where the money goes'),
        body: [
          ['Free or cheap', ['Lower the heat by 3 degrees at night.', 'Wash clothes in cold water and hang them up.', 'If your price changes by hour, run the dishwasher at night.', 'Seal windows with plastic film in winter.']],
          ['Before you buy a heat pump', 'Look for federal, provincial and power company money first. Rules change, so check that a program is open.'],
        ],
        avoid: ['Signing a rental contract for a furnace or water heater at the door.', 'Heating empty rooms.'],
        tools: ['budget', 'percentage'], next: ['cannot-pay-power-bill', 'door-to-door-contracts', 'save-each-month'], src: [['Natural Resources Canada: Homes', 'https://natural-resources.canada.ca/']],
      },
      {
        id: 'cut-grocery-bill', t: 'How do I spend less on groceries?', d: 'Plan three meals, not thirty.', find: 'groceries expensive save money food flyers flipp price match no frills food bank flashfood',
        short: 'Look at what you have, plan a few meals around this week’s flyers, and buy store brands. Compare the price for 100 grams, not the price on the pack.',
        fig: x.bars([['No plan', 280, m(280)], ['List and flyers', 230, m(230)], ['Discount shop too', 195, m(195)]], 'An example week for a family of four'),
        body: [
          ['Small habits', ['Ask for price matching where a shop offers it.', 'Freeze meat and bread on the last day.', 'Look for apps that sell food near its date for less.', 'Points are fine, but do not buy for points.']],
          ['Not enough food?', 'Food banks do not ask why. Call 211 for the nearest one.'],
        ],
        avoid: ['Shopping hungry.', 'Large packs that you throw away.'],
        tools: ['budget', 'percentage'], next: ['groceries-benefit', 'make-a-budget', 'no-money-before-payday'], src: [['Food Banks Canada', 'https://foodbankscanada.ca/']],
      },
      {
        id: 'cancel-subscriptions', t: 'How do I stop a subscription or automatic payment?', d: 'Cancel with the company, then tell the bank.', find: 'cancel gym membership subscription pre-authorized debit stop payment free trial charged credit card',
        short: 'Cancel in writing with the company first. If money still goes out, ask your bank to stop the pre-authorized debit, or your card company to block and refund it.',
        fig: x.flow([['Cancel', 'By email or in the account'], ['Keep proof', 'Screenshot and date'], ['Tell the bank', 'Stop the payment'], ['Get it back', 'Usually within 90 days']], 'In this order'),
        body: [
          ['Which payments can I get back?', 'If a pre-authorized debit was wrong or you had cancelled it, tell your bank within 90 days. For cards, ask for a [[/credit-card-chargeback|chargeback]].'],
          ['Gyms', 'Provinces have rules for long contracts. In many, you can cancel in the first 10 days.'],
        ],
        avoid: ['Only blocking the payment. If there is a contract, they can send you to collections.', '“Free” trials that need a card, without a reminder in your phone.'],
        tools: ['budget'], next: ['credit-card-chargeback', 'cheaper-phone-internet', 'make-a-budget'], src: [['Payments Canada: Pre-authorized debits', 'https://www.payments.ca/']],
      },
      {
        id: 'dental-and-drugs', t: 'How do I pay less for the dentist and medicine?', d: 'A federal plan pays for many people.', find: 'canadian dental care plan cdcp who qualifies prescription cost pharmacare no insurance glasses',
        short: 'If your family’s net income is under {{ca-dental-limit}} and you have no dental insurance, the Canadian Dental Care Plan can pay most or all of the cost. You must have filed your tax return.',
        fig: x.scale([['Under ' + m(70000), 'Pays the plan’s full price', '100%'], [m(70000) + ' to ' + m(79999), 'You pay a part', '60%'], [m(80000) + ' to ' + m(89999), 'You pay more', '40%']], 'What the dental plan covers, by family income'),
        body: [
          ['Ask the dentist first', '“Do you accept the Canadian Dental Care Plan, and will I pay anything extra?” Some charge more than the plan pays.'],
          ['Medicine', 'Each province helps in its own way, for example by income, age or illness. Ask the pharmacist for the generic version and the provincial program.'],
          ['Insurance through work?', 'Then you usually cannot join the dental plan, even if yours is poor.'],
        ],
        avoid: ['Starting treatment before your coverage begins.', 'Forgetting to renew each year.'],
        tools: ['budget'], next: ['missing-benefits', 'medical-expenses-tax', 'do-i-need-to-file'], src: [['Canadian Dental Care Plan', 'https://www.canada.ca/en/services/benefits/dental/dental-care-plan.html']],
      },
    ],
  };
};
