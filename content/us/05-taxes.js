module.exports = (x) => {
  const m = x.inr, y = String(x.fact('return-year')), T = x.P.years[y], one = T.deduction.single, two = T.deduction.joint;
  const tops = T.income.single, rates = x.P.rates, tax = (n) => { let t = 0, from = 0; tops.forEach((to, i) => { const e = to ?? Infinity; if (n > from) t += ((Math.min(n, e) - from) * rates[i]) / 100; from = e; }); return t; };
  const pay = 60000, left = pay - one, se = 2 * (x.P.fica.ss + x.P.fica.medicare);
  return {
    id: 'taxes', name: 'Taxes', text: 'File free, get your refund, and keep more of your pay.',
    topics: [
      {
        id: 'do-i-need-to-file', t: 'Do I have to file a tax return?', d: 'Often yes, and sometimes you should even if you do not have to.', find: 'filing requirement minimum income 1040 student teenager deadline april 15',
        short: `Usually yes, if you are single, under 65 and earned about ${m(one)} or more in {{return-year}}. File even below that if tax was taken from your pay, because it is the only way to get it back.`,
        fig: x.bars([['Single', one, m(one)], ['Head of household', T.deduction.head, m(T.deduction.head)], ['Married, filing together', two, m(two)]], `Income that is free of federal income tax in ${y} (under 65)`),
        body: [
          ['When is it due?', 'Normally April 15. You can get six more months to send the form, but not to pay. Anything you owe is still due in April.'],
          ['You must file with less income if', ['You earned {{us-self-from}} or more from working for yourself.', 'You got help paying for a Marketplace health plan.', 'You owe a special tax, such as on early retirement withdrawals.']],
          ['Missed a year?', 'If a refund is due, you normally have three years to claim it.'],
        ],
        avoid: ['Not filing because you cannot pay. The penalty for not filing is much bigger than the one for not paying.', 'Forgetting your state return.'],
        tools: ['take-home'], next: ['file-taxes-free', 'cannot-pay-taxes', 'standard-deduction'], src: [['IRS: Do I need to file?', 'https://www.irs.gov/help/ita/do-i-need-to-file-a-tax-return']],
      },
      {
        id: 'file-taxes-free', t: 'How can I file my taxes for free?', d: 'Real free choices, and how to avoid being sold an upgrade.', find: 'irs free file vita tce turbotax free direct file ended tax help cheap',
        short: 'Start at IRS.gov/freefile. If your income was {{free-file}} or less, you can use guided software from IRS partners at no cost. In-person help is also free for many people through a program called VITA.',
        fig: x.vs('IRS Free File', ['Do it yourself, online', 'Income {{free-file}} or less', 'Start only from IRS.gov'], 'VITA or TCE', ['A trained volunteer does it with you', 'For lower incomes, and age 60 or over', 'Bring your ID and all forms']),
        body: [
          ['Before you begin', ['W-2 from each job, and any 1099 forms.', 'Social Security numbers for everyone on the return.', 'Last year’s return.', 'Your bank account and routing numbers.']],
          ['IRS Direct File is closed', 'The IRS ended it, so ignore sites that still offer it.'],
          ['State return', 'Some Free File partners include it. Many states also have their own free website.'],
        ],
        avoid: ['Searching for “free tax filing” and pressing an ad. You may be asked to pay at the end.', 'A tax preparer who will not sign the return, or who charges a share of your refund.', 'Sending the same return twice.'],
        tools: ['take-home'], next: ['tax-refund-late', 'w2-or-1099', 'child-tax-credit'], src: [['IRS Free File', 'https://www.irs.gov/filing/irs-free-file-do-your-taxes-for-free'], ['Find free tax help', 'https://www.irs.gov/individuals/free-tax-return-preparation-for-qualifying-taxpayers']],
      },
      {
        id: 'w2-or-1099', t: 'What is the difference between a W-2 and a 1099?', d: 'Employee or contractor: the tax is very different.', find: 'w2 1099 nec contractor employee form missing employer gig worker self employed',
        short: 'A W-2 is for employees, and tax was already taken out. A 1099-NEC is for contractors, and nothing was taken out, so you must save for tax yourself.',
        fig: x.vs('W-2, employee', ['Tax comes out of each paycheck', 'Employer pays half of Social Security and Medicare', 'You may get benefits'], '1099-NEC, contractor', ['No tax is taken out', `You pay both halves, ${x.num(se)}%`, 'You can deduct work costs']),
        body: [
          ['Is $25 an hour the same?', 'No. A contractor pays more tax and has no paid days off or insurance. Many people ask for at least 25% to 30% more as a contractor.'],
          ['The form has not come?', 'Employers must send it by early February. Ask them first. If nothing comes by the end of February, call the IRS at 800-829-1040.'],
          ['Treated like an employee, but paid on a 1099?', 'If they set your hours and how you work, you may really be an employee. You can ask the IRS to decide with Form SS-8.'],
        ],
        avoid: ['Leaving a 1099 off your return. The IRS has a copy.', 'Spending the whole payment. Keep about 25% to 30% for tax.'],
        tools: ['take-home', 'pay-rate'], next: ['side-job-taxes', 'file-taxes-free', 'form-w4'], src: [['IRS: Employee or contractor?', 'https://www.irs.gov/businesses/small-businesses-self-employed/independent-contractor-self-employed-or-employee']],
      },
      {
        id: 'form-w4', t: 'How do I fill in Form W-4?', d: 'Get the right tax taken out, so April brings no surprise.', find: 'w4 withholding new job allowances two jobs married dependents big refund',
        short: 'For one job and no children, sign it and leave steps 2 to 4 empty. If you have two jobs, or you and your spouse both work, do step 2. Add children in step 3.',
        fig: x.flow([['Step 1', 'Name and filing status'], ['Step 2', 'Two jobs, or a working spouse'], ['Step 3', 'Children and dependents'], ['Step 4', 'Other income or extra tax'], ['Step 5', 'Sign it']], 'The five steps'),
        body: [
          ['Why step 2 matters', 'Each job takes tax as if it were your only one. Together they push you into a higher band, and you end up owing money in April.'],
          ['When to send a new one', ['You marry, divorce or have a baby.', 'You start a second job.', 'You owed a lot, or got a very large refund.']],
          ['Not sure?', 'Use the free Tax Withholding Estimator on IRS.gov with your latest pay stub.'],
        ],
        avoid: ['Writing “exempt” because a friend does. It is only for people who owe no tax at all.', 'Claiming the same child on both spouses’ forms.', 'Treating a huge refund as a bonus. It was your own money.'],
        tools: ['take-home'], next: ['smaller-paycheck', 'tax-brackets', 'cannot-pay-taxes'], src: [['IRS: Withholding Estimator', 'https://www.irs.gov/individuals/tax-withholding-estimator']],
      },
      {
        id: 'tax-brackets', t: 'Will a raise push me into a higher tax bracket?', d: 'A raise never makes your take-home pay smaller because of brackets.', find: 'marginal tax rate brackets how income tax works raise higher bracket effective',
        short: 'Only the part above the line is taxed at the higher rate. The rest stays as it was. So a raise still leaves you with more money.',
        fig: x.bars([['On the first part', tops[0], `10% on ${m(tops[0])}`], ['On the rest', left - tops[0], `12% on ${m(left - tops[0])}`]], `${m(pay)} salary, single, after the ${m(one)} standard deduction (${y})`),
        body: [
          ['The sum', `${m(pay)} minus ${m(one)} leaves ${m(left)} that is taxed. The federal income tax is about ${m(tax(left))}, which is ${x.num(Math.round((tax(left) / pay) * 1000) / 10)}% of the salary, even though the top rate is ${x.P.rates[T.income.single.findIndex((to) => left <= to)] ?? x.P.rates.at(-1)}%.`],
          ['What about bonuses?', 'Your employer may take a flat {{us-bonus}} out of a bonus. If that is too much, you get it back when you file.'],
          ['When earning more can cost you', 'Brackets do not do this, but some benefits do. SNAP, Medicaid and help with health insurance can stop at an income line.'],
        ],
        avoid: ['Refusing overtime because of “the next bracket”.', 'Mixing up federal and state tax. Most states have their own.'],
        tools: ['take-home', 'capital-gains'], next: ['form-w4', 'standard-deduction', 'smaller-paycheck'], src: [['IRS: Tax rates', 'https://www.irs.gov/filing/federal-income-tax-rates-and-brackets']],
      },
      {
        id: 'standard-deduction', t: 'Standard deduction or itemize?', d: 'Take the bigger one. For most people, it is the standard.', find: 'itemized deductions schedule a mortgage interest salt charity donations medical write off',
        short: `The standard deduction for {{return-year}} is ${m(one)} if you are single and ${m(two)} for a married couple filing together. Itemize only if your own list adds up to more.`,
        fig: x.bars([['Your list', 13500, '$13,500'], ['Standard deduction, single', one, m(one)]], 'In this example, the standard deduction wins'),
        body: [
          ['What goes on the list', ['Mortgage interest.', 'State and local taxes, up to a limit.', 'Gifts to charity.', 'Medical costs above {{us-medical-floor}} of your income.']],
          ['Extra deductions without itemizing', ['Cash gifts to charity: up to {{charity-one}}, or {{charity-two}} for a couple.', 'Age 65 or over: up to {{senior-extra}} each, if your income is not high.', 'Interest on a loan for a new car built in the US: up to {{car-interest}}.', 'Part of your [[/tips-and-overtime|tips and overtime]].', 'Student loan interest: up to {{us-loan-interest}}.']],
        ],
        avoid: ['Buying something only “for the deduction”. You still spend most of the money.', 'Giving cash without a receipt.'],
        tools: ['take-home', 'mortgage'], next: ['tax-brackets', 'tips-and-overtime', 'file-taxes-free'], src: [['IRS: Credits and deductions', 'https://www.irs.gov/credits-and-deductions-for-individuals']],
      },
      {
        id: 'child-tax-credit', t: 'How much is the Child Tax Credit?', d: 'Who counts, and how much can come back as cash.', find: 'ctc child dependents credit additional refundable kids 17 parents claim',
        short: 'Up to {{child-credit}} for each child under 17 on your {{return-year}} return. If you owe little tax, up to {{child-refund}} of it can come back as a refund.',
        fig: x.bars([['Full credit for one child', x.fact('child-credit'), m(x.fact('child-credit'))], ['Part you can get as a refund', x.fact('child-refund'), m(x.fact('child-refund'))]], `For one child, ${y}`),
        body: [
          ['Your child must', ['Be under 17 at the end of the year.', 'Have a Social Security number that allows work.', 'Have lived with you for more than half the year.', 'Be on your return as a dependent.']],
          ['Older children and parents', 'A child of 17 or more, or a parent you support, may give you a smaller {{us-other-credit}} credit.'],
          ['Separated parents', 'Only one can claim the child in a year. It is normally the one the child lives with for more nights.'],
          ['Paying for child care too?', 'See the [[/child-care-costs|child care credit]]. You can claim both.'],
        ],
        avoid: ['Not filing because you earned little. You could lose the refund part.', 'Both parents claiming the same child.', 'Expecting the money in January. These refunds come from mid-February at the earliest.'],
        tools: ['take-home', 'budget'], next: ['earned-income-credit', 'child-care-costs', 'trump-accounts'], src: [['IRS: Child Tax Credit', 'https://www.irs.gov/credits-deductions/individuals/child-tax-credit']],
      },
      {
        id: 'earned-income-credit', t: 'Can I get the Earned Income Tax Credit?', d: 'Money back for working people. Many never claim it.', find: 'eitc eic low income refund working families credit qualify',
        short: 'If you work and earn a low or middle income, you may get up to {{eitc-max}} back for {{return-year}}, even if you owe no tax. You must file a return to get it.',
        fig: x.bars([['No children', 664, '$664'], ['1 child', 4427, '$4,427'], ['2 children', 7316, '$7,316'], ['3 or more', x.fact('eitc-max'), m(x.fact('eitc-max'))]], 'The most you can get, 2026'),
        body: [
          ['Who can get it', ['You had pay from a job or your own work.', 'Your income is below the limit. For a couple with three children, that is {{eitc-top}}.', 'Everyone on the return has a valid Social Security number.', 'With no children, you must be 25 to 64.']],
          ['Get free help', 'The rules are detailed, so use the IRS EITC Assistant or a free VITA site. Many states add their own credit.'],
        ],
        avoid: ['Paying a “refund advance” fee to get it a week earlier.', 'Letting a preparer invent income or children. You must repay it, and can be banned for years.'],
        tools: ['take-home', 'budget'], next: ['child-tax-credit', 'file-taxes-free', 'find-help'], src: [['IRS: EITC tables', 'https://www.irs.gov/credits-deductions/individuals/earned-income-tax-credit/earned-income-and-earned-income-tax-credit-eitc-tables']],
      },
      {
        id: 'tips-and-overtime', t: 'Are tips and overtime really tax-free now?', d: 'Partly, for federal income tax only, and up to a limit.', find: 'no tax on tips no tax on overtime deduction server waiter bartender 25000 12500',
        short: 'You can deduct up to {{tips-limit}} of tips and up to {{overtime-limit}} of overtime extra pay on your federal return. Social Security, Medicare and often state tax still apply.',
        fig: x.vs('Tips', ['Up to {{tips-limit}} a year', 'Jobs on the IRS list', 'Must be reported'], 'Overtime', ['Up to {{overtime-limit}}, double for a couple', 'Only the extra “half” of time and a half', 'Overtime that federal law requires']),
        body: [
          ['An example', `You earn $20 an hour and $30 for overtime. The extra $10 an hour counts, not the full $30. For 200 hours, that is ${m(2000)} to deduct. In the 12% bracket, you save about ${m(240)}.`],
          ['Who gets less', 'The deduction shrinks when income is above {{us-tips-from}}, or {{us-tips-couple}} for a couple. Married people must file together.'],
          ['Until when?', 'The law covers 2025 to 2028.'],
        ],
        avoid: ['Thinking your paycheck will be tax-free. Most of the saving comes when you file.', 'Not reporting cash tips. Unreported tips cannot be deducted.'],
        tools: ['take-home', 'pay-rate'], next: ['standard-deduction', 'smaller-paycheck', 'tax-brackets'], src: [['IRS: New deductions', 'https://www.irs.gov/newsroom/one-big-beautiful-bill-act-tax-deductions-for-working-americans-and-seniors']],
      },
      {
        id: 'side-job-taxes', t: 'How do taxes work for a side job or gig?', d: 'Uber, DoorDash, freelancing, selling online: what to save and what to deduct.', find: 'gig economy self employment tax quarterly estimated 1099-k schedule c mileage etsy ebay freelance uber doordash',
        short: `You pay income tax plus ${x.num(se)}% self-employment tax on your profit. Put aside about 25% to 30% of each payment. If you will owe {{estimated-min}} or more, pay during the year, not only in April.`,
        fig: x.flow([['Add up income', 'Even without a 1099'], ['Subtract costs', 'Miles, tools, fees'], [`Pay ${x.num(se)}%`, 'Social Security and Medicare'], ['Plus income tax', 'At your normal rate']], 'How your side income is taxed'),
        body: [
          ['Pay four times a year', 'The usual dates are April 15, June 15, September 15 and January 15. Use IRS Direct Pay. With a regular job as well, you can raise the tax on your Form W-4 instead.'],
          ['Costs you can deduct', ['Miles driven for work. Keep a log from the first day.', 'App and platform fees.', 'Part of your phone bill.', 'Supplies and tools.']],
          ['Sold your old sofa online?', 'Selling used things for less than you paid is not income. Selling for profit is.'],
        ],
        avoid: ['Thinking that no form means no tax. All profit counts.', 'Mixing personal and work spending in one account.', 'Counting the drive from home to a regular job.'],
        tools: ['self-employed', 'take-home', 'pay-rate'], next: ['w2-or-1099', 'cannot-pay-taxes', 'form-w4'], src: [['IRS: Gig work', 'https://www.irs.gov/businesses/gig-economy-tax-center'], ['IRS: Estimated tax', 'https://www.irs.gov/businesses/small-businesses-self-employed/estimated-taxes']],
      },
      {
        id: 'tax-refund-late', t: 'Where is my tax refund?', d: 'How long it takes, and what to do when it stops.', find: 'wheres my refund status delayed irs 21 days direct deposit paper check cp53e amended',
        short: 'Check “Where’s My Refund?” on IRS.gov from 24 hours after you e-file. Most refunds come within three weeks. A paper return takes six weeks or more.',
        fig: x.scale([['24 hours', 'You can check', 'After you e-file'], ['3 weeks', 'Most refunds arrive', 'With direct deposit'], ['6 weeks or more', 'Paper returns', 'Or when the IRS has questions']], 'What to expect'),
        body: [
          ['Reasons for a delay', ['You claimed the Earned Income or refundable Child Tax Credit. These wait until mid-February.', 'A number does not match your W-2.', 'The IRS wants to check that it is really you.', 'Your bank details are missing or wrong.']],
          ['No more paper checks for most people', 'The IRS now pays by direct deposit. If it has no bank details, it sends notice CP53E, and you add them in your IRS online account. It never asks for them by text or email.'],
          ['Smaller than you expected?', 'Old tax, child support or other government debts can be taken from it first. You get a letter that explains why.'],
        ],
        avoid: ['Calling before three weeks have passed. They usually cannot tell you more.', 'Sending the return again.', 'Pressing a link in a “refund” text.'],
        tools: [], next: ['irs-letter', 'fake-irs-calls', 'file-taxes-free'], src: [['IRS: Where’s My Refund?', 'https://www.irs.gov/wheres-my-refund']],
      },
      {
        id: 'cannot-pay-taxes', t: 'I owe the IRS and cannot pay. What can I do?', d: 'File on time anyway, then ask for a payment plan online.', find: 'irs payment plan installment agreement owe back taxes penalty offer in compromise debt',
        short: 'File on time and pay what you can. Then ask for a payment plan at IRS.gov. If you owe {{pay-plan}} or less, you can usually set up monthly payments online, without a phone call.',
        fig: x.bars([['Filed on time, paid late', 0.5, '0.5% a month'], ['Did not file', 5, '5% a month']], 'Penalty on what you owe'),
        body: [
          ['Your choices', ['<b>Up to 180 days:</b> a short plan with no setup fee.', '<b>Monthly plan:</b> a small fee, lower with automatic payments.', '<b>Cannot pay at all:</b> ask to pause collection because of hardship.', '<b>Offer in compromise:</b> pay less than you owe. It is approved only when you truly cannot pay more.']],
          ['First time with a penalty?', 'If the last three years were clean, ask for “first-time penalty relief”. A phone call is often enough.'],
          ['Free help', 'Low Income Taxpayer Clinics can speak to the IRS for you.'],
        ],
        avoid: ['Not filing because you cannot pay.', 'Companies on TV that promise to settle for “pennies on the dollar”.', 'Taking money from your 401(k) before you ask for a plan.'],
        tools: ['budget', 'loan'], next: ['irs-letter', 'form-w4', 'side-job-taxes'], src: [['IRS: Payment plans', 'https://www.irs.gov/payments/online-payment-agreement-application']],
      },
      {
        id: 'irs-letter', t: 'I got a letter from the IRS. Is it serious?', d: 'Most are about one small thing. Read it, check it, answer in time.', find: 'irs notice cp2000 cp14 audit letter response mail verify identity 5071c',
        short: 'Most letters are not audits. They say that something does not match, that you owe a little, or that they need to know it is you. Find the notice number at the top, and answer by the date shown.',
        fig: x.flow([['Find the number', 'Such as CP2000 or CP14'], ['Look it up', 'On IRS.gov'], ['Compare', 'With your own return'], ['Agree or disagree', 'In writing, on time']], 'What to do with it'),
        body: [
          ['Common ones', ['<b>CP14:</b> you owe money.', '<b>CP2000:</b> income reported to them is missing from your return. It is a proposal, not a bill.', '<b>5071C:</b> prove your identity before the refund is sent.']],
          ['You do not agree?', 'Send a short letter with copies of your proof. If it goes nowhere, the Taxpayer Advocate Service helps free of charge.'],
          ['Is it real?', 'Log in to your account on IRS.gov. Real notices normally appear there. The IRS usually starts with a letter, not a call or text.'],
        ],
        avoid: ['Paying before you check.', 'Ignoring it. The amount grows and your rights to object run out.', 'Calling a number from a text message.'],
        tools: [], next: ['fake-irs-calls', 'cannot-pay-taxes', 'fix-tax-return'], src: [['IRS: Understand your notice', 'https://www.irs.gov/individuals/understanding-your-irs-notice-or-letter']],
      },
      {
        id: 'fix-tax-return', t: 'I made a mistake on my tax return. Can I fix it?', d: 'Yes, with Form 1040-X, but not every mistake needs one.', find: 'amend 1040x amended return forgot w2 wrong filing status correct error',
        short: 'Yes. Send Form 1040-X, which most tax software can e-file. You normally have three years. Simple adding mistakes need nothing, because the IRS corrects them for you.',
        fig: x.vs('Fix it yourself', ['You forgot a W-2 or 1099', 'Wrong filing status', 'You missed a credit'], 'Leave it', ['A sum was wrong', 'A form was missing, and the IRS will ask']),
        body: [
          ['How to do it', ['Wait until your first return is finished and any refund has come.', 'Change only what was wrong, and say why.', 'Pay any extra tax now to stop interest.', 'Correct your state return as well.']],
          ['How long does it take?', 'Usually 8 to 12 weeks, sometimes 16. Follow it with “Where’s My Amended Return?”.'],
        ],
        avoid: ['Sending a second normal return.', 'Waiting for the IRS to find missing income. Penalties are smaller when you correct it first.'],
        tools: ['take-home'], next: ['irs-letter', 'tax-refund-late', 'file-taxes-free'], src: [['IRS: Amended returns', 'https://www.irs.gov/filing/file-an-amended-return']],
      },
    ],
  };
};
