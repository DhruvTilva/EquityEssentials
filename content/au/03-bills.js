module.exports = (x) => {
  const m = x.inr;
  return {
    id: 'bills', name: 'Household bills', text: 'Pay less for power, water, phone and internet.',
    topics: [
      {
        id: 'lower-power-bill', t: 'How do I get a cheaper power bill?', d: 'Your own bill may tell you the best plan.', find: 'electricity gas bill cheaper compare energy made easy victorian energy compare switch reference price default market offer',
        short: 'Compare plans on the free government site: Energy Made Easy, or Victorian Energy Compare if you live in Victoria. It takes about ten minutes, and nobody cuts off your power when you change.',
        fig: x.flow([['Take a bill', 'You need the NMI number'], ['Compare', 'On the government site'], ['Call your company', '“Can you match it?”'], ['Change', 'No power cut']], 'About ten minutes'),
        body: [
          ['Look at your bill', 'It must say if your company has a cheaper plan for you. Many people never read that line.'],
          ['Old plans cost more', 'Discounts often end after a year. Put a note in your phone to compare each year. In July, prices usually change.'],
          ['WA, Tasmania and NT', 'There is little or no choice of company for homes there. Ask about concessions and a time-of-use plan.'],
        ],
        avoid: ['Choosing by the size of the discount. Look at the total for a year.', 'Paid comparison sites that show only some companies.'],
        tools: ['budget'], next: ['cannot-pay-bills', 'cut-energy-use', 'solar-and-battery'], src: [['Energy Made Easy', 'https://www.energymadeeasy.gov.au/'], ['Victorian Energy Compare', 'https://compare.energy.vic.gov.au/']],
      },
      {
        id: 'cannot-pay-bills', t: 'I cannot pay my power or gas bill', d: 'Call before the due date if you can.', find: 'hardship program energy bill cannot pay disconnection payment plan concession rebate nsw victoria queensland overdue',
        short: 'Call your energy company and say: “I am in financial hardship.” They must help with a payment plan, and they cannot cut you off while you keep to it. Then ask about your state’s discounts.',
        fig: x.flow([['Say it', '“Financial hardship”'], ['Plan', 'An amount you can pay'], ['Concession', 'State discounts'], ['Ombudsman', 'If they will not help']], 'What to do'),
        body: [
          ['Is there still a national bill rebate?', 'No. The federal credit on power bills ended in December 2025. States still have discounts for people with concession cards, and some have emergency vouchers.'],
          ['They want to cut you off', 'Call your state’s energy ombudsman. It is free, and it can often stop it while they look at your case.'],
        ],
        avoid: ['Agreeing to a plan that you cannot keep.', 'Paying it with a payday loan.'],
        tools: ['budget'], next: ['concession-cards', 'lower-power-bill', 'free-debt-help'], src: [['energy.gov.au: Rebates', 'https://www.energy.gov.au/rebates']],
      },
      {
        id: 'cut-energy-use', t: 'What really cuts my power use?', d: 'Heating, cooling and hot water come first.', find: 'save electricity at home heating cooling hot water off peak appliances standby washing cold',
        short: 'Heating, cooling and hot water use the most, so start there. Set the heater to 18 to 20 degrees and the cooler to 25 to 27. Each degree changes the running cost by about 5% to 10%.',
        fig: x.split([['Heating and cooling', 40], ['Hot water', 25], ['Everything else', 35]], 'Where power goes in many homes (rough guide)'),
        body: [
          ['Free things to do', ['Wash clothes in cold water, and dry them outside.', 'Close doors and curtains.', 'Take shorter showers.', 'Turn off the second fridge.']],
          ['Cheap power times', 'Some plans have low or free hours in the middle of the day. Run the washing machine then.'],
        ],
        avoid: ['Buying many small gadgets that “save power”.', 'Being too cold or too hot to save a dollar. Your health comes first.'],
        tools: [], next: ['lower-power-bill', 'solar-and-battery', 'cannot-pay-bills'], src: [['energy.gov.au: Households', 'https://www.energy.gov.au/households']],
      },
      {
        id: 'solar-and-battery', t: 'Are solar panels and a battery worth it?', d: 'Best if you use power during the day.', find: 'solar panels worth it battery rebate cheaper home batteries feed in tariff payback years quotes renters',
        short: 'Solar often pays for itself in some years, mainly by the power that you do not buy. The money for power you send back is now small. A battery takes longer, so get the numbers for your own home.',
        fig: x.vs('Works well', ['You own the home', 'Sun on the roof', 'You are home in the day'], 'Think again', ['You move soon', 'A shaded roof', 'You pay by a costly loan']),
        body: [
          ['Government help', 'There is a national discount for panels and for batteries. The installer takes it off the price. It gets smaller over time, and the battery discount falls again on 1 January 2027.'],
          ['Get three quotes', 'Ask for the brand, the warranty, the total price, and how many years until it pays for itself. Check that the installer is accredited.'],
          ['Do you rent?', 'Ask about community solar or a plan with free daytime power.'],
        ],
        avoid: ['Signing at your door on the same day.', '“Interest-free” solar deals with a higher price.'],
        tools: ['loan'], next: ['lower-power-bill', 'cut-energy-use', 'door-to-door-sales'], src: [['energy.gov.au: Solar', 'https://www.energy.gov.au/solar']],
      },
      {
        id: 'cheaper-phone-internet', t: 'How do I pay less for phone and internet?', d: 'The small brands use the same networks.', find: 'nbn cheaper plan switch mobile sim only telstra optus vodafone mvno new customer discount speed',
        short: 'Smaller companies use the Telstra, Optus and Vodafone networks, and often cost much less. For the NBN, many companies have a discount for the first six months. You can change again when it ends.',
        fig: x.flow([['Check your use', 'How many GB, what speed?'], ['Compare', 'Small brands too'], ['Change', 'Keep your number'], ['Note the date', 'When the discount ends']], 'Once a year'),
        body: [
          ['Do you need the top speed?', 'NBN 25 or 50 is enough for many homes. Ask to go down one level and see if you notice.'],
          ['Cannot pay?', 'Phone and internet companies must offer hardship help, and must keep you connected while you work it out.'],
        ],
        avoid: ['Paying off a new phone inside the plan without doing the sum.', 'Moving to a small brand without checking coverage at home.'],
        tools: ['budget'], next: ['telco-complaint', 'cancel-subscriptions', 'save-when-nothing-left'], src: [['ACMA: Phone and internet', 'https://www.acma.gov.au/phones-and-internet']],
      },
      {
        id: 'telco-complaint', t: 'My phone or internet bill is wrong. What can I do?', d: 'A free ombudsman can sort it out.', find: 'tio complaint telecommunications industry ombudsman telstra optus wrong bill no service refund',
        short: 'Complain to the company first, and keep the number of your complaint. If it is not fixed, go to the Telecommunications Industry Ombudsman (TIO). It is free, and the company must take part.',
        fig: x.flow([['Company', 'Ask for a complaint number'], ['Wait', 'About 10 working days'], ['TIO', 'Online or 1800 062 058'], ['Result', 'Fix, refund or credit']], 'How it works'),
        body: [
          ['Say what you want', 'For example: “Please refund ' + m(120) + ' and fix the plan.” It works better than a long story.'],
          ['No service for days?', 'You can ask for money off the bill for those days.'],
        ],
        avoid: ['Stopping all payments. Pay the part that is right.', 'Talking without writing down names and dates.'],
        tools: [], next: ['cheaper-phone-internet', 'refund-rights', 'complain-about-bank'], src: [['TIO', 'https://www.tio.com.au/']],
      },
      {
        id: 'cancel-subscriptions', t: 'How do I find and stop subscriptions?', d: 'Ten minutes with your bank app.', find: 'cancel subscription free trial gym streaming apps recurring payments list hidden',
        short: 'Open your bank app and look at the last three months. Write down each payment that repeats. Keep the ones you used this month, and cancel the rest today.',
        fig: x.bars([['One at ' + m(12), 144, m(144)], ['Three', 432, m(432)], ['Five', 720, m(720)]], 'What small monthly payments cost in a year'),
        body: [
          ['Where to look', ['Your bank and card.', 'Apple or Google: subscriptions are in the account settings.', 'PayPal: automatic payments.']],
          ['Free trials', 'Cancel on the day you start. Most let you use the rest of the free time.'],
          ['A gym contract', 'Read the notice time. If you move or are ill, ask to leave without a fee.'],
        ],
        avoid: ['Deleting the app and thinking it is cancelled.', '“Pausing” and then forgetting.'],
        tools: ['budget'], next: ['direct-debits', 'cheaper-phone-internet', 'refund-rights'], src: [['ACCC: Consumers', 'https://www.accc.gov.au/consumers']],
      },
      {
        id: 'council-and-water', t: 'I cannot pay my council rates or water bill', d: 'They must talk to you about time.', find: 'council rates hardship pensioner rebate water bill help cannot pay overdue strata levies',
        short: 'Ask for a payment plan and a hardship form before the due date. Pensioners get a rebate in most states. If a high water bill surprises you, look for a leak first.',
        fig: x.flow([['Call', 'Before the due date'], ['Ask', 'Payment plan, no interest'], ['Rebate', 'Pensioner or concession'], ['Leak?', 'Ask for money off']], 'What to do'),
        body: [
          ['Test for a leak', 'Turn off all taps, read the meter, wait an hour, and read it again. If it moved, you have a leak. Many water companies give one reduction for a hidden leak that you fixed.'],
          ['Do you rent?', 'The owner pays the council rates. In many states, you pay only for the water you used, and only if the home has its own meter.'],
        ],
        avoid: ['Ignoring the letters. In the end, a council can sell a home for unpaid rates.', 'Paying the rates with a credit card if you cannot clear it.'],
        tools: ['budget'], next: ['concession-cards', 'cannot-pay-bills', 'free-debt-help'], src: [['Moneysmart: Urgent help with money', 'https://moneysmart.gov.au/managing-debt/urgent-help-with-money']],
      },
    ],
  };
};
