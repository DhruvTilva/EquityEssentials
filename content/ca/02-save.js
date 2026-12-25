module.exports = (x) => {
  const m = x.inr, U = x.P, T = 'https://www.canada.ca/en/revenue-agency/services/tax/individuals/topics/', ys = Object.keys(U.tfsa), y = ys[0], t = x.run('tfsa', { a: U.tfsa[y], n: 10, r: 5, t: 30 }), h = x.run('fhsa', { a: U.fhsa.year, n: 5, t: 30, r: 4 });
  return {
    id: 'save', name: 'Savings, TFSA and FHSA', text: 'Where to keep money, and how to pay no tax on it.',
    topics: [
      {
        id: 'what-is-tfsa', t: 'What is a TFSA, and how much can I put in?', d: 'You pay no tax on what it earns.', find: 'tfsa tax free savings account contribution room limit 2026 2027 lifetime total how much rules withdraw',
        short: `A TFSA is an account where savings and investments grow without tax. You can add ${m(U.tfsa[y])} for ${y}${ys[1] ? ` and ${m(U.tfsa[ys[1]])} for ${ys[1]}` : ''}, plus room that you did not use before. You can take money out at any time.`,
        fig: x.bars([['You put in', t.rows['You put in'], m(t.rows['You put in'])], ['It could grow to', t.main, m(t.main)]], `${m(U.tfsa[y])} a year for 10 years, at 5%`),
        body: [
          ['How much room do I have?', 'Room starts in the year you turn 18 and live in Canada. If you were 18 or over in 2009 and never used it, your total was {{ca-tfsa-all}} for 2026. See your number in your CRA account.'],
          ['Take money out and put it back', 'What you take out this year comes back as room on January 1. If you put it back earlier without room, you pay a penalty.'],
          ['It is not only for savings', 'You can hold GICs, funds and shares in it.'],
        ],
        avoid: ['Putting in too much. It costs {{ca-over}} a month.', 'Trusting the CRA number in January. It may not show last year’s deposits yet.', 'Day trading in a TFSA. The CRA can tax it as a business.'],
        tools: ['tfsa', 'tfsa-or-rrsp'], next: ['tfsa-or-rrsp-first', 'tfsa-over-limit', 'high-interest-savings'], src: [['CRA: TFSA', T + 'tax-free-savings-account.html']],
      },
      {
        id: 'tfsa-over-limit', t: 'I put too much in my TFSA. What should I do?', d: 'Take it out now, then answer the CRA.', find: 'tfsa over contribution penalty 1% month excess rc243 letter cancel tax',
        short: 'Take the extra money out today. The tax is {{ca-over}} a month on the part that is too much, for each month it stays. If it was an honest mistake and you fixed it fast, you can ask the CRA to cancel it.',
        fig: x.bars([['1 month', 20, m(20)], ['6 months', 120, m(120)], ['12 months', 240, m(240)]], `Tax on ${m(2000)} too much`),
        body: [
          ['How it usually happens', ['Money taken out and put back in the same year.', 'Two banks, and nobody counted together.', 'Moving a TFSA by hand. Ask the new bank to do a direct transfer.']],
          ['A letter from the CRA', 'Answer by the date on it. Send the return (form RC243) and a short letter that explains the mistake.'],
        ],
        avoid: ['Waiting until January. The tax grows each month.', 'Ignoring the first letter.'],
        tools: ['tfsa'], next: ['what-is-tfsa', 'cra-letter', 'cannot-pay-cra'], src: [['CRA: Tax on extra TFSA amounts', T + 'tax-free-savings-account/tax-payable-on-tfsas.html']],
      },
      {
        id: 'high-interest-savings', t: 'How do I get a better rate on my savings?', d: 'Your big bank probably pays almost nothing.', find: 'high interest savings account best rate promotional eq bank gic compare cdic',
        short: 'Online banks and credit unions usually pay much more than an ordinary savings account at a big bank. Check the normal rate after the offer ends, and that your money is protected.',
        fig: x.bars([['0.05%', 5, m(5)], ['2.5%', 250, m(250)], ['3%', 300, m(300)]], `Interest in a year on ${m(10000)}`),
        body: [
          ['Three questions', ['What is the rate after the first months?', 'Is it covered by the CDIC or a provincial insurer?', 'Can I hold it in a TFSA? Then the interest is tax-free.']],
        ],
        avoid: ['Moving for a high rate that lasts three months, and then forgetting it.', 'Leaving thousands in a chequing account.'],
        tools: ['lumpsum', 'inflation'], next: ['gic-explained', 'is-my-money-safe', 'what-is-tfsa'], src: [['FCAC: Savings accounts', 'https://www.canada.ca/en/financial-consumer-agency/services/banking.html']],
      },
      {
        id: 'gic-explained', t: 'What is a GIC, and is it a good idea?', d: 'A fixed rate for a fixed time.', find: 'gic guaranteed investment certificate cashable non redeemable market linked rate one year ladder',
        short: 'You lend the bank money for a fixed time and get a fixed rate. You cannot lose money, but in most GICs you cannot take it out early. It suits money that you need on a known date.',
        fig: x.vs('Good for', ['A down payment in two years', 'Money you must not lose', 'People who like calm'], 'Not good for', ['Emergency money', 'Retirement in 30 years', 'Money you may need soon']),
        body: [
          ['Make a ladder', 'Split the money into parts that end after one, two and three years. Then some of it is always free soon.'],
          ['Cashable or not?', 'A cashable GIC lets you leave early, but pays less.'],
        ],
        avoid: ['Letting it renew by itself at a poor rate.', '“Market-linked” GICs that you do not understand. You may get nothing extra.'],
        tools: ['lumpsum', 'inflation'], next: ['high-interest-savings', 'is-my-money-safe', 'start-investing'],
      },
      {
        id: 'first-home-account', t: 'What is an FHSA, and is it worth opening one?', d: 'Tax saved going in, and no tax coming out.', find: 'fhsa first home savings account how much who can open 8000 40000 withdraw rrsp transfer carry forward',
        short: `It is the best account for a first home. You can put in ${m(U.fhsa.year)} a year, up to ${m(U.fhsa.life)}. It lowers your tax like an RRSP, and you pay no tax when you take it out to buy.`,
        fig: x.bars([['You put in', h.rows['You put in'], m(h.rows['You put in'])], ['Tax you save', h.rows['Tax you save along the way'], m(h.rows['Tax you save along the way'])], ['For your home', h.main, m(h.main)]], `${m(U.fhsa.year)} a year for 5 years, 30% tax, 4% interest`),
        body: [
          ['Who can open one?', 'You are at least 18 (19 in some provinces) and under 72, live in Canada, and did not live in a home that you or your partner owned this year or in the last four years.'],
          ['Open it early, even with $1', 'Room only starts when you open it. You can carry forward up to one year’s room.'],
          ['What if I never buy?', `Move it to your RRSP without tax. You have ${U.fhsa.years} years.`],
        ],
        avoid: ['Waiting until you have the full amount.', 'Taking money out for something else. You pay tax on it.'],
        tools: ['fhsa', 'goal', 'affordability'], next: ['save-down-payment', 'rrsp-home-buyers-plan', 'tfsa-or-rrsp-first'], src: [['CRA: FHSA', T + 'first-home-savings-account.html']],
      },
      {
        id: 'tfsa-or-rrsp-first', t: 'TFSA or RRSP: which one first?', d: 'It depends on your income now and later.', find: 'tfsa vs rrsp which is better low income high income compare fhsa order',
        short: 'With a low or middle income, start with the TFSA. With a higher income, the RRSP usually wins, because you save tax at a high rate now. For a first home, start with the FHSA.',
        fig: x.scale([['Under about ' + m(55000), 'TFSA', 'Usually'], ['In between', 'A bit of both', 'Either'], ['Over about ' + m(90000), 'RRSP', 'Usually']], 'A simple guide by income'),
        body: [
          ['Why?', 'An RRSP saves tax today, but you pay it when you take the money out. It is best when your tax rate is lower in retirement.'],
          ['One hidden point', 'RRSP money counts as income later and can lower your [[/gis-explained|GIS]]. TFSA money does not. That matters if you will have a low income at 65.'],
          ['First of all', 'Take any match from your employer, whichever account it is in.'],
        ],
        avoid: ['Borrowing for an RRSP and spending the refund.', 'Thinking that you must choose only one.'],
        tools: ['tfsa-or-rrsp', 'rrsp', 'tfsa'], next: ['what-is-rrsp', 'what-is-tfsa', 'workplace-pension'], src: [['FCAC: Saving and investing', 'https://www.canada.ca/en/financial-consumer-agency/services/savings-investments/investing-basics.html']],
      },
      {
        id: 'is-my-money-safe', t: 'Is my money safe if my bank fails?', d: 'Yes, up to a limit for each kind of account.', find: 'cdic deposit insurance $100,000 bank failure credit union cipf protected categories',
        short: 'The CDIC covers up to {{ca-deposit-limit}} for each kind of account at each member bank. Chequing and savings count together, but your TFSA, RRSP and FHSA are each covered separately.',
        fig: x.scale([['Bank', 'CDIC', 'Up to {{ca-deposit-limit}}'], ['Credit union', 'Your province', 'Often more'], ['Investment firm', 'CIPF', 'Up to $1 million']], 'Who protects what'),
        body: [
          ['What is not covered?', 'Shares, funds and crypto can lose value. No insurance pays you for that. The CIPF only helps if the firm fails and your investments are missing.'],
          ['Is it a member?', 'Search for the name on cdic.ca. Some apps are not banks, but keep your money at one.'],
        ],
        avoid: ['Trusting a logo on a website. Check it on cdic.ca.', 'Keeping more than the limit in one name at one bank.'],
        tools: [], next: ['high-interest-savings', 'investment-scams', 'gic-explained'], src: [['CDIC: What is covered', 'https://www.cdic.ca/']],
      },
    ],
  };
};
