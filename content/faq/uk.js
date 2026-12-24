module.exports = (x) => {
  const { need, run, m, P } = x, top = P.home.first, sal = (s) => run('take-home', { salary: s, pension: 0, loan: '0', scot: 'no', how: 'net', pg: 'no' }).rows['Take-home pay each year'];
  return {
    'take-home': [
      ['What salary do I need to take home £2,500 a month?', `About ${m(need('take-home', { pension: 0, loan: '0', scot: 'no', how: 'net', pg: 'no' }, 2500))} a year in England, Wales and Northern Ireland, with no pension or student loan. For your own case, open “What pay do I need?” under the calculator.`],
      ['How much is £35,000 after tax?', `About ${m(sal(35000))} a year, or ${m(sal(35000) / 12)} a month, in England, Wales and Northern Ireland, before any pension or student loan.`],
      ['How much can I earn before I pay tax?', `${m(P.allowance)} a year for most people. This is your Personal Allowance. It shrinks if you earn over ${m(P.taper)}.`],
      ['Why was too much tax taken from my first pay?', 'You may have an emergency tax code, because HMRC does not know your details yet. It is usually corrected in a later payslip once your code is right.'],
      ['Is tax different in Scotland?', 'Yes. Scotland has its own Income Tax bands. National Insurance is the same everywhere in the UK.'],
    ],
    'stamp-duty': [
      ['Do first-time buyers pay stamp duty?', `In England and Northern Ireland, nothing up to ${m(top[0][0])}, and then ${top[1][1]}% up to ${m(top[1][0])}. If the home costs more than that, you pay the normal rates. Scotland and Wales have their own rules.`],
      ['When do I have to pay it?', 'Within 14 days of completing in England and Northern Ireland, and within 30 days in Scotland and Wales. Your solicitor normally does it for you.'],
      ['Does the buyer or the seller pay?', 'The buyer.'],
    ],
    mortgage: [
      ['What happens when my fixed rate ends?', 'You move to your lender’s standard variable rate, which is usually much higher. Look for a new deal about six months before.'],
      ['Can I pay extra off my mortgage?', 'Most lenders let you overpay up to 10% of the balance a year during a fixed deal. Above that there can be a fee.'],
      ['How much deposit do I need?', 'Often at least 5% of the price. With 10% or more you get better rates.'],
    ],
    affordability: [
      ['How many times my salary can I borrow?', 'About four and a half times your yearly income is common. Some lenders offer more to people with a good income and few debts.'],
      ['Do my debts and bills matter?', 'Yes. Lenders look at loans, cards, childcare and other regular costs, and check if you could still pay when rates rise.'],
      ['Can two people borrow more together?', 'Usually yes, because both incomes count. Both are then responsible for the full loan.'],
    ],
    isa: [
      ['How much can I put in an ISA each year?', `${m(P.isa)} in total, across all your ISAs. The tax year ends on 5 April, and unused allowance is lost.`],
      ['Can I have more than one ISA?', 'Yes. You can pay into several in the same year, within the total limit. You can pay into only one Lifetime ISA a year.'],
      ['Can I take money out of an ISA?', 'Yes, from most ISAs at any time and without tax. Some fixed cash ISAs take a fee, and a Lifetime ISA has its own strict rules.'],
    ],
    'student-loan': [
      ['Does a student loan affect my credit score?', 'No, it is not on your credit report. A mortgage lender still looks at the monthly payment, because it lowers what you can afford.'],
      ['When is a student loan cancelled?', 'After 25 to 40 years, depending on your plan, or if you die or can never work again because of a disability.'],
      ['Should I pay extra?', 'Often not. If the loan would be cancelled before you clear it, extra payments only cost you money.'],
    ],
    'capital-gains': [
      ['How much profit is tax-free?', `${m(P.cgtFree)} each tax year, for all your gains together. You cannot save it for later years.`],
      ['Do I pay this tax inside an ISA or pension?', 'No. Gains inside an ISA or a pension are free of tax and you do not report them.'],
      ['When do I pay?', 'For shares, by 31 January after the tax year ends. For a UK home that is not your main home, you must report and pay within 60 days of completing.'],
    ],
    'savings-tax': [
      ['How much interest can I earn without tax?', `${m(P.work.psa[0])} a year if you pay the basic rate, and ${m(P.work.psa[1])} at the higher rate. People with a low income can have up to ${m(P.work.starter)} more.`],
      ['How do I pay tax on interest?', 'Banks tell HMRC. If you have a job or pension, your tax code is usually changed. If you send a tax return, include it there.'],
      ['Do ISAs and Premium Bonds count?', 'No. Interest in a cash ISA and Premium Bond prizes are free of tax and do not use your allowance.'],
    ],
    pension: [
      ['How does pension tax relief work?', 'For a basic-rate taxpayer, £80 from you becomes £100 in your pension. If you pay higher rates, you can get more back, sometimes only if you claim it.'],
      ['When can I take my pension?', 'A private or workplace pension from age 55, which rises to 57 on 6 April 2028. The State Pension starts later.'],
      ['Should I leave my workplace pension?', 'Usually no. You would lose your employer’s money and the tax relief.'],
    ],
    'child-benefit': [
      [`Should I claim if I earn more than ${m(P.child.to)}?`, 'Usually yes. You can choose no payments, but still get National Insurance credits for your State Pension, and your child gets a National Insurance number at 16.'],
      ['Whose income counts?', 'The higher of the two, if you live with a partner. The two incomes are not added together.'],
      ['How often is it paid?', 'Normally every four weeks. Single parents and people on some benefits can ask for weekly payments.'],
    ],
    'inheritance-tax': [
      ['How much can I leave without tax?', `${m(P.estate.free)}, and up to ${m(P.estate.home)} more if a home goes to your children or grandchildren. A couple can use both of their amounts.`],
      ['Does my husband, wife or civil partner pay?', 'Normally no. What you leave to them is free of this tax, and they can also use the part of your allowance that you did not use.'],
      ['Are gifts taxed?', 'A gift is normally free of tax if you live for seven years after giving it. Small yearly gifts are free at once.'],
    ],
    'premium-bonds': [
      ['Are Premium Bonds safe?', 'Yes. They come from NS&I, which is backed by the Treasury. The risk is that you win little and prices rise.'],
      ['Do I pay tax on prizes?', 'No. All prizes are free of UK tax.'],
      ['How much can I hold?', 'From ' + m(P.rule.bondLeast) + ' to ' + m(P.rule.bondMost) + ' for each person.'],
    ],
    'self-employed': [
      ['How much should I put aside for tax if I am self-employed?', 'It depends on your profit. Many people move 20% to 30% of each payment to a separate account. The tool gives your own number.'],
      ['What is a payment on account?', 'It is tax paid ahead for the next year. If your bill is more than ' + m(P.rule.onAccount) + ', HMRC normally asks for half of it again in January and the other half in July.'],
      ['Do I still pay Class 2 National Insurance?', 'Not if your profit is above the small profits limit. You are treated as if you paid it, so the year still counts for your State Pension. With a lower profit you can choose to pay.'],
    ],
    maternity: [
      ['How long is maternity pay?', '39 weeks. You can be off for up to 52 weeks, but the last 13 have no statutory pay.'],
      ['How much is Statutory Maternity Pay?', `${P.baby.share}% of your average pay for 6 weeks. Then about ${m(P.baby.week)} a week at most, for 33 weeks.`],
      ['Can my partner share the leave?', 'Yes. With Shared Parental Leave you can end your maternity leave early and share what is left. A partner may also get up to two weeks of paternity pay.'],
    ],
    'state-pension': [
      ['How many years do I need for a full State Pension?', `${P.statePension.years} full years for most people. You need at least ${P.statePension.least} to get anything.`],
      ['Is it worth paying for missing years?', 'Often yes. A year usually pays for itself after about three years of pension. But it helps only if you would not reach the full amount anyway.'],
      ['Do I pay tax on the State Pension?', 'It counts as income, but tax is not taken before you get it. If you have other income too, tax is normally taken from your other pension or your pay.'],
    ],
  };
};
