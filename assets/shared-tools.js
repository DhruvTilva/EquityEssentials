/* Tools that every country has: home, debts, budget, a pay rise, what you own, fund fees and life cover. The maths is in calc.js. */
(function () {
  const C = window.Calc, EE = window.EE, { CO, F, words, months, add, H } = EE, { money, perc, count, years, pick, plural } = H;
  const c = CO.id, IN = c === 'in', Y = CO.sym, only = (x) => x[c], m = (n) => Y + n.toLocaleString(CO.loc), span = (n) => months(n) || 'less than a month';
  const RATE = only({ in: 8.5, us: 6.5, uk: 4.75, ca: 4.75, au: 6 }), TERM = only({ in: 20, us: 30, uk: 25, ca: 25, au: 30 }), DOWN = only({ in: 'Down payment', us: 'Down payment', uk: 'Deposit', ca: 'Down payment', au: 'Deposit' }), HOME = only({ in: 7500000, us: 400000, uk: 280000, ca: 600000, au: 800000 }), LOAN = IN ? 'Home loan' : 'Mortgage';
  // What owning costs each year, and the cost of buying and selling, as parts of the price.
  const OWN = only({ in: [1, 7, 2], us: [2.5, 3, 7], uk: [1, 2, 2], ca: [2, 2.5, 5], au: [1.2, 5, 2.5] });
  const ICON = {
    card: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 10h18M7 15h4"/>', choose: '<path d="M2 12l5-5 5 5"/><path d="M4 11v8h6v-8"/><circle cx="17" cy="9" r="3"/><path d="M17 12v8M17 17h3"/>', budget: '<circle cx="12" cy="12" r="9"/><path d="M12 3v9l6.500 6.200"/>',
    rise: '<rect x="3" y="11" width="18" height="10" rx="2"/><circle cx="12" cy="16" r="2"/><path d="M12 8V2M9 5l3-3 3 3"/>', worth: '<path d="M12 4v17M7 21h10M4 7h16"/><path d="M4 7l-2 6h5zM20 7l-3 6h5z"/>', order: '<path d="M4 6h9M4 12h6M4 18h3"/><path d="M17 5v14M13.500 15.500L17 19l3.500-3.500"/>',
    fee: '<ellipse cx="10" cy="7" rx="6" ry="3"/><path d="M4 7v8c0 1.700 2.700 3 6 3"/><path d="M16 7v3"/><path d="M14 20l6-6"/><circle cx="14.500" cy="14.500" r="1.300"/><circle cx="19.500" cy="19.500" r="1.300"/>', cover: '<path d="M12 3a9 9 0 0 1 9 9H3a9 9 0 0 1 9-9z"/><path d="M12 12v7a2 2 0 0 0 4 0"/>', move: '<path d="M4 8h14l-4-4M20 16H6l4 4"/>',
  };
  add([
    {
      id: 'rent-or-buy', cat: IN ? 'daily' : 'home', name: 'Rent or buy', d: 'See which one leaves you with more money.', icon: ICON.choose, q: 'Should I rent or buy a home?',
      f: [money('price', 'Price of the home', HOME), money('rent', 'Rent for a similar home, per month', only({ in: 25000, us: 2000, uk: 1300, ca: 2400, au: 2800 })), years('years', 'How long you will stay', 7, { max: 40 }), money('down', `Your ${DOWN.toLowerCase()}`, HOME / 5, { zero: true }), perc('rate', `${LOAN} interest rate`, RATE, { zero: true, max: 30 }), perc('grow', 'Home price growth, per year', IN ? 5 : 3, { neg: true, zero: true, max: 20 }), perc('rentUp', 'Rent rises every year by', IN ? 6 : 3, { zero: true, max: 20 }), perc('earn', 'Return if you invest the money instead', IN ? 9 : 5, { zero: true, max: 20 }), perc('keep', 'Owner’s yearly costs', OWN[0], { zero: true, max: 10, help: 'Repairs, insurance and property tax, as a part of the home’s price.' }), perc('buyCost', 'Cost of buying', OWN[1], { zero: true, max: 15 }), perc('sellCost', 'Cost of selling', OWN[2], { zero: true, max: 15 })],
      run(v) {
        if (v.down > v.price) return { err: `Your ${DOWN.toLowerCase()} cannot be more than the price.` };
        const r = C.rentOrBuy({ ...v, rate: c === 'ca' ? window.World.canadaRate(v.rate) : v.rate, term: TERM }), gap = r.buy - r.rent, buy = gap > 0;
        return {
          main: [Math.abs(gap) < (IN ? 10000 : 500) ? 'Both cost about the same' : `${buy ? 'Buying' : 'Renting'} leaves you ahead by`, Math.abs(gap), 'inr'], rows: [['If you buy, you would have', r.buy, 'inr'], ['If you rent and invest, you would have', r.rent, 'inr'], [IN ? 'Home loan EMI' : 'Monthly mortgage payment', r.pay, 'inr'], ['Buying is better from', r.from ? `year ${r.from}` : `not within ${EE.H.plural(v.years, 'year')}`, 'x']],
          say: buy ? `After ${EE.H.plural(v.years, 'year')}, buying is better with these numbers. If you may move sooner, check a shorter time too.` : `After ${EE.H.plural(v.years, 'year')}, renting is better, but only if you really invest the money you save.`,
          chart: { x: r.points.map((p) => p.year), xl: 'Year', series: [{ n: 'Buy', d: r.points.map((p) => p.buy) }, { n: 'Rent and invest', d: r.points.map((p) => p.rent) }] },
        };
      },
      about: 'Rent is not always wasted money, and a home is not always a good deal. This compares both fairly. It counts the costs of owning, and what your deposit could earn if you invested it.',
      how: `Both people spend the same each month. Whoever pays less for housing invests the difference. The ${LOAN.toLowerCase()} lasts ${TERM} years. At the end the home is sold, the loan is repaid and the cost of selling is taken off.`,
      watch: `Nobody knows how home prices will move, so try 0% growth too. Tax savings and tax on investments are not counted.${IN ? ' Buying costs here are stamp duty and registration, which differ by state.' : ''} Feeling settled also has a value that no calculator can show.`, rel: IN ? ['loan-limit', 'emi', 'lumpsum'] : ['affordability', 'mortgage', 'lumpsum'],
    },
    {
      id: 'card', cat: 'daily', name: 'Credit card payoff', d: 'See when your card is clear and what it costs.', icon: ICON.card, q: 'How long until my credit card is paid off?',
      f: [money('bal', 'You owe now', IN ? 50000 : 3000), perc('rate', 'Card interest rate, per year', only({ in: 42, us: 22, uk: 24, ca: 21, au: 20 }), { zero: true, max: 100, help: `${IN ? 'Cards often charge 3% to 3.75% a month. That is 36% to 45% a year.' : 'Look for “APR” or “interest rate” on your statement.'}` }), money('pay', 'You pay every month', IN ? 3000 : 100), money('more', 'And if you paid this much more', IN ? 2000 : 50, { zero: true })],
      run(v) {
        const a = C.cardPayoff(v.bal, v.rate, v.pay); if (!a) return { err: `This never clears the card. The interest alone is about ${F.inr2((v.bal * v.rate) / 1200)} a month, so you have to pay more than that.` };
        const b = v.more ? C.cardPayoff(v.bal, v.rate, v.pay + v.more) : null, step = Math.ceil(a.months / 60) || 1, pts = a.points.filter((p, i) => i % step === 0 || i === a.points.length - 1);
        return {
          n: a.months, main: ['Your card is clear in', span(a.months), 'x'], rows: [['Number of payments', a.months, 'num'], ['Interest you pay', a.interest, 'inr'], ['Total you pay', a.total, 'inr'], ...(b ? [[`Paying ${F.inr(v.pay + v.more)} a month`, span(b.months), 'x'], ['Interest you save', a.interest - b.interest, 'inr']] : [])],
          say: b ? `Paying ${F.inr(v.more)} more each month clears the card ${span(a.months - b.months)} sooner and saves you ${F.inr(a.interest - b.interest)}.` : `For every ${F.inr(100)} you owe now, you pay back ${F.inr((a.total / v.bal) * 100)}.`,
          chart: { x: pts.map((p) => p.month), xl: 'Month', xf: 'num', series: [{ n: 'You still owe', d: pts.map((p) => p.bal) }] },
        };
      },
      about: 'Card interest is very high, and small payments mostly cover the interest. Enter what you owe and what you pay each month. You see when the debt ends, and how much a little extra helps.',
      how: 'Every month, one-twelfth of the yearly rate is added to what you owe, and then your payment is taken off.', watch: `This works only if you stop using the card for new spending. ${only({ in: 'Paying only the minimum due avoids a late fee, but interest runs on the rest and on new spending. If the bank offers to turn the bill into EMIs at a lower rate, check its fee.', us: 'A balance transfer card can lower the interest for a while, but check its fee.', uk: 'A 0% balance transfer card can help, but check its fee. If debt worries you, StepChange gives free help.', ca: 'If debt worries you, a non-profit credit counsellor can help for free or at low cost.', au: 'If debt worries you, call the free National Debt Helpline on 1800 007 007.' })}`, rel: ['debt-order', 'budget', IN ? 'emi' : 'mortgage'],
    },
    {
      id: 'budget', cat: 'daily', name: 'Budget planner', d: 'See where your money goes and what is left.', icon: ICON.budget, q: 'Where does my money go each month?',
      f: [money('pay', 'Money you get each month, after tax', only({ in: 60000, us: 4500, uk: 2400, ca: 4200, au: 5600 })), money('home', IN ? 'Rent or home loan EMI' : 'Rent or mortgage', only({ in: 18000, us: 1500, uk: 850, ca: 1500, au: 2000 }), { zero: true }), money('bills', IN ? 'Electricity, water, gas, phone and internet' : 'Power, water, phone and internet', only({ in: 5000, us: 350, uk: 280, ca: 300, au: 350 }), { zero: true }), money('food', 'Food at home', only({ in: 9000, us: 500, uk: 300, ca: 500, au: 650 }), { zero: true }), money('move', 'Car, fuel and transport', only({ in: 5000, us: 550, uk: 250, ca: 450, au: 450 }), { zero: true }), money('must', 'Insurance, health, childcare and loans', only({ in: 6000, us: 400, uk: 150, ca: 250, au: 400 }), { zero: true }), money('fun', 'Eating out, shopping and fun', only({ in: 8000, us: 600, uk: 300, ca: 500, au: 700 }), { zero: true })],
      run(v) {
        const needs = v.home + v.bills + v.food + v.move + v.must, left = v.pay - needs - v.fun, part = (n) => F.pct((n / v.pay) * 100);
        return {
          main: [left >= 0 ? 'Left over each month' : 'You spend too much by', Math.abs(left), 'inr'], ...(left < 0 ? { tone: -1 } : {}), rows: [['Left over in a year', left * 12, 'inr']],
          table: { head: ['Part', 'You', 'Share', 'Guide'], rows: [['Needs', F.inr(needs), part(needs), `50% (${F.inr(v.pay * 0.5)})`], ['Fun', F.inr(v.fun), part(v.fun), `30% (${F.inr(v.pay * 0.3)})`], ['Saved', F.inr(left), left < 0 ? '−' + part(-left) : part(left), `20% (${F.inr(v.pay * 0.2)})`]] },
          say: left < 0 ? 'More goes out than comes in. Start with the biggest amount you can change, not the smallest.' : left >= v.pay * 0.2 ? 'You keep 20% or more, which is a strong position. Move it to savings on the day you are paid.' : `To save 20%, you would need ${F.inr(v.pay * 0.2 - left)} more each month.${needs > v.pay * 0.5 ? ` Your needs take ${part(needs)}, so that is the first place to look.` : ''}`,
        };
      },
      about: 'Enter what comes in and what goes out each month. You see what is left, next to the simple 50/30/20 guide: half for needs, 30% for fun and 20% for saving.',
      how: 'Left over = money in − all spending. Needs are your home, bills, food, transport and other costs you cannot skip.', watch: 'The guide is only a starting point. In an expensive city, needs often take more than half. Add yearly costs, such as holidays and repairs, as one-twelfth each month.', rel: ['net-worth', 'card', IN ? 'salary' : 'take-home'],
    },
    {
      id: 'debt-order', cat: 'daily', name: 'Debt payoff planner', d: 'See which debt to pay first, and when you are free.', icon: ICON.order, q: 'I have several debts. Which one should I pay first?',
      f: [{ k: 'debts', l: 'Your loans and cards', cols: [['owe', 'You owe'], ['rate', 'Interest %', { zero: true }], ['pay', 'You pay a month']], d: only({ in: [[90000, 42, 4500], [60000, 14, 3000], [400000, 9.5, 9000]], us: [[8000, 24, 240], [3000, 12, 100], [15000, 7, 300]], uk: [[4000, 24, 120], [2000, 9, 70], [9000, 6, 200]], ca: [[7000, 21, 210], [3000, 11, 100], [18000, 7, 360]], au: [[7000, 20, 210], [3000, 12, 100], [20000, 8, 450]] }) }, money('extra', 'Extra you can pay each month', IN ? 5000 : 200, { zero: true })],
      run(v) {
        const a = C.debtPlan(v.debts, v.extra, 'rate'), b = C.debtPlan(v.debts, v.extra, 'size'); if (!a || !b) return { err: 'These payments never clear the debts, because the interest is bigger. Pay more each month, or ask the lenders for a lower rate.' };
        const none = v.extra ? C.debtPlan(v.debts, 0, 'rate') : null, name = (i) => `${F.inr(v.debts[i].owe)} at ${F.num(v.debts[i].rate)}%`, more = b.interest - a.interest, k = Math.ceil(a.months / 60) || 1, pts = a.points.filter((p, i) => i % k === 0 || i === a.months), top = [...v.debts].map((d, i) => ({ ...d, i })).sort((x, y) => y.rate - x.rate || x.owe - y.owe)[0];
        return {
          n: a.months, main: ['You are free of debt in', span(a.months), 'x'], rows: [['Interest, highest rate first', a.interest, 'inr'], ['Interest, smallest debt first', b.interest, 'inr'], ...(none ? [['Your extra money saves', none.interest - a.interest, 'inr'], ['And you finish sooner by', none.months > a.months ? span(none.months - a.months) : 'less than a month', 'x']] : []), ['You pay each month in total', a.total, 'inr']],
          table: { head: ['Debt', 'Paid off after'], rows: a.ends.map((e) => [name(e.i), span(e.month)]) },
          say: v.debts.length < 2 ? 'Add your other loans and cards to see which one to clear first.' : `Put every extra ${only({ in: 'rupee', us: 'dollar', uk: 'pound', ca: 'dollar', au: 'dollar' })} on the debt of ${name(top.i)} first. ${more >= 1 ? `That costs ${F.inr(more)} less than starting with the smallest debt.` : 'Starting with the smallest debt costs about the same here, so choose the one you like.'}`,
          chart: { x: pts.map((p) => p.month), xl: 'Month', xf: 'num', series: [{ n: 'You still owe', d: pts.map((p) => p.left) }] },
        };
      },
      about: 'If you have more than one debt, the order matters. Paying the highest interest rate first costs the least (the “avalanche”). Paying the smallest debt first gives you a quick win (the “snowball”). This shows both.',
      how: 'You pay the usual amount on every debt. The extra money goes to one debt at a time. When it is gone, its payment moves to the next one, so the total you pay each month stays the same.', watch: 'Keep paying at least the minimum on every debt. The plan works only if you do not borrow more. Check if a loan has a charge for paying it early.', rel: ['card', 'budget', IN ? 'prepay' : 'loan'],
    },
    {
      id: 'net-worth', cat: 'daily', name: 'Net worth', d: 'Add up what you own and what you owe.', icon: ICON.worth, q: 'What am I really worth today?',
      f: [money('cash', IN ? 'Bank balance and FDs' : 'Cash and bank savings', only({ in: 300000, us: 15000, uk: 12000, ca: 15000, au: 20000 }), { zero: true }), money('inv', IN ? 'Shares and mutual funds' : 'Shares and funds', only({ in: 500000, us: 25000, uk: 15000, ca: 20000, au: 20000 }), { zero: true }), money('ret', only({ in: 'PF, PPF and NPS', us: '401(k) and IRA', uk: 'Pensions', ca: 'RRSP and workplace pension', au: 'Super' }), only({ in: 700000, us: 60000, uk: 50000, ca: 50000, au: 90000 }), { zero: true }), money('home', 'Home and land, at today’s price', HOME, { zero: true }), money('other', IN ? 'Gold, car and other things' : 'Car and other things you could sell', only({ in: 600000, us: 15000, uk: 8000, ca: 15000, au: 18000 }), { zero: true }), money('loan', `${LOAN} left`, HOME * 0.6, { zero: true }), money('debt', 'Other loans and cards', only({ in: 200000, us: 20000, uk: 8000, ca: 15000, au: 15000 }), { zero: true })],
      run(v) {
        const own = v.cash + v.inv + v.ret + v.home + v.other, owe = v.loan + v.debt, net = own - owe, quick = v.cash + v.inv, part = (n) => (own ? F.pct((n / own) * 100) : '0%');
        if (!own && !owe) return { err: 'Enter at least one thing that you own or owe.' };
        return {
          main: ['Your net worth', net, 'inr'], tone: net < 0 ? -1 : 0, rows: [['You own', own, 'inr'], ['You owe', owe, 'inr'], ['Money you can use soon', quick, 'inr'], ...(v.home ? [['Your part of the home', v.home - v.loan, 'inr']] : [])],
          table: { head: ['What you own', 'Worth', 'Share'], rows: [['Cash and savings', v.cash], ['Shares and funds', v.inv], ['Retirement money', v.ret], ['Home and land', v.home], ['Other things', v.other]].filter((r) => r[1]).map(([n, x]) => [n, F.inr(x), part(x)]) },
          say: net < 0 ? 'You owe more than you own. That is common early in life or after studying. Watch if the number goes up each year.' : v.debt > quick ? 'Your other debts are bigger than the money you can use soon. Clear the most expensive one first.' : v.home > own * 0.7 ? `${part(v.home)} of what you own is property, which is slow to sell. Building some savings gives you more freedom.` : 'Do this once a year. The direction matters more than the number.',
        };
      },
      about: 'Net worth is everything you own minus everything you owe. It is the simplest check of your money. A person with a big salary and big loans can be worth less than a person with a small salary and no debt.',
      how: 'Net worth = cash + investments + retirement money + home + other things − all loans.', watch: 'Use the price you could really sell for today, not what you paid. Your numbers are saved only in this browser, so come back in a year and compare.', rel: ['budget', 'debt-order', 'goal'],
    },
    {
      id: 'pay-rise', cat: 'tax', name: only({ in: 'Salary hike', us: 'Pay raise', uk: 'Pay rise', ca: 'Pay raise', au: 'Pay rise' }), d: `See your new pay and if it beats rising prices.`, icon: ICON.rise, q: 'What is my new pay, and is it a real increase?',
      f: [money('pay', IN ? 'Your yearly CTC now' : 'Your yearly pay now', only({ in: 800000, us: 70000, uk: 38000, ca: 70000, au: 90000 })), pick('how', 'You know the', { pct: 'Percent increase', now: 'New pay' }), count('x', 'Increase in percent', IN ? 10 : 4, { zero: true, neg: true, lk: { pct: 'Increase in percent', now: 'New yearly pay' } }), perc('inf', 'Prices rise every year by', IN ? 5 : 3, { zero: true, max: 50 }), years('gap', 'Years since your last increase', 1, { max: 20 })],
      labelBy: 'how',
      run(v) {
        const now = v.how === 'pct' ? v.pay * (1 + v.x / 100) : v.x; if (now <= 0) return { err: 'The new pay has to be more than zero.' };
        if (v.how === 'now' && now < v.pay / 10) return { err: 'Enter the new pay for a full year, not the percent.' };
        const up = now - v.pay, p = (now / v.pay - 1) * 100, keep = v.pay * (1 + v.inf / 100) ** v.gap, real = (now / keep - 1) * 100;
        return {
          main: ['Your new yearly pay', now, 'inr'], tone: up, rows: [['Change', p, 'pct'], ['Change per month, before tax', up / 12, 'inr'], ['Pay you need just to keep up with prices', keep, 'inr'], ['Real change after price rise', real, 'pct']],
          say: Math.abs(real) < 0.05 ? 'This only keeps up with prices. You can buy the same as before.' : real > 0 ? `After price rise you are really ${F.pct(real)} better off. Tax takes a part of the extra pay too.` : `Prices rose more than your pay, so you can buy ${F.pct(-real)} less than before. To keep up you would need ${F.inr(keep)} a year.`,
        };
      },
      about: `A bigger number on your payslip is not always a real increase. For example, a 4% increase when prices rise 5% leaves you with less. This shows your new pay, and what it is worth after price rise.`,
      how: 'New pay = pay × (1 + increase). Real change = new pay ÷ (old pay × price rise over the years) − 1.', watch: IN ? 'A higher CTC can include more PF, bonus or insurance, so your bank account may grow less. Check the monthly amount with the in-hand salary calculator.' : 'This is before tax. Check what reaches your bank account with the take-home pay tool.', rel: IN ? ['salary', 'inflation', 'percentage'] : ['take-home', 'pay-rate', 'inflation'],
    },
    {
      id: 'fund-fees', cat: 'invest', name: IN ? 'Direct or regular fund' : 'Fund fees', d: 'See what a small yearly fee takes over the years.', icon: ICON.fee, q: IN ? 'How much does a regular plan cost me compared with a direct plan?' : 'How much do fund fees cost me over the years?',
      f: [money('start', 'You invest now', IN ? 100000 : 10000, { zero: true }), money('monthly', 'And every month', IN ? 10000 : 300, { zero: true }), years('years', 'For how long', 20), perc('a', IN ? 'Expense ratio of the regular plan' : 'Yearly fee of the first fund', IN ? 1.7 : 1, { zero: true, max: 5 }), perc('b', IN ? 'Expense ratio of the direct plan' : 'Yearly fee of the second fund', IN ? 0.8 : 0.1, { zero: true, max: 5 }), perc('rate', 'Return per year before the fee', IN ? 12 : 7, { zero: true, max: 40 })],
      run(v) {
        if (!v.start && !v.monthly) return { err: 'Enter an amount to invest now or every month.' };
        const r = C.fees(v), gap = Math.abs(r.b - r.a), low = Math.max(r.a, r.b), A = IN ? 'Regular plan' : 'First fund', B = IN ? 'Direct plan' : 'Second fund';
        return {
          main: ['The higher fee costs you', gap, 'inr'], rows: [[A, r.a, 'inr'], [B, r.b, 'inr'], ['You put in', r.invested, 'inr'], ['Part of your money lost to the extra fee', low ? (gap / low) * 100 : 0, 'pct']],
          say: v.a === v.b ? 'Both have the same fee, so the result is the same.' : `A difference of ${F.num(Math.abs(v.a - v.b))}% a year looks small. Over ${plural(v.years, 'year')} it takes ${words(gap)}, if both funds hold the same shares.`,
          chart: { x: r.points.map((p) => p.year), xl: 'Year', series: [{ n: B, d: r.points.map((p) => p.b) }, { n: A, d: r.points.map((p) => p.a) }] },
        };
      },
      about: IN ? 'Every mutual fund has a direct plan and a regular plan. Both hold the same shares. The regular plan pays a commission to the seller from your money each year, so its fee is higher and you end up with less.' : 'Every fund takes a yearly fee from your money, even in a bad year. It is small enough to miss, but it also takes the growth that money would have earned. This shows the cost over many years.',
      how: 'The fee is taken from the yearly return. Everything else is the same for both.', watch: IN ? 'You find the expense ratio on the fund’s page or its factsheet. Moving from regular to direct counts as a sale, so check the tax and the exit load first. If you want advice, a fee-only adviser registered with SEBI is another way to pay for it.' : `You find the fee on the fund’s own page. It is called the ${only({ us: 'expense ratio', uk: 'ongoing charge (OCF)', ca: 'MER', au: 'management fee' })}. A platform or an adviser can charge another fee on top, so add it to the number.`, rel: ['sip', 'lumpsum', IN ? 'capital-gains' : 'retirement'],
    },
    {
      id: 'life-cover', cat: 'daily', name: IN ? 'Term insurance cover' : 'Life insurance cover', d: 'Find how much money your family would need.', icon: ICON.cover, q: 'How much life insurance do I need?',
      f: [money('spend', 'Your family needs each month', only({ in: 40000, us: 4000, uk: 2000, ca: 3800, au: 4500 })), years('years', 'For how many years', 20), money('debt', 'Loans to pay off', only({ in: 3000000, us: 240000, uk: 170000, ca: 360000, au: 480000 }), { zero: true }), money('goals', 'Education and other big costs', only({ in: 2000000, us: 80000, uk: 30000, ca: 60000, au: 50000 }), { zero: true }), money('have', 'Savings and life cover you already have', only({ in: 1000000, us: 60000, uk: 30000, ca: 50000, au: 100000 }), { zero: true }), perc('real', 'Growth of the money above price rise', IN ? 2 : 1, { zero: true, max: 10, help: 'Keep this low. Your family should not have to take risks with it.' })],
      run(v) {
        const live = C.need(v.spend * 12, v.years, v.real), total = live + v.debt + v.goals, gap = Math.max(0, total - v.have);
        return {
          main: ['Cover to think about', gap, 'inr'], rows: [['Living costs', live, 'inr'], ['Loans', v.debt, 'inr'], ['Education and other costs', v.goals, 'inr'], ['Already there', v.have, 'inr']],
          say: !gap ? 'What you already have covers these needs, so you may not need more life insurance.' : `${words(gap)} would clear the loans and pay your family ${F.inr(v.spend)} a month, rising with prices, for ${plural(v.years, 'year')}.${v.debt ? ' As the loans get smaller, you need less.' : ''}`,
        };
      },
      about: 'If someone depends on your pay, life insurance replaces it when you die. This adds up what your family would need and takes away what is already there. If nobody depends on your pay, you may not need any.',
      how: 'Cover = living costs for the years you choose + loans + big costs − savings and cover you have. The living costs assume that the money is invested carefully and lasts exactly that long.', watch: `${IN ? 'Look for a plain term plan. It costs much less than a policy that also promises savings. ' : 'Plain term insurance costs much less than a policy that also builds savings. '}${only({ in: 'Tell the insurer about every illness and if you smoke, or a claim can be refused.', us: 'Do not count cover from your job alone. It usually ends when you leave.', uk: 'A lump sum from your workplace pension may already cover part of this. Ask your employer.', ca: 'Insurance sold with a mortgage pays the bank, not your family. Compare it with your own policy.', au: 'Your super may already include some life cover. Check it in your fund’s app before you buy more.' })}`, rel: IN ? ['emergency', 'net-worth', 'emi'] : ['net-worth', 'budget', 'mortgage'],
    },
    ...(c === 'us' ? [] : [{
      id: 'switch-loan', cat: IN ? 'daily' : 'home', name: only({ in: 'Home loan balance transfer', uk: 'Remortgage', ca: 'Switch your mortgage', au: 'Refinance home loan' }), d: `Check if a lower rate is worth the fees.`, icon: ICON.move, q: IN ? 'Should I move my home loan to another bank?' : 'Is it worth moving my mortgage to a lower rate?',
      f: [money('left', 'Loan left to pay', HOME * 0.5), perc('rate', 'Your rate now', RATE + (IN ? 0.6 : 0.75), { max: 30 }), years('years', 'Years left', TERM - 5, { max: 40 }), perc('next', 'New rate', RATE - (IN ? 0.4 : 0.25), { zero: true, max: 30 }), money('fee', only({ in: 'Fees of the new bank and stamp duty', uk: 'Fees and early repayment charge', ca: 'Fees and penalty for leaving early', au: 'Fees of the old and new lender' }), only({ in: 15000, uk: 1500, ca: 3500, au: 1000 }), { zero: true })],
      run(v) {
        const eff = (x) => (c === 'ca' ? window.World.canadaRate(x) : x), r = C.moveLoan({ ...v, rate: eff(v.rate), next: eff(v.next) }), good = r.save > 0, pay = IN ? 'EMI' : 'payment';
        return {
          main: [good ? 'Moving saves you' : 'Moving costs you', Math.abs(r.save), 'inr'], tone: good ? 1 : -1, rows: [[`Monthly ${pay} now`, r.old.pay, 'inr'], [`New monthly ${pay}`, r.now.pay, 'inr'], ['Less to pay each month', r.less, 'inr'], ...(r.back !== null ? [['The fees are earned back after', r.back ? span(r.back) : 'no time', 'x']] : [])],
          say: r.less <= 0 ? 'The new rate is not lower, so moving does not help.' : good ? `After ${r.back ? span(r.back) : 'no time'} you have earned the fees back. Stay with the loan longer than that and you win.` : 'The fees are bigger than what you save. Ask your own lender for a lower rate instead.',
        };
      },
      about: IN ? 'A balance transfer means another bank pays off your home loan and you repay that bank at a lower rate. A small difference saves a lot when many years are left, but the fees can eat the gain.' : 'Another lender pays off your mortgage and you repay the new one at a lower rate. A small difference saves a lot when many years are left, but fees can eat the gain.',
      how: 'Both loans end on the same date. Saving = old interest − new interest − fees.', watch: only({ in: 'Ask your own bank first. Many banks lower the rate for a small fee, which is easier than moving. Do not make the loan longer again, or you pay more interest in total.', uk: 'If your fixed deal has not ended, the early repayment charge can be thousands of pounds. Most people move when the deal ends. The saving here assumes that the new rate stays the same.', ca: 'Leaving before your term ends can mean a large penalty, so ask your lender for the exact amount. At renewal you can usually move without one. The saving here assumes that the new rate stays the same.', au: 'Ask your own lender for a lower rate first. If you owe more than 80% of the home’s value, you may have to pay lenders mortgage insurance again.' }), rel: IN ? ['prepay', 'emi', 'loan-limit'] : ['mortgage', 'debt-order', 'affordability'],
    }]),
  ], { 'rent-or-buy': ['rentUp', 'earn', 'keep', 'buyCost', 'sellCost'], card: [], 'pay-rise': ['inf', 'gap'], 'life-cover': ['real'], 'fund-fees': ['rate'] });
})();
