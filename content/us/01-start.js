module.exports = (x) => {
  const m = x.inr, grow = (n, r) => x.run('sip', { m: 200, r, n, step: 0 }), late = (n) => x.run('sip', { m: 300, r: 7, n, step: 0 }), rise = (n) => x.run('inflation', { p: 100, inf: 3, n });
  return {
    id: 'start', name: 'Start here', text: 'Everyday money: your paycheck, a budget, savings and bank accounts.',
    topics: [
      {
        id: 'first-paycheck', t: 'First job: what to do with your first paycheck', d: 'A simple order for your money, so nothing important is missed.', find: 'new job salary graduate where to start order money first steps',
        short: 'Pay for your needs, keep a small cushion, take the free money your employer offers for retirement, and then clear costly debt. In that order, small amounts are enough.',
        fig: x.flow([['Cover needs', 'Rent, food, bills'], ['Save $1,000', 'For surprises'], ['Get the 401(k) match', 'Free money, if offered'], ['Clear credit cards', 'The costliest debt first'], ['Build 3 months of savings', 'Then invest more']], 'A good order for each dollar'),
        body: [
          ['Your first week at work', ['Fill in Form W-4, so the right tax is taken out.', 'Set up direct deposit.', 'Ask when health insurance starts, and the last day to choose a plan.', 'Ask whether there is a 401(k) match and when you can join.']],
          ['Make it automatic', 'Have part of your pay go straight to savings on payday. What you never see in checking is much easier to keep.'],
          ['Your pay is smaller than you expected?', 'That is normal. Federal tax, Social Security, Medicare, state tax and insurance come out first. The [[take-home|paycheck calculator]] shows each one.'],
        ],
        avoid: ['Taking on a car payment before you have seen two or three real paychecks.', 'Missing the health plan deadline. You may have to wait until next year.', 'Leaving a 401(k) match unused.'],
        tools: ['take-home', 'budget', '401k'], next: ['make-a-budget', 'emergency-fund', '401k-match'], src: [['Consumer Financial Protection Bureau', 'https://www.consumerfinance.gov/consumer-tools/']],
      },
      {
        id: 'make-a-budget', t: 'How do I make a budget that works?', d: 'Three buckets and ten minutes a month.', find: '50 30 20 rule spending plan where does my money go track expenses budgeting',
        short: 'Split your take-home pay into needs, wants, and savings or debt. A common starting point is 50%, 30% and 20%. If your rent is high, change the numbers, but keep all three.',
        fig: x.split([['Needs', 50], ['Wants', 30], ['Savings and debt', 20]], 'The 50/30/20 starting point'),
        body: [
          ['An example', `Take-home pay of ${m(4000)} a month gives ${m(2000)} for needs, ${m(1200)} for wants and ${m(800)} for savings or extra debt payments.`],
          ['Set it up today', ['Look at last month’s bank and card statements.', 'Mark each line as a need, a want or savings.', 'Find the one or two biggest surprises, and set a limit only for those.', 'Move the savings part on payday.']],
          ['Remember the bills that are not monthly', 'Car repairs, gifts and yearly insurance break most budgets. Add them up for the year, divide by 12, and save that much each month.'],
        ],
        avoid: ['Tracking twenty categories. Most people give up within weeks.', 'Planning with your salary instead of the pay you really receive.', 'Quitting after one bad month.'],
        tools: ['payday', 'budget', 'take-home', 'pay-rate'], next: ['emergency-fund', 'paycheck-to-paycheck', 'pay-off-card-debt'],
      },
      {
        id: 'emergency-fund', t: 'How much should I keep for emergencies?', d: 'Start with $1,000, then build three to six months of bills.', find: 'rainy day fund how much savings 3 6 months cushion',
        short: 'First save about $1,000, which covers many car repairs and medical bills. Then build up to three to six months of the bills you must pay, not of your full salary.',
        fig: x.scale([['First', '$1,000', 'Stops a small surprise from becoming card debt'], ['Next', '1 month', 'Covers a gap between jobs or a late paycheck'], ['Goal', '3 to 6 months', 'Covers losing your job']], 'Build it in steps'),
        body: [
          ['When you need more', 'Aim closer to six months or more if you are self-employed, are the only earner, or have a health condition.'],
          ['Where to keep it', 'In a savings account you can reach within a day or two, separate from checking. An online savings account often pays far more interest than a big branch bank.'],
          ['Used it? Good.', 'That is what it is for. Pause extra investing and fill it again.'],
        ],
        avoid: ['Investing it in shares. They can fall just when you lose your job.', 'Waiting until all debt is gone before you save the first $1,000.', 'Keeping it in the account you spend from.'],
        tools: ['emergency', 'budget', 'goal'], next: ['high-yield-savings', 'pay-debt-or-save', 'lost-your-job'],
      },
      {
        id: 'pay-debt-or-save', t: 'Should I pay off debt or save first?', d: 'Compare the interest you pay with the interest you earn.', find: 'debt vs savings invest or pay off loan priority which first',
        short: 'Keep a small cushion, take any 401(k) match, and then put extra money on debt that costs more than about 8%. With cheap debt, it is fine to pay as normal and invest as well.',
        fig: x.bars([['Credit card', 22, 'about 22%'], ['Personal loan', 12, 'about 12%'], ['Car loan', 7, 'about 7%'], ['Good savings account', 4, 'about 4%']], 'What debt costs, and what savings earn (examples)'),
        body: [
          ['Why the card comes first', 'Paying off a card at 22% saves you 22% a year, with no risk. No savings account or fund can promise that.'],
          ['Why the match still comes first', 'A 50% match turns $100 into $150 at once. That beats even a credit card rate, as long as you can still make every minimum payment.'],
          ['Debt under about 5%', 'Low-rate mortgages and some student loans can be paid on the normal schedule while you build savings and invest.'],
        ],
        avoid: ['Emptying your savings to clear a card, then using the card again for the next surprise.', 'Missing a minimum payment on one debt to pay more on another.'],
        tools: ['net-worth', 'card', 'loan'], next: ['pay-off-card-debt', '401k-match', 'emergency-fund'],
      },
      {
        id: 'how-money-grows', t: 'What is compound interest?', d: 'Why starting early matters more than starting big.', find: 'compounding interest on interest grow start early young invest time',
        short: `You earn on your money, and then you earn on those earnings too. ${m(200)} a month for 30 years at 7% becomes about ${m(grow(30, 7).main)}, although you put in only ${m(72000)}.`,
        fig: x.line(['Invested at 7%', 'What you put in'], [0, 10, 20, 30].map((n) => [n, n ? grow(n, 7).main : 0, 2400 * n]), `${m(200)} a month`),
        body: [
          ['Time beats amount', `${m(200)} a month for 30 years becomes about ${m(grow(30, 7).main)}. ${m(300)} a month for only 20 years, the same ${m(72000)} in total, becomes about ${m(late(20).main)}.`],
          ['It works against you too', 'A credit card also compounds, usually every day. That is why a balance grows so quickly when you pay only the minimum.'],
          ['A quick rule', 'Divide 72 by the yearly rate. At 6%, money doubles in about 12 years. At 24%, a debt doubles in about 3.'],
        ],
        avoid: ['Waiting for a bigger salary before you start.', 'Trusting anyone who promises a fixed high return. The 7% here is only an example, and real years go up and down.'],
        tools: ['lumpsum', 'sip'], next: ['start-investing', 'how-card-interest-works', 'why-prices-rise'],
      },
      {
        id: 'why-prices-rise', t: 'What does inflation do to my money?', d: 'Cash loses buying power every year, even when it looks safe.', find: 'cost of living prices up cpi dollar worth less cash',
        short: `Inflation means the same things cost more each year. At 3% a year, something that costs ${m(100)} today costs about ${m(rise(20).main)} in 20 years. Cash that earns nothing buys less and less.`,
        fig: x.bars([['Today', 100, m(100)], ['In 10 years', rise(10).main, m(rise(10).main)], ['In 20 years', rise(20).main, m(rise(20).main)], ['In 30 years', rise(30).main, m(rise(30).main)]], `The price of a ${m(100)} basket at 3% a year`),
        body: [
          ['What to do about it', ['Keep only a few weeks of spending in checking.', 'Keep emergency money in an account that pays good interest.', 'Invest money that you will not need for five years or more.', 'Ask for a raise that at least matches inflation.']],
          ['Your own inflation', 'The number in the news is an average. If rent, child care or insurance takes most of your pay, your own costs may rise faster.'],
        ],
        avoid: ['Keeping long-term savings in a checking account.', 'Planning for retirement with today’s prices.'],
        tools: ['pay-rise', 'inflation', 'retirement'], next: ['high-yield-savings', 'start-investing', 'how-money-grows'], src: [['Bureau of Labor Statistics', 'https://www.bls.gov/cpi/']],
      },
      {
        id: 'open-bank-account', t: 'How do I open a bank account without fees?', d: 'What to bring, what to compare, and what to do if a bank says no.', find: 'checking account savings best bank no fee chexsystems second chance credit union bank on unbanked',
        short: 'Choose a checking account with no monthly fee and no overdraft fee. Online banks and credit unions often have one. You usually need an ID, your Social Security number or ITIN, and your address.',
        fig: x.vs('Checking', ['For spending and bills', 'Debit card and direct deposit', 'Little or no interest'], 'Savings', ['For money you keep', 'Pays interest', 'Move money over on payday']),
        body: [
          ['Compare these four things', ['Monthly fee, and how to avoid it.', 'Overdraft fee.', 'ATMs near you that cost nothing.', `Insurance: look for “FDIC” at a bank, or “NCUA” at a credit union. It covers up to {{bank-insurance}} for each owner at each bank.`]],
          ['The bank refused you?', 'It may have seen an old unpaid fee in a ChexSystems report. You can ask for that report free. Then try a “second chance” account, or a low-cost account from the Bank On list.'],
          ['Turn off overdraft on your card', 'Banks need your permission to charge overdraft fees on everyday debit card and ATM payments. Say no, and the card is simply declined.'],
        ],
        avoid: ['Using check-cashing shops, which take a part of each paycheck.', 'Opening an account for a bonus without reading the monthly fee.', 'Keeping money in an app that is not insured in your own name.'],
        tools: ['budget'], next: ['high-yield-savings', 'overdraft-fees', 'bank-without-ssn'], src: [['FDIC: Get banked', 'https://www.fdic.gov/getbanked/']],
      },
      {
        id: 'high-yield-savings', t: 'Is a high-yield savings account safe?', d: 'Same insurance, much more interest.', find: 'hysa online savings apy best rate cd money market treasury bills where to keep cash',
        short: 'Yes, if the bank is FDIC insured or the credit union is NCUA insured. Up to {{bank-insurance}} for each owner at each bank is protected. The account works like any other savings account, but pays more.',
        fig: x.bars([['Big branch bank', 40, '0.4% earns $40'], ['High-yield savings', 400, '4% earns $400']], 'Interest in a year on $10,000 (example rates)'),
        body: [
          ['Which one for which money?', ['<b>High-yield savings:</b> emergency money. You can take it out at any time.', '<b>CD:</b> money you will need on a known date. The rate is fixed, but leaving early costs a penalty.', '<b>Treasury bills:</b> loans to the US government for up to a year. The interest is free of state and local income tax.']],
          ['Before you open one', 'Check whether the rate is only for a few months, whether there is a lowest balance, and how long a transfer to your checking takes.'],
          ['Tax', 'Interest counts as income. The bank sends Form 1099-INT, usually when you earn {{us-interest-form}} or more.'],
        ],
        avoid: ['Chasing every tiny rate change. The gap that matters is between almost zero and a fair rate.', 'Believing an app is a bank. Check its bank’s name on the FDIC website.'],
        tools: ['lumpsum', 'inflation'], next: ['emergency-fund', 'cds-and-treasuries', 'open-bank-account'], src: [['FDIC: Check a bank', 'https://banks.data.fdic.gov/bankfind-suite/bankfind']],
      },
      {
        id: 'paycheck-to-paycheck', t: 'How do I stop living paycheck to paycheck?', d: 'Get one week ahead first. Then a month.', find: 'broke no money left end of month struggling bills behind catch up',
        short: 'Start with the biggest bills, not coffee. Cutting housing, car or insurance costs helps every month. Then put the first $500 aside, so one surprise does not go on a card.',
        fig: x.flow([['List every bill', 'With its due date'], ['Move due dates', 'To just after payday'], ['Cut one big cost', 'Car, phone or insurance'], ['Save $500', 'Before anything else']], 'Four steps, in this order'),
        body: [
          ['Quick wins this week', ['Get new car insurance quotes.', 'Cancel anything you have not used for a month.', 'Ask your card, phone and power companies to move the due date.', 'Check whether you can get [[/food-stamps|SNAP]], [[/energy-bill-help|help with energy bills]] or [[/medicaid|Medicaid]].']],
          ['Which bill first if you cannot pay all?', 'Pay for housing, food, power and the car you need for work first. Credit cards come after those. Call each company before the due date, because many have hardship plans.'],
          ['A big refund every year?', 'It means too much tax is taken from each paycheck. Changing your [[/form-w4|Form W-4]] can give you that money every month instead.'],
        ],
        avoid: ['Payday loans and cash advance apps to fill the gap. The fee makes next month harder.', 'Ignoring letters. Help is easier to get before a bill is late.'],
        tools: ['budget', 'card', 'take-home'], next: ['make-a-budget', 'find-help', 'payday-loans'],
      },
      {
        id: 'overdraft-fees', t: 'How do I avoid overdraft and other bank fees?', d: 'Most can be turned off or refunded, if you ask.', find: 'nsf fee 35 dollars bank charge refund monthly maintenance atm fee',
        short: 'Tell your bank to turn off overdraft for debit card payments, set a low-balance alert, and ask for a refund when a fee does happen. Many banks give back the first one.',
        fig: x.bars([['One $5 coffee', 5, '$5'], ['With a $35 overdraft fee', 40, '$40']], 'What a small overdraft can cost (example fee)'),
        body: [
          ['What to say on the phone', '“I have been a customer for two years. Please refund this fee, and turn off overdraft coverage on my debit card.” Be polite. If the answer is no, ask whether another account has no such fee.'],
          ['Checks and automatic payments', 'Turning off card overdraft does not cover these. Keep a small extra amount in checking, or link your savings account.'],
          ['Still paying every month?', 'Move. Many banks and credit unions now charge no monthly or overdraft fee. Change your direct deposit first, wait a month, and then close the old account.'],
        ],
        avoid: ['Leaving an unpaid fee behind when you switch. It can stop you opening another account.', 'Using ATMs outside your bank’s network for small amounts.'],
        tools: ['budget'], next: ['open-bank-account', 'paycheck-to-paycheck', 'complain-about-a-bank'], src: [['CFPB: Bank accounts', 'https://www.consumerfinance.gov/consumer-tools/bank-accounts/']],
      },
    ],
  };
};
