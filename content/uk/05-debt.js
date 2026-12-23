module.exports = (x) => {
  const m = x.inr;
  return {
    id: 'debt', name: 'Debt', text: 'Behind with payments? Start here. Good help is free.',
    topics: [
      {
        id: 'free-debt-help', t: 'Where can I get free help with debt?', d: 'Real advisers, no judgement, no fee.', find: 'debt advice stepchange national debtline citizens advice free help cannot cope with debt',
        short: 'Call StepChange, National Debtline or Citizens Advice. All three are free and private. They look at your income, your bills and your debts, and tell you your choices.',
        fig: x.flow([['Collect letters', 'Even the unopened ones'], ['List your costs', 'Rent, food, travel'], ['Call or go online', 'About 45 minutes'], ['Get a plan', 'In writing, free']], 'How it goes'),
        body: [
          ['Who to contact', ['StepChange: online, or 0800 138 1111.', 'National Debtline: 0808 808 4000.', 'Citizens Advice: online, by phone or near you.', 'In Northern Ireland: Advice NI. In Scotland: also Money Advice Scotland.']],
          ['Feeling that you cannot go on?', 'Talk to someone now. Samaritans answer at any hour, free, on 116 123. Debt can be solved.'],
        ],
        avoid: ['Companies that advertise “write off 80% of your debt”. They earn fees from you.', 'Waiting until you can pay something. Call before.'],
        tools: ['budget'], next: ['priority-debts', 'breathing-space', 'debt-solutions'], src: [['StepChange', 'https://www.stepchange.org/'], ['National Debtline', 'https://nationaldebtline.org/']],
      },
      {
        id: 'priority-debts', t: 'Which debts must I pay first?', d: 'The ones that can take your home, your heat or your freedom.', find: 'priority debts non priority rent mortgage council tax arrears order of paying cannot pay all bills',
        short: 'Rent or mortgage, council tax, gas and electricity, court fines, and tax. Credit cards and loans come after, even if they call you more often.',
        fig: x.vs('Pay first', ['Rent or mortgage', 'Council tax', 'Gas and electricity', 'Court fines, TV Licence', 'Child maintenance, HMRC'], 'Pay after', ['Credit cards', 'Loans and overdrafts', 'Buy now, pay later', 'Shop accounts', 'Money you owe friends']),
        body: [
          ['What to say to the others', '“I am in difficulty and I am getting debt advice. I can pay £5 a month for now. Please stop the interest.” Send it in writing.'],
          ['Need the car for work?', 'Then the car finance is a priority too.'],
        ],
        avoid: ['Paying the person who shouts loudest.', 'Taking a new loan to pay the priority ones.'],
        tools: ['budget'], next: ['free-debt-help', 'council-tax-arrears', 'behind-on-rent'], src: [['Citizens Advice: Priority debts', 'https://www.citizensadvice.org.uk/debt-and-money/help-with-debt/dealing-with-your-debts/work-out-which-debts-to-deal-with-first/']],
      },
      {
        id: 'which-debt-first', t: 'I have several cards. Which should I clear first?', d: 'Highest rate saves most. Smallest debt feels best.', find: 'debt snowball avalanche pay off credit cards order highest interest first consolidate',
        short: 'Pay the minimum on all of them, and put every extra pound on the one with the highest rate. If you need a quick win to keep going, start with the smallest.',
        fig: x.vs('Highest rate first', ['Costs you the least', 'Good if you like numbers'], 'Smallest debt first', ['One debt gone quickly', 'Good if you often give up']),
        body: [
          ['When one is gone', 'Move its whole payment to the next. You never pay more each month, but each debt goes faster.'],
          ['Should I put them all in one loan?', 'Only if the rate is lower, the total cost is lower, and you close the cards. Most people who keep the cards fill them again.'],
        ],
        avoid: ['Keeping large savings while paying 25% on a card.', 'Spreading the extra over all the cards.'],
        tools: ['debt-order', 'card', 'loan'], next: ['balance-transfer', 'minimum-payment', 'free-debt-help'],
      },
      {
        id: 'breathing-space', t: 'What is Breathing Space?', d: '60 days without interest, letters or bailiffs.', find: 'debt respite scheme breathing space 60 days stop interest bailiffs mental health crisis moratorium scotland',
        short: 'In England and Wales, a debt adviser can stop most interest, fees and collectors for up to 60 days, while you make a plan. It is free, and it does not go on your credit report as a bad mark by itself.',
        fig: x.flow([['Ask an adviser', 'You cannot apply alone'], ['It starts', 'Lenders must stop chasing'], ['Up to 60 days', 'Keep paying current bills'], ['A plan', 'Before it ends']], 'How it works'),
        body: [
          ['What you must still do', 'Pay your rent, mortgage, council tax and energy for the present month. The break is for what you already owe.'],
          ['In a mental health crisis', 'The break lasts as long as the crisis treatment, plus 30 days.'],
          ['Scotland', 'It has a longer break, called a statutory moratorium. Northern Ireland does not have the same scheme.'],
        ],
        avoid: ['Using it to wait. The debts are still there after it.', 'Taking new credit of {{uk-break-credit}} or more during the break.'],
        tools: ['budget'], next: ['free-debt-help', 'debt-solutions', 'bailiffs'], src: [['MoneyHelper: Breathing Space', 'https://www.moneyhelper.org.uk/en/money-troubles/dealing-with-debt/breathing-space-scheme-debt']],
      },
      {
        id: 'debt-solutions', t: 'DMP, DRO, IVA or bankruptcy: what is the difference?', d: 'Four ways out, from the lightest to the strongest.', find: 'debt relief order iva debt management plan bankruptcy trust deed das scotland write off debts criteria',
        short: 'A debt management plan is a slower way to pay it all. A DRO clears debts if you have very little. An IVA is a deal over several years. Bankruptcy clears most debts, but can take what you own.',
        fig: x.scale([['Lightest', 'Debt management plan', 'You pay it all, more slowly'], ['Middle', 'DRO or IVA', 'Part or all is cleared'], ['Strongest', 'Bankruptcy', 'You can lose a home or car']], 'In England, Wales and Northern Ireland'),
        body: [
          ['DRO', 'For England and Wales: you owe {{uk-dro-limit}} or less, have under {{uk-dro-left}} left each month, own very little and do not own a home. There is no fee. After a year, the debts are gone.'],
          ['IVA', 'You pay for five or six years, and the rest is cleared. Fees are high, and if you cannot keep it up, you can end with the debt again. It suits fewer people than the adverts say.'],
          ['Bankruptcy', 'It usually lasts one year and has a fee. Some jobs do not allow it.'],
          ['Scotland', 'The choices have other names: the Debt Arrangement Scheme, a trust deed, and sequestration.'],
        ],
        avoid: ['Choosing an IVA from an advert. Ask a free adviser first.', 'Hiding something you own. It is a crime.', 'Forgetting that all of them stay on your credit report for about six years.'],
        tools: ['budget'], next: ['free-debt-help', 'breathing-space', 'bailiffs'], src: [['StepChange: Debt solutions', 'https://www.stepchange.org/debt-info/debt-solutions.aspx'], ['GOV.UK: Paying off your debts', 'https://www.gov.uk/options-for-paying-off-your-debts']],
      },
      {
        id: 'bailiffs', t: 'Bailiffs are coming. What are my rights?', d: 'Keep the door shut and talk through it.', find: 'bailiff enforcement agent rights can they enter force entry what can they take scotland sheriff officer',
        short: 'You usually do not have to let them in. For most debts, they cannot push past you or break in on a first visit. Talk through the closed door, and ask for papers through the letterbox.',
        fig: x.vs('They cannot take', ['Clothes, bedding and cooker', 'Things that belong to others', 'Work tools up to {{uk-tools}}'], 'They may take', ['A car outside your home', 'A TV or games console', 'Jewellery']),
        body: [
          ['Today', ['Lock the doors, and do not leave one open.', 'Move your car away from the home, unless you need it on a Blue Badge.', 'Ask for their name, ID and the court paper.', 'Call National Debtline and offer a plan.']],
          ['When can they force entry?', 'For unpaid criminal fines and some tax debts, with a locksmith, and if they came in peacefully before.'],
          ['A debt collector is not a bailiff', 'A collector can only ask. They have no more power than you.'],
          ['Scotland', 'Sheriff officers do this work, under other rules.'],
        ],
        avoid: ['Letting them in “only to talk”.', 'Signing a paper you do not understand.', 'Fighting. Film them calmly instead.'],
        tools: ['budget'], next: ['council-tax-arrears', 'breathing-space', 'free-debt-help'], src: [['GOV.UK: Bailiffs', 'https://www.gov.uk/your-rights-bailiffs'], ['Citizens Advice: Stop bailiffs', 'https://www.citizensadvice.org.uk/debt-and-money/action-your-creditor-can-take/bailiffs/']],
      },
      {
        id: 'ccj', t: 'I got a claim form or a CCJ. What should I do?', d: 'You have only a few weeks, and it can often be fixed.', find: 'county court judgment ccj letter before claim remove set aside 30 days n1 claim form credit file six years',
        short: 'Never ignore a claim form. You usually have 14 days to answer, or 28 if you ask for more time. If you already have a CCJ, pay it in full within one month and it is removed from the register.',
        fig: x.flow([['Letter before claim', '30 days to answer'], ['Claim form', '14 to 28 days'], ['Agree or defend', 'Offer what you can pay'], ['CCJ', 'Pay in a month to clear it']], 'In England and Wales'),
        body: [
          ['You owe it', 'Fill in the form and offer a monthly amount. The court often accepts a fair offer.'],
          ['You do not owe it, or it is old', 'Say so, and send proof. For most debts, lenders have six years to go to court (five in Scotland), but the clock can start again if you pay or write about it.'],
          ['You never got the papers', 'Perhaps they went to an old address. You can ask the court to “set aside” the CCJ. There is a fee, with help on a low income.'],
        ],
        avoid: ['Ignoring it because you do not know the company. Old debts are often sold.', 'Paying a parking firm’s “court letter” before you check that it is real.'],
        tools: ['budget'], next: ['bailiffs', 'free-debt-help', 'improve-credit-score'], src: [['GOV.UK: County court judgments', 'https://www.gov.uk/county-court-judgments-ccj-for-debt']],
      },
      {
        id: 'gambling-debt', t: 'Gambling is taking my money. How do I stop it?', d: 'Block it tonight. It takes ten minutes.', find: 'gambling addiction gamstop block bank card help debts from betting slots gamcare',
        short: 'Join GAMSTOP to block all licensed gambling sites, and turn on the gambling block in your bank app. Then call the National Gambling Helpline, free at any hour, on 0808 8020 133.',
        fig: x.flow([['GAMSTOP', 'Blocks UK sites and apps'], ['Bank block', 'Stops the payments'], ['Talk', '0808 8020 133'], ['Debt help', 'When it has stopped']], 'Tonight'),
        body: [
          ['Is it someone in your family?', 'The helpline is for you too. Do not pay their debts before they get help, and keep your own money in your own account.'],
          ['Treatment is free', 'The NHS has special clinics, and you can go to them without a letter from your GP in many places.'],
        ],
        avoid: ['Trying to win it back.', 'Using sites that are “not on GAMSTOP”. They have no licence and may never pay you.'],
        tools: ['budget'], next: ['free-debt-help', 'priority-debts', 'breathing-space'], src: [['GAMSTOP', 'https://www.gamstop.co.uk/'], ['GamCare', 'https://www.gamcare.org.uk/']],
      },
    ],
  };
};
