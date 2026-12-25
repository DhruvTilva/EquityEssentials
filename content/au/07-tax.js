module.exports = (x) => {
  const m = x.inr, A = 'https://www.ato.gov.au/', T = A + 'individuals-and-families/', pay = (s, o) => x.run('take-home', { salary: s, inside: 'no', debt: 'no', per: '26', ...o }), H = x.P.help;
  return {
    id: 'tax', name: 'Tax returns', text: 'Do your return yourself, and claim what is yours.',
    topics: [
      {
        id: 'how-tax-works', t: 'How does income tax work?', d: 'Each part of your pay has its own rate.', find: 'income tax brackets rates 2026-27 tax free threshold 18200 medicare levy how much tax will i pay marginal',
        short: `The first {{au-free}} is free of tax. Only the part above each line has the higher rate. On ${m(90000)}, you pay about ${m(pay(90000).rows['Income tax'])} in tax and ${m(pay(90000).rows['Medicare levy'])} for Medicare.`,
        fig: x.bars(x.P.income.map(([top, r], i) => [Number.isFinite(top) && top ? (i ? 'Up to ' + m(top) : 'First ' + m(top)) : 'Above ' + m(x.P.income[i - 1][0]), r, r + '%']), 'Tax on each part of your income, ' + x.P.year),
        body: [
          ['Will a pay rise make me worse off?', 'No. The higher rate is only for the extra dollars. You always keep more.'],
          ['Medicare levy', `It is ${x.P.medicare}% on top for most people. With a low income, you pay less or nothing.`],
        ],
        avoid: ['Turning down work because of “the next bracket”.', 'Thinking that a refund is a gift. It is your own money coming back.'],
        tools: ['take-home'], next: ['do-my-tax-return', 'what-can-i-claim', 'read-my-payslip'], src: [['ATO: Tax rates', A + 'tax-rates-and-codes/tax-rates-australian-residents']],
      },
      {
        id: 'do-my-tax-return', t: 'How do I do my own tax return?', d: 'myTax is free, and most of it is filled in.', find: 'lodge tax return mytax online free step by step when 31 october deadline prefill refund july',
        short: 'Sign in to myGov, open the tax office and choose myTax. Wait until late July, when your pay, interest and dividends are already filled in. Check them, add your claims and send it by 31 October.',
        fig: x.flow([['Late July', 'Numbers are filled in'], ['Check', 'All jobs and banks'], ['Claim', 'What you can prove'], ['Send', 'By 31 October']], 'Once a year'),
        body: [
          ['When does the refund come?', 'Most online returns are done in about two weeks.'],
          ['Free help', '“Tax Help” volunteers can do it with you if you earn about ' + m(70000) + ' or less and your tax is simple. It runs from July to October.'],
          ['Using a tax agent?', 'You often get until the next May, but you must be on their list before 31 October.'],
        ],
        avoid: ['Sending it on 1 July before the numbers are ready.', 'An agent who promises a big refund.'],
        tools: ['take-home'], next: ['what-can-i-claim', 'late-tax-return', 'tax-bill'], src: [['ATO: Lodge online with myTax', T + 'your-tax-return/how-to-lodge-your-tax-return/lodge-your-tax-return-online-with-mytax']],
      },
      {
        id: 'what-can-i-claim', t: 'What can I claim on tax?', d: 'Three rules decide it.', find: 'tax deductions list what can i claim without receipts 300 1000 standard deduction work clothes tools phone car',
        short: 'You paid for it yourself, it is for your work, and you have proof. From the 2026-27 year, you can choose a simple deduction of {{au-simple}} for work costs with no receipts. If your costs are higher, claim the real ones.',
        fig: x.vs('You can often claim', ['Tools and safety gear', 'Driving between two jobs', 'Courses for your current job', 'Gifts to charities'], 'You cannot claim', ['Driving to work and home', 'Normal clothes', 'Lunch', 'Costs your boss paid back']),
        body: [
          ['What is it worth?', 'A claim lowers your income, not your tax. A {{au-simple}} claim gives back about ' + m(320) + ' if you earn ' + m(85000) + '.'],
          ['Keep proof', 'Take a photo of each receipt. The free ATO app has a place for them. Keep them for five years.'],
        ],
        avoid: ['Copying the claims of a friend with another job.', 'Claiming the simple {{au-simple}} in the 2025-26 return. It starts one year later.'],
        tools: ['take-home', 'percentage'], next: ['work-from-home-claim', 'car-claim', 'do-my-tax-return'], src: [['ATO: Deductions you can claim', T + 'income-deductions-offsets-and-records/deductions-you-can-claim']],
      },
      {
        id: 'work-from-home-claim', t: 'What can I claim for working from home?', d: 'An amount for each hour.', find: 'work from home deduction fixed rate cents per hour 70 cents diary hours wfh tax electricity internet',
        short: 'With the easy way, you claim {{au-wfh}} for each hour that you worked at home. It covers power, internet, phone and paper. You need a record of the hours and one bill for each type of cost.',
        fig: x.bars([['1 day a week', 8 * 46 * x.fact('au-wfh') , m(8 * 46 * x.fact('au-wfh'))], ['2 days', 16 * 46 * x.fact('au-wfh'), m(16 * 46 * x.fact('au-wfh'))], ['3 days', 24 * 46 * x.fact('au-wfh'), m(24 * 46 * x.fact('au-wfh'))]], 'Your claim for a year of 46 weeks'),
        body: [
          ['What you can add', 'A desk, chair or computer that you paid for. If it cost more than {{au-tool-limit}}, you claim a part each year.'],
          ['What counts as proof', 'A calendar, a timesheet or a roster. A guess at the end of the year is not enough.'],
          ['Check the rate first', 'This is the rate for 2025-26. The tax office can change it for 2026-27, so look before you send your return.'],
          ['The simple {{au-simple}} may be better', 'From 2026-27, compare it with your real costs, and choose one.'],
        ],
        avoid: ['Claiming rent or home loan interest as an employee.', 'Claiming your phone bill again on top of the hourly rate.'],
        tools: ['take-home'], next: ['what-can-i-claim', 'car-claim', 'side-job-tax'], src: [['ATO: Working from home expenses', T + 'income-deductions-offsets-and-records/deductions-you-can-claim/work-related-deductions/working-from-home-expenses']],
      },
      {
        id: 'car-claim', t: 'Can I claim my car on tax?', d: 'Work trips yes, driving to work no.', find: 'car expenses tax cents per kilometre logbook 5000 km travel between jobs claim petrol',
        short: 'You can claim trips for work, such as between two jobs or to a client. The easy way is {{au-km}} for each kilometre, for up to 5,000 km. You do not need receipts, but you must show how you counted the trips.',
        fig: x.flow([['1,000 km', 'For work'], ['× {{au-km}}', 'The rate for 2026-27'], ['Claim', m(1000 * x.fact('au-km'))], ['Back in cash', 'About ' + m(320 * x.fact('au-km')) + ' at 30% tax plus Medicare']], 'An example'),
        body: [
          ['Do you drive a lot?', 'Keep a logbook for 12 weeks. Then you claim the work part of all real costs. One logbook is good for five years.'],
          ['When does the drive to work count?', 'Rarely. One case is if you must carry heavy tools and there is no safe place for them at work.'],
        ],
        avoid: ['Always claiming exactly 5,000 km. The tax office looks at that.', 'Claiming if your employer paid you for the trips and did not tax it.'],
        tools: ['percentage'], next: ['what-can-i-claim', 'work-from-home-claim', 'side-job-tax'], src: [['ATO: Cents per kilometre method', T + 'income-deductions-offsets-and-records/deductions-you-can-claim/work-related-deductions/cars-transport-and-travel/motor-vehicle-and-car-expenses/expenses-for-a-car-you-own-or-lease/cents-per-kilometre-method']],
      },
      {
        id: 'late-tax-return', t: 'I have not done my tax for years. What now?', d: 'Start with the newest. You may get money back.', find: 'late tax return overdue years behind fine penalty ato not lodged forgot non lodgment',
        short: 'Send them now, all of them. If the tax office owes you a refund, there is usually no fine. If you owe, the fine can be up to {{au-late-tax}} for each late return, but they often lower it when you come first.',
        fig: x.flow([['Sign in', 'See which years are missing'], ['Get numbers', 'They are in myTax'], ['Send', 'One year after the other'], ['Ask', 'Remove the fine, pay in parts']], 'What to do'),
        body: [
          ['No papers left?', 'Your employers and banks sent their numbers to the tax office. You can see most of them in your account.'],
          ['Did you earn under {{au-free}}?', 'If no tax was taken, you may only need to send a “non-lodgment advice”. It takes two minutes.'],
        ],
        avoid: ['Waiting for a letter. It is worse then.', 'Guessing your income.'],
        tools: [], next: ['tax-bill', 'do-my-tax-return', 'free-debt-help'], src: [['ATO: Failure to lodge on time penalty', T + 'paying-the-ato/interest-and-penalties/penalties/failure-to-lodge-on-time-penalty']],
      },
      {
        id: 'tax-bill', t: 'Why do I owe tax, and what if I cannot pay?', d: 'You can set up a plan online.', find: 'tax bill instead of refund why owe ato payment plan cannot pay two jobs medicare levy surcharge interest',
        short: 'Usually too little tax was taken during the year. Common reasons are two jobs, a side job, a study loan or no private hospital cover. Send the return on time, and then set up a payment plan in myGov.',
        fig: x.flow([['Send it', 'Even if you cannot pay'], ['Plan', 'Online for most small debts'], ['Pay fast', 'Interest is high'], ['Fix it', 'Ask payroll to take more']], 'What to do'),
        body: [
          ['Interest', 'The tax office charges a high daily rate, and you can no longer claim that interest on tax. Pay it before cheaper debts.'],
          ['Two jobs?', 'Claim the tax-free threshold only at the job that pays you more.'],
        ],
        avoid: ['Not sending the return because you owe. Then you get a fine too.', 'Paying through a link in a text.'],
        tools: ['take-home', 'budget'], next: ['private-health-worth-it', 'late-tax-return', 'side-job-tax'], src: [['ATO: Payment plans', T + 'paying-the-ato/help-with-paying/payment-plans']],
      },
      {
        id: 'side-job-tax', t: 'Do I pay tax on a side job or online sales?', d: 'A hobby is free of tax. A business is not.', find: 'side hustle tax abn uber airtasker etsy ebay selling hobby or business gst register sole trader',
        short: 'Money from a side job is income, even if it is small. Websites such as Uber and Airbnb send your numbers to the tax office. Put aside about a third of it, and you will have no bad surprise.',
        fig: x.split([['For tax', 30], ['Your own super', 5], ['Yours', 65]], 'A safe way to divide side income'),
        body: [
          ['ABN and GST', 'If you work for yourself, get an ABN. It is free. You must register for GST when you sell for {{au-gst-from}} or more in a year. Drivers who carry passengers must do it from the first dollar.'],
          ['Only a hobby?', 'Selling your old things or a few things that you made is usually not taxed.'],
        ],
        avoid: ['Paying a website to get an ABN.', 'Working on an ABN when you are really an employee. You lose super and leave.'],
        tools: ['self-employed', 'take-home', 'gst'], next: ['tax-bill', 'what-can-i-claim', 'employee-or-contractor'], src: [['ATO: Income you must declare', T + 'income-deductions-offsets-and-records/income-you-must-declare']],
      },
      {
        id: 'study-loan-tax', t: 'When do I pay back my HECS or HELP loan?', d: 'It starts at a certain income.', find: 'hecs help loan repayment threshold 2026-27 how much indexation june 1 voluntary payment 20 percent cut',
        short: `You pay nothing until you earn ${m(H.from)} a year. Above that, you pay ${x.P.helpRate[0]} cents of each extra dollar, up to ${m(H.mid)}, and then more. Your employer takes it from your pay if you told them about the loan.`,
        fig: x.bars([70000, 80000, 90000, 110000].map((s) => { const v = pay(s).main * 26 - pay(s, { debt: 'yes' }).main * 26; return [m(s), v, m(v)]; }), 'What you pay back in a year, by salary'),
        body: [
          ['There is no interest', 'But on 1 June each year, the debt goes up with prices or wages, the lower of the two. In June 2026 it was {{au-loan-grow}}.'],
          ['Should I pay extra?', 'Usually pay cards and car loans first. If you do pay, do it well before 1 June. A lender may look at the loan when you want a home, so ask first.'],
        ],
        avoid: ['Forgetting to tell a new employer. You get a big bill at tax time.', 'Moving overseas without telling the tax office. You still pay.'],
        open: { 'take-home': [{ salary: 90000, debt: 'yes' }, { salary: 90000, debt: 'no' }] }, tools: ['help-debt', 'take-home'], next: ['pay-for-study', 'tax-bill', 'get-ready-home-loan'], src: [['ATO: Study loan rates', A + 'tax-rates-and-codes/study-and-training-support-loans-rates-and-repayment-thresholds']],
      },
      {
        id: 'medicare-surcharge', t: 'What is the Medicare levy surcharge?', d: 'An extra tax if you earn more and have no hospital cover.', find: 'medicare levy surcharge threshold 2026-27 single family avoid hospital cover excess days',
        short: 'If you are single and earn more than {{au-mls-single}}, or a couple with more than {{au-mls-family}}, and have no private hospital cover, you pay {{au-mls-low}} to {{au-mls-high}} extra. Basic cover can cost less than that.',
        fig: x.bars([[m(110000), 1100, m(1100)], [m(130000), 1625, m(1625)], [m(170000), 2550, m(2550)]], 'The extra tax in a year for a single person without cover'),
        body: [
          ['What counts', 'Only hospital cover, not extras for teeth or glasses. The excess must be {{au-excess}} or less for one person.'],
          ['You must have it all year', 'If you join in January, you pay the extra tax for the days before that.'],
        ],
        avoid: ['Mixing it up with the normal {{au.medicare}} Medicare levy.', 'Buying very cheap cover and thinking that it pays for much in a hospital.'],
        tools: ['percentage', 'take-home'], next: ['private-health-worth-it', 'tax-bill', 'how-tax-works'], src: [['ATO: Medicare levy surcharge', T + 'medicare-and-private-health-insurance/medicare-levy-surcharge']],
      },
      {
        id: 'capital-gains-tax', t: 'What tax do I pay when I sell shares or a property?', d: 'The rules change on 1 July 2027.', find: 'capital gains tax cgt discount 50% 12 months new rules 2027 indexation minimum tax main residence exempt crypto sell',
        short: 'You pay tax on the profit, at your normal rate. If you owned it for more than 12 months, only half of the profit counts. Your own home is usually free of tax. New rules start on 1 July 2027.',
        fig: x.flow([['Profit', m(10000)], ['Owned over 12 months', 'Half counts: ' + m(5000)], ['Your rate', '30% plus Medicare'], ['Tax', m(1600)]], 'If you earn ' + m(85000)),
        body: [
          ['What changes in July 2027', 'For gains after that date, the {{au-cgt-half}} discount ends for most things. Your cost goes up with prices instead, and the tax is at least {{au-cgt-least}}. Gains before that date keep the old rule.'],
          ['A loss is worth something', 'Take it off your profits this year, or keep it for later years. It cannot lower the tax on your pay.'],
          ['Crypto', 'It counts too, also when you swap one coin for another.'],
        ],
        avoid: ['Selling after 11 months without looking at the date.', 'Losing the papers that show what you paid.'],
        tools: ['capital-gains'], next: ['dividends-franking', 'property-investing', 'start-investing'], src: [['ATO: Capital gains tax', T + 'investments-and-assets/capital-gains-tax']],
      },
    ],
  };
};
