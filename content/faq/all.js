// Common questions that have the same answer in every country. `x` gives the country's own calculators, numbers and money format.
module.exports = (x) => {
  const { run, m, c } = x, K = x.clock, at = (n) => `${Math.floor(n / 60) % 12 || 12}:${String(n % 60).padStart(2, '0')} ${n < 720 ? 'am' : 'pm'}`;
  return {
    average: [
      ['How do I work out the average price of my shares?', `Multiply the quantity by the price for each purchase, add the results, and divide by the number of shares. For example, 10 shares at ${m(100)} and 10 at ${m(80)} give an average of ${m(90)}.`],
      ['Should I buy more when a share falls?', 'Only if you would buy the company today for the first time. A lower average price does not make the company better, and you put more money into one share.'],
      ['Does the average price include charges?', 'Not here. Your broker may add buying charges, so its average can be a little higher.'],
    ],
    'debt-order': [
      ['Is it better to pay the smallest debt or the highest interest first?', 'The highest interest rate first costs you the least money. The smallest debt first gives you a quick success, which helps some people to keep going. Both work if you stick to the plan.'],
      ['Should I save or pay off debt first?', 'Keep a small amount for emergencies first, so that a surprise bill does not go on a card. Then put extra money on any debt with a high interest rate, because few investments earn as much as a card costs.'],
      ['What if I cannot pay even the minimum?', 'Call the lender before you miss a payment and ask for a lower rate, a break or a longer plan. Do not take a new expensive loan to pay the old one.'],
    ],
    'net-worth': [
      ['What is a good net worth for my age?', 'There is no right number, because pay, home prices and family costs differ so much. Compare yourself with last year instead. If the number goes up, you are doing well.'],
      ['Do I count my home?', 'Yes, at the price you could sell it for today, with the loan taken off. But you live in it, so also look at your net worth without the home.'],
      ['Can net worth be negative?', 'Yes. It means that you owe more than you own. It is common after studying or after a big loan, and it improves as you repay.'],
    ],
    'pay-rise': [
      ['How do I work out my increase in percent?', `Take the new pay minus the old pay, divide it by the old pay, and multiply by 100. For example, from ${m(50000)} to ${m(54000)} is 8%.`],
      ['What is a real increase?', 'It is the increase after price rise is taken off. If your pay goes up by the same percent as prices, you can only buy the same things as before.'],
      ['Will I get all of the extra pay?', 'No. Tax and other cuts take a part of it. A higher tax rate applies only to the part of your pay above that limit, so an increase almost never leaves you with less.'],
    ],
    'fund-fees': [
      ['Why does a small fee matter so much?', 'It is taken every year from all of your money, not only from the profit. The money it takes can no longer grow, so the gap gets wider each year.'],
      ['Does a higher fee mean a better fund?', 'No. A high fee is certain, but a better result is not. Compare funds of the same kind, and let the fee help you decide between them.'],
      ['Do I get a bill for the fee?', 'No. It is taken inside the fund, before you see the price, so many people never notice it.'],
    ],
    'life-cover': [
      ['Do I need life insurance if I am single?', 'Often not. It is for people who depend on your pay, such as a partner, children or parents. You may still want enough to clear a loan that someone signed with you.'],
      ['How long should the cover last?', 'Until your children can support themselves and your loans are paid. After that, your savings can do the job.'],
      ['Is ten times my salary enough?', 'It is a quick guess that ignores your loans, your savings and how many years your family needs. Adding up the real needs, as here, gives a better number.'],
    ],
    portfolio: [
      ['Can anyone see the shares I enter?', 'No. Your list is saved only in this browser, on this device. We never receive it. If you clear your browser data, the list is deleted, so keep a copy with the backup button.'],
      ['Are the prices live?', 'No. You type the price that you see in your broker’s app. This keeps the tracker free and private.'],
      ['How is my profit worked out?', 'It is the value today minus what you paid: quantity × (price now − average price). Charges and tax are not taken off.'],
      ['What does “biggest risk” mean?', 'It shows how much of your money is in one company. If one company is a large part of the total, one piece of bad news can hurt you badly.'],
    ],
    holidays: [
      ['What time does the stock market open and close?', `Normal trading runs from ${at(K.open)} to ${at(K.close)}, ${K.name}, from Monday to Friday.`],
      ['Is the stock market open on Saturday and Sunday?', `No. It is normally closed on both days.${c === 'in' ? ' Sometimes there is a special session, such as Muhurat trading at Diwali.' : ''}`],
      ['Can I place an order when the market is closed?', 'Many brokers accept it and send it when the market opens. The price may then be different from the last one you saw, so use a limit order.'],
    ],
    loan: [
      ['What happens if I pay a little extra each month?', `The loan ends sooner and you pay less interest. With ${m(25000)} at 7% for 5 years, ${m(50)} extra a month ends the loan ${run('loan', { p: 25000, r: 7, n: 5, x: 50 }).rows['Loan finishes sooner by']} sooner.`],
      ['Is a longer loan better?', `The monthly payment is lower, but you pay more in total. ${m(25000)} at 7% costs ${m(run('loan', { p: 25000, r: 7, n: 3, x: 0 }).rows['Total interest'])} in interest over 3 years and ${m(run('loan', { p: 25000, r: 7, n: 7, x: 0 }).rows['Total interest'])} over 7 years.`],
      ['Can I pay a loan back early?', 'Usually yes. Some lenders charge a fee for it, so ask before you sign.'],
    ],
    card: [
      ['What happens if I pay only the minimum?', 'Most of the payment goes to interest, so the debt can last for many years. Even a small fixed amount above the minimum helps a lot.'],
      ['Which card should I pay off first?', 'The one with the highest interest rate saves you the most money. Keep paying at least the minimum on the others.'],
      ['How can I stop paying card interest?', 'Pay the full balance by the due date every month. Then new purchases normally cost no interest. Cash withdrawals usually do from the first day.'],
    ],
    lumpsum: [
      ['How long does money take to double?', 'Divide 72 by the yearly rate. At 6% a year it takes about 12 years, and at 8% about 9 years.'],
      ['What is the difference between simple and compound interest?', 'Simple interest is paid only on the money you put in. Compound interest is also paid on the interest you already earned, so it grows faster each year.'],
      ['Does it matter how often interest is added?', `A little. ${m(10000)} at 5% for 10 years becomes ${m(run('lumpsum', { p: 10000, r: 5, n: 10, ...(c === 'in' ? {} : { f: '1' }) }).main)} when interest is added once a year, and slightly more when it is added every month.`],
    ],
    'rent-or-buy': [
      ['Is renting a waste of money?', 'No. An owner also pays money that never comes back: interest, repairs, insurance and taxes. Renting can be cheaper, most of all if you move within a few years.'],
      ['How long should I stay for buying to make sense?', 'Often at least five years, because buying and selling cost a lot. Change the number of years above to see your own case.'],
      ['What costs do buyers forget?', 'Repairs, insurance, yearly taxes or fees, and the cost of selling. A common guess for repairs is about 1% of the home’s price a year.'],
    ],
    budget: [
      ['What is the 50/30/20 rule?', 'Half of your take-home pay goes to needs, 30% to things you enjoy, and 20% to saving or paying off debt. It is only a starting point.'],
      ['What counts as a need?', 'Things you cannot skip: your home, food, power, transport to work, insurance and the minimum payment on debts.'],
      ['What if nothing is left at the end of the month?', 'Start with the biggest bills, not the small treats. Then move a small amount to savings on the day you are paid, before you can spend it.'],
    ],
    'job-offer': [
      ['How do I compare two job offers?', 'Take the pay after tax, add the money the employer puts away for you, and subtract what the job costs you each month. Then divide by the hours you give, travel included. The offer with the bigger salary does not always win.'],
      ['Is a higher salary worth a longer trip to work?', 'Look at the pay for each hour. One more hour of travel each day is about 230 hours a year, or almost six working weeks.'],
      ['What should I ask before I say yes?', 'Ask how the bonus was paid in the last two years, how many paid days off you get, how often pay is reviewed and what happens if you leave early. Get the answers in writing.'],
    ],
    'pay-or-invest': [
      ['Is it better to pay off a loan early or invest?', 'Compare two numbers: the loan rate and the return you expect after tax. Paying off the loan is a sure gain. Investing can give more, but it can also lose money.'],
      ['Can I do both?', 'Yes, and many people do. Half to the loan and half to investments gives you a sure saving and a chance to grow. It also keeps some money within reach.'],
      ['What should come first?', 'First a small emergency fund, then credit cards and other expensive debts, then any money your employer adds for retirement. Only after that does this question matter.'],
    ],
    'goal-date': [
      ['How can I reach my goal faster?', `Adding more each month helps most in the first years. A higher return helps too, but it brings more risk and nobody can promise it. Use the tool to see what ${m(c === 'in' ? 2000 : 50)} more a month changes.`],
      ['Why is the last part so much faster than the first?', 'At the start only your own money does the work. Later the growth of earlier years also grows, so each step takes less time.'],
      ['Which return should I use?', 'Use what your savings account pays for money you need soon. For shares over ten years or more, use a careful number, and look at a lower one too.'],
    ],
    'car-cost': [
      ['What is the biggest cost of a car?', 'For most new cars it is the loss of value, not the fuel. You feel it only on the day you sell. A car that is two or three years old loses less.'],
      ['How can I lower the cost of my car?', 'Keep it for longer, buy a used one, compare insurance every year and pay a bigger part at the start. Each year you keep the car after the loan ends is much cheaper.'],
      ['Is it cheaper to use taxis?', 'It can be if you drive little. The tool shows the distance from which your own car becomes the cheaper choice.'],
    ],
    'lease-or-buy': [
      ['Is it better to lease or buy a car?', 'Buying is usually cheaper if you keep the car for many years after the loan ends. Leasing can be fair if you want a new car every three years and drive a normal distance.'],
      ['Why is the lease payment lower?', 'You pay only for the value the car loses while you use it, plus interest. With a loan you pay for the whole car, but it belongs to you.'],
      ['What costs come at the end of a lease?', 'Extra distance, damage beyond normal use and sometimes a return fee. Take photos before you give the car back.'],
    ],
    emergency: [
      ['How many months should an emergency fund cover?', 'Three months can be enough if two people at home have steady jobs. Six is safer with one income. If your income changes a lot, aim for nine to twelve.'],
      ['Should I invest my emergency fund?', 'No. You may need it on the day when shares are down. Keep it in a savings account that you can reach within a day.'],
      ['What if I can save only a little?', 'Start with one month of costs. Even a small amount keeps a repair or a doctor’s bill off your credit card.'],
    ],
    delay: [
      ['Is it too late to start investing?', 'No. The best day was years ago, but the next best is today. If you have less time, a higher monthly amount can make up for it.'],
      ['Should I wait until prices fall?', 'Nobody knows when that will be. Investing the same amount every month means you buy more when prices are low, without guessing.'],
      ['Should I invest if I have debts?', 'Pay off cards and other expensive loans first. For a cheap loan, you can do both.'],
    ],
    fire: [
      ['How much money do I need to retire early?', 'A common rule is 25 times what you spend in a year, which means you use 4% each year. For a very long retirement, 30 times is safer.'],
      ['What helps more: earning more or spending less?', 'Spending less works twice. You invest more every month, and you also need a smaller amount in the end.'],
      ['Does my home count?', 'Not as money you can live on, unless you sell it or rent it out. But a home without a loan lowers what you spend, so you need less.'],
    ],
  };
};
