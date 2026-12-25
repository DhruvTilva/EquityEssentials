module.exports = (x) => {
  const m = x.inr, U = x.P, t = (s) => x.run('take-home', { salary: s, pension: 0, loan: 'none', scot: 'no' }), hi = t(60000);
  return {
    id: 'tax', name: 'Tax', text: 'Tax codes, refunds, tax returns and letters from HMRC.',
    topics: [
      {
        id: 'how-income-tax-works', t: 'How does income tax work in the UK?', d: 'You never pay the higher rate on all of your money.', find: 'tax bands 20% 40% personal allowance 12570 higher rate how much tax do i pay explained pay rise',
        short: `The first ${m(U.allowance)} is usually tax-free. You pay ${U.income[0]}% on the next part, up to ${m(U.allowance + U.basic)}, and ${U.income[1]}% only on what is above that. A pay rise never leaves you with less because of the tax bands.`,
        fig: x.scale([[`Up to ${m(U.allowance)}`, '0%', 'Your Personal Allowance'], [`To ${m(U.allowance + U.basic)}`, '{{uk.income.0}}', 'Basic rate'], [`To ${m(U.additional)}`, '{{uk.income.1}}', 'Higher rate'], ['Above', '{{uk.income.2}}', 'Additional rate']], 'England, Wales and Northern Ireland'),
        body: [
          ['An example', `You earn ${m(60000)}. You pay 40% only on ${m(60000 - 50270)}, not on it all. The income tax is about ${m(hi.rows['Income tax, per year'])}, and National Insurance is separate.`],
          ['Scotland', 'Has more bands and its own rates for pay and pensions. Your tax code starts with S.'],
          ['Why does my tax go up each year?', 'The bands are frozen until April 2031. When your pay rises, more of it is taxed.'],
        ],
        avoid: ['Refusing a rise because of “the next tax band”.', 'Forgetting National Insurance and student loans. They come out too.'],
        tools: ['take-home'], next: ['tax-code', 'hundred-thousand-trap', 'national-insurance'], src: [['GOV.UK: Income Tax rates', 'https://www.gov.uk/income-tax-rates']],
      },
      {
        id: 'tax-code', t: 'What does my tax code mean?', d: '1257L is normal. Here are the others.', find: '1257l br 0t m1 w1 emergency tax code k code d0 wrong tax code change hmrc',
        short: `The number is your tax-free pay without its last digit: ${U.allowance / 10} means ${m(U.allowance)}. The letter says why. Check it yourself, because nobody else will.`,
        fig: x.vs('Usually fine', ['1257L: one job, normal allowance', 'S or C first: Scotland or Wales', 'BR on a second job'], 'Look closer', ['M1, W1 or X at the end: emergency code', '0T: no allowance given', 'BR on your only job', 'K: you owe tax on other income']),
        body: [
          ['Is it wrong?', ['Open the HMRC app or “Check your Income Tax” on GOV.UK.', 'Look at the jobs and benefits it lists. Remove an old job.', 'Correct your expected pay.', 'Your employer gets the new code, and any tax you overpaid comes back in your pay.']],
          ['New job and high tax?', 'This is very common. Give your employer the P45, or fill in the starter checklist. It is usually right within a month or two.'],
        ],
        avoid: ['Asking your employer to change it. Only HMRC can.', 'Being happy about a code that is too high. You will have to pay it back.'],
        tools: ['payslip', 'take-home'], next: ['tax-refund', 'payslip', 'how-income-tax-works'], src: [['GOV.UK: Tax codes', 'https://www.gov.uk/tax-codes'], ['GOV.UK: Check your Income Tax', 'https://www.gov.uk/check-income-tax-current-year']],
      },
      {
        id: 'tax-refund', t: 'Has HMRC taken too much tax? How do I get it back?', d: 'Free, online, and usually paid within weeks.', find: 'tax rebate refund p800 claim back overpaid tax work from home uniform expenses mileage four years',
        short: 'If you paid by PAYE, HMRC checks after 5 April and tells you if it owes you money. You can claim online in minutes. You can go back four years.',
        fig: x.flow([['Get the letter', 'P800, usually June to March'], ['Go to GOV.UK', 'Type the address yourself'], ['Claim', 'To your bank account'], ['Wait', 'Often about 5 working days']], 'How it works'),
        body: [
          ['You can also claim for', ['Fees to a professional body for your job.', 'Washing a uniform.', 'Using your own car for work trips, but not to get to work.', 'Tools you must buy.']],
          ['Stopped work in the year?', 'You may have paid too much. Ask with form P50.'],
        ],
        avoid: ['Tax refund companies. Some keep almost half.', 'Any email or text about a refund with a link. HMRC does not do that.'],
        tools: ['take-home'], next: ['tax-code', 'hmrc-scams', 'marriage-allowance'], src: [['GOV.UK: Claim a refund', 'https://www.gov.uk/claim-tax-refund'], ['GOV.UK: Tax relief for your job', 'https://www.gov.uk/tax-relief-for-employees']],
      },
      {
        id: 'marriage-allowance', t: 'What is Marriage Allowance?', d: 'A few minutes, and up to {{uk-marriage-saves}} a year back.', find: 'marriage allowance transfer 1260 252 backdate four years married couple tax low earner',
        short: `If one of you earns less than ${m(U.allowance)} and the other pays basic-rate tax, you can move part of the tax-free amount and save up to {{uk-marriage-saves}} a year. You can go back four years.`,
        fig: x.flow([['Lower earner applies', 'On GOV.UK'], ['{{uk-marriage-moves}} moves', 'To the other partner'], ['Their tax falls', 'By up to {{uk-marriage-saves}}'], ['It continues', 'Until you stop it']], 'How it works'),
        body: [
          ['Who can use it?', 'You are married or in a civil partnership. Living together is not enough. The higher earner must not pay {{uk.income.1}} tax. In Scotland the limit is lower.'],
          ['Past years', 'If you could have had it for four years, that can be about £1,000 in one payment.'],
        ],
        avoid: ['Using a website that takes a fee. It is free on GOV.UK.', 'Letting the higher earner apply. The lower earner must do it.'],
        tools: ['take-home'], next: ['tax-refund', 'how-income-tax-works', 'divorce-money'], src: [['GOV.UK: Marriage Allowance', 'https://www.gov.uk/marriage-allowance']],
      },
      {
        id: 'do-i-need-a-tax-return', t: 'Do I need to send a tax return?', d: 'Most employees do not. Here is who does.', find: 'self assessment who needs to register utr deadline 5 october 31 january side income landlord',
        short: 'You usually need one if you earned more than {{uk-trade}} from your own business, get rent, or have other income that is not taxed. Register by 5 October. Send it and pay by 31 January.',
        fig: x.flow([['5 April', 'The tax year ends'], ['5 October', 'Register, if you are new'], ['31 October', 'Paper returns'], ['31 January', 'Online returns, and pay']], 'Dates each year'),
        body: [
          ['How to do it', ['Register on GOV.UK. Your tax number (UTR) comes by post, so start early.', 'Collect your P60, bank interest, income and costs.', 'Fill it in online. You can save it and come back.', 'Check the bill before you send it.']],
          ['Self-employed or a landlord?', 'If you took more than {{uk-mtd}}, you must now use Making Tax Digital, with software and four updates a year. It goes down to {{uk-mtd-next}} in April 2027 and {{uk-mtd-later}} in April 2028.'],
          ['Not sure?', 'GOV.UK has a short “check if you need to send a tax return” form.'],
        ],
        avoid: ['Waiting until January to get your UTR.', 'Ignoring a letter that tells you to send one, even if you owe nothing. Tell HMRC instead.'],
        tools: ['take-home', 'capital-gains'], next: ['side-income-tax', 'late-tax-return', 'cannot-pay-tax'], src: [['GOV.UK: Self Assessment', 'https://www.gov.uk/self-assessment-tax-returns']],
      },
      {
        id: 'late-tax-return', t: 'I missed the tax return deadline. What will it cost?', d: 'Send it today. Each delay costs more.', find: 'late self assessment penalty 100 fine appeal reasonable excuse 31 january missed',
        short: 'You get a {{uk-late-first}} penalty, even if you owe no tax. After three months, it grows by {{uk-late-day}} a day. Send the return as soon as you can, even if you cannot pay yet.',
        fig: x.bars([['1 day late', x.fact('uk-late-first'), '{{uk-late-first}}'], ['After 3 months, up to', 1000, '£1,000'], ['After 6 months, at least', 1300, '£1,300'], ['After 12 months, at least', 1600, '£1,600']], 'Penalties for sending it late'),
        body: [
          ['Paying late is separate', 'You pay interest from 1 February, and an extra {{uk-late-share}} of the tax after 30 days, and again after 6 and 12 months. People in Making Tax Digital have a different points system.'],
          ['Good reason?', 'Serious illness, a death in the family, a fire, or HMRC’s own system failing can count. Appeal within 30 days.'],
        ],
        avoid: ['Waiting because you cannot pay. The two are different. Send first.', 'Guessing numbers without saying so. You can mark an estimate and correct it within 12 months.'],
        tools: [], next: ['cannot-pay-tax', 'do-i-need-a-tax-return', 'hmrc-letter'], src: [['GOV.UK: Penalties', 'https://www.gov.uk/self-assessment-tax-returns/penalties']],
      },
      {
        id: 'cannot-pay-tax', t: 'I cannot pay my tax bill. What can I do?', d: 'Set up a monthly plan online.', find: 'time to pay hmrc payment plan cannot afford self assessment bill instalments payments on account',
        short: 'Send your return first, and then ask HMRC for a payment plan, called Time to Pay. If you owe £30,000 or less, you can often set it up online yourself.',
        fig: x.flow([['Send the return', 'Even without money'], ['Go online', 'Within 60 days of the deadline'], ['Choose an amount', 'You can really pay'], ['Direct debit', 'Each month, with interest']], 'How to do it'),
        body: [
          ['Why is the bill so big?', 'In your first year, HMRC may ask for the tax plus half of next year’s, called a “payment on account”. If you will earn less this year, you can ask to lower it.'],
          ['Owe more, or late?', 'Call the Payment Support Service on 0300 200 3835 before they call you.'],
        ],
        avoid: ['Paying it with a credit card you cannot clear.', 'Lowering the payment on account too much. You pay interest on the difference.'],
        tools: ['budget'], next: ['late-tax-return', 'free-debt-help', 'do-i-need-a-tax-return'], src: [['GOV.UK: Difficulties paying HMRC', 'https://www.gov.uk/difficulties-paying-hmrc']],
      },
      {
        id: 'side-income-tax', t: 'Do I pay tax on Vinted, eBay or a side job?', d: 'Old clothes, no. A small business, perhaps.', find: 'side hustle tax vinted ebay airbnb etsy trading allowance 1000 hmrc told second job babysitting',
        short: 'Selling your own old things for less than you paid is not taxed. If you buy or make things to sell, or do paid work, the first {{uk-trade}} a year is tax-free. Above that, you must tell HMRC.',
        fig: x.vs('Usually no tax', ['Clothes your child outgrew', 'An old sofa', 'Up to {{uk-trade}} from a side job'], 'Tell HMRC', ['You buy things to sell for more', 'You make and sell cakes or cards', 'Over {{uk-trade}} before costs']),
        body: [
          ['The site told HMRC about me!', 'Sites must report people with 30 or more sales, or about {{uk-site-report}}, in a year. It is only information. It does not mean that you owe tax.'],
          ['A second job with an employer?', 'It is taxed through PAYE, often with code BR.'],
          ['Renting out a room', 'You can get up to {{uk-lodger}} a year tax-free from a lodger in your own home.'],
        ],
        avoid: ['Counting only profit for the {{uk-trade}}. It is the total you took in.', 'Losing receipts. Costs lower your tax when you are above the limit.'],
        tools: ['take-home'], next: ['do-i-need-a-tax-return', 'going-self-employed', 'tax-code'], src: [['GOV.UK: Check if you need to tell HMRC', 'https://www.gov.uk/check-additional-income-tax'], ['GOV.UK: Trading allowance', 'https://www.gov.uk/guidance/tax-free-allowances-on-property-and-trading-income']],
      },
      {
        id: 'going-self-employed', t: 'I am going self-employed. What do I do first?', d: 'Register, keep records and save for tax.', find: 'sole trader register self employed how much to put aside tax expenses national insurance invoice freelancer',
        short: 'Register with HMRC as a sole trader once you take more than {{uk-trade}} in a tax year. Open a separate bank account, and put 25% to 30% of each payment away for tax.',
        fig: x.split([['Yours to use', 72], ['Put away for tax', 28]], 'Each payment that comes in (a safe start)'),
        body: [
          ['The first week', ['Register on GOV.UK.', 'Write down every sale and cost. Take a photo of each receipt.', 'Send clear invoices with a date to pay.', 'Ask whether you need insurance.']],
          ['What you can take off', 'Costs that are only for work: tools, materials, travel to customers, part of your phone and home costs.'],
          ['You lose some things', 'No sick pay, no paid holiday and no employer’s pension. Build a bigger [[/emergency-savings|emergency fund]].'],
        ],
        avoid: ['Spending the tax money.', 'Calling yourself self-employed when one boss decides everything. You may have the rights of a worker.', 'Forgetting to pay into a pension.'],
        tools: ['self-employed', 'take-home', 'budget'], next: ['do-i-need-a-tax-return', 'cannot-pay-tax', 'side-income-tax'], src: [['GOV.UK: Become a sole trader', 'https://www.gov.uk/become-sole-trader']],
      },
      {
        id: 'hundred-thousand-trap', t: 'Why do people say £100,000 is a tax trap?', d: 'For a while, you keep only 38p of each extra pound.', find: '100k tax trap 60% tax personal allowance taper childcare lost pension salary sacrifice bonus',
        short: `Above ${m(U.taper)}, you lose £1 of your tax-free amount for each £2 you earn, until it is gone at ${m(U.additional)}. With National Insurance, you keep about 38p of each extra pound. Parents also lose free childcare hours.`,
        fig: x.bars([[`£50,271 to ${m(U.taper)}`, 58, '58p'], [`${m(U.taper)} to ${m(U.additional)}`, 38, '38p'], [`Above ${m(U.additional)}`, 53, '53p']], 'What you keep of each extra £1 (not Scotland)'),
        body: [
          ['What people do', `They pay the part above ${m(U.taper)} into a pension. A bonus of ${m(10000)} would leave you about ${m(3800)}. In a pension, all ${m(10000)} is saved, and you are back at ${m(U.taper)}.`],
          ['Children under school age', 'If one parent goes one pound over, you lose Tax-Free Childcare and the extra free hours for that time. See [[/childcare-help|help with childcare]].'],
        ],
        avoid: ['Locking money in a pension that you need soon.', 'Forgetting that bonus, rent and interest count too.'],
        tools: ['take-home', 'pension'], next: ['workplace-pension', 'childcare-help', 'how-income-tax-works'], src: [['GOV.UK: Income over £100,000', 'https://www.gov.uk/income-tax-rates/income-over-100000']],
      },
      {
        id: 'hmrc-letter', t: 'I got a letter from HMRC. What should I do?', d: 'Most letters are simple. First check that it is real.', find: 'hmrc letter p800 simple assessment brown envelope owe tax nudge letter checking real or scam',
        short: 'Do not panic, and do not use a link or a number in a message. Sign in to your tax account on GOV.UK. If the letter is real, you will usually find the same thing there.',
        fig: x.scale([['P800', 'Tax was too much or too little', 'Check it, then claim or pay'], ['Simple Assessment', 'A bill without a tax return', 'Pay by the date, or object in 60 days'], ['A “check”', 'HMRC has questions', 'Answer by the date']], 'Common letters'),
        body: [
          ['You owe less than {{uk-paye-debt}} through PAYE?', 'HMRC usually takes it from next year’s pay in 12 parts. If that is too much, ask for longer.'],
          ['You think it is wrong', 'Check each number against your P60. Write or call within the time on the letter, and keep a note of the date and name.'],
          ['Need help and have a low income?', 'TaxAid and Tax Help for Older People are free charities.'],
        ],
        avoid: ['Ignoring it. Costs grow.', 'Paying because a caller says the police are coming. That is a scam.'],
        tools: ['take-home'], next: ['hmrc-scams', 'tax-code', 'cannot-pay-tax'], src: [['GOV.UK: Personal tax account', 'https://www.gov.uk/personal-tax-account'], ['TaxAid', 'https://taxaid.org.uk/']],
      },
    ],
  };
};
