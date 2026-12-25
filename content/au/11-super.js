module.exports = (x) => {
  const m = x.inr, M = 'https://moneysmart.gov.au/', A = 'https://www.ato.gov.au/individuals-and-families/super-for-individuals-and-families/super', P = x.P, sup = (v) => x.run('super', v).main;
  return {
    id: 'retire', name: 'Super', text: 'Your money for later, and how to get more of it.',
    topics: [
      {
        id: 'what-is-super', t: 'What is super?', d: 'Money for later that your boss must pay.', find: 'super superannuation explained how does it work 12% employer when can i get it beginner',
        short: `Your employer pays ${P.sg}% on top of your normal pay into a super fund. The fund invests it, and you can usually take it out from 60, when you stop working. It is your money.`,
        fig: x.flow([['Your boss pays', P.sg + '% on top'], ['The fund invests', 'For many years'], ['From 60', 'If you stop work'], ['From 65', 'Any time you like']], 'How it works'),
        body: [
          ['An example', `On ${m(85000)} a year, your employer pays ${m(85000 * P.sg / 100)} into super. The tax on it is usually ${P.superTax}%, less than on your pay.`],
          ['Do these three things', ['Find out which fund you have, and download its app.', 'Check that the money arrives.', 'Look at the fees and the insurance once a year.']],
        ],
        avoid: ['Thinking that it is a tax. It is yours.', 'Opening a new fund with each job.'],
        tools: ['super'], next: ['find-lost-super', 'choose-super-fund', 'super-not-paid'], src: [['Moneysmart: Superannuation', M + 'how-super-works']],
      },
      {
        id: 'find-lost-super', t: 'How do I find lost super?', d: 'Ten minutes in myGov.', find: 'lost super combine consolidate accounts mygov ato held multiple funds roll over fees',
        short: 'Sign in to myGov, open the tax office and choose Super. You see every account in your name, and money that the tax office holds for you. You can move it all into one fund there, for free.',
        fig: x.flow([['myGov', 'Open the ATO'], ['Super', 'See all your accounts'], ['Check insurance', 'Before you close one'], ['Move', 'Into the fund you like']], 'Ten minutes'),
        body: [
          ['Why one account?', 'Each account takes fees. Two accounts for twenty years can cost you many thousands.'],
          ['Look at the insurance first', 'If you are ill or have a dangerous job, a new fund may not give you the same cover. Do not close the old one before you have new cover.'],
        ],
        avoid: ['Paying a company to find it.', 'Giving your myGov code to someone who calls about “lost super”.'],
        tools: ['super'], next: ['choose-super-fund', 'insurance-in-super', 'grow-my-super'], src: [['ATO: Keeping track of your super', A + '/growing-and-keeping-track-of-your-super']],
      },
      {
        id: 'choose-super-fund', t: 'Which super fund is best?', d: 'Low fees and good results for ten years.', find: 'best super fund compare yoursuper tool fees performance test industry fund retail switch stapled',
        short: 'Use the free YourSuper tool from the tax office. It shows fees and results side by side, and which funds failed the yearly test. Look at ten years, not one good year.',
        fig: x.bars([['Fee 0.5% a year', 500, m(500)], ['Fee 1.0%', 1000, m(1000)], ['Fee 1.5%', 1500, m(1500)]], `What a fee takes each year from ${m(100000)}`),
        body: [
          ['What to compare', ['All fees in one number.', 'Results over ten years.', 'How much is in shares.', 'Insurance.']],
          ['How to move', 'Join the new fund online and ask it to bring the old money over. Then give your employer the new details.'],
        ],
        avoid: ['Moving because of a phone call or an advert that says “check your super”. This is how many people lost their savings.', 'Changing to cash after a bad month.'],
        tools: ['fund-fees', 'super'], next: ['super-investment-options', 'find-lost-super', 'super-switching-scam'], src: [['ATO: YourSuper comparison tool', 'https://www.ato.gov.au/calculators-and-tools/super-yoursuper-comparison-tool']],
      },
      {
        id: 'super-investment-options', t: 'Which investment option should I pick in super?', d: 'It depends on how many years you have.', find: 'super balanced growth high growth option lifecycle conservative what is balanced shares age',
        short: 'If you do nothing, you are usually in “balanced” or an option that changes with your age. With 20 years or more to go, more shares have often grown more, but the ups and downs are bigger.',
        fig: x.scale([['Conservative', 'Few shares', 'Small ups and downs'], ['Balanced', 'About 60% to 80% shares and similar', 'What most people have'], ['High growth', 'Nearly all shares', 'Big ups and downs']], 'The usual options'),
        body: [
          ['Names can fool you', '“Balanced” in one fund can be riskier than “growth” in another. Look at the part in shares and property.'],
          ['When the market falls', 'Your balance falls too. If you do not need the money for many years, it has had time to come back in the past. If you sell, you lock in the loss.'],
        ],
        avoid: ['Changing often.', 'Leaving everything in high growth one year before you need it.'],
        tools: ['super'], next: ['choose-super-fund', 'market-falls', 'retirement-income'], src: [['Moneysmart: How super works', M + 'how-super-works']],
      },
      {
        id: 'grow-my-super', t: 'How can I grow my super faster?', d: 'Small extra amounts before tax.', find: 'extra super contributions salary sacrifice concessional cap 32500 carry forward voluntary tax deduction how much',
        short: `Ask your employer to put a little of your pay into super before tax. You can have up to ${m(P.cap)} a year going in this way, and that includes what your employer pays. ${m(50)} a week from age 35 can add about ${m(sup({ salary: 85000, age: 35, retire: 67, balance: 60000, extra: 2600, rate: 6, raise: 2.5 }) - sup({ salary: 85000, age: 35, retire: 67, balance: 60000, extra: 0, rate: 6, raise: 2.5 }))} by 67.`,
        fig: x.vs('From your pay, before tax', ['Taxed at ' + P.superTax + '%', 'Limit ' + m(P.cap) + ' a year', 'Good if you pay 30% tax or more'], 'From your bank, after tax', ['No tax going in', 'Limit ' + m(P.afterTaxCap) + ' a year', 'May bring help from the government']),
        body: [
          ['An example', `Put ${m(5000)} of pay into super, and with a salary of ${m(85000)} you are ${m(x.run('salary-sacrifice', { salary: 85000, a: 5000 }).main)} better off this year.`],
          ['Unused room', 'If you have less than {{au-carry}} in super, you can use the unused limit of the last five years.'],
        ],
        avoid: ['Going over the limit.', 'Putting in money that you need before 60.'],
        tools: ['salary-sacrifice', 'super'], next: ['low-income-super', 'choose-super-fund', 'first-home-super-saver'], src: [['ATO: Contributions caps', 'https://www.ato.gov.au/tax-rates-and-codes/key-superannuation-rates-and-thresholds/contributions-caps']],
      },
      {
        id: 'low-income-super', t: 'Does the government add money to my super?', d: 'Yes, if you earn less.', find: 'government co contribution 500 low income super tax offset spouse contribution part time stay at home super',
        short: `If you earn a low or middle income and put in ${m(1000)} of your own money, the government can add up to {{au-co-pay}}. If you earn under {{au-low-super}}, it also pays back up to {{au-co-pay}} of the tax on your super.`,
        fig: x.flow([['You add', m(1000) + ' after tax'], ['Tax return', 'Send it as normal'], ['Government adds', 'Up to {{au-co-pay}}']], 'The co-contribution'),
        body: [
          ['Time off for children or caring?', 'Your partner can put money into your super and may get up to {{au-partner-super}} off their tax. You can also move a part of their yearly super into yours.'],
          ['It is automatic', 'You do not apply. The fund needs your TFN.'],
        ],
        avoid: ['Paying in after 30 June. Give it a week before.', 'Doing this before costly debts are gone.'],
        tools: ['super'], next: ['grow-my-super', 'what-is-super', 'parental-leave'], src: [['ATO: Government super contributions', A + '/growing-and-keeping-track-of-your-super/how-to-save-more-in-your-super/government-super-contributions']],
      },
      {
        id: 'insurance-in-super', t: 'What insurance do I have in my super?', d: 'You may be covered and not know it.', find: 'insurance through super tpd life cover income protection claim premiums under 25 cancel inactive 16 months',
        short: 'Many funds include life cover and cover for when you can never work again (TPD). Some also pay a part of your income if you are ill. The price comes from your super. Look at it in your fund’s app.',
        fig: x.scale([['Life', 'If you die', 'Goes to your family'], ['TPD', 'You can never work again', 'One payment'], ['Income protection', 'Ill for some months', 'A part of your pay']], 'Three kinds of cover'),
        body: [
          ['It can stop', 'If no money goes in for 16 months, cover usually ends. Under 25, or with less than {{au-cover-from}}, you often have to ask for it.'],
          ['Ill or hurt?', 'You may claim even for something that happened years ago. You do not need a lawyer to start, and a lawyer can take a large part.'],
        ],
        avoid: ['Paying for the same cover in two funds.', 'Cancelling while you have a loan or children and no other cover.'],
        tools: ['life-cover'], next: ['life-insurance', 'super-death-nomination', 'income-protection'], src: [['Moneysmart: Insurance through super', M + 'how-life-insurance-works/insurance-through-super']],
      },
      {
        id: 'super-death-nomination', t: 'Who gets my super when I die?', d: 'Your will may not decide it.', find: 'super beneficiary binding death benefit nomination will lapse three years partner children tax adult',
        short: 'Super is not a normal part of your will. Fill in a “binding nomination” with your fund, and it must follow it. Without one, the fund decides. Many of these forms end after three years.',
        fig: x.vs('Binding', ['The fund must follow it', 'Needs two witnesses', 'Often lasts three years'], 'Not binding', ['Only your wish', 'The fund decides']),
        body: [
          ['Who can you name?', 'Your partner, children, someone who depends on you, or your estate. Then your [[/make-a-will|will]] says who gets it.'],
          ['Tax', 'A partner or young child pays nothing. Adult children usually pay some tax on it, so ask for advice if it is a large amount.'],
        ],
        avoid: ['Leaving an old partner on the form.', 'Thinking that “it is in my will” is enough.'],
        tools: [], next: ['make-a-will', 'someone-died', 'insurance-in-super'], src: [['Moneysmart: Super and death', M + 'how-super-works']],
      },
      {
        id: 'early-super', t: 'Can I take my super out early?', d: 'Only in a few hard cases.', find: 'early release of super hardship compassionate grounds medical 26 weeks centrelink 10000 mortgage dental terminal illness',
        short: 'Only for a few reasons, such as real hardship while on Centrelink, some medical costs, stopping the sale of your home, or a terminal illness. For hardship, you can usually take up to {{au-hardship}} before tax once a year.',
        fig: x.scale([['Hardship', 'Ask your fund', '26 weeks on Centrelink'], ['Special reasons', 'Ask the ATO', 'Medical, home, funeral'], ['Terminal illness', 'Ask your fund', 'All of it, free of tax']], 'Who to ask'),
        body: [
          ['The real price', m(10000) + ' taken out at 35 can mean about ' + m(x.run('lumpsum', { p: 10000, r: 6, n: 32 }).main) + ' less at 67, before prices rise. You also pay tax on it.'],
          ['Try these first', '[[/hardship-request|Hardship help]] from your bank, [[/no-interest-loans|No Interest Loans]] and [[/free-debt-help|free advice]].'],
        ],
        avoid: ['Anyone who offers to “unlock” your super for a fee. It is illegal, and you pay the fine.', 'Dentists or clinics that push you to use super.'],
        tools: ['lumpsum', 'super'], next: ['cannot-pay-home-loan', 'super-switching-scam', 'free-debt-help'], src: [['ATO: Early access to super', A + '/withdrawing-and-using-your-super/early-access-to-super']],
      },
      {
        id: 'when-can-i-retire', t: 'When can I stop working?', d: 'Super from 60, the pension from 67.', find: 'retirement age australia preservation age 60 retire at 55 how much super do i need comfortable retirement asfa',
        short: 'There is no fixed age. You can use your super from 60 if you leave a job, or from 65 even while you work. The Age Pension starts at 67. If you stop at 60, your own money must last until then.',
        fig: x.flow([['60', 'Super, if you leave a job'], ['65', 'Super, even if you work'], ['67', 'Age Pension can start']], 'Three ages to know'),
        body: [
          ['How much is enough?', `Think of what you spend, not of a magic number. ${m(400000)} can pay ${m(1500)} a month, rising with prices, for about 30 years if it earns 5% a year. The pension comes on top for many people.`],
          ['Work less first', 'From 60, some people work part time and take a little from super.'],
        ],
        avoid: ['Taking all your super out in one go without a plan.', 'Stopping work with a large home loan.'],
        tools: ['super', 'swp', 'retirement'], next: ['retirement-income', 'age-pension', 'super-behind'], src: [['Moneysmart: Retirement income', M + 'retirement-income']],
      },
      {
        id: 'retirement-income', t: 'How do I turn super into an income?', d: 'A pension account pays you each month.', find: 'account based pension minimum drawdown lump sum vs pension annuity transfer balance cap tax free over 60 bucket',
        short: 'Most people move super into a “pension account” that pays them each month. From 60, the payments are usually free of tax, and so are the earnings in that account, up to {{au-transfer-cap}} moved in.',
        fig: x.bars([['Under 65', x.P.rule.drawYoung, '{{au.rule.drawYoung}}'], ['65 to 74', x.P.rule.draw65, '{{au.rule.draw65}}'], ['75 to 79', 6, '6%'], ['80 to 84', 7, '7%'], ['85 to 89', 9, '9%']], 'The least you must take out each year'),
        body: [
          ['Pension account, annuity, or cash?', ['Pension account: you choose how much, but it can run out.', 'Annuity: a set income, perhaps for life, but less freedom.', 'Cash: easy, but the earnings are taxed outside super.']],
          ['Keep a cushion', 'Many people keep one or two years of spending in cash, so they do not have to sell shares in a bad year.'],
        ],
        avoid: ['Leaving a large balance in the normal super account after you retire. It still pays {{au-super-tax}} tax.', 'Signing up at a “free seminar”.'],
        tools: ['swp'], next: ['age-pension', 'when-can-i-retire', 'super-investment-options'], src: [['Moneysmart: Account-based pensions', M + 'retirement-income/account-based-pensions']],
      },
      {
        id: 'super-behind', t: 'I have very little super. Is it too late?', d: 'No. The last ten years count a lot.', find: 'not enough super at 50 catch up women low balance downsizer contribution sell home 300000 age 55',
        short: 'Bring your accounts together, check the fees, and use the years when the children cost less. The Age Pension is there too, and more than half of older Australians get some of it.',
        fig: x.bars([['Nothing extra', sup({ salary: 85000, age: 50, retire: 67, balance: 80000, extra: 0, rate: 6, raise: 2.5 }), m(sup({ salary: 85000, age: 50, retire: 67, balance: 80000, extra: 0, rate: 6, raise: 2.5 }))], [m(500) + ' a month', sup({ salary: 85000, age: 50, retire: 67, balance: 80000, extra: 6000, rate: 6, raise: 2.5 }), m(sup({ salary: 85000, age: 50, retire: 67, balance: 80000, extra: 6000, rate: 6, raise: 2.5 }))]], `Super at 67, from ${m(80000)} at 50 with a salary of ${m(85000)}`),
        body: [
          ['Selling a large home?', 'From 55, each of you can put up to {{au-downsize}} of the money into super, outside the normal limits.'],
          ['One or two years more', 'Working a little longer helps twice: more goes in, and it must last for less time.'],
        ],
        avoid: ['Taking big risks to catch up.', 'Lending money to children that you need yourself.'],
        tools: ['super', 'salary-sacrifice'], next: ['grow-my-super', 'age-pension', 'find-lost-super'], src: [['Moneysmart: Grow your super', M + 'grow-your-super']],
      },
    ],
  };
};
