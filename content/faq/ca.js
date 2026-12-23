module.exports = (x) => {
  const { run, m, P, yr } = x, pay = (salary, prov) => run('take-home', { salary, prov, give: 0 }).rows['Take-home pay each year'];
  return {
    mortgage: [
      ['What is the smallest down payment in Canada?', `5% of the first ${m(P.down.low)} and 10% of the rest. From ${m(P.down.high)} it is 20%.`],
      ['When do I need mortgage insurance?', 'When you put down less than 20%. The cost is normally added to your loan. It protects the lender, not you.'],
      ['What is the difference between term and amortization?', 'The term is how long your rate and contract last, often five years. Amortization is how long it takes to pay the whole loan, often 25 years.'],
    ],
    'take-home': [
      ['How much is $65,000 after tax?', `For ${yr}, about ${m(pay(65000, 'on'))} a year in Ontario and ${m(pay(65000, 'ab'))} in Alberta.`],
      ['What is taken off my pay?', 'Federal tax, provincial tax, CPP and EI. In Quebec it is QPP and QPIP, with a lower EI rate.'],
      ['Why does my pay go up late in the year?', 'You have reached the yearly limit for CPP and EI, so they stop until January.'],
    ],
    affordability: [
      ['What is the mortgage stress test?', `The bank checks if you could still pay at a higher rate: your rate plus ${P.stress.add}%, or ${P.stress.floor}%, whichever is higher.`],
      ['Which debts count?', 'Car loans, student loans, credit cards and lines of credit. Every monthly payment lowers what you can borrow.'],
      ['Does a bigger down payment help?', 'Yes. You borrow less, and from 20% you do not pay mortgage insurance.'],
    ],
    'land-transfer-tax': [
      ['Do first-time buyers pay land transfer tax?', `Often less. Ontario gives back up to ${m(P.first.on)} and Toronto up to ${m(P.first.toronto)} more. BC also has a saving below a price limit.`],
      ['Which provinces do not have this tax?', 'Alberta and Saskatchewan. They charge only a registration fee, which is much lower.'],
      ['When do I pay it?', 'On the day you get the home. Your lawyer or notary pays it for you, so have the money ready. It normally cannot be added to the mortgage.'],
    ],
    tfsa: [
      ['How much can I put in my TFSA this year?', `The new room for ${yr} is ${m(P.tfsa[yr])}, plus any room you did not use in earlier years. You can see yours in CRA My Account.`],
      ['Do I get the room back when I take money out?', 'Yes, but only on 1 January of the next year. Putting it back sooner can cost you 1% a month.'],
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
      ['What is the difference between GST, HST and PST?', 'GST is the 5% federal tax. PST is a province’s own tax. HST is both in one, used in Ontario and the Atlantic provinces.'],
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
  };
};
