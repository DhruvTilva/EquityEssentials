module.exports = (x) => {
  const m = x.inr, U = x.P, lisa = x.run('lisa', { a: U.lisa.max, n: 5, r: 3 }), pb = x.run('premium-bonds', { amount: 5000, rate: 4.5 }), tx = x.run('savings-tax', { amount: 30000, rate: 4.5, income: 35000 });
  return {
    id: 'save', name: 'Savings and ISAs', text: 'Where to keep your savings, and how to pay less tax on them.',
    topics: [
      {
        id: 'savings-accounts', t: 'Which savings account should I choose?', d: 'It depends on when you need the money.', find: 'best savings account easy access fixed rate notice regular saver aer interest',
        short: 'Need it at any time? Easy access. Will not need it for a year? A fixed account. Can save a little each month? A regular saver often pays the highest rate. Always compare the AER.',
        fig: x.vs('Easy access', ['Take it out at any time', 'Rate can fall', 'Good for emergencies'], 'Fixed', ['Locked for 1 to 5 years', 'Rate cannot change', 'Good for a known date']),
        body: [
          ['What is AER?', 'The interest you get in a year, with interest on interest. It lets you compare accounts fairly.'],
          ['Watch the bonus', 'Many good rates include a bonus that ends after 12 months. Put a reminder in your phone, and move when it ends.'],
          ['An example', `${m(10000)} at 4.5% earns ${m(450)} in a year. At 1%, it earns ${m(100)}.`],
        ],
        avoid: ['Staying loyal. Old accounts often pay the least.', 'Locking money you may need.', 'Going over the protected limit at one bank.'],
        tools: ['savings-tax', 'lumpsum'], next: ['isa-explained', 'tax-on-savings', 'is-my-money-safe'],
      },
      {
        id: 'isa-explained', t: 'What is an ISA, and do I need one?', d: 'Savings or investments that the taxman cannot touch.', find: 'individual savings account cash isa stocks and shares isa allowance 20000 limit how many isas transfer',
        short: `An ISA is a wrapper. Anything inside it grows without tax. You can put in up to ${m(U.isa)} each tax year, which runs from 6 April to 5 April.`,
        fig: x.vs('Cash ISA', ['Works like a savings account', 'Cannot fall in value', 'For the next few years'], 'Stocks and shares ISA', ['Holds funds and shares', 'Goes up and down', 'For five years or more']),
        body: [
          ['Do I need one?', `Many people pay no tax on savings anyway. An ISA helps if you have a lot of savings, pay higher-rate tax, or invest. Once money is inside, it stays tax-free for every future year.`],
          ['Good to know', ['You can pay into several ISAs in one year, within the total limit.', 'The limit does not carry over. Use it or lose it on 5 April.', 'The plan to cut the cash ISA limit was dropped in the 2026 Budget.']],
          ['Moving an ISA', 'Never take the money out yourself. Ask the new provider to transfer it, or it loses its tax-free place.'],
        ],
        avoid: ['Leaving investments in cash by mistake after you open a stocks and shares ISA.', 'Paying in more than the limit across all your ISAs.'],
        tools: ['isa', 'savings-tax'], next: ['cash-or-shares-isa', 'lifetime-isa', 'tax-on-savings'], src: [['GOV.UK: ISAs', 'https://www.gov.uk/individual-savings-accounts']],
      },
      {
        id: 'cash-or-shares-isa', t: 'Cash ISA or stocks and shares ISA?', d: 'One question decides it: when do you need the money?', find: 'which isa is better cash isa vs stocks shares isa five years risk',
        short: 'Need it within five years? Cash. Can leave it for longer, and will not panic when it falls? Stocks and shares. Many people use both.',
        fig: x.scale([['0 to 3 years', 'Cash', 'House deposit, wedding, car'], ['3 to 5 years', 'Mostly cash', 'A fall may not recover in time'], ['5 years or more', 'Think about shares', 'Time to recover from falls']], 'When you will need the money'),
        body: [
          ['What the risk looks like', 'In a bad year, shares can fall by 20% or more. Over long periods they have usually beaten cash, but nobody can promise it.'],
          ['A simple start', 'Choose one low-cost fund that holds companies from the whole world, and pay in every month.'],
        ],
        avoid: ['Putting next year’s house deposit in shares.', 'Keeping 30 years of retirement money only in cash.', 'Selling in a fall and waiting for “a better time”.'],
        tools: ['isa', 'sip'], next: ['start-investing', 'index-funds', 'isa-explained'], src: [['MoneyHelper: Stocks and shares ISAs', 'https://www.moneyhelper.org.uk/en/savings/investing/stocks-and-shares-isas']],
      },
      {
        id: 'lifetime-isa', t: 'Is a Lifetime ISA good for buying my first home?', d: 'A {{uk.lisa.bonus}} bonus, with strict rules.', find: 'lisa first time buyer bonus 25% 450000 withdrawal charge penalty 18 to 39 help to buy isa',
        short: `Often, yes. You put in up to ${m(U.lisa.max)} a year, and the government adds ${U.lisa.bonus}%. The home must cost ${m(U.lisaHome)} or less, and you must open the account between 18 and 39.`,
        fig: x.bars([['You put in', lisa.rows['You put in'], m(lisa.rows['You put in'])], ['Government bonus', lisa.rows['Government bonus'], m(lisa.rows['Government bonus'])], ['With 3% interest, you have', lisa.main, m(lisa.main)]], `${m(U.lisa.max)} a year for 5 years`),
        body: [
          ['The rules', ['Your first payment must be at least 12 months before you buy.', 'You need a mortgage, and it must be your first home.', 'Two first-time buyers can each use their own.', 'You can also take it out after 60 for any reason.']],
          ['If you break them', `Take it out for another reason and you pay ${U.lisa.exit}%, so you get back less than you put in. If your first home costs more than ${m(U.lisaHome)}, the charge is ${U.lisaOver}%.`],
          ['It will change later', 'The government plans a new ISA for first-time buyers in place of this one. Accounts that are already open can normally carry on.'],
        ],
        avoid: ['Using it for money you may need for something else.', 'Opening it a month before you buy. Open one now with £1 to start the 12 months.'],
        tools: ['lisa', 'stamp-duty', 'affordability'], next: ['house-deposit', 'stamp-duty-explained', 'isa-explained'], src: [['GOV.UK: Lifetime ISA', 'https://www.gov.uk/lifetime-isa']],
      },
      {
        id: 'premium-bonds-worth-it', t: 'Are Premium Bonds worth it?', d: 'Very safe, tax-free, and most people win less than the average.', find: 'premium bonds odds prizes ns&i ernie good investment chances of winning',
        short: 'They are as safe as money can be, and prizes are tax-free. But you may win nothing. With a small amount, a normal savings account usually gives you more.',
        fig: x.bars([['Win at least once in a year', pb.main, `${Math.round(pb.main)}%`], ['Win in any one month', pb.rows['Chance in any one month'], `${Math.round(pb.rows['Chance in any one month'])}%`]], `Your chance with ${m(5000)}`),
        body: [
          ['Good for you if', ['You already use your ISA limit, or pay higher-rate tax.', 'You enjoy the chance and can accept no prize.', 'You want government-backed safety for a large sum, up to {{uk-bond-most}}.']],
          ['Not good if', 'You need the interest to live on, or you have only a few hundred pounds. Most prizes are {{uk-bond-least}}.'],
          ['Old bonds in a drawer?', 'Prizes never expire. Check the free NS&I prize checker.'],
        ],
        avoid: ['Thinking that the prize rate is what everyone gets. Many people win less.', 'Believing that new bonds win more. Each one has the same chance.'],
        tools: ['premium-bonds', 'savings-tax'], next: ['savings-accounts', 'tax-on-savings', 'child-savings'], src: [['NS&I: Premium Bonds', 'https://www.nsandi.com/products/premium-bonds']],
      },
      {
        id: 'tax-on-savings', t: 'Do I pay tax on my savings interest?', d: 'Most people do not, but more people now do.', find: 'personal savings allowance 1000 interest tax hmrc letter tax code savings starter rate',
        short: `A basic-rate taxpayer can earn ${m(U.work.psa[0])} of interest a year tax-free, and a higher-rate taxpayer ${m(U.work.psa[1])}. Interest in an ISA never counts.`,
        fig: x.bars([['Interest in a year', 1350, m(1350)], ['Tax-free part', U.work.psa[0], m(U.work.psa[0])], ['Tax to pay', tx.main, m(tx.main)]], `${m(30000)} at 4.5%, on a ${m(35000)} salary (2026 to 2027)`),
        body: [
          ['Low income?', `If you earn less than ${m(U.allowance + U.work.starter)}, you can have up to ${m(U.work.starter)} more interest tax-free.`],
          ['How is it paid?', 'Usually by itself. Your bank tells HMRC, and HMRC changes your tax code. You need to tell them only in some cases, such as interest above {{uk-interest-tell}}.'],
          ['From April 2027', `The tax on savings interest goes up to ${U.work.savings.after.join('%, ')}%. The tax-free amounts stay the same.`],
        ],
        avoid: ['Forgetting a fixed account. All its interest can land in one tax year.', 'Not checking the guess in your tax code. It can be wrong.'],
        tools: ['savings-tax', 'isa'], next: ['isa-explained', 'tax-code', 'savings-accounts'], src: [['GOV.UK: Tax on savings', 'https://www.gov.uk/apply-tax-free-interest-on-savings']],
      },
      {
        id: 'help-to-save', t: 'What is Help to Save?', d: 'On Universal Credit and working? Get 50p for each £1.', find: 'help to save universal credit bonus 1200 government savings low income',
        short: 'It is a savings account for people who get Universal Credit and have some pay from work. Save up to {{uk-help-save}} a month, and the government adds {{uk-help-bonus}} of the highest balance you reach.',
        fig: x.bars([['You save, over 4 years', 2400, '£2,400'], ['The government adds', 1200, '£1,200']], 'The most you can get'),
        body: [
          ['How it works', ['Save between £1 and {{uk-help-save}} in any month. You can skip a month.', 'The first bonus comes after two years, and the second after four.', 'You can take money out, but it can make the bonus smaller.']],
          ['Will it cut my benefits?', 'Not if your savings stay at {{uk-save-low}} or less.'],
        ],
        avoid: ['Thinking it is a scam because it is so good. Apply only on GOV.UK or in the HMRC app.', 'Taking everything out just before a bonus.'],
        tools: ['goal', 'budget'], next: ['universal-credit', 'emergency-savings', 'savings-and-benefits'], src: [['GOV.UK: Help to Save', 'https://www.gov.uk/get-help-savings-low-income']],
      },
      {
        id: 'child-savings', t: 'How do I save for my child, and find a lost trust fund?', d: 'Junior ISAs, and money that many teenagers do not know about.', find: 'child trust fund junior isa lost ctf 18 savings children born 2002 2011 find my',
        short: 'A Junior ISA can take up to {{uk-junior-isa}} a year, and it belongs to the child at 18. If your child was born between September 2002 and 2 January 2011, they may already have a Child Trust Fund. Finding it is free on GOV.UK.',
        fig: x.line(['It could become', 'What you put in'], [0, 6, 12, 18].map((n) => [n, n ? x.run('sip', { m: 50, r: 6, n, step: 0 }).main : 0, 600 * n]), `${m(50)} a month at 6% a year`),
        body: [
          ['Cash or shares?', 'For a baby, 18 years is long enough for shares to recover from bad years. For a 15-year-old, cash is safer.'],
          ['Do you want to keep control?', 'A Junior ISA becomes the child’s own money at 18, for university or for a motorbike. If you want to decide, save in your own ISA instead.'],
        ],
        avoid: ['Paying a company to find a Child Trust Fund. It is free.', 'Saving for the child before you have your own emergency money.'],
        tools: ['sip', 'goal'], next: ['isa-explained', 'premium-bonds-worth-it', 'student-finance'], src: [['GOV.UK: Child Trust Funds', 'https://www.gov.uk/child-trust-funds'], ['GOV.UK: Junior ISAs', 'https://www.gov.uk/junior-individual-savings-accounts']],
      },
    ],
  };
};
