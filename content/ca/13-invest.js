module.exports = (x) => {
  const m = x.inr, s = (r, n) => x.run('sip', { m: 300, r, n: n || 25, step: 0, inf: 0 }).main;
  return {
    id: 'invest', name: 'Investing', text: 'Begin simply, pay low fees and stay calm.', guides: ['first-share', 'principles'],
    topics: [
      {
        id: 'start-investing', t: 'How do I start investing with little money?', d: 'One account, one broad fund, every month.', find: 'invest for beginners canada $100 wealthsimple questrade robo advisor all in one etf xeqt veqt tfsa',
        short: 'Open a TFSA with a low-cost platform, choose one broad fund that holds thousands of companies, and add money every month. Only use money that you will not need for at least five years.',
        fig: x.bars([['10 years', s(6, 10), m(s(6, 10))], ['20 years', s(6, 20), m(s(6, 20))], ['30 years', s(6, 30), m(s(6, 30))]], `${m(300)} a month at 6% a year. It is not certain`),
        body: [
          ['Three easy ways', ['An all-in-one ETF that you buy yourself.', 'A robo-advisor that does it for you, for a small fee.', 'A low-cost index fund at your bank. Ask for it by name.']],
          ['Before you start', 'Pay costly debt, and have some emergency savings.'],
        ],
        avoid: ['Waiting for the “right moment”.', 'Buying one share because of a video.'],
        tools: ['sip', 'cagr', 'tfsa'], next: ['choose-funds', 'investment-fees', 'market-falls'], src: [['GetSmarterAboutMoney', 'https://www.getsmarteraboutmoney.ca/']],
      },
      {
        id: 'choose-funds', t: 'ETF or mutual fund: which is better?', d: 'Look at the fee and what is inside.', find: 'etf vs mutual fund canada difference index fund mer asset allocation all in one balanced which choose',
        short: 'Both hold many investments. ETFs usually cost much less, and you buy them like a share. The best question is not “which one?” but “how much does it cost, and what does it hold?”',
        fig: x.vs('Index ETF', ['Often 0.1% to 0.3% a year', 'You buy it on an app'], 'Bank mutual fund', ['Often about 2% a year', 'Someone sells it to you']),
        body: [
          ['How much in shares?', 'Money for ten years or more can hold a lot of shares. Money for three to five years needs more bonds or GICs.'],
          ['One is enough', 'A single all-in-one fund already holds Canada, the US and the rest of the world.'],
        ],
        avoid: ['Owning six funds that hold the same companies.', 'Choosing last year’s winner.'],
        tools: ['fund-fees', 'sip', 'percentage'], next: ['investment-fees', 'start-investing', 'financial-advisor'],
      },
      {
        id: 'investment-fees', t: 'Why do investment fees matter so much?', d: '2% sounds small. It is not.', find: 'mer management expense ratio high fees canada mutual funds 2% cost over 25 years total cost reporting statement',
        short: `The fee is taken every year from all your money, not only from the profit. With ${m(300)} a month for 25 years, a fund that costs 2% can leave you about ${m(s(5.8) - s(4))} poorer than one that costs 0.2%.`,
        fig: x.bars([['Fee 0.2%', s(5.8), m(s(5.8))], ['Fee 1%', s(5), m(s(5))], ['Fee 2%', s(4), m(s(4))]], `${m(300)} a month for 25 years, 6% before fees`),
        body: [
          ['Where do I find it?', 'Look for “MER” in the short document called Fund Facts. Your yearly report also shows what you paid in dollars.'],
          ['Ask one question', '“What do I get for this fee?” If you never talk to an advisor, you may be paying for nothing.'],
        ],
        avoid: ['Selling in a hurry outside a TFSA or RRSP. You may have to pay tax.', 'Old funds with an exit fee. Ask for the date when it ends.'],
        tools: ['fund-fees', 'sip', 'percentage'], next: ['choose-funds', 'financial-advisor', 'move-investments'], src: [['GetSmarterAboutMoney: Fees', 'https://www.getsmarteraboutmoney.ca/']],
      },
      {
        id: 'market-falls', t: 'The market is falling. Should I sell?', d: 'Usually, do nothing.', find: 'stock market crash what to do sell now tsx down lost money tfsa recession panic',
        short: 'If you do not need the money for years, usually not. A fall is only a loss when you sell. If you need it soon, it should not have been in shares, so move it calmly in steps.',
        fig: x.bars([['Falls 20%', 25, 'needs +25% to come back'], ['Falls 30%', 42.9, 'needs +43%'], ['Falls 50%', 100, 'needs +100%']], 'Why big losses are hard'),
        body: [
          ['Do this', ['Look at your goal and its date.', 'Keep your monthly payment going. You buy at lower prices.', 'Stop looking every day.']],
          ['You cannot sleep?', 'Then you hold too much in shares. Change it when things are calm, and not today. Until then, read the [[principles|ten principles of investing]].'],
        ],
        avoid: ['Selling at the bottom and waiting for a sign.', 'Borrowing to “buy the dip”.'],
        tools: ['recovery', 'sip'], next: ['start-investing', 'choose-funds', 'gic-explained'],
      },
      {
        id: 'financial-advisor', t: 'Do I need a financial advisor?', d: 'And how do I know that they are real?', find: 'financial advisor fee only planner canada check registration national registration search commission cfp cost',
        short: 'Not for simple saving. For a big change, such as retirement or an inheritance, a planner who charges by the hour can be worth it. Always check that the person is registered before you give money.',
        fig: x.flow([['Check', 'National Registration Search'], ['Ask', '“How are you paid?”'], ['Compare', 'Two people'], ['Then decide', 'Not on the same day']], 'Before you say yes'),
        body: [
          ['Three ways they are paid', ['By the hour or a fixed price.', 'A part of your money every year.', 'Commission from what they sell. Ask for it in dollars.']],
          ['At the bank', 'The person can often only sell the bank’s own products.'],
        ],
        avoid: ['Someone who promises a return.', 'Friends from church or work who “let you in”.'],
        tools: ['percentage'], next: ['investment-scams', 'investment-fees', 'how-much-to-retire'], src: [['National Registration Search', 'https://www.securities-administrators.ca/']],
      },
      {
        id: 'crypto', t: 'Should I buy crypto?', d: 'Only with money you can lose.', find: 'bitcoin crypto canada safe platform registered tax wealthsimple coinbase scam lose 50 percent etf',
        short: 'It can double or lose most of its value in a year. If you want some, keep it very small, use a platform that is registered in Canada, and pay your debts first.',
        fig: x.vs('If you do it', ['A registered platform', 'A small part of your money', 'Write down each trade for tax'], 'Never', ['With borrowed money', 'Because a stranger tells you', 'With your emergency savings']),
        body: [
          ['Is there tax?', 'Yes, when you sell, pay with it or change it for another coin. The CRA can get data from platforms.'],
          ['No safety net', 'If you send it to the wrong address or lose the password, nobody can bring it back.'],
        ],
        avoid: ['Bitcoin machines because “the bank” or “the police” told you to. It is always a scam.', 'A “trainer” you met online.'],
        tools: ['position-size', 'capital-gains'], next: ['investment-scams', 'tax-on-investments', 'start-investing'], src: [['CSA: Crypto platforms', 'https://www.securities-administrators.ca/']],
      },
      {
        id: 'move-investments', t: 'How do I move my TFSA or RRSP to another company?', d: 'Let the new company do it.', find: 'transfer tfsa rrsp wealthsimple questrade transfer fee $150 in kind in cash how long direct transfer',
        short: 'Open the same kind of account at the new place, and ask them to pull it over. Do not take the money out yourself. The old company may charge about $50 to $150, and the new one often pays it back.',
        fig: x.flow([['Open', 'Same account type'], ['Ask', 'New company moves it'], ['Wait', 'One to four weeks'], ['Get the fee back', 'Send the statement']], 'How it goes'),
        body: [
          ['As it is, or in cash?', '“In kind” moves your funds as they are. “In cash” sells them first. In a TFSA or RRSP, selling has no tax.'],
        ],
        avoid: ['Taking RRSP money out by hand. It is taxed at once.', 'Taking TFSA money out and putting it back the same year.'],
        tools: ['tfsa'], next: ['investment-fees', 'tfsa-over-limit', 'choose-funds'],
      },
    ],
  };
};
