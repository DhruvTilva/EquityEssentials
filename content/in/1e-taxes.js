module.exports = (x) => {
  const tax = (income, less = 150000) => x.run('income-tax', { income, less }).rows, L = 100000;
  // The highest salary on which the new regime takes no tax.
  let zero = 700000; while (zero < 5000000 && x.run('income-tax', { income: zero + 5000 }).rows['New regime'] < 1) zero += 5000;
  const inc = 1500000, deep = tax(inc);
  const H = x.run('hra', { basic: 50000, got: 25000, rent: 20000, city: 'big' });
  const cgL = x.run('capital-gains', { term: 'long', buy: 5 * L, sell: 8 * L }), cgS = x.run('capital-gains', { term: 'short', buy: 5 * L, sell: 8 * L });
  const free = cgL.rows['Tax-free part'], lg = x.num(cgL.rows['Tax'] / cgL.rows['Taxable gain'] * 100, 1), sg = x.num(cgS.rows['Tax'] / cgS.rows['Taxable gain'] * 100, 1);
  return {
    id: 'taxes', name: 'Tax, and how to save it', text: 'Shares, interest, rent, gold and the legal ways to pay less.',
    topics: [
      {
        id: 'old-or-new-tax-regime', t: 'Old or new tax regime: which is better?', d: 'How to choose in two minutes, with an example.', find: 'income tax slab 80c hra deduction new regime 12 lakh rebate save tax',
        short: `The new regime is better for most people who have few deductions. With a salary up to about ${x.inr(zero)} a year, you pay no tax in it. The old one can win if you have a large home loan, rent and other deductions.`,
        fig: x.bars([['New regime', deep['New regime'], x.inr(deep['New regime'])], [`Old, ${x.inr(150000)} deductions`, deep['Old regime'], x.inr(deep['Old regime'])], [`Old, ${x.inr(600000)} deductions`, tax(inc, 600000)['Old regime'], x.inr(tax(inc, 600000)['Old regime'])]], `Tax for a year on a salary of ${x.inr(inc)}`),
        body: [
          ['What is the difference?', ['<b>New:</b> lower rates, but almost no deductions. You still get a standard deduction from salary.', '<b>Old:</b> higher rates, but you can take off things like PF, PPF, life insurance (80C), health insurance (80D), rent (HRA) and home loan interest.']],
          ['How to choose', ['Add up the deductions you really have, not the ones you plan to buy.', 'Put your income and that total in our [[income-tax|income tax calculator]].', 'Choose the lower tax.']],
          ['Can I change my mind?', 'The new regime is the normal choice if you say nothing. If you have only salary, you can choose again every year when you file your return, if you file on time. People with business income have stricter rules.'],
        ],
        avoid: ['Buying a policy you do not need only to save tax.', 'Telling your employer one thing and forgetting to check it in your return.', 'Copying a colleague. Their rent and loans are different.'],
        tools: ['income-tax', 'hra', 'salary'], next: ['file-tax-return', 'form-16', 'what-is-ppf'], src: [['Income Tax Department', 'https://www.incometax.gov.in/']],
      },
      {
        id: 'tax-on-gifts', t: 'Do you pay tax on gifts and money from family?', d: 'Who can give you money tax-free, and what to write down.', find: 'gift tax money from parents wife transfer 50000 wedding gift cash 2 lakh relative friend loan',
        short: 'Money from close relatives is tax-free, whatever the amount. From friends and others, it is tax-free only up to {{gift-free}} in a year. Above that, the whole amount is taxed.',
        fig: x.vs('No tax', ['From parents, spouse or children', 'From a brother or sister', 'Wedding gifts from anyone', 'Under a will'], 'Tax above {{gift-free}} a year', ['From friends', 'From cousins', 'From colleagues', 'From people you do not know well']),
        body: [
          ['The trap: it is all or nothing', `If friends give you ${x.inr(x.fact('gift-free'))} in a year, you pay no tax. If they give you ${x.inr(x.fact('gift-free') + 1000)}, tax is counted on the full ${x.inr(x.fact('gift-free') + 1000)}, not only on the extra ${x.inr(1000)}.`],
          ['Sending money to your wife or husband', 'The gift itself is tax-free. But if they invest it, the income from it is normally added to <b>your</b> income. Money for running the house is not a problem.'],
          ['Cash', `Do not take {{cash-ban}} or more in cash from one person in a day, or for one event. It can bring a penalty as large as the amount. Use a bank transfer.`],
          ['For a big gift', 'Write a simple gift letter with both names, the relation, the date and the amount. Keep the bank statement with it. It helps if the tax department asks later.'],
        ],
        avoid: ['Calling a loan a gift, or a gift a loan.', 'Forgetting that a gift of land, gold or shares also counts.', 'Taking large wedding gifts in cash without a list.'],
        tools: ['income-tax'], next: ['gift-shares', 'tax-notice', 'file-tax-return'], src: [['Income Tax Department, gifts', 'https://www.incometaxindia.gov.in/w/tax-treatment-of-gifts-received-by-an-individual-or-huf']],
      },
      {
        id: 'tax-on-selling-house', t: 'How much tax do you pay when you sell a house?', d: 'The two-year rule, the rate and the legal ways to pay less.', find: 'capital gains property sale flat land 12.5% 20% indexation section 54 54ec bonds sell house tax',
        short: 'You pay tax only on the profit, not on the full price. If you kept the house for more than two years, the rate is normally {{land-flat}}. You can pay less, or nothing, if you buy another home with the profit.',
        fig: x.bars([['Sale price', 8000000, x.inr(8000000)], ['Profit', 3000000, x.inr(3000000)], ['Tax at {{land-flat}}', 375000, x.inr(375000)]], `Bought for ${x.inr(5000000)}, sold for ${x.inr(8000000)} after more than two years. Cess and other costs are extra`),
        body: [
          ['How to count the profit', ['Take the sale price.', 'Subtract the price you paid, with stamp duty and registration.', 'Subtract money spent on real improvements, if you have bills.', 'Subtract the broker’s and lawyer’s fees for the sale.']],
          ['Bought before 23 July 2024?', 'Residents can compare two ways and pay the lower tax: {{land-flat}} on the simple profit, or {{land-indexed}} after raising your old cost for inflation (indexation).'],
          ['Sold within two years?', 'The profit is added to your income and taxed at your normal rate. If you can wait until two years are over, the tax may be much lower.'],
          ['Legal ways to pay less', ['Buy another home one year before or two years after the sale, or build one within three years.', 'Put up to {{bond-limit}} of the profit into special government bonds within six months.', 'If you have not bought yet when your return is due, keep the money in a “Capital Gains Account” at a bank.']],
        ],
        avoid: ['Taking part of the price in cash. Both sides can be punished.', 'Spending the profit before you know the tax.', 'Losing the old bills and papers.'],
        tools: ['property-sale', 'percentage', 'income-tax'], next: ['file-tax-return', 'tax-on-gifts', 'what-is-tds'], more: 'For a sale this big, an hour with a chartered accountant before you sign usually pays for itself.', src: [['Income Tax Department', 'https://www.incometax.gov.in/']],
      },
      {
        id: 'save-tax-legally', t: 'How can you save income tax legally?', d: 'What still works in the new regime, and what needs the old one.', find: 'save tax 80c 80d nps deduction new regime tax saving options investment proof march',
        short: 'In the new regime there are only a few ways, such as your employer paying into NPS. In the old one there are many, but its rates are higher. Compare both before you buy anything to save tax.',
        fig: x.vs('Works in the new regime', ['Standard deduction from salary', 'Employer’s payment into your NPS', 'Employer’s payment into PF', 'Interest on a loan for a rented-out house'], 'Only in the old regime', ['PF, PPF, ELSS, life insurance', 'Health insurance', 'Rent (HRA)', 'Interest on a loan for your own home']),
        body: [
          ['The limits in the old regime', ['<b>PF, PPF, ELSS, life insurance and home loan principal:</b> {{tax-saving}} a year in total. This was called 80C.', '<b>Your own NPS:</b> {{nps-extra}} more.', '<b>Health insurance:</b> {{health-self}} for your family, and {{health-old}} for parents aged 60 or over.', '<b>Home loan interest:</b> {{home-interest}} for a home that you live in.']],
          ['One idea for the new regime', 'Ask your employer to pay part of your package into NPS. Up to {{nps-employer}} of your basic pay can be tax-free. The money is locked for many years, so do it only if you want to save for retirement.'],
          ['Do this first', 'Put your numbers in the [[income-tax|income tax calculator]]. If the new regime is cheaper even with all your deductions, you do not need tax-saving products at all.'],
        ],
        avoid: ['Buying an insurance policy in March only to save tax.', 'Spending ₹100 to save ₹30.', 'Giving false rent or donation proofs. The department checks them by computer.'],
        tools: ['income-tax', 'nps', 'ppf'], next: ['old-or-new-tax-regime', 'elss-funds', 'claim-hra'], src: [['Income Tax Department', 'https://www.incometaxindia.gov.in/']],
      },
      {
        id: 'claim-hra', t: 'How to save tax on the rent you pay (HRA)', d: 'Which papers you need, and how to pay rent to your parents.', find: 'hra proof rent receipt landlord pan form 124 12bb rent to parents fake rent exemption old regime',
        short: 'If your salary has a house rent allowance and you pay rent, part of it can be tax-free. This works only in the old tax regime. You need a rent agreement, receipts and payments by bank.',
        fig: x.bars([['Allowance you get', 300000, x.inr(300000)], ['Tax-free', H.main, x.inr(H.main)], ['Taxed', 300000 - H.main, x.inr(300000 - H.main)]], `One year: basic pay ${x.inr(50000)}, allowance ${x.inr(25000)} and rent ${x.inr(20000)} a month, in a big city`),
        body: [
          ['The papers', ['A rent agreement with both names.', 'Rent receipts, or bank entries for each month.', 'The owner’s PAN, if the rent is above {{rent-pan}} a year.', 'Form 124 for your employer, for rent paid from April 2026. It replaces Form 12BB and asks if the owner is your relative.']],
          ['Can you pay rent to your parents?', 'Yes, if you really live in their house and really pay. Make an agreement and pay by bank each month. They must show the rent in their own tax return. You cannot do this for a house that you own.'],
          ['Forgot to tell your employer?', 'You can still claim it when you file your return, if you choose the old regime there. Keep the papers in case you are asked.'],
          ['No HRA in your salary?', 'The old regime has a smaller deduction for rent, up to {{rent-old}} a month, with conditions. Work out the normal one with our [[hra|HRA calculator]].'],
        ],
        avoid: ['Making false receipts. The owner’s tax record shows whether the rent was received.', 'Paying in cash and having no proof.', 'Claiming HRA after choosing the new regime.'],
        tools: ['hra', 'income-tax', 'salary'], next: ['old-or-new-tax-regime', 'rent-agreement', 'tax-on-rent-income'], src: [['Income Tax Department, Form 124', 'https://www.incometaxindia.gov.in/documents/d/guest/form-124-faqs']],
      },
      {
        id: 'home-loan-tax', t: 'Does a home loan save tax?', d: 'What you can claim, and when you get nothing.', find: 'home loan tax benefit interest 2 lakh 80c principal 24b joint loan new regime under construction rented house',
        short: 'For the home you live in, only in the old tax regime. You can take up to {{home-interest}} of interest a year off your income, and the principal inside the {{tax-saving}} limit. In the new regime you get nothing for it.',
        fig: x.vs('Old regime', ['Interest: up to {{home-interest}} a year', 'Principal: inside the {{tax-saving}} limit', 'Joint owners can each claim'], 'New regime', ['Your own home: nothing', 'Rented-out home: interest can reduce the rent that is taxed', 'It cannot reduce your salary']),
        body: [
          ['What it really saves', `If you pay tax at 30%, ${x.inr(x.P.old.home)} of interest saves about ${x.inr(x.P.old.home * 0.3 * (1 + x.P.cess / 100))} a year. You still paid the ${x.inr(x.P.old.home)}. A loan is never cheaper than no loan.`],
          ['Two owners, two claims', 'If a husband and wife both own the home and both repay the loan, each can claim up to the limit, for the share that they pay. A person who only signed the loan but does not own the home cannot.'],
          ['The home is not ready yet', 'You cannot claim interest until it is complete. Then you can claim the earlier interest in five equal yearly parts, within the same limit.'],
          ['Papers to keep', ['The yearly interest certificate from the lender.', 'The completion or possession letter.', 'Proof of who paid each EMI, for a joint loan.']],
        ],
        avoid: ['Buying a home only for the tax saving.', 'Counting on these deductions after you choose the new regime.', 'Selling within five years without checking. Old deductions for principal can be taken back.'],
        tools: ['emi', 'income-tax', 'prepay'], next: ['old-or-new-tax-regime', 'joint-home-loan', 'tax-on-rent-income'], src: [['Income Tax Department', 'https://www.incometaxindia.gov.in/']],
      },
      {
        id: 'tax-on-shares', t: 'How much tax do you pay on shares and mutual funds?', d: 'The one-year rule, with an example you can follow.', find: 'ltcg stcg capital gains tax shares equity mutual fund sip one year 12.5% 20% dividend intraday tax',
        short: `You pay only when you sell at a profit. If you kept them for more than 12 months, the tax is ${lg}% on yearly profit above ${x.inr(free)}. If you sold sooner, it is ${sg}% on all of the profit.`,
        fig: x.bars([['Kept over 12 months', cgL.rows['Tax'], x.inr(cgL.rows['Tax'])], ['Sold sooner', cgS.rows['Tax'], x.inr(cgS.rows['Tax'])]], `Tax on a profit of ${x.inr(3 * L)} in one year, before ${x.P.cess}% cess`),
        body: [
          ['Three things to know', [`The ${x.inr(free)} is for the whole year, for all shares and equity funds together.`, 'In a SIP, every instalment has its own 12 months. The oldest units are sold first.', 'If you have not sold, you owe nothing, even if the value went up a lot.']],
          ['What about dividends?', 'They are added to your income and taxed at your normal rate. The company may cut TDS first.'],
          ['Day trading is different', 'Profit from buying and selling on the same day counts as business income. So does futures and options. It is taxed at your normal rate, and your return form changes too.'],
          ['Not every fund follows this', 'These rates are for shares, and for funds that hold mostly Indian shares. [[/debt-funds|Debt funds]] have other rules.'],
        ],
        avoid: ['Selling a good investment in month 11 when one more month cuts the tax.', 'Thinking that small profits need not be reported.', 'Keeping a bad share only because of the tax.'],
        tools: ['capital-gains', 'xirr', 'brokerage'], next: ['loss-in-shares', 'when-to-sell-shares', 'which-itr-form'], src: [['Income Tax Department', 'https://www.incometaxindia.gov.in/']],
      },
      {
        id: 'loss-in-shares', t: 'Lost money in shares? Use the loss to pay less tax', d: 'How a loss reduces tax now, or in the next eight years.', find: 'set off carry forward loss short term long term capital loss harvesting 8 years f&o loss tax',
        short: 'A loss from selling shares can reduce the profit that you pay tax on. What is left can be used in the next 8 years, but only if you file your tax return on time.',
        fig: x.bars([['Profit from share A', 200000, x.inr(200000)], ['Loss from share B', -80000, x.inr(-80000)], ['You pay tax on', 120000, x.inr(120000)]], 'Both sold within 12 months, in the same year'),
        body: [
          ['Which loss can reduce which profit?', ['<b>Sold within 12 months:</b> the loss reduces any profit from shares, funds, gold or property.', '<b>Kept longer:</b> the loss reduces only long-term profits.', '<b>Neither</b> can reduce your salary or bank interest.']],
          ['Day trading, and futures and options', 'A day-trading loss can only reduce day-trading profit, for up to 4 more years. A futures and options loss is a business loss. It can reduce most income except salary, and can be used for 8 more years.'],
          ['To carry a loss forward', ['File the return by the normal last date.', 'Use the form that shows capital gains or business income, not ITR-1.', 'Fill in the loss even if you owe no tax this year.', 'Keep your broker’s profit and loss report.']],
        ],
        avoid: ['Skipping the return because you “earned nothing”.', 'Hiding losses. They are useful to you.', 'Selling a good share only to create a loss.'],
        tools: ['capital-gains', 'recovery', 'brokerage'], next: ['tax-on-shares', 'futures-and-options', 'correct-tax-return'], src: [['Income Tax Department, losses', 'https://www.incometax.gov.in/iec/foportal/help/all-topics/e-filing-services/set-offcarry-forward-losses']],
      },
      {
        id: 'tax-on-fd-interest', t: 'Do you pay tax on FD and savings interest?', d: 'What the bank cuts, and what you still owe.', find: 'fixed deposit interest tax tds savings account interest 80tta 80ttb slab form 121 rd post office',
        short: 'Yes. Interest is added to your income and taxed at your normal rate. The bank cuts only part of it as TDS, so people in higher tax bands still owe more.',
        fig: x.bars([['Interest from the FD', 70000, x.inr(70000)], ...[10, 20, 30].map((r) => { const left = Math.round(70000 * (1 - (r / 100) * (1 + x.P.cess / 100))); return [`Left, if you pay ${r}%`, left, x.inr(left)]; })], `${x.inr(10 * L)} at 7% for one year, after tax and cess`),
        body: [
          ['When does the bank cut TDS?', [`At ${x.P.tdsOn.bank[1]}%, when your yearly interest at that bank is above ${x.run('tds', { on: 'bank' }).rows['Limit before TDS starts'].replace(' a year', '')}.`, `From age 60, only above ${x.run('tds', { on: 'senior' }).rows['Limit before TDS starts'].replace(' a year', '')}.`, 'At {{tds-no-pan}}, if you did not give your PAN.', 'If your income is too low for tax, give the bank Form 121 each year.']],
          ['A common surprise', 'In a long FD, you pay tax on the interest each year, even if the bank gives you the money only at the end.'],
          ['Is any interest tax-free?', ['PPF and Sukanya Samriddhi interest is tax-free.', 'In the old regime, up to {{save-interest}} of savings account interest is deducted.', 'In the old regime, people aged 60 or over deduct up to {{save-interest-old}}, with FDs included.']],
        ],
        avoid: ['Thinking that TDS was the whole tax.', 'Splitting FDs between banks to hide the interest. All of them report it.', 'Comparing an FD with other choices before counting tax.'],
        tools: ['fd', 'tds', 'fd-or-fund'], next: ['fixed-deposit', 'what-is-tds', 'tax-for-seniors'], src: [['Income Tax Department', 'https://www.incometax.gov.in/']],
      },
      {
        id: 'tax-on-rent-income', t: 'How is rent from your house taxed?', d: 'Why {{rent-cut}} is tax-free, and what the tenant must cut.', find: 'rental income tax house property standard deduction 30% municipal tax tenant tds landlord second house vacant',
        short: 'You do not pay tax on the full rent. First subtract the property tax that you paid, then {{rent-cut}} of what is left. You do not need any bills for the {{rent-cut}}. The rest is added to your income.',
        fig: x.bars([['Rent for the year', 300000, x.inr(300000)], ['Property tax', -10000, x.inr(-10000)], ['{{rent-cut}} off', -87000, x.inr(-87000)], ['Added to your income', 203000, x.inr(203000)]], `A flat rented at ${x.inr(25000)} a month, without a loan`),
        body: [
          ['With a home loan', 'You can also subtract the interest on that house. In the old regime, a loss of up to {{house-loss}} can reduce your other income. In the new regime, a loss cannot.'],
          ['When the tenant cuts tax', 'If the rent is above {{rent-tds-month}} a month, the tenant must cut {{rent-tds}} TDS. It shows in your tax statement, and you use it when you file. If you live abroad, the tenant must cut much more, whatever the rent.'],
          ['Other questions', ['<b>Up to two homes that you use yourself:</b> no tax.', '<b>A joint house:</b> each owner reports their share.', '<b>A deposit you will return:</b> it is not income.', '<b>Repairs and society charges:</b> usually no extra deduction. The {{rent-cut}} covers them.']],
        ],
        avoid: ['Not reporting rent because it was paid in cash.', 'Putting the rent in the name of a parent who does not own the house.', 'Subtracting property tax that you have not paid yet.'],
        tools: ['income-tax', 'percentage', 'tds'], next: ['rent-agreement', 'claim-hra', 'nri-tax'], src: [['Income Tax Department', 'https://www.incometaxindia.gov.in/']],
      },
      {
        id: 'tax-on-gold', t: 'Do you pay tax when you sell gold?', d: 'Jewellery, coins, gold funds and gold bonds compared.', find: 'gold sale tax jewellery coin digital gold etf sovereign gold bond sgb 24 months 12.5% inherited gold bill silver',
        short: 'Yes, on the profit. If you kept gold for more than 24 months, the tax is {{gold-long}}. If you sell sooner, the profit is added to your income and taxed at your normal rate.',
        fig: x.bars([['Sold for', 5 * L, x.inr(5 * L)], ['Profit', 2 * L, x.inr(2 * L)], ['Tax', 2 * L * x.fact('gold-long') / 100, x.inr(2 * L * x.fact('gold-long') / 100)]], `Gold bought for ${x.inr(3 * L)} and sold after three years, before ${x.P.cess}% cess`),
        body: [
          ['It depends on the kind of gold', ['<b>Jewellery, coins, bars, digital gold:</b> the 24-month rule.', '<b>Gold ETF:</b> long-term after 12 months.', '<b>Gold bonds (SGB):</b> tax-free only if you bought them from RBI at the start and keep them to the end. The interest is taxed.']],
          ['Gold from your parents', 'Getting it is tax-free. When you sell, the profit is counted from the price that they paid, and their years count too. For gold bought before April 2001, you can use its value on that date.'],
          ['No old bill?', 'Look for a card payment, an old valuation or a family record. Without any proof of the price, the tax can be on nearly the whole amount.'],
          ['Changing old jewellery for new', 'This counts as a sale of the old piece, so tax can apply even if you received no cash.'],
        ],
        avoid: ['Throwing away the bill.', 'Selling for a large amount of cash.', 'Counting making charges as profit. They are part of your cost.'],
        tools: ['percentage', 'cagr', 'gst'], next: ['how-to-buy-gold', 'gold-loan', 'tax-on-gifts'], src: [['Income Tax Department', 'https://www.incometaxindia.gov.in/']],
      },
      {
        id: 'crypto-tax', t: 'How is crypto taxed in India?', d: 'A high tax on every profit, and no help with losses.', find: 'bitcoin crypto tax 30% 1% tds vda schedule loss set off usdt exchange report airdrop nft',
        short: 'The tax is {{crypto-tax}} on every profit, plus cess. It does not matter how long you kept it or how little you earn. A loss on one coin cannot reduce the tax on another.',
        fig: x.bars([['Profit on coin A', 50000, x.inr(50000)], ['Loss on coin B', -50000, x.inr(-50000)], ['Tax you still pay', 50000 * x.fact('crypto-tax') / 100, x.inr(50000 * x.fact('crypto-tax') / 100)]], `You earned nothing in total, but you still pay tax (before ${x.P.cess}% cess)`),
        body: [
          ['The rules in short', ['You can subtract only the price that you paid, not fees or internet costs.', 'Changing one coin for another also counts as a sale.', 'When you sell, {{crypto-tds}} TDS may be cut. You can use it when you file.', 'You must fill in a special table in your return, in ITR-2 or ITR-3.']],
          ['Can the department find out?', 'Yes. Indian exchanges report sales, and countries have started to share crypto data. Coins on a foreign exchange must be reported too.'],
          ['Taxed does not mean safe', 'Crypto is not controlled like shares or bank deposits. If an exchange closes or is hacked, you may get nothing back. Never use money that you need.'],
        ],
        avoid: ['Thinking that peer-to-peer deals are hidden.', 'Subtracting last year’s loss.', 'Joining a group that promises fixed crypto returns.'],
        tools: ['percentage', 'income-tax'], next: ['investment-scams', 'which-itr-form', 'check-tax-statement'], src: [['Income Tax Department, crypto', 'https://www.incometaxindia.gov.in/']],
      },
      {
        id: 'tax-for-seniors', t: 'What tax help do people over 60 get?', d: 'Higher limits, no advance tax, and when no return is needed.', find: 'senior citizen income tax 75 years no itr 80ttb fd interest pension form 121 super senior exemption 3 lakh 5 lakh',
        short: 'Banks cut TDS later, there is no advance tax without a business, and the old regime has extra deductions. In the new regime, the tax bands are the same as for everyone.',
        fig: x.scale([['Age 60', 'More room', 'No advance tax, higher TDS limit'], ['Age 75', 'Maybe no return', 'If one bank pays pension and interest'], ['Age 80', 'A bigger tax-free part', `${x.words(x.P.old.nil.c)}, in the old regime`]], 'What changes with age'),
        body: [
          ['Extra help in the old regime', ['The first {{senior-free}} is tax-free from age 60, and {{senior-free-old}} from age 80.', 'Up to {{save-interest-old}} of bank and post office interest is deducted.', 'Health insurance or medical costs up to {{health-old}}.']],
          ['Is the new regime still better?', 'Often, yes. Pension also gets the standard deduction, and tax starts much later. Try both in our [[income-tax|income tax calculator]], and choose the right age there.'],
          ['When can a person over 75 skip the return?', 'Only if all income is pension and interest from the same bank, and that bank agrees to cut the right tax after a declaration. Ask the branch first.'],
          ['Stop TDS when no tax is due', 'Give each bank Form 121 at the start of the year. It replaces Form 15H.'],
        ],
        avoid: ['Forgetting Form 121 and waiting a year for a refund.', 'Skipping the return when there is rent or a share sale.', 'Sharing an OTP with someone who offers to “update your pension”.'],
        tools: ['income-tax', 'post-office', 'tds'], next: ['senior-citizen-savings', 'tax-on-fd-interest', 'money-for-parents'], src: [['Income Tax Department, senior citizens', 'https://www.incometax.gov.in/iec/foportal/help/individual/return-applicable-2']],
      },
    ],
  };
};
