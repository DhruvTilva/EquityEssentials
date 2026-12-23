module.exports = (x) => {
  const tax = (income, less = 150000) => x.run('income-tax', { income, less }).rows, sal = x.run('salary', { ctc: 1000000 }), r = x.now('epf', 'rate');
  // The highest salary on which the new regime takes no tax.
  let zero = 700000; while (zero < 5000000 && x.run('income-tax', { income: zero + 5000 }).rows['New regime'] < 1) zero += 5000;
  const inc = 1500000, deep = x.run('income-tax', { income: inc }).rows, g = x.run('gratuity', { basic: 40000, total: 80000, years: 10 });
  const epf = x.run('epf', { pay: 25000, saved: 0, age: 25, rise: 5 });
  return {
    id: 'salary', name: 'Salary, PF and tax', text: 'Your payslip, your provident fund and your tax return.',
    topics: [
      {
        id: 'ctc-and-in-hand', t: 'Why is my in-hand salary lower than my CTC?', d: 'Where the rest of your package goes, line by line.', find: 'payslip salary slip take home deductions cost to company offer letter basic allowance',
        short: 'CTC is everything the company spends on you, including money you do not see each month. PF, gratuity, tax and any bonus are taken out before the salary reaches your bank.',
        fig: x.bars([['CTC', 1000000 / 12, `${x.inr(1000000 / 12)} a month`], ['In your bank', sal.main, `${x.inr(sal.main)} a month`]], `An example with a CTC of ${x.inr(1000000)} a year and no bonus`),
        body: [
          ['Where the money goes', [`<b>Your PF:</b> ${x.inr(sal.rows['Your PF, per year'])} a year in this example. It is still your money.`, `<b>Employer’s PF:</b> another ${x.inr(sal.rows['Employer’s PF, per year'])}. Also yours, but counted inside your CTC.`, `<b>Gratuity:</b> ${x.inr(sal.rows['Gratuity, per year'])}. Usually paid only if you stay long enough.`, `<b>Income tax:</b> ${x.inr(sal.rows['Income tax, per year'])} here. It depends on your income.`, '<b>Professional tax:</b> a small amount in some states.']],
          ['Before you accept an offer', ['Ask for the monthly in-hand amount in writing.', 'Ask how much of the CTC is bonus or variable pay, and how much of it people really got last year.', 'Ask if health insurance and gratuity are counted inside the CTC.', 'Compare two offers by in-hand pay plus PF, not by CTC.']],
          ['Why did my in-hand pay change?', 'Basic pay now has to be a bigger part of the total in many companies, because of the new labour codes. That can put more in your PF and a little less in your bank. Tax also changes when you get a bonus or give your proofs late.'],
        ],
        avoid: ['Planning an EMI from the CTC.', 'Ignoring a payslip because the bank message looks right.', 'Counting next year’s bonus as certain.'],
        tools: ['salary', 'epf', 'gratuity'], next: ['what-is-pf', 'first-salary', 'old-or-new-tax-regime'],
      },
      {
        id: 'what-is-pf', t: 'What is PF, and how do you check your balance?', d: 'How your provident fund grows and where to see it.', find: 'epf provident fund uan balance check missed call passbook umang interest employer share',
        short: `PF, or EPF, is retirement money from your salary. You put in 12% of your basic pay and your employer puts in the same. It earns ${r}% a year, and most of it stays yours when you change jobs.`,
        fig: x.bars([['You put in', epf.rows['You put in'], x.inr(epf.rows['You put in'])], ['Employer puts in', epf.rows['Employer puts in'], x.inr(epf.rows['Employer puts in'])], ['Interest', epf.rows.Interest, x.inr(epf.rows.Interest)]], `From age 25 to 58, starting with a basic pay of ${x.inr(25000)} that rises 5% a year`),
        body: [
          ['How to check your balance', ['Open the EPFO member website or the UMANG app and look at your passbook.', 'Or give a missed call to <b>9966044425</b> from the phone number linked to your UAN.', 'You need your UAN, a 12-digit number. It is on your payslip, or your HR team can tell you.']],
          ['What is the pension part?', 'A part of your employer’s share goes to a separate pension called EPS. That is why the employer’s amount in your passbook looks smaller than yours. After 10 years of service, it can give you a small monthly pension from 58.'],
          ['When you change jobs', 'Give the new employer your old UAN. Do not make a new one. Then check in the passbook that the old money has moved. If it has not, ask for a transfer on the member website.'],
        ],
        avoid: ['Taking the money out at every job change. You lose years of growth, and it can be taxed before 5 years of service.', 'Having two UANs.', 'Not checking that your employer really pays it in every month.'],
        tools: ['epf', 'salary', 'retirement'], next: ['withdraw-pf', 'pf-claim-rejected', 'what-is-nps'], src: [['EPFO', 'https://www.epfo.gov.in/']],
      },
      {
        id: 'withdraw-pf', t: 'How to take money out of your PF', d: 'When you can withdraw, how much, and how to apply online.', find: 'pf withdrawal epf claim online form 31 19 10c 75% unemployment house medical marriage advance',
        short: 'You can apply online on the EPFO member website, without your employer in most cases. After 12 months of service you can take a part, and 25% must normally stay in the account.',
        fig: x.flow([['Check your details', 'Aadhaar, PAN and bank'], ['Log in', 'EPFO member website'], ['Choose the reason', 'Be honest and exact'], ['Track it', 'Claim status page']], 'The four steps'),
        body: [
          ['The rules since July 2026', ['Up to 75% of the balance can be taken as a part withdrawal, after 12 months of service.', 'There are three kinds of reasons: essential needs such as illness, study or marriage; a home; and special circumstances, where you need not explain why.', 'If you lose your job, you can take 75%. The last part normally needs 12 months without work.', 'You can take everything when you retire after 55, and in a few other cases.']],
          ['A change is coming', 'On 19 November 2026, the EPFO board agreed to let people take up to 90% and to shorten the wait after losing a job. It starts only when the government publishes the rule. Check the EPFO website before you apply.'],
          ['Will I pay tax?', 'Usually not after 5 years of continuous service. Years with an earlier employer count if you moved the old PF. Before that, it can be taxed and TDS may be cut.'],
          ['Think before you take it', `PF pays ${r}% without market risk. ${x.inr(100000)} left there for 20 years could become about ${x.inr(x.run('lumpsum', { p: 100000, r, n: 20 }).main)}. Use it for real needs, not for a phone or a holiday.`],
        ],
        avoid: ['Paying an agent. The website is free.', 'Giving anyone your UAN password or OTP.', 'Applying before your name, bank and Aadhaar details match.'],
        tools: ['epf', 'lumpsum', 'emergency'], next: ['pf-claim-rejected', 'what-is-pf', 'emergency-fund'], src: [['EPFO', 'https://www.epfo.gov.in/']],
      },
      {
        id: 'pf-claim-rejected', t: 'PF claim rejected? How to fix it', d: 'The usual reasons, and what to do about each one.', find: 'epf claim rejected name mismatch kyc date of exit father name bank ifsc joint declaration grievance',
        short: 'Most PF claims fail because a small detail does not match, such as your name or bank account. Find the reason on the claim status page, fix it, and apply again.',
        fig: x.flow([['Find the reason', 'Track claim status'], ['Fix the detail', 'Name, bank or dates'], ['Wait for approval', 'It must show as approved'], ['Apply again', 'A rejection is not final']], 'From rejected to paid'),
        body: [
          ['Common reasons and the fix', ['<b>Name or birth date is different:</b> make it the same as on your Aadhaar, using the correction option on the member website.', '<b>Bank details:</b> the account must be yours, open and approved. After a bank merger, check the IFSC code.', '<b>No exit date:</b> your old employer must enter your last working day. You can often add it yourself two months after the last PF payment. Check the date twice, because it is hard to change later.', '<b>Father’s or spouse’s name is missing:</b> add it.', '<b>Wrong reason or form:</b> choose the one that really fits.']],
          ['If your old company does not help', 'Send a short email and keep a copy. If nothing happens, or the company has closed, write to EPFO on its grievance website, EPFiGMS, with your UAN and papers. You can also visit your PF office.'],
          ['Do this today, even if you need no money', 'Log in and check your name, birth date, phone number, bank and nominee. Fixing them now is much easier than during an emergency.'],
        ],
        avoid: ['Sending the same claim again without fixing anything.', 'Paying someone who promises a quick approval.', 'Closing the bank account that is linked to your PF.'],
        tools: ['epf', 'emergency'], next: ['withdraw-pf', 'what-is-pf', 'nominee'], src: [['EPFO', 'https://www.epfo.gov.in/'], ['EPFO complaints (EPFiGMS)', 'https://epfigms.gov.in/']],
      },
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
        id: 'form-16', t: 'What is Form 16 (now Form 130)?', d: 'How to read the tax certificate from your employer.', find: 'form 16 part a part b download form 130 salary certificate tds 26as form 168',
        short: 'It is a certificate from your employer. It shows how much you were paid and how much tax was cut. For salary paid from April 2026, its new name is Form 130.',
        fig: x.flow([['Employer cuts tax', 'Every month'], ['Pays the government', 'Against your PAN'], ['Gives you the form', 'Usually by 15 June'], ['You file a return', 'And get back any extra']], 'Where the form fits'),
        body: [
          ['What to look at', ['Your PAN and name. One wrong letter can cause trouble.', 'Total salary and the deductions your employer counted.', 'Total tax cut. It must be the same as in your tax statement on the income tax website.']],
          ['Old and new names', ['Form 16 is now Form 130.', 'Form 26AS, your yearly tax statement, is now Form 168.', 'The new names are for income from April 2026. For earlier years, you still use the old ones.']],
          ['I changed jobs this year', 'Ask both employers for the form and add both salaries in your return. Each one may have given you the full tax-free amount, so you may have to pay some more tax. Tell the new employer about the old salary early to avoid a surprise.'],
          ['I did not get one', 'Ask HR in writing. If no tax was cut, they may not have to give it. You can still file your return with your payslips and your tax statement.'],
        ],
        avoid: ['Thinking that this form is your tax return. You still have to file.', 'Leaving out interest from your bank because it is not in the form.', 'Sending it to strangers. It shows your PAN and salary.'],
        tools: ['income-tax', 'salary', 'tds'], next: ['file-tax-return', 'tax-notice', 'what-is-tds'], src: [['Income Tax Department', 'https://www.incometax.gov.in/']],
      },
      {
        id: 'file-tax-return', t: 'How to file your income tax return', d: 'The steps for a salaried person, and the dates to remember.', find: 'itr filing online last date itr-1 e-verify refund self file free belated july 31',
        short: 'You can do it yourself, free, on the income tax website. For a simple salary it can take under an hour. The usual last date is 31 July, and you must also verify the return within 30 days.',
        fig: x.flow([['Collect papers', 'Form 16 or 130, bank interest'], ['Check the statement', 'It must match your papers'], ['Fill in and pay', 'Most is already filled in'], ['Verify it', 'With an Aadhaar OTP']], 'Filing in four steps'),
        body: [
          ['Dates to remember', ['<b>31 July:</b> salaried people and most others without a business.', '<b>31 August:</b> small businesses and professionals without an audit.', '<b>31 December:</b> last date for a late return, with a fee.', '<b>31 March:</b> last date to correct a return you have already filed.', 'The government sometimes moves these dates, so check the website.']],
          ['Which form?', 'ITR-1 is for simple cases: salary, up to two houses and interest, with total income up to ₹50 lakh. If you sold shares or funds with a bigger profit, you usually need ITR-2. With a business, freelance work or futures and options, it is ITR-3 or ITR-4. The website helps you choose.'],
          ['Do I have to file?', 'If your income is above the basic limit, yes, even when the final tax is zero. It is also useful if tax was cut and you want it back, or if you want a loan or a visa.'],
          ['Where is my refund?', 'It comes only to a bank account that you have checked (“validated”) on the website. It often takes a few weeks after you verify.'],
        ],
        avoid: ['Forgetting to verify. Without it, the return does not count.', 'Hiding savings interest or share profits. The department already sees them.', 'Claiming false deductions because someone promised a big refund.'],
        tools: ['income-tax', 'capital-gains', 'advance-tax'], next: ['form-16', 'tax-notice', 'old-or-new-tax-regime'], src: [['Income Tax Department, filing', 'https://www.incometax.gov.in/']],
      },
      {
        id: 'tax-notice', t: 'Got an income tax notice? What to do', d: 'What the common messages mean, and how to reply calmly.', find: 'notice 143(1) defective return mismatch ais 26as reply demand fake email',
        short: 'Do not panic. Most messages say that a number in your return does not match the department’s records. Read it on the official website, check your papers and reply before the date.',
        fig: x.flow([['Check it is real', 'Log in to the website'], ['Read the reason', 'And the last date'], ['Compare', 'Your papers and the statement'], ['Reply online', 'Agree, or explain why not']], 'Four calm steps'),
        body: [
          ['Is it real?', 'Do not press links in an email or message. Open incometax.gov.in yourself, log in and look under “pending actions”. Real notices have a document number (DIN) that you can check on the website.'],
          ['Common reasons', ['<b>Income is missing:</b> bank interest, dividends or share sales were not in your return.', '<b>Tax does not match:</b> your employer or bank reported it late or with a wrong PAN.', '<b>Something is wrong in the form:</b> you get time to correct it.', '<b>Only information:</b> a message that your return was accepted, with a refund or nothing to pay.']],
          ['If the department is right', 'Pay the extra tax and interest, or correct your return if there is still time. A quick correction usually costs much less than waiting.'],
          ['If you are right', 'Choose “disagree”, explain in short sentences and attach proof. For a large amount, or if you do not understand it, ask a chartered accountant.'],
        ],
        avoid: ['Ignoring it. Some notices become final if you do not reply.', 'Paying through a link in a message.', 'Replying without keeping a copy.'],
        tools: ['income-tax', 'capital-gains', 'tds'], next: ['file-tax-return', 'form-16', 'digital-arrest'], src: [['Income Tax Department', 'https://www.incometax.gov.in/']],
      },
      {
        id: 'what-is-tds', t: 'What is TDS, and how do you get it back?', d: 'Why tax is cut before you are paid, and when it is returned.', find: 'tax deducted at source refund bank interest form 121 15g 15h freelance rent 10%',
        short: 'TDS is tax that is cut before money reaches you. It is not extra tax. If more was cut than you owe, you get the difference back when you file your return.',
        fig: x.bars([['You earned', 60000, x.inr(60000)], ['TDS cut', -x.run('tds', { on: 'bank', a: 60000 }).main, x.inr(x.run('tds', { on: 'bank', a: 60000 }).main)], ['Paid to you', x.run('tds', { on: 'bank', a: 60000 }).rows['Paid after TDS'], x.inr(x.run('tds', { on: 'bank', a: 60000 }).rows['Paid after TDS'])]], `${x.inr(60000)} of bank interest in a year`),
        body: [
          ['Where you may see it', ['Salary, every month.', `Bank interest above ${x.run('tds', { on: 'bank' }).rows['Limit before TDS starts']}.`, 'Freelance work and professional fees.', 'Dividends, high rent and buying a costly property.']],
          ['How to get it back', ['Check your tax statement on the income tax website. The amount must be there.', 'File your return and include that income.', 'The website works out the refund. It comes to your bank account.']],
          ['How to stop it', 'If your total income is so low that you owe no tax, you can give the bank a declaration each year so that it does not cut TDS. This is Form 121. Since April 2026 it replaces Forms 15G and 15H.'],
        ],
        avoid: ['Thinking that TDS means you need not file a return.', 'Not giving your PAN. The rate can go up to 20%.', 'Giving the no-TDS form when your income is really taxable.'],
        tools: ['tds', 'income-tax', 'fd'], next: ['file-tax-return', 'form-16', 'fixed-deposit'], src: [['Income Tax Department', 'https://www.incometax.gov.in/']],
      },
      {
        id: 'what-is-gratuity', t: 'What is gratuity, and when do you get it?', d: 'The money your employer owes you for years of service.', find: 'gratuity 5 years rule resign one year fixed term contract formula 15/26 eligibility',
        short: 'Gratuity is money your employer pays when you leave after long service, usually 5 years. It is about half a month’s basic pay for each year. On a fixed-term contract, one year is enough.',
        fig: x.bars([5, 10, 20].map((n) => { const v = x.run('gratuity', { basic: 40000, total: 80000, years: n }).main; return [`${n} years`, v, x.inr(v)]; }), `With a last basic pay of ${x.inr(40000)} a month`),
        body: [
          ['How it is worked out', `Last basic pay × 15 ÷ 26 × years of service. With ${x.inr(40000)} and 10 years, that is ${x.inr(g.main)}. More than six extra months count as one more year.`],
          ['Who gets it?', ['Permanent employees after 5 years, if the company has 10 or more people.', 'Fixed-term employees after 1 year, under the new labour codes.', 'The family, if an employee dies or becomes disabled, even before 5 years.']],
          ['If the company does not pay', 'It should normally pay within 30 days. First write to HR. If that does not work, complain to the labour office in your area.'],
        ],
        avoid: ['Resigning a few weeks before you complete five years without checking.', 'Forgetting to fill in the nominee form for gratuity.', 'Counting it as monthly income because it is in your CTC.'],
        tools: ['gratuity', 'leave', 'salary'], next: ['ctc-and-in-hand', 'what-is-pf', 'how-much-to-retire'], src: [['Labour Ministry, labour code FAQs', 'https://labour.gov.in/en/faqs-labour-codes']],
      },
      {
        id: 'transfer-old-pf', t: 'How to join your old PF accounts', d: 'Move PF from an old job and end up with one account.', find: 'pf transfer old company two uan merge one member one epf account job change passbook',
        short: 'Log in to the EPFO member website with your latest UAN and send a transfer request. All your old PF comes together in one place, keeps growing, and counts as one long service.',
        fig: x.flow([['Check the exit date', 'The old employer must enter it'], ['Log in', 'With your latest UAN'], ['Ask for a transfer', '“One member, one EPF account”'], ['Check both passbooks', 'Old one zero, new one higher']], 'Joining two accounts'),
        body: [
          ['Why it matters', ['Your service years are added. This helps with tax when you take money out, and with the pension.', 'You make only one claim later.', 'It is easy to forget an old account after ten years.']],
          ['I have two UANs', 'Use the newest one that is linked to your Aadhaar. Move the money from the old UAN to it. If the website does not let you, write to EPFO on EPFiGMS with both numbers.'],
          ['The request does not move', 'Look at the reason under “Track claim status”. It is mostly a missing exit date or a name that does not match. [[/pf-claim-rejected|See how to fix these]].'],
        ],
        avoid: ['Taking the money out only because you changed jobs.', 'Letting a new employer make a second UAN for you.', 'Forgetting to move the pension service too.'],
        tools: ['epf', 'retirement'], next: ['what-is-pf', 'pf-claim-rejected', 'withdraw-pf'], src: [['EPFO', 'https://www.epfo.gov.in/']],
      },
      {
        id: 'tax-refund-late', t: 'Income tax refund not received? What to check', d: 'Four reasons for the delay, and how to ask for it again.', find: 'itr refund status delay reissue failed bank validate processed not credited',
        short: 'First check that you verified your return. Then check that your bank account is “validated” on the income tax website. These two cause many delays. A refund often comes a few weeks after you verify.',
        fig: x.flow([['Return verified?', 'If not, do it now'], ['Bank validated?', 'Same name as on your PAN'], ['Any old tax due?', 'It can be cut from the refund'], ['Refund failed?', 'Ask for it again']], 'Check in this order'),
        body: [
          ['How to ask for it again', ['Log in to incometax.gov.in.', 'Correct your bank details and wait until the account is validated.', 'Go to Services, then “Refund reissue”.', 'Choose the return and the account, then confirm with an OTP.']],
          ['It says my refund was adjusted', 'You owed tax from an earlier year, and it was cut from this refund. If you do not agree, answer under “Response to outstanding demand”.'],
          ['Still nothing?', 'Look under “pending actions” for a question that you have not answered. If there is none, make a complaint (grievance) on the same website.'],
        ],
        avoid: ['Pressing a “claim your refund” link in an SMS or email.', 'Using a closed or joint account that is not in your name.', 'Filing the same return again to make it faster.'],
        tools: ['income-tax', 'tds'], next: ['file-tax-return', 'tax-notice', 'link-pan-aadhaar'], src: [['Income Tax Department', 'https://www.incometax.gov.in/']],
      },
      {
        id: 'tax-on-gifts', t: 'Do you pay tax on gifts and money from family?', d: 'Who can give you money tax-free, and what to write down.', find: 'gift tax money from parents wife transfer 50000 wedding gift cash 2 lakh relative friend loan',
        short: 'Money from close relatives is tax-free, whatever the amount. From friends and others, it is tax-free only up to ₹50,000 in a year. Above that, the whole amount is taxed.',
        fig: x.vs('No tax', ['From parents, spouse or children', 'From a brother or sister', 'Wedding gifts from anyone', 'Under a will'], 'Tax above ₹50,000 a year', ['From friends', 'From cousins', 'From colleagues', 'From people you do not know well']),
        body: [
          ['The trap: it is all or nothing', `If friends give you ${x.inr(50000)} in a year, you pay no tax. If they give you ${x.inr(51000)}, tax is counted on the full ${x.inr(51000)}, not only on the extra ${x.inr(1000)}.`],
          ['Sending money to your wife or husband', 'The gift itself is tax-free. But if they invest it, the income from it is normally added to <b>your</b> income. Money for running the house is not a problem.'],
          ['Cash', `Do not take ${x.inr(200000)} or more in cash from one person in a day, or for one event. It can bring a penalty as large as the amount. Use a bank transfer.`],
          ['For a big gift', 'Write a simple gift letter with both names, the relation, the date and the amount. Keep the bank statement with it. It helps if the tax department asks later.'],
        ],
        avoid: ['Calling a loan a gift, or a gift a loan.', 'Forgetting that a gift of land, gold or shares also counts.', 'Taking large wedding gifts in cash without a list.'],
        tools: ['income-tax'], next: ['gift-shares', 'tax-notice', 'file-tax-return'], src: [['Income Tax Department, gifts', 'https://www.incometaxindia.gov.in/w/tax-treatment-of-gifts-received-by-an-individual-or-huf']],
      },
      {
        id: 'tax-on-selling-house', t: 'How much tax do you pay when you sell a house?', d: 'The two-year rule, the rate and the legal ways to pay less.', find: 'capital gains property sale flat land 12.5% 20% indexation section 54 54ec bonds sell house tax',
        short: 'You pay tax only on the profit, not on the full price. If you kept the house for more than two years, the rate is normally 12.5%. You can pay less, or nothing, if you buy another home with the profit.',
        fig: x.bars([['Sale price', 8000000, x.inr(8000000)], ['Profit', 3000000, x.inr(3000000)], ['Tax at 12.5%', 375000, x.inr(375000)]], `Bought for ${x.inr(5000000)}, sold for ${x.inr(8000000)} after more than two years. Cess and other costs are extra`),
        body: [
          ['How to count the profit', ['Take the sale price.', 'Subtract the price you paid, with stamp duty and registration.', 'Subtract money spent on real improvements, if you have bills.', 'Subtract the broker’s and lawyer’s fees for the sale.']],
          ['Bought before 23 July 2024?', 'Residents can compare two ways and pay the lower tax: 12.5% on the simple profit, or 20% after raising your old cost for inflation (indexation).'],
          ['Sold within two years?', 'The profit is added to your income and taxed at your normal rate. If you can wait until two years are over, the tax may be much lower.'],
          ['Legal ways to pay less', ['Buy another home one year before or two years after the sale, or build one within three years.', 'Put up to ₹50 lakh of the profit into special government bonds within six months.', 'If you have not bought yet when your return is due, keep the money in a “Capital Gains Account” at a bank.']],
        ],
        avoid: ['Taking part of the price in cash. Both sides can be punished.', 'Spending the profit before you know the tax.', 'Losing the old bills and papers.'],
        tools: ['percentage', 'income-tax', 'inflation'], next: ['file-tax-return', 'tax-on-gifts', 'what-is-tds'], more: 'For a sale this big, an hour with a chartered accountant before you sign usually pays for itself.', src: [['Income Tax Department', 'https://www.incometax.gov.in/']],
      },
    ],
  };
};
