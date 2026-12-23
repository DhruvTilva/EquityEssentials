module.exports = (x) => {
  const m = x.inr, M = 'https://moneysmart.gov.au/', grow = (r) => x.run('sip', { m: 500, r, n: 25, step: 0 }).main, fr = x.run('franking', { dividend: 700, franked: 100, income: 85000, company: '30' });
  return {
    id: 'invest', name: 'Investing', text: 'Start small, keep costs low, and stay calm.', guides: ['first-share', 'principles'],
    topics: [
      {
        id: 'start-investing', t: 'How do I start investing?', d: 'You can begin with a small amount.', find: 'invest beginners australia how much money do i need etf shares first steps app 500 dollars',
        short: 'First clear costly debt and keep some money for emergencies. Then choose a low-cost fund that holds hundreds of companies, and put in the same amount each month. Plan to leave it for seven years or more.',
        fig: x.flow([['Ready?', 'No card debt, some savings'], ['Account', 'A broker with an Australian licence'], ['One wide fund', 'Hundreds of companies'], ['Each month', 'The same amount']], 'The steps'),
        body: [
          ['Check the licence', 'Search the company on ASIC’s “Professional registers”. Then type its web address yourself.'],
          ['Your super is investing too', 'You already own shares through [[/what-is-super|super]]. Look at that first. It has lower tax.'],
        ],
        avoid: ['Buying what everyone talks about this week.', 'Borrowing to invest.'],
        tools: ['sip', 'lumpsum'], next: ['what-is-an-etf', 'choose-broker', 'investment-scams'], src: [['Moneysmart: How to invest', M + 'how-to-invest']],
      },
      {
        id: 'what-is-an-etf', t: 'What is an ETF?', d: 'Many companies in one purchase.', find: 'etf explained index fund australia vas vgs a200 ndq difference managed fund management fee',
        short: 'It is a fund that you buy like a share. One ETF can hold the 200 or 300 largest Australian companies, or thousands from the whole world. If one company fails, it hardly hurts you.',
        fig: x.bars([['Fee 0.1%', grow(6.9), m(grow(6.9))], ['Fee 0.5%', grow(6.5), m(grow(6.5))], ['Fee 1.5%', grow(5.5), m(grow(5.5))]], `${m(500)} a month for 25 years, if the market grows 7% a year`),
        body: [
          ['What to look at', ['The yearly fee: wide ETFs often cost less than 0.3%.', 'What it holds. Two ETFs can hold the same companies.', 'Only Australia, or the world? Many people have some of each.']],
          ['It can still fall', 'If the whole market falls 30%, a wide ETF falls about 30% too.'],
        ],
        avoid: ['ETFs with “geared” or “inverse” in the name when you are new.', 'Owning ten ETFs. One to three is enough for most people.'],
        tools: ['fund-fees', 'sip'], next: ['start-investing', 'choose-broker', 'market-falls'], src: [['Moneysmart: Exchange traded funds', M + 'managed-funds-and-etfs/exchange-traded-funds-etfs']],
      },
      {
        id: 'choose-broker', t: 'How do I choose a share trading app?', d: 'Ask who really holds your shares.', find: 'best broker australia chess sponsored hin custodian brokerage fee commsec selfwealth stake compare minimum 500',
        short: 'Compare the fee for each trade, the fee for changing money for US shares, and how your shares are held. “CHESS sponsored” means that shares are in your own name with your own number, the HIN.',
        fig: x.vs('CHESS, in your name', ['You have your own HIN', 'Easy to move to another broker'], 'Held for you', ['Often cheaper', 'You depend more on the company']),
        body: [
          ['Small amounts?', `A fee of ${m(10)} is 2% of ${m(500)}, but only 0.2% of ${m(5000)}. Save up and buy less often, or use a service without that fee.`],
          ['The first purchase', 'On the ASX, your first purchase of a company must usually be at least ' + m(x.P.rule.firstBuy) + '.'],
        ],
        avoid: ['Apps that make trading feel like a game.', 'Any broker without an Australian licence.'],
        tools: ['percentage'], next: ['what-is-an-etf', 'start-investing', 'dividends-franking'], src: [['Moneysmart: How to buy and sell shares', M + 'shares/how-to-buy-and-sell-shares']],
      },
      {
        id: 'dividends-franking', t: 'What are franking credits?', d: 'The company already paid some of your tax.', find: 'franking credit explained dividend imputation fully franked refund low income retiree dividend yield',
        short: `Many Australian companies pay tax before they pay you a dividend. The franking credit shows how much. You take it off your own tax. If your tax is lower than the credit, you can get money back.`,
        fig: x.flow([['Dividend', m(700)], ['Credit', m(fr.rows['Franking credit'])], ['Counts as income', m(fr.rows['Counted as your income'])], ['You keep', m(fr.main) + ' after tax']], 'If you earn ' + m(85000)),
        body: [
          ['Do I have to do anything?', 'It is usually already in your tax return. If you do not send a return, you can still ask the tax office for a refund.'],
          ['The 45-day rule', 'Hold the shares for more than 45 days, or you can lose the credit if you have more than {{au-frank-days}} of them in a year.'],
        ],
        avoid: ['Buying a company only for its high dividend. The price can fall by more.', 'Owning only four banks and two miners.'],
        tools: ['franking'], next: ['capital-gains-tax', 'choose-broker', 'what-is-an-etf'], src: [['ATO: Franking credits', 'https://www.ato.gov.au/individuals-and-families/investments-and-assets/shares-funds-and-trusts/investing-in-shares/refund-of-franking-credits-for-individuals']],
      },
      {
        id: 'market-falls', t: 'The share market fell. What should I do?', d: 'Usually nothing.', find: 'asx crash sell or hold market down losing money panic super falling what to do buy the dip',
        short: 'If you do not need the money for many years and you own a wide fund, waiting has worked in the past. You lose money for real only when you sell. A fall is a normal part of investing.',
        fig: x.flow([['Stop', 'Do nothing today'], ['Ask', 'When do I need this money?'], ['Far away', 'Go on as before'], ['Soon', 'Make a calm plan']], 'Before you press sell'),
        body: [
          ['Think back to your plan', 'If you invest each month, the same money now buys more.'],
          ['A single company is different', 'A whole market has come back before. One company may never do it. See the [[principles|ten principles of investing]].'],
        ],
        avoid: ['Looking at the app ten times a day.', 'Selling everything and waiting for “the right time” to return.'],
        tools: ['recovery', 'sip'], next: ['start-investing', 'super-investment-options', 'capital-gains-tax'], src: [['Moneysmart: Shares', M + 'shares']],
      },
      {
        id: 'property-investing', t: 'Should I buy an investment property?', d: 'The tax rules are new, so do the sum again.', find: 'investment property negative gearing changes 2027 new build existing worth it rental income tax rentvesting',
        short: 'It can grow, but it needs a large loan, and all your money is in one place. From 1 July 2027, a loss on rent can be taken off your pay only for newly built homes. Homes owned before 12 May 2026 keep the old rule.',
        fig: x.bars([['Rent', 31200, m(31200)], ['Loan interest', 36000, m(36000)], ['Other costs', 9000, m(9000)]], 'One year, with a loan of ' + m(600000) + ' at 6% (an example)'),
        body: [
          ['In that example', `You must add ${m(13800)} from your own pocket in the year. Can you do that for years, also when the home is empty?`],
          ['A loss is still a loss', 'A tax benefit gives back only a part of what you lose.'],
          ['Ask first', 'Talk to a tax agent about the date and the type of home before you sign.'],
        ],
        avoid: ['Free seminars that sell flats in other cities.', 'A “rent guarantee” that is hidden in a higher price.'],
        tools: ['rental', 'mortgage', 'loan'], next: ['capital-gains-tax', 'what-is-an-etf', 'how-much-home'], src: [['Moneysmart: Property investment', M + 'property-investment']],
      },
      {
        id: 'crypto-basics', t: 'Should I buy crypto?', d: 'Only what you can lose.', find: 'bitcoin crypto safe australia exchange licence tax ato how to buy scam risk wallet',
        short: 'Prices can halve in weeks, and no government scheme pays you back. If you still want some, keep it to a small part, use a company that is registered in Australia, and write down each trade for tax.',
        fig: x.vs('If you do', ['A small amount', 'A strong password and passkey', 'Keep records'], 'Never', ['Borrowed money', 'Your emergency money', 'Because a stranger told you']),
        body: [
          ['Tax', 'Selling, swapping or spending crypto can mean [[/capital-gains-tax|capital gains tax]]. The tax office gets data from the exchanges.'],
          ['Crypto ATMs', 'Nobody honest asks you to pay by crypto. If someone does, it is a scam.'],
        ],
        avoid: ['An app or website that a new friend online sent you.', 'Sharing your secret words with anyone.'],
        tools: ['percentage'], next: ['investment-scams', 'capital-gains-tax', 'start-investing'], src: [['Moneysmart: Cryptocurrencies', M + 'investment-warnings/cryptocurrencies']],
      },
      {
        id: 'invest-for-kids', t: 'How do I save or invest for my child?', d: 'Children pay high tax on savings income.', find: 'invest for kids account in trust minor tax 416 investment bond savings account baby best way',
        short: 'A child can earn only {{au-child-free}} a year from savings and shares before high tax starts. For small amounts, a savings account is fine. For more, many parents invest in the name of the parent who earns less.',
        fig: x.line(['Invested at 6%', 'What you put in'], [0, 6, 12, 18].map((n) => [n, n ? x.run('sip', { m: 100, r: 6, n, step: 0 }).main : 0, 1200 * n]), `${m(100)} a month from birth`),
        body: [
          ['Three common ways', ['A child’s savings account with a good rate.', 'An ETF in a parent’s name, kept “for” the child.', 'An investment bond, where the fund pays the tax. It is for ten years or more.']],
          ['Your own safety first', 'A family with no card debt and some savings helps a child more than a small account.'],
        ],
        avoid: ['Using the child’s name to save tax. It often costs more.', 'Forgetting that at 18 the money is theirs to spend.'],
        tools: ['sip', 'goal'], next: ['what-is-an-etf', 'having-a-baby', 'best-savings-account'], src: [['Moneysmart: Investing for your child', M + 'how-to-invest']],
      },
      {
        id: 'financial-advice', t: 'Do I need a financial adviser?', d: 'Your super fund may help for free.', find: 'financial adviser cost australia fee check licence asic register free advice super fund worth it',
        short: 'For one question, start with your super fund. Many give simple advice at no extra cost. A full plan often costs some thousand dollars. Always check the name on the free Financial Advisers Register.',
        fig: x.scale([['One question', 'Your super fund', 'Often free'], ['Debt', '1800 007 007', 'Always free'], ['A full plan', 'A licensed adviser', 'Some thousand dollars']], 'Who to ask'),
        body: [
          ['Ask before you pay', ['What will it cost, in dollars?', 'Who else pays you?', 'What will you do each year for the yearly fee?']],
          ['When it is worth it', 'Before you retire, after you get a large sum, or with a business or a difficult family situation.'],
        ],
        avoid: ['Advice from social media. In Australia, people need a licence for it.', 'Paying each year for a service that you do not use.'],
        tools: [], next: ['sudden-money', 'retirement-income', 'investment-scams'], src: [['Moneysmart: Financial advisers register', M + 'financial-advice/financial-advisers-register']],
      },
    ],
  };
};
