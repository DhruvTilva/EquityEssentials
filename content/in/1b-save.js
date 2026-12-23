module.exports = (x) => {
  const ppf = x.now('ppf', 'r'), full = x.run('ppf', { y: 150000, r: ppf, n: 15 }), small = x.run('ppf', { y: 60000, r: ppf, n: 15 });
  const fd = (tax) => x.run('fd', { p: 100000, r: 7, n: 12, tax }).rows, late = x.run('nps', { m: 5000, age: 40, r: 9 }), early = x.run('nps', { m: 5000, age: 30, r: 9 }), ret = x.run('retirement', {});
  return {
    id: 'save', name: 'Saving and retirement', text: 'Safe places for your money, and the years after work.',
    topics: [
      {
        id: 'fixed-deposit', t: 'What to check before you open an FD', d: 'Rates, tax, early closing and safety, explained simply.', find: 'fixed deposit bank best interest rate break premature tds senior citizen safe',
        short: 'A fixed deposit pays a fixed rate for a fixed time. Before you choose, check four things: the real rate after tax, the cost of closing early, the insurance limit and automatic renewal.',
        fig: x.bars([['No tax', 'Interest'], ['20% tax', 'Interest after tax', 20], ['30% tax', 'Interest after tax', 30]].map(([n, , t]) => { const v = x.run('fd', { p: 100000, r: 7, n: 12, tax: 0 }).rows.Interest * (1 - (t || 0) / 100); return [n, v, x.inr(v)]; }), `What you keep from one year’s interest on ${x.inr(100000)} at 7%`),
        body: [
          ['The four checks', ['<b>Tax:</b> FD interest is added to your income and taxed at your normal rate.', '<b>Closing early:</b> you usually get a lower rate for the time you stayed, often with a small penalty.', `<b>Safety:</b> bank deposits are insured up to {{in-insured}} for each person in each bank, including interest.`, '<b>Renewal:</b> many FDs renew by themselves at the rate of that day. Turn this off if you will need the money.']],
          ['Make several small FDs', `Instead of one FD of ${x.inr(300000)}, open three of ${x.inr(100000)} that end in one, two and three years. If you suddenly need money, you break only one, and you do not depend on the rate of a single day.`],
          ['Why was tax cut from my interest?', `The bank cuts TDS when your interest goes above its yearly limit, now ${x.run('tds', { on: 'bank' }).rows['Limit before TDS starts']} for people under 60. If your total income is too low for tax, you can give the bank Form 121 so that it does not cut TDS. You can also get it back by filing a return.`],
        ],
        avoid: ['Choosing a company deposit only because the rate is higher. It is not covered by the bank deposit insurance.', 'Comparing rates without counting your tax.', 'Putting all your savings in one long FD.'],
        tools: ['fd', 'fd-or-fund', 'tds'], next: ['where-to-keep-money', 'emergency-fund', 'what-is-ppf'], src: [['DICGC, deposit insurance', 'https://www.dicgc.org.in/']],
      },
      {
        id: 'what-is-ppf', t: 'What is PPF, and is it right for you?', d: 'A safe, tax-free account for 15 years: the rules in plain words.', find: 'public provident fund withdrawal lock in interest rate 80c account open extend',
        short: `PPF is a government savings account for 15 years. The interest is tax-free, and the rate is ${ppf}% a year now. It suits money that you will not need for a long time.`,
        fig: x.bars([[`${x.inr(5000)} a month`, small.main, x.inr(small.main)], [`${x.inr(12500)} a month`, full.main, x.inr(full.main)]], `What you could have after 15 years at ${ppf}%`),
        body: [
          ['The main rules', [`You put in at least {{ppf-least}} and at most {{ppf-most}} each year.`, 'It ends 15 years after the end of the financial year in which you opened it.', 'From the seventh year, you can take out a part once a year.', 'After it ends, you can continue in blocks of 5 years.', 'The government reviews the rate every three months.']],
          ['An easy way to earn a little more', 'Interest is counted on the lowest balance between the 5th and the last day of each month. So put money in before the 5th. If you pay once a year, do it before 5 April.'],
          ['Who should think twice?', 'If you may need the money in a few years, a deposit is easier. If you are young and already have PF from your job, you may also want something that can grow faster, such as an equity fund.'],
        ],
        avoid: ['Opening it without knowing about the 15 years.', 'Forgetting the yearly minimum. The account becomes inactive until you pay a small penalty.', 'Opening two PPF accounts in your own name. Only one is allowed.'],
        tools: ['ppf', 'epf', 'sip'], next: ['what-is-pf', 'fixed-deposit', 'old-or-new-tax-regime'], src: [['National Savings Institute', 'https://www.nsiindia.gov.in/']],
      },
      {
        id: 'how-to-buy-gold', t: 'What is the best way to buy gold?', d: 'Jewellery, coins, gold funds and app gold compared.', find: 'sona gold etf digital gold sovereign gold bond making charges hallmark invest',
        short: 'If you want to wear it, buy hallmarked jewellery. If you want it only as an investment, a gold ETF or gold fund is usually cheaper, because you pay no making charges.',
        fig: x.bars([['Gold ETF', 99500, `${x.inr(99500)} of gold`], ['Coin', 94000, `${x.inr(94000)} of gold`], ['Jewellery', 86700, `${x.inr(86700)} of gold`]], `How much gold you may get for ${x.inr(100000)}, after example charges and GST`),
        body: [
          ['Your choices', ['<b>Jewellery:</b> making charges are often 8% to 25%, and you do not get them back when you sell.', '<b>Coins and bars:</b> lower charges, but you must keep them safe and find a buyer.', '<b>Gold ETF or gold fund:</b> real gold held for you, checked by SEBI. You can sell it on any working day.', '<b>Gold in an app:</b> easy to start, but SEBI has warned that it is not a product it regulates.']],
          ['What about Sovereign Gold Bonds?', 'The government has not sold new ones since February 2024. You can still buy old ones from other people on the stock exchange. Check the price against the gold price first, because some sell for more than they are worth.'],
          ['How much gold is enough?', 'Gold pays no interest or dividend. Its price can stay flat for years. Many planners suggest about 5% to 15% of your money.'],
          ['Buying jewellery safely', 'Look for the BIS mark, the purity (such as 22K916) and a six-character HUID number. You can check that number in the free BIS Care app. Always take a proper bill.'],
        ],
        avoid: ['Buying jewellery as an investment.', 'Buying only because the price has just gone up.', 'Paying a jeweller’s monthly gold scheme without checking what happens if the shop closes.'],
        tools: ['cagr', 'percentage', 'inflation'], next: ['spread-your-money', 'where-to-keep-money', 'mutual-fund'], src: [['BIS, hallmarking', 'https://www.bis.gov.in/']],
      },
      {
        id: 'what-is-nps', t: 'What is NPS?', d: 'How the National Pension System works and when you get the money.', find: 'national pension system annuity withdrawal tier 1 tier 2 retirement 60 tax',
        short: 'NPS is a government pension scheme that invests your money in shares and bonds until about 60. Then you take a large part as cash, and the rest pays you a monthly pension.',
        fig: x.bars([['Start at 30', early.rows['Savings at age 60'], x.inr(early.rows['Savings at age 60'])], ['Start at 40', late.rows['Savings at age 60'], x.inr(late.rows['Savings at age 60'])]], `${x.inr(5000)} a month until 60, if it grows 9% a year`),
        body: [
          ['What happens at the end?', ['<b>Not a government employee:</b> you can take up to {{nps-cash}} as cash. At least {{nps-keep}} must buy a pension, if you have more than {{nps-mid}}.', '<b>{{nps-all}} or less:</b> you can take all of it.', '<b>Government employee:</b> up to {{nps-office-cash}} as cash, and at least {{nps-office-keep}} for the pension.']],
          ['The good and the bad', ['The yearly costs are very low.', 'You choose how much goes into shares.', 'It is hard to take money out early, which is both a help and a problem.', 'The pension you get later is taxed as income.']],
          ['Is it better than a mutual fund?', 'NPS forces you to save for old age and costs little. A fund lets you take your money whenever you like. Many people use both. If your employer adds money to NPS for you, look at that first, because it can also lower your tax.'],
        ],
        avoid: ['Using NPS for a goal before retirement.', 'Never looking at how your money is split between shares and bonds.', 'Forgetting to add a nominee.'],
        tools: ['nps', 'retirement', 'apy'], next: ['how-much-to-retire', 'what-is-pf', 'what-is-ppf'], src: [['PFRDA', 'https://www.pfrda.org.in/']],
      },
      {
        id: 'how-much-to-retire', t: 'How much money do you need to retire?', d: 'A simple way to find your own number, with an example.', find: 'retirement corpus plan 1 crore enough old age pension how much save',
        short: 'Start from what you spend in a month, not from a round number like one crore. Prices rise until you retire and also after it, so the amount is bigger than most people think.',
        fig: x.bars([['Spending today', 50000, `${x.inr(50000)} a month`], ['At 60, same life', ret.rows['Monthly spending at retirement'], `${x.inr(ret.rows['Monthly spending at retirement'])} a month`]], 'The same life for someone who is 30 now, if prices rise 6% a year'),
        body: [
          ['An example', `You are 30, spend ${x.inr(50000)} a month and have ${x.inr(500000)} saved. To retire at 60 and live to 85, you would need about ${x.words(ret.main)}. Investing around ${x.inr(ret.rows['Invest every month from now'])} a month could get you there, if it grows 11% a year before you retire and 7% after.`],
          ['Do not let the number scare you', ['You have many years, and growth does most of the work.', 'Your PF and NPS count too. Take them away from the target.', 'Some costs end, such as the home loan and school fees.', 'Health costs usually go up, so keep good health cover.']],
          ['If you are starting late', 'You can still change three things: save more, work a few more years, or plan to spend less. Working even three years longer helps twice. You save more, and the money must last for fewer years.'],
        ],
        avoid: ['Depending only on your children.', 'Taking out your PF each time you change jobs.', 'Keeping all the money in shares on the day you retire.'],
        tools: ['retirement', 'fire', 'swp'], next: ['what-is-nps', 'inflation', 'what-is-pf'],
      },
    ],
  };
};
