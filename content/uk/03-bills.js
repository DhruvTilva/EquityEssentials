module.exports = (x) => {
  const m = x.inr, cap = x.fact('uk-price-cap');
  return {
    id: 'bills', name: 'Household bills', text: 'Energy, council tax, water, broadband and subscriptions.',
    topics: [
      {
        id: 'energy-price-cap', t: 'What is the energy price cap?', d: 'It limits the price of each unit, not your whole bill.', find: 'ofgem price cap gas electricity january april unit rate standing charge fixed tariff should i fix',
        short: 'It is the most a supplier can charge for each unit of gas and electricity on a standard tariff in England, Scotland and Wales. Use more, and you still pay more. Ofgem changes it every three months.',
        fig: x.bars([['Last cap, October to December 2026', 1723, '£1,723'], ['January to March 2027', cap, '{{uk-price-cap}}']], 'A year at this price, for a typical home'),
        body: [
          ['Should I fix?', 'Compare the fixed price with the cap today, and with what experts expect next. A fixed deal below the cap, with a small exit fee, is often worth a look.'],
          ['What is the standing charge?', 'A daily amount you pay even if you use nothing. That is why a small home does not pay a very small bill.'],
          ['Northern Ireland', 'The Ofgem cap does not apply there. The Utility Regulator checks prices in another way.'],
        ],
        avoid: ['Thinking that your bill cannot go above the cap.', 'Fixing in a hurry on the day of bad news. Compare first.'],
        tools: ['budget'], next: ['cannot-pay-energy-bill', 'cut-energy-bill', 'winter-help'], src: [['Ofgem: Price cap', 'https://www.ofgem.gov.uk/energy-price-cap']],
      },
      {
        id: 'cannot-pay-energy-bill', t: 'I cannot pay my gas or electricity bill', d: 'Your supplier must work out a plan with you.', find: 'energy debt arrears supplier payment plan fuel voucher prepayment meter force disconnect british gas fund grant',
        short: 'Call your supplier before the due date and say what you can really pay. It must agree a plan that you can afford. Then ask about a hardship grant and a fuel voucher.',
        fig: x.flow([['Read the meter', 'Is the bill right?'], ['Call the supplier', 'Offer what you can pay'], ['Ask for a grant', 'From the supplier or a charity'], ['Get debt help', 'Free, if there is more']], 'What to do'),
        body: [
          ['Say this', '“I cannot pay this bill. I can pay £40 a month. Please put me on a plan, and tell me about your hardship fund.”'],
          ['Can they cut me off?', 'It is rare, and there are strict rules. They must not do it in winter if you live only with people of pension age or with children under 18. Tell them if anyone at home is ill or disabled, and ask to join the Priority Services Register.'],
          ['On a prepayment meter?', 'Ask for emergency credit. You can also ask to pay an old debt back more slowly.'],
        ],
        avoid: ['Cancelling the direct debit and saying nothing.', 'Paying more than you can keep up. A broken plan is worse than a small one.', 'Ignoring a letter about a court warrant for a meter.'],
        tools: ['budget'], next: ['winter-help', 'crisis-fund', 'priority-debts'], src: [['Ofgem: Help with bills', 'https://www.ofgem.gov.uk/information-consumers/energy-advice-households/getting-help-if-you-cant-afford-your-energy-bills'], ['Citizens Advice: Energy', 'https://www.citizensadvice.org.uk/consumer/energy/energy-supply/']],
      },
      {
        id: 'cut-energy-bill', t: 'What really cuts my energy bill?', d: 'Heating and hot water first. Lights hardly matter.', find: 'save energy heating boiler flow temperature insulation reduce bill smart meter radiators cheap ways',
        short: 'Most of the money goes on heating and hot water. Turn the thermostat down by one degree, lower the boiler’s flow temperature, and heat only the rooms you use.',
        fig: x.split([['Heating', 55], ['Hot water', 18], ['Everything else', 27]], 'Where the energy goes in a typical home (about)'),
        body: [
          ['Free things to do today', ['Send a meter reading, so you do not pay for a guess.', 'Set the flow temperature of a combi boiler to about 60°C or less. A search for your model shows how.', 'Turn radiators off in empty rooms, but keep damp away.', 'Wash at 30°C, and dry on a rack in an aired room.']],
          ['Help with insulation', 'You may get insulation or heating work at low cost through a government or supplier scheme. Start on GOV.UK with “find ways to save energy in your home”.'],
          ['Balance too high?', 'If your account is far in credit, ask for the money back and for a lower direct debit.'],
        ],
        avoid: ['Heating with an electric fan heater for hours. It is one of the costliest ways.', 'Letting a doorstep seller “check” your loft.', 'Being cold to save money when someone is old, ill or very young.'],
        tools: ['budget'], next: ['energy-price-cap', 'winter-help', 'cannot-pay-energy-bill'], src: [['Energy Saving Trust', 'https://energysavingtrust.org.uk/']],
      },
      {
        id: 'lower-council-tax', t: 'How can I pay less council tax?', d: 'Discounts that many people never ask for.', find: 'council tax reduction single person discount 25% student exempt band challenge rebate low income disabled',
        short: 'Live alone? You get {{uk-one-adult}} off. Students do not count. On a low income, you can ask for Council Tax Reduction, which can cut the bill a lot, even if you work or own your home.',
        fig: x.bars([['Two adults', 100, 'full bill'], ['One adult', 75, '25% off'], ['Everyone “not counted”', 50, '50% off'], ['All full-time students', 0, 'nothing']], 'The bill for the same home'),
        body: [
          ['People who do not count', ['Full-time students, and many apprentices.', 'Anyone under 18.', 'Some carers who live in.', 'A person with a severe mental impairment, such as dementia. This one is missed very often.']],
          ['Is your band wrong?', 'Compare it with similar homes in your street on GOV.UK. You can ask for a check, but the band can also go up.'],
          ['Northern Ireland', 'You pay rates instead, with a rate rebate for low incomes.'],
        ],
        avoid: ['Paying a company to challenge your band. It is free.', 'Forgetting to tell the council when someone moves in. You would owe it back.'],
        tools: ['budget'], next: ['council-tax-arrears', 'what-benefits-can-i-get', 'pension-credit'], src: [['GOV.UK: Council Tax', 'https://www.gov.uk/council-tax'], ['GOV.UK: Apply for a reduction', 'https://www.gov.uk/apply-council-tax-reduction']],
      },
      {
        id: 'council-tax-arrears', t: 'I missed a council tax payment. What happens now?', d: 'It moves fast, so call the council first.', find: 'council tax arrears behind summons liability order court bailiffs reminder final notice payment plan',
        short: 'Call the council today and offer an amount you can pay. This is one of the fastest debts to reach court. Early on, most councils will spread it, for example over 12 months instead of 10.',
        fig: x.flow([['Reminder', 'Usually 7 days to pay'], ['Final notice', 'The whole year can be due'], ['Summons', 'Costs are added'], ['Liability order', 'Bailiffs, or money from pay']], 'What happens if you do nothing'),
        body: [
          ['Kinder rules from April 2027', 'In England, councils must wait longer, at least 63 days, before they ask for the whole year, and the costs they add will have a limit. Wales has already changed its rule.'],
          ['Already at court?', 'You do not have to go, but call and offer a plan. Ask to have the costs taken off if you are on a low income.'],
          ['Can I go to prison?', 'In England it is very rare, and only if a court decides that you could pay and refused. It cannot happen in Scotland, Wales or Northern Ireland.'],
        ],
        avoid: ['Paying a card before council tax.', 'Hiding from the letters.', 'Agreeing to a plan with bailiffs that you cannot keep.'],
        tools: ['budget'], next: ['bailiffs', 'lower-council-tax', 'free-debt-help'], src: [['Citizens Advice: Council tax arrears', 'https://www.citizensadvice.org.uk/debt-and-money/help-with-debt/council-tax-arrears/']],
      },
      {
        id: 'water-bill-help', t: 'How do I pay less for water?', d: 'A meter, a social tariff, or both.', find: 'water meter save social tariff watersure cannot pay water bill unmetered',
        short: 'If you have more bedrooms than people, a free water meter often saves money. On a low income, ask your company for its social tariff. It can cut the bill a lot.',
        fig: x.vs('A meter may help', ['You live alone or as a couple', 'You have spare bedrooms', 'You take showers, not baths'], 'It may not', ['A big family', 'Lots of washing', 'A large garden to water']),
        body: [
          ['How to check', 'Use the free calculator of the Consumer Council for Water. In England and Wales, you can often go back to the old way within two years if a meter costs you more.'],
          ['Cannot pay?', 'Your water cannot be cut off because of debt. Still, call the company. Many match what you pay, or clear part of an old debt.'],
          ['Scotland and Northern Ireland', 'In Scotland, water is part of the council tax bill for most homes. In Northern Ireland, homes do not pay a separate water bill.'],
        ],
        avoid: ['Ignoring a high metered bill. It could be a leak. Read the meter at night and again in the morning.'],
        tools: ['budget'], next: ['lower-council-tax', 'priority-debts', 'cut-energy-bill'], src: [['CCW: Water meter calculator', 'https://www.ccw.org.uk/save-money-and-water/water-meter-calculator/']],
      },
      {
        id: 'cheaper-broadband-phone', t: 'How do I pay less for broadband and mobile?', d: 'One phone call, or a cheap tariff if you get benefits.', find: 'social tariff broadband universal credit haggle contract end mobile sim only price rise cancel',
        short: 'Check when your contract ends. After that date you can leave, or ask for a better price. If you get Universal Credit or Pension Credit, ask for a “social tariff”, often about £12 to £23 a month.',
        fig: x.flow([['Find the end date', 'Text INFO to 85075 for mobile'], ['Find a cheaper deal', 'Note the price'], ['Call them', '“I would like to leave”'], ['Decide', 'Stay for less, or switch']], 'How to do it'),
        body: [
          ['Your phone is paid for', 'If your contract included a phone, you may still be paying for it after it ends. Move to a SIM-only plan.'],
          ['Switching is easy', 'For broadband, contact only the new company. For mobile, text PAC to 65075 to keep your number.'],
        ],
        avoid: ['Paying for speed you never use.', 'Leaving early without asking about the exit fee.', 'Missing the price rise in the contract. It must now be shown in pounds.'],
        tools: ['budget'], next: ['cancel-subscriptions', 'make-a-budget', 'what-benefits-can-i-get'], src: [['Ofcom: Social tariffs', 'https://www.ofcom.org.uk/phones-and-broadband/saving-money/social-tariffs']],
      },
      {
        id: 'tv-licence', t: 'Do I really need a TV Licence?', d: 'It depends on what you watch, not on having a TV.', find: 'tv licence cost do i need netflix youtube iplayer over 75 free cancel refund letters',
        short: 'You need one to watch or record live TV on any channel or app, or to use BBC iPlayer. It costs {{uk-tv}} a year. If you only watch things on demand, such as Netflix films or YouTube clips, you do not.',
        fig: x.vs('You need one', ['Live TV on any device', 'Live sport on a streaming app', 'BBC iPlayer, live or not'], 'You do not', ['Films and series on demand', 'YouTube videos that are not live TV', 'DVDs and games']),
        body: [
          ['Pay less', ['Free if you are 75 or over and you or your partner get Pension Credit.', 'Half price if you are severely sight impaired.', 'You can pay in small weekly or monthly amounts.']],
          ['Do not need it?', 'Tell TV Licensing online, so that the letters stop for a time. You may get money back for the full months left.'],
        ],
        avoid: ['Emails that say your licence “has failed” with a link. They are a common scam.', 'Watching live without one. The fine can be up to {{uk-tv-fine}}.'],
        tools: ['budget'], next: ['pension-credit', 'cancel-subscriptions', 'priority-debts'], src: [['TV Licensing', 'https://www.tvlicensing.co.uk/']],
      },
      {
        id: 'cancel-subscriptions', t: 'How do I stop subscriptions and direct debits?', d: 'Cancel with the company, then with the bank.', find: 'cancel direct debit continuous payment authority gym membership free trial stop payment refund',
        short: 'Cancel with the company first and save the proof. Then stop the payment. A direct debit ends in your bank app. For a payment taken from your card, tell the bank to stop it. It must do so.',
        fig: x.vs('Direct debit', ['You see it in the bank app', 'You can stop it there', 'Wrong amount? The bank refunds it'], 'Card subscription', ['Often not on that list', 'Ask the bank to block it', 'You can stop it at any time']),
        body: [
          ['Find them all', 'Read two months of statements, and look in the App Store or Google Play. Five services at £12 are £720 a year.'],
          ['Gym contracts', 'You may still owe money until the contract ends. If you lost your job, were hurt or moved far away, ask them to end it. Unfair terms cannot be forced on you.'],
        ],
        avoid: ['Stopping the payment while a contract is still running. It can become a debt.', 'Forgetting free trials. Set a reminder on the day you start.'],
        tools: ['budget'], next: ['cheaper-broadband-phone', 'make-a-budget', 'complain-ombudsman'], src: [['Citizens Advice: Stop a payment', 'https://www.citizensadvice.org.uk/debt-and-money/banking/stopping-a-future-payment-on-your-debit-or-credit-card/']],
      },
    ],
  };
};
