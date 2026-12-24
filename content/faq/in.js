module.exports = (x) => {
  const { need, run, m, w, P } = x;
  return {
    brokerage: [
      ['Why do I pay charges when my broker says delivery is free?', 'Free means no brokerage. You still pay STT, stamp duty, exchange charges, a SEBI fee and GST, and a DP charge when you sell.'],
      ['What is a DP charge?', 'A small fixed fee for taking shares out of your demat account when you sell. It is charged once a day for each company, however many shares you sell.'],
      ['Are the charges the same on NSE and BSE?', 'STT, stamp duty and GST are the same. The exchange’s own charge can be different, so the total may differ by a small amount.'],
    ],
    sip: [
      ['How much will a SIP of ₹5,000 become in 10 years?', `About ${m(run('sip', { m: 5000, n: 10, r: 12 }).main)} if it earns 12% a year. You would put in ${m(600000)}. The real return can be higher or lower.`],
      ['Can I stop a SIP at any time?', 'Yes. Stopping the monthly payment is free, and your money stays invested. In an ELSS fund, each payment is locked for 3 years.'],
      ['Can I lose money in a SIP?', 'Yes. A SIP is only a way to pay. If the fund invests in shares, its value can fall, so use it for money you will not need for at least five years.'],
      ['What happens if I miss a payment?', 'The fund charges nothing, but your bank may take a fee for the failed payment. After a few missed months, the SIP can be cancelled.'],
    ],
    'step-up-sip': [
      ['What is a step-up SIP?', 'A SIP where the monthly amount goes up once a year, for example by 10%, when your salary rises.'],
      ['How much more can a step-up SIP give?', `With ₹5,000 a month at 12% for 15 years, a normal SIP could reach ${m(run('step-up-sip', { m: 5000, step: 10, n: 15, r: 12 }).rows['Normal SIP could give you'])}. Raising it by 10% every year could take it to ${m(run('step-up-sip', { m: 5000, step: 10, n: 15, r: 12 }).main)}.`],
      ['Can I change the amount later?', 'Usually yes. Many apps let you stop the yearly increase or start a new SIP with another amount.'],
    ],
    emi: [
      ['How much is the EMI on a ₹30 lakh home loan?', `At 8.5% for 20 years it is about ${m(run('emi', { p: 3000000, r: 8.5, n: 20 }).main)} a month. You would pay ${m(run('emi', { p: 3000000, r: 8.5, n: 20 }).rows['Total interest'])} in interest over the whole loan.`],
      ['How can I lower my EMI?', 'Ask your bank for a lower rate, move the loan to a cheaper bank, or pay a part early. A longer loan also lowers the EMI, but you pay much more interest.'],
      ['Is there a fee for paying a loan early?', 'For a floating-rate home loan to a person, banks may not charge one. A fixed-rate loan can have a fee.'],
      ['What happens if I miss an EMI?', 'The bank adds a late charge, and your credit score can fall. If you know you will miss one, call the bank before the date.'],
    ],
    'bonus-split': [
      ['Does a bonus or split make me richer?', 'No. You get more shares, but each one is worth less. The total value stays about the same on that day.'],
      ['What does a 1:1 bonus mean?', 'You get one free share for every share you own. In India the first number is the free shares, so 2:1 means two free shares for each one.'],
      ['Why does my app show a loss after a bonus?', 'The price is already lower, but the new shares may take a few days to reach your account. It corrects itself when they arrive.'],
    ],
    'dividend-yield': [
      ['What is a good dividend yield?', 'There is no perfect number. A very high yield is often a warning, because the share price may have fallen for a bad reason.'],
      ['How is dividend yield worked out?', `Yearly dividend for one share ÷ share price × 100. A dividend of ${m(10)} on a share of ${m(500)} is 2%.`],
      ['Is a dividend certain every year?', 'No. A company can lower it or stop it at any time.'],
    ],
    'fd-or-fund': [
      ['Is a mutual fund better than an FD?', 'An equity fund can grow more over many years, but it can also fall. An FD is better for money you need soon or cannot risk.'],
      ['Which one is taxed less?', `FD interest is taxed every year at your normal rate. Profit from an equity fund held for more than a year is taxed at ${P.ltcg}%, after the first ${w(P.ltcgExempt)} each year.`],
      ['Is my money safe in a bank FD?', 'Deposits are insured up to ' + w(P.rule.insured) + ' for each person in each bank, with interest included. A mutual fund has no such cover.'],
    ],
    prepay: [
      ['Is it better to lower the EMI or the number of years?', 'Fewer years. If you keep the same EMI, the loan ends earlier and you save much more interest.'],
      ['When is the best time to pay extra?', 'As early as you can. In the first years most of the EMI is interest, so an extra payment then saves the most.'],
      ['Should I use my emergency savings to pay the loan?', 'No. Keep a few months of costs in the bank first. Money paid into a loan is hard to get back.'],
    ],
    'income-tax': [
      [`Do I pay tax on a salary of ${w(P.tax.free + P.tax.std)}?`, `Not in the new regime. Income up to ${w(P.tax.free)} has no tax after the rebate, and a salary also gets a standard deduction of ${m(P.tax.std)}.`],
      ['Can I change my tax regime every year?', 'If you have a salary and no business income, yes. You choose when you file your return on time. With business income, you can go back to the new regime only once.'],
      ['Can I use 80C in the new regime?', 'No. 80C, HRA and most other deductions work only in the old regime. Your employer’s payment into NPS still counts in the new one.'],
    ],
    salary: [
      ['What CTC do I need to get ₹1 lakh in hand?', `About ${w(need('salary', {}, 100000))} a year with the new regime, if basic pay is half of the CTC and the full PF is cut. Your company’s split changes it, so open “What pay do I need?” under the calculator.`],
      ['How much in-hand salary will I get from a ₹12 lakh CTC?', `About ${m(run('salary', { ctc: 1200000 }).main)} a month in the new tax regime, if basic pay is half of the CTC and full PF is taken.`],
      ['Why is in-hand salary lower than CTC?', 'CTC also counts your employer’s PF and gratuity, which do not come to you each month. Then your own PF, income tax and professional tax are taken off.'],
      ['Is a bonus part of my monthly pay?', 'No. A yearly or performance bonus is often inside the CTC, but it is paid once and may not be paid in full. Take it out before you work out your monthly pay.'],
    ],
    epf: [
      ['How much of my salary goes into PF?', `You put in ${P.epf.share}% of your basic pay and your employer puts in the same. Part of the employer’s money goes to your pension (EPS).`],
      ['Can I put more into my PF?', 'Yes. This is called VPF. It earns the same rate, and your employer does not have to match it.'],
      ['Do I pay tax when I take my PF out?', 'Usually not after five years of service in total, counting earlier jobs if you moved the PF. Before that it can be taxed.'],
    ],
    ppf: [
      [`What will ${w(P.ppf.max)} a year in PPF become?`, `At ${P.ppf.rate}% for 15 years, about ${m(run('ppf', { y: P.ppf.max, n: 15 }).main)}. The rate can change every three months.`],
      ['Can I take money out before 15 years?', 'A part, once a year, from the seventh year. You can also take a small loan from it earlier.'],
      ['Can I have two PPF accounts?', 'Not in your own name. You can open one for your child, but the yearly limit counts both together.'],
    ],
    fd: [
      ['How much will ₹1 lakh in an FD become?', `At 7% for 3 years, about ${m(run('fd', { p: 100000, r: 7, n: 36, tax: 0 }).main)} before tax.`],
      ['Is FD interest taxed?', 'Yes, at your normal income tax rate, every year. The bank may also cut TDS, which counts towards your tax.'],
      ['What if I break an FD early?', 'You normally get a lower rate for the time you kept it, and many banks take off a little more as a penalty. Tax-saving FDs are locked for 5 years.'],
    ],
    'capital-gains': [
      ['How much profit from shares is tax-free?', `The first ${w(P.ltcgExempt)} of long-term profit each year, from shares and equity funds you held for more than 12 months. Short-term profit has no such limit.`],
      ['Can a loss lower my tax?', 'Yes. A loss on shares can be taken off your profit. What is left can be used in the next eight years, if you file your return on time.'],
      ['Is intraday profit taxed the same way?', 'No. It counts as business income and is taxed at your normal rate.'],
    ],
    gst: [
      ['How do I take GST out of a price?', `Divide the price by 1.18 for ${P.gst}% GST. For example, ${m(1180)} with GST is ${m(1000)} before it.`],
      ['What are CGST, SGST and IGST?', 'If the seller and buyer are in the same state, GST is split in two: CGST for the centre and SGST for the state. Between two states, the full amount is called IGST.'],
      ['Does everything have GST?', 'No. Many basic things, such as fresh vegetables and milk, have none.'],
    ],
    gratuity: [
      ['After how many years do I get gratuity?', 'Usually five years with the same employer. On a fixed-term contract, one year is enough.'],
      ['How is gratuity worked out?', `Last basic pay × 15 ÷ 26 × years. With ${m(50000)} a month and 10 years, it is about ${m(run('gratuity', { basic: 50000, total: 0, years: 10, months: 0 }).main)}.`],
      ['Is gratuity taxed?', `For most private employees it is tax-free up to ${w(P.gratuity)} in a lifetime, within the formula.`],
    ],
    hra: [
      ['Can I claim HRA in the new tax regime?', 'No. HRA is tax-free only in the old regime.'],
      ['Can I pay rent to my parents and claim HRA?', 'Yes, if you really live in their house and really pay. Make an agreement and pay by bank. Your parents must show the rent in their return.'],
      ['Do I need my landlord’s PAN?', 'Yes, if the rent is more than ' + w(P.rule.rentPan) + ' a year.'],
    ],
    actions: [
      ['What is an ex-date?', 'The first day when a new buyer does not get the dividend or bonus. To get it, buy the share at least one trading day before.'],
      ['Why does the share price fall on the ex-date?', 'The company is paying out that money, so each share is worth a little less. The fall is often close to the dividend, but the market also moves for other reasons.'],
      ['When does the dividend reach my bank?', 'A final dividend must be paid within 30 days of the shareholders’ approval. It goes to the bank account linked to your demat account.'],
      ['Do I pay tax on a dividend?', `Yes, at your normal rate. The company takes ${P.tds.rate}% TDS if it pays you more than ${m(P.tds.above)} in a year.`],
    ],
    results: [
      ['How often do companies announce results?', 'Every three months. They have 45 days after a quarter ends, and 60 days after the end of the financial year.'],
      ['Why can a share fall after good results?', 'People may have expected even better numbers, or the company may have warned about the next months. The price often moved before the day.'],
      ['Should I buy before results?', 'It is a gamble, because nobody knows how the price will react. If you like the company for many years, one quarter matters little.'],
    ],
    insider: [
      ['Is insider trading legal in India?', 'Insiders may buy and sell their company’s shares if they follow SEBI’s rules and report it. Trading on important news that is not public is illegal.'],
      ['Who is a promoter?', 'A person or group that started or controls the company. When they buy more, it can show confidence, but it is not a promise.'],
      ['Should I copy what insiders do?', 'No. They may sell for a house, tax or a wedding. Use it as one small clue and read about the company’s business too.'],
    ],
    watchlist: [
      ['What is the difference between ASM and GSM?', 'ASM is for shares with unusual price or volume moves. GSM is for companies whose price looks too high for their weak finances.'],
      ['Can I still buy a share on the list?', 'Often yes, but you may need to pay the full amount first, and the price may move only a little each day. Selling can become hard in the higher stages.'],
      ['How does a share leave the list?', 'The exchanges look at the lists regularly and move a share down or out when it no longer meets the conditions.'],
    ],
    'self-employed': [
      ['What is presumptive tax for freelancers?', `It is a simple method for small incomes. ${P.presume.pro}% of what you receive counts as profit, and you do not have to keep full accounts. It was called Section 44ADA; the new Income-tax Act has it in Section 58.`],
      ['When does a freelancer pay tax?', 'With the simple method, pay the whole tax by 15 March. If you use your real profit, pay in four parts during the year. Any TDS that clients took counts as already paid.'],
      ['Do freelancers need GST?', 'Usually once you receive more than ' + w(P.rule.gstFrom) + ' in a year for services, or ' + w(P.rule.gstLow) + ' in some states. Work for clients in other countries has its own rules.'],
    ],
    'property-sale': [
      ['How can I save tax when I sell a house?', 'If you owned it for more than 24 months and use the profit to buy or build one home in time, that part is not taxed. You can also put up to ' + w(P.rule.bond) + ' of the profit in special bonds within six months.'],
      ['Can I still use indexation?', 'Yes, if you live in India and bought the property before 23 July 2024. You work out the tax both ways and pay the lower one.'],
      ['Who takes the ' + P.tdsOn.home[1] + '% TDS?', 'The buyer, if the price is ' + w(P.tdsOn.home[2]) + ' or more. It is not an extra tax. You get credit for it in your tax return. If the seller lives outside India, the TDS is much higher.'],
    ],
    'education-loan': [
      ['Does interest run while I study?', 'Yes. It starts when the bank pays the college. If nobody pays it during the course, it is added to the loan.'],
      ['When do the EMIs start?', 'Usually one year after the course ends. Some banks say six months after you get a job. Your loan letter has the exact rule.'],
      ['Can I pay the loan back early?', 'Usually yes, and banks normally ask no fee for a floating rate education loan. Extra payments in the first years save the most.'],
    ],
  };
};
