module.exports = (x) => {
  const m = x.inr, y = x.P.years, last = Object.keys(y).sort().at(-1), Y = y[last], fee = (r) => x.run('sip', { m: 500, r, n: 30, step: 0 }).main, now = x.run('sip', { m: 300, r: 7, n: 30, step: 0 });
  return {
    id: 'invest', name: 'Investing', text: 'Start small, keep costs low and leave it alone.',
    topics: [
      {
        id: 'start-investing', t: 'How do I start investing with little money?', d: 'You can begin with $50 and one fund.', find: 'beginner invest stocks first time how to start small amount brokerage app 100 dollars',
        short: 'Open an account at a large, low-cost broker, choose one broad index fund, and add a fixed amount every month. Many brokers have no minimum. Do this after you have some savings and no credit card debt.',
        fig: x.flow([['Choose the account', '401(k), IRA or a normal one'], ['Choose one fund', 'A broad index fund'], ['Automate it', 'The same day each month'], ['Leave it', 'For at least five years']], 'Four steps'),
        body: [
          ['Which account first?', ['A 401(k), up to the match.', 'Then a Roth or traditional IRA.', 'Then a normal brokerage account, for anything else.']],
          ['What could it become?', `${m(300)} a month for 30 years at 7% would be about ${m(now.main)}. You would have put in ${m(108000)}. Real returns go up and down, and nothing is promised.`],
        ],
        avoid: ['Investing money you need within five years.', 'Buying single shares because of a video.', 'Checking the price every day.'],
        tools: ['sip', 'lumpsum', '401k'], next: ['index-funds', 'roth-or-traditional', 'market-falls'], src: [['SEC: Introduction to investing', 'https://www.investor.gov/introduction-investing']],
      },
      {
        id: 'index-funds', t: 'What is an index fund?', d: 'Own a small piece of hundreds of companies at once.', find: 's&p 500 etf mutual fund expense ratio total market vanguard difference low cost',
        short: 'It is a fund that simply buys every company on a list, such as the 500 large companies of the S&P 500. It costs very little, and over long periods it has beaten most funds run by experts.',
        fig: x.bars([['0.05% yearly fee', fee(6.95), m(fee(6.95))], ['1% yearly fee', fee(6), m(fee(6))]], `${m(500)} a month for 30 years, 7% before fees`),
        body: [
          ['ETF or mutual fund?', 'Both can follow the same index. An ETF is bought like a share, and you can start with one share or less. A mutual fund is easy to automate. The low fee matters more than the type.'],
          ['How many do I need?', 'One total market fund is enough for a start. Some people add an international fund and a bond fund.'],
          ['What is an expense ratio?', 'The yearly fee, taken quietly from the fund. Look for under 0.10% on a simple index fund.'],
        ],
        avoid: ['Buying five funds that all hold the same big companies.', 'Paying 1% or more for a fund that just follows the market.', 'Funds that promise double the daily move.'],
        tools: ['fund-fees', 'sip', 'lumpsum'], next: ['start-investing', 'target-date-funds', 'market-falls'], src: [['SEC: Index funds', 'https://www.investor.gov/introduction-investing/investing-basics/investment-products/mutual-funds-and-exchange-traded-4']],
      },
      {
        id: 'roth-or-traditional', t: 'Roth or traditional: which should I choose?', d: 'Pay tax now, or pay it later.', find: 'roth ira traditional ira 401k difference income limit contribution limit backdoor which is better',
        short: 'Roth: you pay tax now, and take it out tax-free when you retire. Traditional: you save tax now, and pay it later. If you are young or in a low bracket, Roth is often better. In a high bracket, traditional often wins.',
        fig: x.vs('Roth', ['Taxed today', 'Tax-free after 59½ and five years', 'You can take out what you put in at any time'], 'Traditional', ['May lower your tax today', 'Taxed when you take it out', 'You must take some out from age 73']),
        body: [
          [`Limits for ${last}`, [`IRA: ${m(Y.ira)} a year in total, and ${m(Y.iraAt50)} more from age 50.`, `Roth IRA: the full amount if a single person’s income is under ${m(Y.roth.single[0])}, or a couple’s under ${m(Y.roth.joint[0])}.`, `401(k): ${m(Y.k401)} a year of your own pay. Many plans offer a Roth choice with no income limit.`]],
          ['Cannot decide?', 'Do some of each. It gives you a choice later, when you know your tax rate.'],
          ['You can still do last year', 'IRA money can count for last year until the April tax deadline.'],
        ],
        avoid: ['Opening an IRA and leaving the money in cash. You must choose an investment.', 'Putting in more than you earned in the year.'],
        tools: ['ira', '401k'], next: ['401k-match', 'savers-match', 'index-funds'], src: [['IRS: Compare IRAs', 'https://www.irs.gov/retirement-plans/traditional-and-roth-iras']],
      },
      {
        id: 'savers-match', t: 'Can the government add money to my retirement savings?', d: 'A new match for lower and middle incomes, from 2027.', find: 'savers match savers credit 2027 1000 low income ira 401k government match',
        short: 'Yes, starting with money you save in 2027. If your income is below the limit, the government adds 50 cents for each dollar, on up to {{match-put}} a year. That is up to {{match-max}} of extra savings for each person.',
        fig: x.bars([['You save', x.fact('match-put'), m(x.fact('match-put'))], ['The government adds', x.fact('match-max'), m(x.fact('match-max'))]], 'The most you can get in a year'),
        body: [
          ['How to get it', ['Save in an IRA or a plan at work during 2027.', 'Claim it on the tax return you file in 2028.', 'The money goes to a retirement account, not to your checking.']],
          ['Who can get it?', 'You must be 18 or over, not a full-time student, and not a dependent on someone else’s return. The match gets smaller as income rises, and then stops. Check the exact limits on IRS.gov.'],
          ['For 2026', 'The older Saver’s Credit still applies. It lowers your tax, but does not add money to the account.'],
        ],
        avoid: ['Missing it because you “do not earn enough to save”. Even $20 a week counts.', 'Taking the money out early. You may have to give the match back.'],
        tools: ['ira', '401k', 'sip'], next: ['roth-or-traditional', '401k-match', 'earned-income-credit'], src: [['IRS: Saver’s Match', 'https://www.irs.gov/credits-deductions/savers-match']],
      },
      {
        id: 'target-date-funds', t: 'What is a target-date fund?', d: 'One fund that gets safer as you get older.', find: 'target date retirement fund 2055 2060 401k default choice glide path',
        short: 'You choose the fund with the year closest to your retirement, such as 2060. It holds mostly shares while you are young and moves toward bonds as the year comes near. You need nothing else.',
        fig: x.scale([['Age 30', 'About 90% shares', 'Time to recover from falls'], ['Age 50', 'About 70% shares', 'Slowly safer'], ['Age 65', 'About 50% shares', 'Steadier, still growing']], 'How a typical one changes'),
        body: [
          ['Who is it for?', 'Anyone who wants to choose once and get on with life. It is a good answer for most people who are not sure about their 401(k).'],
          ['Check the fee', 'Two funds with the same year can cost 0.10% or 0.70%. If yours is expensive, a simple index fund in the same plan may be better.'],
        ],
        avoid: ['Holding it together with five other funds. That undoes its balance.', 'Thinking it cannot fall. It can, even near your retirement year.'],
        tools: ['fund-fees', '401k', 'retirement'], next: ['index-funds', '401k-match', 'retirement-goal'],
      },
      {
        id: 'market-falls', t: 'Should I sell when the stock market falls?', d: 'A fall is normal. Selling turns it into a loss.', find: 'stock market crash down recession sell panic buy the dip lose money portfolio down',
        short: 'Usually not, if you do not need the money for years. Falls of 10% happen often, and of 20% or more every few years. People who sold missed the recovery, which often starts when the news is still bad.',
        fig: x.bars([['Falls 20%', 25, 'needs +25% to recover'], ['Falls 30%', 43, 'needs +43%'], ['Falls 50%', 100, 'needs +100%']], 'The rise needed to get back to even'),
        body: [
          ['Do this instead', ['Keep your monthly amount going. You now buy at lower prices.', 'Do not look every day.', 'Check that the money for the next few years is not in shares.']],
          ['When selling is right', 'You need the money soon, you own one risky company, or you cannot sleep. In that case, hold less in shares, and keep it that way when prices rise again. These [[principles|ten principles of investing]] help on a bad day.'],
        ],
        avoid: ['Waiting for “the right time” to go back in.', 'Borrowing to buy the fall.', 'Moving your whole 401(k) to cash.'],
        tools: ['recovery', 'sip'], next: ['start-investing', 'target-date-funds', 'cds-and-treasuries'],
      },
      {
        id: 'cds-and-treasuries', t: 'CDs, Treasury bills or I bonds: which is best?', d: 'Safe places for money you will need soon.', find: 'certificate of deposit t-bills treasurydirect i bonds safe investment interest short term',
        short: 'All three are very safe. Use a CD for a fixed date, a Treasury bill for up to a year with no state tax, and an I bond to keep up with inflation for at least a year.',
        fig: x.vs('CD', ['Fixed rate from a bank', 'Insured up to {{bank-insurance}}', 'Penalty if you leave early'], 'Treasury bill', ['Lent to the US government', '4 weeks to 1 year', 'No state or local income tax']),
        body: [
          ['I bonds', `The rate follows inflation. You cannot touch the money for 12 months, and you lose three months of interest if you leave before five years. The limit is {{us-ibonds}} a year for each person.`],
          ['Where to buy', 'CDs from a bank or broker. Treasury bills from a broker or TreasuryDirect.gov. I bonds only from TreasuryDirect.gov.'],
          ['A simple trick', 'Split the money into parts that end every three months. Some of it is then always close.'],
        ],
        avoid: ['Letting a CD renew by itself at a poor rate. Note the date.', 'Using these for retirement that is 30 years away. They may barely beat inflation.'],
        tools: ['lumpsum', 'inflation'], next: ['high-yield-savings', 'market-falls', 'emergency-fund'], src: [['TreasuryDirect', 'https://www.treasurydirect.gov/']],
      },
      {
        id: 'tax-on-investments', t: 'How are stocks and funds taxed?', d: 'Wait a year, and the tax is usually much lower.', find: 'capital gains short term long term dividends 1099-b wash sale tax loss harvesting crypto',
        short: `Profit on something you held for more than a year is taxed at 0%, ${x.P.gainRates[0]}% or ${x.P.gainRates[1]}%. A year or less, and it is taxed like your pay. In ${last}, a single person with taxable income up to ${m(Y.gains.single[0])} pays 0% on long-term profit.`,
        fig: x.bars([['Sold after 11 months', x.run('capital-gains', { term: 'short', buy: 10000, sell: 15000, status: 'single', income: 90000, cost: 0 }).main, m(x.run('capital-gains', { term: 'short', buy: 10000, sell: 15000, status: 'single', income: 90000, cost: 0 }).main)], ['Sold after 13 months', x.run('capital-gains', { term: 'long', buy: 10000, sell: 15000, status: 'single', income: 90000, cost: 0 }).main, m(x.run('capital-gains', { term: 'long', buy: 10000, sell: 15000, status: 'single', income: 90000, cost: 0 }).main)]], `Federal tax on ${m(5000)} profit, single, ${m(90000)} income`),
        body: [
          ['Good to know', ['Nothing is due until you sell, except on dividends and fund payouts.', 'Losses cancel profits, and up to {{us-loss}} more can lower your other income each year.', 'Inside an IRA or 401(k), you do not pay tax on each sale.', 'Most states add their own tax.']],
          ['Crypto', 'It is taxed like shares. Swapping one coin for another counts as a sale.'],
          ['The 30-day rule', 'If you sell at a loss and buy the same thing within 30 days before or after, you cannot use the loss now.'],
        ],
        avoid: ['Selling at 11 months without checking the date.', 'Forgetting old crypto trades. Exchanges now report to the IRS.'],
        tools: ['capital-gains', 'reinvest'], next: ['roth-or-traditional', 'tax-brackets', 'selling-a-home'], src: [['IRS: Capital gains', 'https://www.irs.gov/taxtopics/tc409']],
      },
      {
        id: 'financial-adviser', t: 'Do I need a financial advisor?', d: 'Sometimes. Know how they are paid before you listen.', find: 'fiduciary fee only advisor commission robo advisor cost 1% broker check cfp',
        short: 'For simple saving, probably not. For a big change such as retirement, a business or an inheritance, one paid meeting can help. Look for a “fee-only fiduciary”, who must put you first and does not earn from selling products.',
        fig: x.bars([['No yearly fee', x.run('lumpsum', { p: 200000, r: 6, n: 20, f: '1' }).main, m(x.run('lumpsum', { p: 200000, r: 6, n: 20, f: '1' }).main)], ['1% a year', x.run('lumpsum', { p: 200000, r: 5, n: 20, f: '1' }).main, m(x.run('lumpsum', { p: 200000, r: 5, n: 20, f: '1' }).main)]], `${m(200000)} after 20 years at 6% before the fee`),
        body: [
          ['Ask these five questions', ['Are you a fiduciary at all times?', 'How are you paid, and what will I pay in dollars?', 'What do you earn if I buy this?', 'What are your qualifications?', 'Who holds my money?']],
          ['Check them first', 'Look up the name on the SEC’s adviser search and on FINRA BrokerCheck. Both are free and show past complaints.'],
        ],
        avoid: ['“Free dinner” seminars that end with an annuity.', 'Writing a check to a person instead of a known company.', 'Anyone who promises a return.'],
        tools: ['lumpsum', 'retirement'], next: ['investment-scams', 'retirement-goal', 'index-funds'], src: [['SEC: Check an adviser', 'https://adviserinfo.sec.gov/'], ['FINRA BrokerCheck', 'https://brokercheck.finra.org/']],
      },
    ],
    guides: ['first-share', 'principles'],
  };
};
