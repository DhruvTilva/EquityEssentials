module.exports = (x) => {
  const sal = x.run('salary', { ctc: 1000000 }), r = x.now('epf', 'rate');
  const g = x.run('gratuity', { basic: 40000, total: 80000, years: 10 });
  const epf = x.run('epf', { pay: 25000, saved: 0, age: 25, rise: 5 });
  return {
    id: 'salary', name: 'Salary and PF', text: 'Your payslip, your provident fund and what you are owed.',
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
        open: { salary: [{ ctc: 1000000 }] }, tools: ['payslip', 'pay-rise', 'salary', 'epf'], next: ['what-is-pf', 'first-salary', 'old-or-new-tax-regime'],
      },
      {
        id: 'what-is-pf', t: 'What is PF, and how do you check your balance?', d: 'How your provident fund grows and where to see it.', find: 'epf provident fund uan balance check missed call passbook umang interest employer share',
        short: `PF, or EPF, is retirement money from your salary. You put in {{pf-share}} of your basic pay and your employer puts in the same. It earns ${r}% a year, and most of it stays yours when you change jobs.`,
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
        short: 'You can apply online on the EPFO member website, without your employer in most cases. After 12 months of service you can take a part, and {{pf-keep}} must normally stay in the account.',
        fig: x.flow([['Check your details', 'Aadhaar, PAN and bank'], ['Log in', 'EPFO member website'], ['Choose the reason', 'Be honest and exact'], ['Track it', 'Claim status page']], 'The four steps'),
        body: [
          ['The rules since July 2026', ['Up to {{pf-part}} of the balance can be taken as a part withdrawal, after 12 months of service.', 'There are three kinds of reasons: essential needs such as illness, study or marriage; a home; and special circumstances, where you need not explain why.', 'If you lose your job, you can take {{pf-part}}. The last part normally needs 12 months without work.', 'You can take everything when you retire after 55, and in a few other cases.']],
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
    ],
  };
};
