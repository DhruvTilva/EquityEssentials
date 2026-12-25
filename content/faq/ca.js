module.exports = (x) => {
  const { need, run, m, P, yr } = x, pay = (salary, prov) => run('take-home', { salary, prov, give: 0 }).rows['Take-home pay each year'];
  return {
    mortgage: [
      ['What is the smallest down payment in Canada?', `${P.down.first}% of the first ${m(P.down.low)} and ${P.down.next}% of the rest. From ${m(P.down.high)} it is ${P.down.full}%.`],
      ['When do I need mortgage insurance?', `When you put down less than ${P.down.full}%. The cost is normally added to your loan. It protects the lender, not you.`],
      ['What is the difference between term and amortization?', 'The term is how long your rate and contract last, often five years. Amortization is how long it takes to pay the whole loan, often 25 years.'],
    ],
    'take-home': [
      ['What salary do I need to take home $4,000 a month?', `About ${m(need('take-home', { prov: 'on', give: 0 }, 4000))} a year in Ontario and ${m(need('take-home', { prov: 'ab', give: 0 }, 4000))} in Alberta, with no RRSP payments. Open “What pay do I need?” under the calculator for your province.`],
      ['How much is $65,000 after tax?', `For ${yr}, about ${m(pay(65000, 'on'))} a year in Ontario and ${m(pay(65000, 'ab'))} in Alberta.`],
      ['What is taken off my pay?', 'Federal tax, provincial tax, CPP and EI. In Quebec it is QPP and QPIP, with a lower EI rate.'],
      ['Why does my pay go up late in the year?', 'You have reached the yearly limit for CPP and EI, so they stop until January.'],
    ],
    affordability: [
      ['What is the mortgage stress test?', `The bank checks if you could still pay at a higher rate: your rate plus ${P.stress.add}%, or ${P.stress.floor}%, whichever is higher.`],
      ['Which debts count?', 'Car loans, student loans, credit cards and lines of credit. Every monthly payment lowers what you can borrow.'],
      ['Does a bigger down payment help?', `Yes. You borrow less, and from ${P.down.full}% you do not pay mortgage insurance.`],
    ],
    'land-transfer-tax': [
      ['Do first-time buyers pay land transfer tax?', `Often less. Ontario gives back up to ${m(P.first.on)} and Toronto up to ${m(P.first.toronto)} more. BC also has a saving below a price limit.`],
      ['Which provinces do not have this tax?', 'Alberta and Saskatchewan. They charge only a registration fee, which is much lower.'],
      ['When do I pay it?', 'On the day you get the home. Your lawyer or notary pays it for you, so have the money ready. It normally cannot be added to the mortgage.'],
    ],
    tfsa: [
      ['How much can I put in my TFSA this year?', `The new room for ${yr} is ${m(P.tfsa[yr])}, plus any room you did not use in earlier years. You can see yours in CRA My Account.`],
      ['Do I get the room back when I take money out?', 'Yes, but only on 1 January of the next year. Putting it back sooner can cost you ' + P.rule.over + '% a month.'],
      ['Can I hold shares in a TFSA?', 'Yes. It can hold cash, GICs, funds and shares. A foreign tax on dividends, such as from US shares, can still be taken.'],
    ],
    rrsp: [
      ['What is the RRSP deadline?', '60 days after the end of the year. Money put in by then can lower your tax for the year before.'],
      ['How do I find my RRSP room?', 'It is on your notice of assessment and in CRA My Account.'],
      ['When must I close my RRSP?', 'By the end of the year you turn 71. Most people move it to a RRIF, which then pays you an income.'],
    ],
    fhsa: [
      ['Can I use an FHSA and the RRSP Home Buyers’ Plan together?', 'Yes, for the same home. Money from the FHSA does not have to be paid back.'],
      ['What if I never buy a home?', 'You can move the money to your RRSP or RRIF without tax. An FHSA can stay open for 15 years at most.'],
      ['Can my partner and I each open one?', 'Yes, if each of you meets the rules. Together that is twice the limit.'],
    ],
    'gst-hst': [
      ['What is the difference between GST, HST and PST?', `GST is the ${P.sales.ab}% federal tax. PST is a province’s own tax. HST is both in one, used in Ontario and the Atlantic provinces.`],
      ['Which province has the lowest sales tax?', `Alberta, with only the ${P.sales.ab}% GST. The three territories are the same.`],
      ['What has no GST?', 'Basic groceries, prescription medicine, most rent, and most health and dental care.'],
    ],
    'tfsa-or-rrsp': [
      ['Which one should I fill first?', 'If your income is low now and will rise, often the TFSA. If you earn a lot now, often the RRSP. If your employer adds money, take that first.'],
      ['Can I have both?', 'Yes. The limits are separate.'],
      ['Which one is better for an emergency?', 'The TFSA. You can take money out without tax. Money from an RRSP is taxed, and you lose that room.'],
    ],
    'capital-gains': [
      ['How much of my profit is taxed?', `${P.inclusion}% of it. That part is added to your income and taxed at your normal rate.`],
      ['Do I pay tax when I sell my home?', 'Usually not, if it was your main home for every year you owned it. You must still report the sale. A home sold within a year can be taxed in full.'],
      ['What can I do with a loss?', 'Use it against gains this year, in the last three years, or in any later year.'],
    ],
    'child-benefit': [
      ['Is the Canada Child Benefit taxed?', 'No. You keep all of it.'],
      ['Do I need to send a tax return?', 'Yes, every year, even with no income. Your partner must too. Without it the payments stop.'],
      ['When does the amount change?', 'Every July, using your family income from the year before. It also changes when a child turns 6 or 18.'],
    ],
    'self-employed': [
      ['Do self-employed people pay double CPP?', 'Yes. You pay the part of the worker and the part of the employer. Half of it lowers your taxable income.'],
      ['When do I need a GST/HST number?', 'When your sales are more than ' + m(P.rule.gstFrom) + ' in one quarter or in four quarters in a row. Then you add the tax to your bills and send it to the CRA.'],
      ['When is my tax due?', 'You can file until 15 June, but the money is due on 30 April. After the first year, the CRA may ask you to pay in four parts.'],
    ],
    resp: [
      ['How much should I put in an RESP to get the full grant?', `${m(P.resp.year / (P.resp.share / 100))} a year, which is about ${m(P.resp.year / (P.resp.share / 100) / 12)} a month. The grant is then ${m(P.resp.year)} a year.`],
      ['Can I catch up on missed years?', `Yes, one missed year at a time. If you put in ${m(P.resp.year / (P.resp.share / 100) * 2)} in a year, you can get ${m(P.resp.year * 2)} in grants.`],
      ['What happens if my child does not study?', 'You get back what you put in, free of tax. The grant goes back to the government. The growth can move to your RRSP if you have room, or you pay tax on it plus 20%.'],
    ],
    ei: [
      ['How much does EI pay?', `${P.eiPay.share}% of your average weekly pay, up to a yearly limit. Tax is taken from it.`],
      ['How long can I get EI?', 'From 14 to 45 weeks for job loss, up to 26 weeks for illness. For a new baby, one parent can get 15 weeks and then 35 weeks, or 61 weeks at a lower rate.'],
      ['Can I work while I get EI?', 'Yes. You normally keep 50 cents of EI for each dollar you earn, up to 90% of your old weekly pay. Report it every two weeks.'],
    ],
    rrif: [
      ['When must I open a RRIF?', 'By 31 December of the year you turn 71. The first withdrawal you must make is in the next year.'],
      ['Is tax taken from the minimum?', 'Your bank does not have to take tax from the minimum. It is still income, so you may owe tax in April.'],
      ['Can I take out more than the minimum?', 'Yes, as much as you want. Tax is then taken at once from the part above the minimum, and your OAS may get smaller if your income is high.'],
    ],
  };
};
