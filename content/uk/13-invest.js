module.exports = (x) => {
  const m = x.inr, U = x.P, g = (r, n) => x.run('sip', { m: 150, r, n, step: 0 }).main;
  return {
    id: 'invest', name: 'Investing', text: 'Start small, keep costs low and understand the risk.', guides: ['first-share', 'principles'],
    topics: [
      {
        id: 'start-investing', t: 'How do I start investing with a small amount?', d: '£25 a month is enough to begin.', find: 'beginner investing uk start with little money stocks shares isa app platform fund monthly',
        short: 'Clear costly debt and save an emergency fund first. Then open a stocks and shares ISA, choose one low-cost world fund, and pay in every month. Plan to leave it for at least five years.',
        fig: x.flow([['Debt and savings', 'First'], ['Open an ISA', 'With a firm on the FCA register'], ['One world fund', 'Low cost, many companies'], ['Every month', 'By direct debit'], ['Leave it', 'Five years or more']], 'A simple start'),
        body: [
          ['Is my pension enough?', 'If you have a workplace pension, you already invest. Take all of your employer’s money there first.'],
          ['Which app or platform?', 'Compare the yearly fee for your amount, the price of each trade, and whether it holds ISAs. For small amounts, a fee in percent is usually better than a fixed one. You can buy UK shares only when the London market is open, so check [[holidays|its holidays]].'],
        ],
        avoid: ['Buying because of TikTok or a friend’s tip.', 'Looking at it every day.', 'Investing the money for next year’s rent.'],
        tools: ['sip', 'isa'], next: ['index-funds', 'cash-or-shares-isa', 'investment-fees'], src: [['MoneyHelper: Investing', 'https://www.moneyhelper.org.uk/en/savings/investing'], ['FCA register', 'https://register.fca.org.uk/']],
      },
      {
        id: 'index-funds', t: 'What is an index fund?', d: 'Buy a little of thousands of companies at once.', find: 'tracker fund etf ftse all world global index s&p 500 vanguard what is passive investing',
        short: 'It is a fund that copies a list of companies, such as the biggest ones in the world or the FTSE 100. Nobody tries to pick winners, so it costs very little.',
        fig: x.vs('One share', ['One company can fail', 'You must choose it', 'Exciting'], 'A world index fund', ['Thousands of companies', 'One fails? You hardly notice', 'Boring, and that is good']),
        body: [
          ['Fund or ETF?', 'Both can copy the same list. An ETF is bought like a share during the day. A normal fund has one price a day. For most people, the cheaper one on their platform is fine.'],
          ['“Acc” or “Inc”?', 'Accumulation puts the dividends back in. Income pays them to you.'],
          ['UK only?', 'British companies are only a small part of the world. A world fund spreads your risk more.'],
        ],
        avoid: ['Buying five funds that hold the same big American companies.', 'Thinking that it cannot fall. It can, sometimes a lot.'],
        tools: ['fund-fees', 'sip', 'reinvest'], next: ['start-investing', 'investment-fees', 'market-crash'], src: [['MoneyHelper: Trackers', 'https://www.moneyhelper.org.uk/en/savings/investing/index-tracker-funds']],
      },
      {
        id: 'investment-fees', t: 'How much do investment fees really cost?', d: '1% sounds small. Over 30 years, it is not.', find: 'platform fee ongoing charge ocf fund fees advice fee 1% compare cost investing hidden charges',
        short: `They come off every year, in good years and bad. ${m(150)} a month for 30 years at 6% could become about ${m(g(6, 30))}. With 1% more in fees, it is about ${m(g(5, 30))}.`,
        fig: x.bars([['Grows 6% a year', g(6, 30), m(g(6, 30))], ['1% more in fees', g(5, 30), m(g(5, 30))], ['2% more in fees', g(4, 30), m(g(4, 30))]], `${m(150)} a month for 30 years`),
        body: [
          ['Add three fees', ['The platform fee.', 'The fund’s ongoing charge (OCF).', 'Advice, if you have it.']],
          ['What is low?', 'Many world index funds charge about 0.1% to 0.25% a year, plus the platform.'],
          ['Each time you buy UK shares', `You usually pay ${U.stamp}% stamp duty. You do not pay it when you buy most funds.`],
        ],
        avoid: ['Trading often. Each trade costs money.', 'Paying for a costly fund because it won last year.'],
        tools: ['fund-fees', 'share-costs', 'sip'], next: ['index-funds', 'start-investing', 'combine-pensions'],
      },
      {
        id: 'market-crash', t: 'My investments are falling. Should I sell?', d: 'Usually not. Ask yourself two questions first.', find: 'stock market crash what to do pension dropped sell or hold recession losing money isa down',
        short: 'Do you need this money within five years? And has your plan changed? If both answers are no, the best move is usually to do nothing and keep paying in. You lose the money only when you sell.',
        fig: x.line(['You stay', 'You sell at the bottom'], [[0, 100, 100], [1, 70, 70], [2, 85, 71], [4, 105, 74], [6, 130, 77]], 'An example, not a promise. Start = 100'),
        body: [
          ['What helps', ['Delete the app from your phone for a month.', 'Remember that your monthly payment now buys more.', 'If you cannot sleep, move a part to something calmer, and not everything.']],
          ['A single share is different', 'A world fund has recovered from every fall so far, though it can take years. One company can go to zero. That is one of the [[principles|ten principles of investing]].'],
        ],
        avoid: ['Selling today and waiting for “the right time” to return.', 'Borrowing to buy the fall.'],
        tools: ['recovery', 'sip'], next: ['cash-or-shares-isa', 'index-funds', 'how-long-savings-last'],
      },
      {
        id: 'tax-on-shares', t: 'Do I pay tax when I sell shares?', d: 'Not in an ISA. Outside it, only above a small amount.', find: 'capital gains tax shares allowance 3000 dividend tax 500 cgt report sell crypto isa bed and isa',
        short: `Inside an ISA or pension, no. Outside, your first ${m(U.cgtFree)} of profit each tax year is free. Above it you pay ${U.cgt[0]}% or ${U.cgt[1]}%, depending on your income.`,
        fig: x.bars([['Profit', 8000, m(8000)], ['Tax-free part', 3000, m(3000)], [`Tax at ${U.cgt[0]}%`, 900, m(900)]], 'For a basic-rate taxpayer'),
        body: [
          ['Dividends', `The first ${m(U.dividendFree)} a year is free. Above that, a basic-rate taxpayer pays ${U.dividend[0]}%.`],
          ['Pay less, legally', ['Use the free amount each year. It does not carry over.', 'Move shares into your ISA by selling and buying again there (“Bed and ISA”).', 'A husband, wife or civil partner can receive shares without tax.', 'Report losses. They lower later gains.']],
          ['Crypto', 'The same tax applies when you sell it, swap it or spend it.'],
        ],
        avoid: ['Buying the same share again within 30 days outside an ISA. The loss will not count in the way you expect.'],
        tools: ['capital-gains', 'dividend-tax', 'isa'], next: ['isa-explained', 'do-i-need-a-tax-return', 'is-crypto-safe'], src: [['GOV.UK: Capital Gains Tax', 'https://www.gov.uk/capital-gains-tax'], ['GOV.UK: Tax on dividends', 'https://www.gov.uk/tax-on-dividends']],
      },
      {
        id: 'is-crypto-safe', t: 'Should I put money in crypto?', d: 'Only what you can lose completely.', find: 'bitcoin ethereum invest uk risk fca crypto protected fscs tax wallet coinbase',
        short: 'Prices can halve in weeks, and if the company fails, nobody pays you back. If you still want some, keep it very small, use a firm on the FCA list, and never borrow for it.',
        fig: x.scale([['Savings account', 'Protected', 'Up to the FSCS limit'], ['World fund', 'Can fall a lot', 'But owns real companies'], ['Crypto', 'Can go to zero', 'No protection']], 'How safe is it?'),
        body: [
          ['A simple limit', 'Imagine that all of it is gone tomorrow. If that changes your life, it is too much.'],
          ['Tax', 'Swapping one coin for another counts as selling. Keep a list of every trade. HMRC now gets information from the exchanges.'],
        ],
        avoid: ['An investment “coach” you met online.', 'Giving anyone your recovery phrase.', 'Paying a “tax” or “fee” to take out your own money. It is a scam.'],
        tools: ['capital-gains', 'recovery'], next: ['investment-scams', 'start-investing', 'tax-on-shares'], src: [['FCA: Crypto', 'https://www.fca.org.uk/investsmart/crypto-basics']],
      },
      {
        id: 'financial-adviser', t: 'Do I need a financial adviser?', d: 'Free guidance is enough for most questions.', find: 'independent financial adviser cost ifa free guidance moneyhelper pension wise restricted advice fee',
        short: 'For a budget, an ISA or a workplace pension, usually not. For a final salary pension, a large inheritance, retirement or a difficult tax question, a good adviser can be worth the fee.',
        fig: x.vs('Guidance', ['Free', 'Explains your choices', 'MoneyHelper, Pension Wise'], 'Advice', ['You pay', 'Tells you what to do', 'You can complain if it is wrong']),
        body: [
          ['Ask before you start', ['Are you independent, or restricted?', 'What will this cost me in pounds, now and every year?', 'Are you on the FCA register?', 'What do I get each year for the yearly fee?']],
          ['Something in between', 'Banks and pension companies can now offer “targeted support”: a suggestion for people like you. It is not made for you alone.'],
        ],
        avoid: ['Paying 1% a year for a call at Christmas.', 'Anyone who called you first.'],
        tools: ['retirement'], next: ['combine-pensions', 'investment-fees', 'investment-scams'], src: [['MoneyHelper: Find an adviser', 'https://www.moneyhelper.org.uk/en/pensions-and-retirement/taking-your-pension/find-a-retirement-adviser'], ['Unbiased', 'https://www.unbiased.co.uk/']],
      },
    ],
  };
};
