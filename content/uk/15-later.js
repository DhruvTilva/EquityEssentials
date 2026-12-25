module.exports = (x) => {
  const m = x.inr, U = x.P, e = x.run('inheritance-tax', { estate: 600000, home: 300000, gift: 0, two: 'no' }), c = x.run('inheritance-tax', { estate: 600000, home: 300000, gift: 0, two: 'yes' });
  return {
    id: 'later', name: 'Wills, care and when someone dies', text: 'Papers to make now, and what to do later, step by step.',
    topics: [
      {
        id: 'make-a-will', t: 'Do I need a will, and what does it cost?', d: 'Without one, the law decides. Not your family.', find: 'will make a will free wills month cost solicitor online diy intestacy unmarried partner children guardian executor',
        short: 'Yes, if you have children, a home, or a partner you are not married to. Without a will, an unmarried partner gets nothing automatically. A simple one costs from about £100 to £300, and some charities help you for free.',
        fig: x.flow([['List what you own', 'And what you owe'], ['Choose people', 'Who gets it, who does the work'], ['Sign', 'With two witnesses'], ['Tell someone', 'Where the paper is']], 'In England and Wales'),
        body: [
          ['Do not forget', ['A guardian for children under 18.', 'Pets, photos and online accounts.', 'Your pension and life cover: name the person with each company. They usually do not follow the will.']],
          ['Marriage changes it', 'In England and Wales, marrying usually cancels an old will. Divorce removes the ex, but not the rest.'],
          ['Scotland', 'Has other rules on witnesses, and children always have a right to a part.'],
        ],
        avoid: ['Letting someone who inherits be a witness. They lose their part.', 'Changing it with a pen. Make a new one.'],
        tools: ['inheritance-tax'], next: ['power-of-attorney', 'inheritance-tax-explained', 'when-someone-dies'], src: [['GOV.UK: Making a will', 'https://www.gov.uk/make-will'], ['Citizens Advice: Wills', 'https://www.citizensadvice.org.uk/family/death-and-wills/wills/']],
      },
      {
        id: 'power-of-attorney', t: 'What is a lasting power of attorney?', d: 'Make it while you are well. Later is too late.', find: 'lpa lasting power of attorney cost 92 dementia parent bank account manage money for elderly health decisions scotland continuing',
        short: 'It lets a person you trust look after your money or health if you no longer can. In England and Wales, each one costs {{uk-lpa}} to register, and it takes about 8 to 10 weeks. You do not need a lawyer.',
        fig: x.vs('Money and property', ['Bank, bills, pension, home', 'Can be used while you are well, if you say so'], 'Health and care', ['Care, doctors, daily life', 'Only when you cannot decide']),
        body: [
          ['Why now?', 'If a parent already cannot understand it, you must ask a court. That takes many months and costs a lot more.'],
          ['A husband or wife cannot just step in', 'Banks can block a joint account when one person loses the ability to decide.'],
          ['Less to pay', 'Half price with an income under {{uk-lpa-half}}, and free with some benefits.'],
          ['Scotland and Northern Ireland', 'Both have their own papers with other names and offices.'],
        ],
        avoid: ['Choosing someone only because they are the oldest child.', 'Not registering it. A paper in a drawer does nothing.'],
        tools: [], next: ['make-a-will', 'care-home-costs', 'help-parents-money'], src: [['GOV.UK: Power of attorney', 'https://www.gov.uk/power-of-attorney']],
      },
      {
        id: 'inheritance-tax-explained', t: 'Will my family pay inheritance tax?', d: 'Most families pay nothing.', find: 'inheritance tax threshold 325000 500000 1 million 7 year rule gifts house children married couple pension 2027',
        short: `Usually not. The first ${m(U.estate.free)} is free, or ${m(U.estate.free + U.estate.home)} if your home goes to your children. A married couple can often pass on up to ${((n) => (n % 1e6 ? m(n) : `£${n / 1e6} million`))(2 * (U.estate.free + U.estate.home))}. Above that, the tax is ${U.estate.rate}%.`,
        fig: x.bars([['One person', e.main, m(e.main)], ['Second of a married couple', c.main, m(c.main)]], `Tax on an estate of ${m(600000)}, with the home left to children`),
        body: [
          ['What is free', ['Everything you leave to your husband, wife or civil partner, or to charity. Special rules apply if they come from abroad.', 'Up to {{uk-gifts}} of gifts a year, and small gifts of {{uk-gift-small}}.', 'Larger gifts, if you live seven more years.', 'Regular gifts from income that you do not need.']],
          ['It changes on 6 April 2027', 'Most money left in a pension will then count too. If you have a big pension, look at your plan again.'],
        ],
        avoid: ['Giving your home to the children and still living in it for free. It usually still counts.', 'Giving away money that you may need for care.'],
        tools: ['inheritance-tax'], next: ['make-a-will', 'probate', 'take-money-from-pension'], src: [['GOV.UK: Inheritance Tax', 'https://www.gov.uk/inheritance-tax']],
      },
      {
        id: 'when-someone-dies', t: 'Someone has died. What do I have to do?', d: 'Only a few things are urgent.', find: 'death what to do register death tell us once bank funeral medical certificate steps checklist',
        short: 'I am sorry if this is you. Three things come first: get the medical certificate, register the death, and arrange the funeral. In England, you usually have five days to register, and the bank and papers can wait.',
        fig: x.flow([['Medical certificate', 'From the doctor'], ['Register the death', '5 days, or 8 in Scotland'], ['Tell Us Once', 'It informs the government'], ['Funeral', 'Then banks and bills']], 'First steps'),
        body: [
          ['Buy extra copies', 'Ask for four or five death certificates. Banks and insurers want them.'],
          ['Tell the banks', 'They freeze the accounts, but most pay the funeral bill from them if you send the invoice. The free Death Notification Service tells many banks at once.'],
          ['Were you married?', 'You may get [[/money-after-death|money after a death]]. There is a time limit.'],
        ],
        avoid: ['Paying the person’s debts from your own money. Usually, only what they left pays.', 'Promising things from the home before you have read the will.'],
        tools: [], next: ['funeral-cost', 'probate', 'money-after-death'], src: [['GOV.UK: What to do after a death', 'https://www.gov.uk/after-a-death'], ['Death Notification Service', 'https://www.deathnotificationservice.co.uk/']],
      },
      {
        id: 'funeral-cost', t: 'How do I pay for a funeral?', d: 'You can say no to most of the extras.', find: 'funeral cost cheap direct cremation funeral expenses payment help on benefits prepaid plan',
        short: 'Ask two or three funeral directors for their price list. They must show it. A cremation without a service costs the least. If you get certain benefits, the government can pay a part.',
        fig: x.flow([['Did they have a plan?', 'Look for papers'], ['Compare 2 or 3', 'Same list, other prices'], ['Ask the bank', 'To pay from their account'], ['On benefits?', 'Claim within 6 months']], 'Before you agree'),
        body: [
          ['Help with the cost', 'Funeral Expenses Payment in England, Wales and Northern Ireland, and Funeral Support Payment in Scotland. For a child, there are no fees in most places, and there is a special fund.'],
          ['No money and no family?', 'The council or the hospital must arrange a simple funeral.'],
        ],
        avoid: ['Signing on the first day.', 'Borrowing for flowers and cars.'],
        tools: ['budget'], next: ['when-someone-dies', 'money-after-death', 'probate'], src: [['GOV.UK: Funeral payments', 'https://www.gov.uk/funeral-payments'], ['Quaker Social Action: Down to Earth', 'https://quakersocialaction.org.uk/we-can-help/helping-funerals/down-earth']],
      },
      {
        id: 'probate', t: 'What is probate, and can I do it myself?', d: 'Often yes, if the family agrees and the estate is simple.', find: 'probate cost do i need apply 526 fee how long executor small estate joint account confirmation scotland',
        short: 'It is the legal right to deal with what someone left. You usually need it for a house or large accounts. In England and Wales it costs {{uk-probate}} if the estate is over {{uk-probate-from}}, and many people do it without a lawyer.',
        fig: x.flow([['Add it all up', 'Things, money, debts'], ['Check the tax', 'Often nothing to pay'], ['Apply', 'Online or on paper'], ['Pay debts first', 'Then share the rest']], 'What the executor does'),
        body: [
          ['You may not need it if', 'Everything was in joint names, or the accounts are small. Each bank has its own limit, so ask.'],
          ['How long?', 'Usually up to 12 weeks after you apply. Selling a house takes longer.'],
          ['Take a lawyer if', 'Someone objects, there is a business or a home abroad, tax is due, or there are more debts than money.'],
          ['Scotland', 'It is called confirmation.'],
        ],
        avoid: ['Paying the family before the debts. You can be asked for the money.', 'Paying a bank 4% of the estate for a simple case.'],
        tools: ['inheritance-tax'], next: ['when-someone-dies', 'inheritance-tax-explained', 'make-a-will'], src: [['GOV.UK: Applying for probate', 'https://www.gov.uk/applying-for-probate']],
      },
      {
        id: 'money-after-death', t: 'My partner died. What money can I claim?', d: 'Three months is the date that matters.', find: 'bereavement support payment widow 3500 100 month unmarried children workplace pension death in service council tax',
        short: 'You may get Bereavement Support Payment: {{uk-loss-one}} at first and {{uk-loss-month}} a month for 18 months with children, or {{uk-loss-two}} and {{uk-loss-two-month}} without. Claim within three months to get it all.',
        fig: x.bars([['With children', 9800, '£9,800'], ['Without children', 4300, '£4,300']], 'The total over 18 months'),
        body: [
          ['Who can get it?', 'You were married or in a civil partnership, or you lived together and had children. You must be under State Pension age. It is tax-free and does not depend on your income.'],
          ['Also look for', ['Money from their job: “death in service”.', 'Their pensions, old ones too.', 'Life cover linked to the mortgage or a bank account.', '{{uk-one-adult}} off council tax if you now live alone.']],
        ],
        avoid: ['Waiting until you “feel ready”. Ask a friend to make the call with you.', 'Calls that say you inherited money and must pay a fee.'],
        tools: ['budget'], next: ['when-someone-dies', 'find-lost-pension', 'lower-council-tax'], src: [['GOV.UK: Bereavement Support Payment', 'https://www.gov.uk/bereavement-support-payment']],
      },
      {
        id: 'care-home-costs', t: 'Who pays for care, and must we sell the house?', d: 'Not always, and often not at once.', find: 'care home fees sell house 23250 means test nhs continuing healthcare deferred payment deprivation of assets elderly parent',
        short: 'In England, the council helps if you have less than {{uk-care-high}}. The home does not count while a husband, wife or partner still lives in it. If it counts, you can often delay the payment until it is sold.',
        fig: x.scale([['Under {{uk-care-low}}', 'The council pays more', 'Your income still counts'], ['{{uk-care-low}} to {{uk-care-high}}', 'You pay a part', '£1 a week for each £250'], ['Over {{uk-care-high}}', 'You pay it all', 'Ask again when it falls']], 'Savings and care in England (2026 to 2027)'),
        body: [
          ['First ask two free questions', ['The council: “Please do a care needs assessment.”', 'The NHS: “Can we be checked for Continuing Healthcare?” If the main need is medical, the NHS pays for everything.']],
          ['Care at home', 'The value of your home does not count at all.'],
          ['Other limits', 'Scotland, Wales and Northern Ireland have their own numbers, and Scotland pays for personal care.'],
        ],
        avoid: ['Giving the house away to avoid fees. The council can act as if you still own it.', 'Signing as a “guarantor” for a parent without advice.'],
        tools: ['budget'], next: ['attendance-allowance', 'power-of-attorney', 'help-parents-money'], src: [['NHS: Social care guide', 'https://www.nhs.uk/social-care-and-support/'], ['Age UK: Paying for care', 'https://www.ageuk.org.uk/information-advice/care/paying-for-care/']],
      },
      {
        id: 'help-parents-money', t: 'How can I help my parents with their money?', d: 'Start with a talk, not with their password.', find: 'elderly parent money help manage bank account third party mandate scams dementia old age check benefits',
        short: 'Check together whether they miss any benefit, put the bills on direct debit, block unknown callers, and make a power of attorney now. Do not use their card or log in as them.',
        fig: x.flow([['Talk', 'What worries you?'], ['Benefits', 'Pension Credit and care'], ['Protect', 'Calls, bank alerts'], ['Papers', 'Power of attorney, will']], 'In this order'),
        body: [
          ['The legal ways to help at the bank', ['Third-party mandate: you can pay their bills while they can still decide.', 'Power of attorney: for later too.', 'Appointee: to receive their benefits for them.']],
          ['Signs of trouble', 'Unopened letters, many small payments to charities or prize draws, a new “friend”, or the same thing bought twice.'],
        ],
        avoid: ['Adding your name to their account without thinking of the joint rules.', 'Taking over too much. It is their money.'],
        tools: ['budget'], next: ['power-of-attorney', 'pension-credit', 'bank-impersonation'], src: [['MoneyHelper: Help someone', 'https://www.moneyhelper.org.uk/en/family-and-care/long-term-care/help-someone-with-everyday-money'], ['Age UK', 'https://www.ageuk.org.uk/']],
      },
    ],
  };
};
