/* One or two tools for each country that follow its own rules: selling a home, study loans, college, baby pay, pensions, benefits and a rental home. */
(function () {
  const C = window.Calc, EE = window.EE, { CO, F, words, months, add, H } = EE, { money, perc, whole, years, pick, plural } = H, c = CO.id, M = window.More, W = window.World, R = c === 'in' ? C.RATES : W.WORLD[c];
  const grow = (p, n = 'Value') => ({ x: p.map((q) => q.year), xl: 'Year', series: [{ n, d: p.map((q) => q.value) }, { n: 'You put in', d: p.map((q) => q.invested) }] });
  const ICON = {
    sold: '<path d="M4 11l8-7 8 7v9H4z"/><path d="M9 17l6-6M9.500 11.500h.01M14.500 16.500h.01"/>', study: '<path d="M2 9l10-5 10 5-10 5z"/><path d="M6 11.500V17c3 2.500 9 2.500 12 0v-5.500M22 9v6"/>', baby: '<circle cx="12" cy="9" r="5"/><path d="M10 9h.01M14 9h.01M10.500 11.500c1 .700 2 .700 3 0"/><path d="M5 21c0-4 3-6 7-6s7 2 7 6"/>',
    old: '<circle cx="9" cy="6" r="3"/><path d="M5 21v-6a4 4 0 0 1 8 0v6M18 10v11M18 10a2 2 0 0 0-4 0"/>', help: '<path d="M3 17c3-4 6-4 9-1h4a2 2 0 0 1 0 4h-6"/><path d="M12 4v8M9 7h4.500a1.500 1.500 0 0 1 0 3H9"/>', rent: '<path d="M4 11l8-7 8 7v9H4z"/><circle cx="12" cy="14" r="2.500"/><path d="M12 10v1M12 17v1"/>', down: '<path d="M4 5h16v14H4z"/><path d="M8 9l4 4 4-4M12 13v0M8 16h8"/>',
  };
  const TOOLS = {
    in: () => {
      const I = window.InCalc, last = Math.max(...Object.keys(R.cii)), fy = (y) => `${y}-${String((y + 1) % 100).padStart(2, '0')}`, L = R.land, more = 1 + R.cess / 100;
      const bought = Object.fromEntries(Object.keys(R.cii).map(Number).sort((a, b) => b - a).filter((y) => y < last).flatMap((y) => (y === 2024 ? [['2024n', '2024-25, on or after 23 July 2024'], ['2024o', '2024-25, before 23 July 2024']] : [[`${y}`, y === 2001 ? '2001-02 or earlier' : fy(y)]])));
      return [[
        {
          id: 'property-sale', cat: 'tax', name: 'Tax on selling property', d: 'See the tax when you sell a flat, house or land.', icon: ICON.sold, q: 'How much tax will I pay if I sell my house or land?',
          f: [money('buy', 'You bought it for', 3000000), pick('year', 'You bought it in', bought, { d: '2014' }), money('sell', 'You sell it for', 9000000), money('better', 'Spent on building or improving it', 0, { zero: true }), money('cost', 'Costs of selling, such as brokerage', 90000, { zero: true }), money('again', 'You put in a new home', 0, { zero: true, help: 'The part of the profit that you use to buy or build one home can be free of tax.' }), pick('held', 'You owned it for', { long: 'More than 24 months', short: '24 months or less' }), perc('slab', 'Your tax slab', 30, { zero: true, max: 30 })],
          run(v) {
            const y = parseInt(v.year, 10), old = v.year !== '2024n' && y < 2025, long = v.held === 'long'; if (long && y === last) return { err: 'You cannot have owned it for more than 24 months yet. Choose “24 months or less”.' };
            const r = I.propertySale({ ...v, year: y, old, long }), two = r.indexed !== null, save = two ? Math.abs(r.plain - r.indexed) : 0;
            if (r.gain <= 0) return { main: ['Tax to pay', 0, 'inr'], rows: [['Your loss', -r.gain, 'inr']], say: 'You sold for less than you paid, so there is no tax. Show the loss in your tax return on time. You can then use it against profit from other property for up to 8 years.' };
            return {
              main: ['Tax to pay, about', r.tax, 'inr'], rows: [['Your profit', r.gain, 'inr'], ...(two ? [[`Way 1: ${L.flat}% of the profit`, r.plain, 'inr'], [`Way 2: ${L.indexed}%, after price rise`, r.indexed, 'inr'], ['Your cost, raised for price rise', r.base, 'inr']] : []), ['You keep, after tax and costs', v.sell - v.cost - r.tax, 'inr'], ...(v.sell >= R.tdsOn.home[2] ? [[`The buyer takes ${R.tdsOn.home[1]}% TDS`, v.sell * R.tdsOn.home[1] / 100, 'inr']] : [])],
              say: !long ? 'Profit within 24 months is added to your income and taxed at your slab rate. Waiting until 24 months have passed usually lowers the tax a lot.' : two && save >= 1 ? `Way ${r.indexed < r.plain ? 2 : 1} is cheaper by ${F.inr(save)}, and you may choose it because you bought before 23 July 2024.` : r.tax ? 'You bought on or after 23 July 2024, so only the flat rate applies.' : 'There is no tax to pay with these numbers.',
            };
          },
          about: 'Selling a flat, house or land after more than 24 months is a long-term gain. If you bought before 23 July 2024, you may work out the tax in two ways and pay the lower one. This does both for you.',
          how: `Way 1: (sale price − costs − what you paid) × ${L.flat}%. Way 2: what you paid is first raised with the cost inflation index, and the rest is taxed at ${L.indexed}%. For ${fy(last)} the index is ${R.cii[last]}. Then ${R.cess}% cess is added.`,
          watch: 'Two ways are only for people and Hindu undivided families who live in India. Surcharge on high income is not counted. If the stamp duty value is much higher than your sale price, tax can be on that value. For land, the new-home rule needs you to use the whole sale money. Farm land in a village can be free of tax. For a big sale, ask a chartered accountant.', rel: ['capital-gains', 'income-tax', 'tds'],
        },
        {
          id: 'education-loan', cat: 'daily', name: 'Education loan EMI', d: 'See the EMI after studies and the interest before it.', icon: ICON.study, q: 'What will my education loan EMI be after I finish my studies?',
          f: [money('p', 'Loan amount', 1000000), perc('r', 'Interest rate', 10, { max: 25 }), years('study', 'Length of the course', 2, { max: 7 }), whole('wait', 'Months after the course before EMIs start', 12, { zero: true, max: 24 }), years('years', 'Years to repay after that', 10, { max: 15 })],
          run(v) {
            const r = I.studyLoan(v), save = r.total - r.cheap;
            return {
              main: ['Monthly EMI after your studies', r.late.pay, 'inr'], rows: [['Interest added before the first EMI', r.add, 'inr'], ['Loan when the EMIs start', v.p + r.add, 'inr'], ['Total you repay', r.total, 'inr'], ['EMI if you pay the interest while you study', r.early.pay, 'inr'], ['That saves you in total', save, 'inr']],
              say: `Paying about ${F.inr(r.monthly)} a month while you study makes the EMI ${F.inr(r.late.pay - r.early.pay)} smaller and saves ${words(save)} in total. A job that pays ${F.inr(r.late.pay * 3)} a month or more keeps the EMI under a third of your pay.`,
            };
          },
          about: 'You do not pay EMIs while you study, but the interest starts on the day the bank pays your college. It is added to the loan. This shows the real EMI, and what you save if your family pays the interest during the course.',
          how: 'The fee is borrowed in equal parts at the start of each year of the course. Simple interest is added until the first EMI. Then the EMI is worked out on the bigger loan.',
          watch: 'Some banks give a slightly lower rate if you pay the interest during the course, and to women. In the old tax regime, the interest you pay can lower your tax for 8 years. In the new regime it cannot. Check government interest help on the PM-Vidyalaxmi website first.', rel: ['emi', 'goal', 'budget'],
        },
      ], { 'property-sale': ['better', 'cost', 'again', 'slab'], 'education-loan': ['wait'] }];
    },
    us: () => [[{
      id: 'college', cat: 'invest', name: 'College savings (529)', d: 'See what college will cost and what to save.', icon: ICON.study, q: 'How much should I save each month for my child’s college?',
      f: [whole('age', 'Your child’s age', 5, { zero: true, max: 17 }), money('cost', 'One year of college costs today', 25000, { help: 'Tuition, housing and food. Many public colleges in your own state cost about this much, and private ones often two or three times more.' }), perc('part', 'Part of it you want to pay', 50, { max: 100 }), money('saved', 'Already saved', 3000, { zero: true }), money('m', 'You save every month', 200, { zero: true }), perc('up', 'College costs rise every year by', 4, { zero: true, max: 15 }), perc('r', 'Expected yearly return', 6, { zero: true, max: 20 })],
      run(v) {
        const n = 18 - v.age, first = v.cost * (1 + v.up / 100) ** n, k = (1 + v.up / 100) / (1 + v.r / 100), need = [0, 1, 2, 3].reduce((a, i) => a + first * k ** i, 0) * v.part / 100, s = C.sip(v.m, v.r, n, 0, v.saved), base = C.sip(0, v.r, n, 0, v.saved).value, want = need > base ? C.sipForGoal(need - base, v.r, n) : 0, share = Math.min(100, s.value / need * 100), short = Math.max(0, need - s.value);
        return {
          main: ['To reach your goal, save each month', want, 'inr'], rows: [['The first year will cost', first, 'inr'], ['You need on the first day of college', need, 'inr'], ['You will have, at your pace', s.value, 'inr'], ...(short ? [['Still missing', short, 'inr']] : []), ['Your plan covers this part of the goal', share, 'pct']],
          say: short ? `You are on the way to ${F.pct(share)} of your goal. Aid, scholarships and a part-time job fill the gap for most families, so do not give up your own retirement savings for this.` : 'You are on track. Check again every year, because college prices change.', chart: grow(s.points),
        };
      },
      about: 'College prices rise while your child grows up. This works out the price on the day your child starts, and what to save each month to pay the part you choose.', how: 'Today’s price grows every year until your child is 18, and then for the four years of college. Your savings grow at the return you enter, also during college.',
      watch: 'Money in a 529 plan grows free of federal tax if you use it for education, and many states give a tax break too. If you use it for something else, you pay tax and a ' + R.rule.early + '% penalty on the growth. Try the net price calculator on the college’s own website, because most families pay less than the listed price.', rel: ['goal', 'sip', 'ira'],
    }], { college: ['up', 'r', 'part'] }],
    uk: () => {
      const B = R.baby, S = R.statePension;
      return [[
        {
          id: 'maternity', cat: 'tax', name: 'Maternity pay', d: 'See your pay each week while you are off.', icon: ICON.baby, q: 'How much maternity pay will I get?',
          f: [money('pay', 'Your yearly pay before tax', 32000), pick('how', 'You are', { smp: 'Employed by the same employer for 26 weeks', ma: 'Self-employed, or new in your job' }), whole('off', 'Weeks you plan to be off', 39, { min: 2, max: 52 })],
          run(v) {
            const r = M.babyPay(v), smp = v.how === 'smp', paid = Math.min(v.off, 39), got = smp ? Math.min(paid, 6) * r.first + Math.max(0, paid - 6) * r.flat : paid * r.flat, usual = r.week * v.off;
            if (smp && r.week < B.least) return { err: `For Statutory Maternity Pay you must earn at least ${F.inr(B.least)} a week on average. Choose “Self-employed, or new in your job” to see Maternity Allowance.` };
            if (!smp && r.week < R.baby.allowance) return { err: 'For Maternity Allowance you normally need to earn at least ' + F.inr(R.baby.allowance) + ' a week in 13 weeks.' };
            return {
              main: [`Total for ${plural(v.off, 'week')} off`, got, 'inr'], rows: [...(smp ? [['First 6 weeks, per week', r.first, 'inr2']] : []), [smp ? 'Next 33 weeks, per week' : 'Up to 39 weeks, per week', r.flat, 'inr2'], ...(v.off > 39 ? [['Weeks without pay', v.off - 39, 'num']] : []), ['Your usual pay for that time', usual, 'inr'], ['Less than usual by', usual - got, 'inr']],
              say: usual > got ? `Save about ${F.inr((usual - got) / 9)} a month for nine months before the baby comes, and you will not notice the difference. The real gap is smaller, because you also pay less tax.` : 'Your pay stays the same for this time.',
            };
          },
          about: 'Statutory Maternity Pay is most of your wage for six weeks, and then a much smaller amount for 33 weeks. This shows each step and how much less than usual you will have.', how: `First 6 weeks: ${B.share}% of your average weekly pay. Next 33 weeks: ${F.inr2(B.week)} or ${B.share}%, whichever is lower. Maternity Allowance pays up to the same ${F.inr2(B.week)} for 39 weeks. The last 13 weeks of the year have no pay.`,
          watch: 'All amounts are before tax. Many employers pay more, so read your contract and check if you must pay some back when you leave. If you are self-employed, you get the full Maternity Allowance only if you have paid enough Class 2 National Insurance. Holiday days still build up while you are off.', rel: ['take-home', 'child-benefit', 'budget'],
        },
        {
          id: 'state-pension', cat: 'invest', name: 'State Pension', d: 'See what you will get and if a gap is worth paying.', icon: ICON.old, q: 'How much State Pension will I get?',
          f: [whole('have', 'Full National Insurance years you have', 18, { zero: true, max: 50, help: 'See them free in your National Insurance record on GOV.UK.' }), whole('more', 'Years you will still add', 12, { zero: true, max: 50 }), whole('buy', 'Missing years you could pay for', 3, { zero: true, max: 20 })],
          run(v) {
            const r = M.statePension(v), b = M.statePension({ have: v.have + v.buy, more: v.more }), plus = (b.week - r.week) * 52, cost = v.buy * S.buy * 52, useful = Math.min(v.buy, r.gap);
            return {
              main: ['State Pension, per week', r.week, 'inr2'], rows: [['Per year', r.week * 52, 'inr'], ['Years that count', `${r.years} of ${S.years}`, 'x'], ...(r.gap ? [['Years still missing for the full amount', r.gap, 'num']] : []), ...(v.buy ? [[`Paying for ${plural(v.buy, 'year')} costs about`, cost, 'inr'], ['It adds each year', plus, 'inr'], ...(plus > 0 ? [['You get it back after', months(Math.ceil(cost / plus * 12)), 'x']] : [])] : [])],
              say: !r.gap ? 'You reach the full amount without paying anything. Do not buy extra years.' : r.week === 0 ? `You need at least ${S.least} years to get anything, so every year you add now matters a lot.` : useful < v.buy ? `Only ${plural(useful, 'more year')} can help you. Do not pay for more than that.` : v.buy ? `Paying for a missing year usually comes back in about three years of pension. Check first if you can get the year free, for example with Child Benefit or as a carer.` : `Each extra year adds ${F.inr2(r.each)} a week for life.`,
            };
          },
          about: `The new State Pension depends on how many full years are on your National Insurance record. You need ${S.least} years to get anything and ${S.years} for the full amount. This also shows if paying for a missing year is worth it.`, how: `Weekly pension = ${F.inr2(S.week)} × your years ÷ ${S.years}. A missing year costs 52 weeks of Class 3 contributions at ${F.inr2(S.buy)}.`,
          watch: 'This is for people who reach State Pension age on or after 6 April 2016. If you worked before 2016 and were “contracted out”, you may need more years. Get your own forecast on GOV.UK, and call the Future Pension Centre before you pay. You can normally fill gaps only from the last six years.', rel: ['pension', 'retirement', 'self-employed'],
        },
      ], {}];
    },
    ca: () => {
      const G = R.resp, q = W.taxYears(R.tfsa), yearPick = pick('year', 'Claim starts in', Object.fromEntries(q.show.map((y) => [y, String(y)])), { d: String(q.now) });
      return [[
        {
          id: 'resp', cat: 'invest', name: 'RESP with grant', d: 'See your child’s fund with the government’s money.', icon: ICON.study, q: 'How much will an RESP grow to, with the government grant?',
          f: [whole('age', 'Your child’s age this year', 2, { zero: true, max: 17 }), money('month', 'You put in every month', 200), money('saved', 'You have already put in', 0, { zero: true }), pick('extra', 'Your family’s yearly income', { 0: `More than ${F.inr(G.high)}`, 10: `${F.inr(G.low)} to ${F.inr(G.high)}`, 20: `Up to ${F.inr(G.low)}` }), perc('rate', 'Expected yearly return', 5, { zero: true, max: 20 })],
          run(v) {
            const r = M.resp({ ...v, extra: +v.extra }), full = v.month * 12 >= G.year / (G.share / 100), left = G.life - r.got;
            if (v.saved > G.most) return { err: `You cannot put more than ${F.inr(G.most)} in for one child.` };
            return {
              main: ['At 18, the fund is worth', r.value, 'inr'], rows: [['You put in', r.put, 'inr'], ['Grants from the government', r.got, 'inr'], ['Growth', r.value - r.put - r.got, 'inr'], ...(left >= 1 ? [['Grant money you leave behind', left, 'inr']] : [])],
              say: left >= 1 && r.put >= G.most ? `At this pace you reach the limit of ${F.inr(G.most)} too early, and the grants stop. Put in about ${F.inr(G.year / (G.share / 100) / 12)} a month for longer to collect more of them.` : left < 1 ? `You get the full grant of ${F.inr(G.life)}. After that, more money in the RESP brings no more grant.` : v.age >= 16 && !v.saved ? 'At 16 and 17 the grant is paid only if money went into an RESP in earlier years, so check this before you start.' : full ? 'You get the full grant for each year from now on. Put in up to twice as much to collect a missed year too.' : `To get the full yearly grant, put in ${F.inr(G.year / (G.share / 100) / 12)} a month.`, chart: grow(r.points),
            };
          },
          about: `An RESP is a savings account for your child’s studies. The government adds ${G.share}% to what you put in, up to ${F.inr(G.year)} a year and ${F.inr(G.life)} in total. Few other places give you a sure ${G.share}% on the first day.`, how: `Grant = ${G.share}% of what you put in each year. Unused grant from earlier years waits for you, but you can collect only one missed year at a time. Families with a lower income get 10% or 20% more on the first $500 of each year.`,
          watch: `You can put in ${F.inr(G.most)} for each child. If your child does not study, the grant goes back and the growth is taxed, but you get your own money back. Quebec and British Columbia add their own grants, which are not counted. We assume that money already in got its ${G.share}%.`, rel: ['tfsa', 'child-benefit', 'goal-date'],
        },
        {
          id: 'ei', cat: 'tax', name: 'Employment Insurance (EI)', d: 'See your weekly payment for job loss, a baby or illness.', icon: ICON.help, q: 'How much EI will I get each week?',
          f: [money('pay', 'Your yearly pay before tax', 60000), pick('kind', 'You need it for', { job: 'I lost my job', baby: 'New baby: 50 weeks, one parent', long: 'New baby: 76 weeks, one parent', sick: 'I am ill' }), whole('weeks', 'Weeks of regular EI you may get', 30, { min: 14, max: 45, help: 'From 14 to 45. It depends on your hours and the unemployment rate where you live.' }), yearPick],
          run(v) {
            const r = M.eiBenefit(v), usual = v.pay / 52;
            return {
              main: [v.kind === 'long' ? 'EI for each of the 61 parental weeks' : 'EI payment, per week', r.week, 'inr'], rows: [...(v.kind === 'long' ? [['First 15 weeks, per week', r.first, 'inr']] : []), [`Total for ${r.weeks} weeks`, r.total, 'inr'], ['Your usual pay, per week', usual, 'inr'], ['Highest payment that year', r.most, 'inr']],
              say: `${r.capped ? 'Your pay is above the limit, so you get the highest payment. ' : ''}The first week has no pay, and tax is taken from EI. ${v.kind === 'long' ? 'The longer leave pays less each week and usually less in total, so choose it for the time, not the money.' : `Plan for about ${F.inr((usual - r.week) * 52 / 12)} a month less than your usual pay, before tax.`}`,
            };
          },
          about: `EI pays a part of your wage when you lose your job, have a baby or are ill. This shows the weekly amount, so you can plan your bills before the first payment comes.`, how: `Weekly EI = ${R.eiPay.share}% of your average weekly pay, up to a yearly limit. The longer parental leave pays ${R.eiPay.long}% instead.`,
          watch: 'You need enough insured hours: 420 to 700 for job loss, and 600 for a baby or illness. Apply within four weeks after your last day, even if your papers are not ready. If you quit without a good reason, you normally get nothing. For a new baby in Quebec, QPIP pays instead. Service Canada decides the real amount from your best weeks.', rel: ['take-home', 'emergency', 'budget'],
        },
        {
          id: 'rrif', cat: 'invest', name: 'RRIF minimum withdrawal', d: 'See how much you must take out each year.', icon: ICON.down, q: 'How much do I have to take out of my RRIF this year?',
          f: [money('balance', 'Value of your RRIF on 1 January', 300000), whole('age', 'Your age on 1 January', 72, { min: 55, max: 100 }), perc('rate', 'Expected yearly return', 4, { zero: true, max: 15 })],
          run(v) {
            const r = M.rrif(v), at = r.rows.find((x) => x.age === Math.max(90, v.age));
            return { main: ['You must take out this year', r.out, 'inr'], rows: [['Part of your RRIF', r.share, 'pct'], ['About, per month', r.out / 12, 'inr'], [`Left at age ${at.age}, if you take only this`, at.start, 'inr']], table: { head: ['Age', 'Must take', 'Amount', 'Start of year'], rows: r.rows.slice(0, 10).map((x) => [String(x.age), F.pct(x.share), F.inr(x.out), F.inr(x.start)]) }, say: `Every dollar you take out is taxed as income. ${v.age >= 65 ? 'If your partner is younger, you can use their age when you open the RRIF, and take out less.' : 'You do not have to open a RRIF before the end of the year in which you turn 71.'}` };
          },
          about: 'By the end of the year you turn 71, an RRSP must become a RRIF or an annuity. From the next year you must take out a minimum each year. The part grows with your age.', how: 'Minimum = value on 1 January × the rate for your age. Under 71, the rate is 1 ÷ (90 − your age). From 71, the government sets it, from ' + R.rrif[0] + '% up to ' + R.rrif.at(-1) + '% at 95.',
          watch: 'Your bank takes tax only from money above the minimum, so keep some aside for April. A big withdrawal can lower your OAS and GIS. In the year you open the RRIF there is no minimum.', rel: ['rrsp', 'cpp', 'swp'],
        },
      ], { resp: ['saved', 'rate'], ei: ['year', 'weeks'] }];
    },
    au: () => [[
      {
        id: 'rental', cat: 'home', name: 'Rental property and negative gearing', d: 'See what an investment home costs you each week.', icon: ICON.rent, q: 'What will an investment property cost me each week after tax?',
        f: [money('rent', 'Rent, per week', 620), money('loan', 'Loan on the property', 560000, { zero: true }), perc('rate', 'Loan interest rate', 6.3, { zero: true, max: 20 }), money('costs', 'Costs per year', 9500, { zero: true, help: 'Council rates, insurance, agent, repairs, strata and land tax.' }), money('salary', 'Your yearly income without this home', 110000, { zero: true }), pick('when', 'The home is', { old: 'Bought before 12 May 2026', fresh: 'A new build', est: 'An older home, bought after that' }), whole('empty', 'Weeks without a tenant', 2, { zero: true, max: 52 }), money('paper', 'Depreciation per year', 5000, { zero: true, help: 'A cost on paper. A quantity surveyor’s report gives you the number.' })],
        run(v) {
          const r = M.auRental(v), week = r.after / 52, later = (v.when === 'est' ? r.later : r.after) / 52, loss = r.result < 0;
          return {
            main: [week < 0 ? 'It costs you, per week' : 'It gives you, per week', Math.abs(week), 'inr'], tone: week < 0 ? -1 : 1, rows: [['Rent in a year', r.got, 'inr'], ['Loan interest', r.interest, 'inr'], ['Other costs', v.costs, 'inr'], [loss ? 'Loss for your tax return' : 'Profit that is taxed', Math.abs(r.result), 'inr'], [r.tax < 0 ? 'Tax you save' : 'Extra tax', Math.abs(r.tax), 'inr'], ...(v.when === 'est' ? [['From July 2027, it costs you per week', Math.max(0, -later), 'inr']] : [])],
            say: v.when === 'est' && loss ? `From 1 July 2027 you cannot take this loss off your wage any more. It then waits for profit from homes. Plan with ${F.inr(-later)} a week.` : loss ? `You pay ${F.inr(-r.cash)} a year from your pocket before tax. The tax office gives back ${F.inr(-r.tax)}, so ${week < 0 ? `the home has to grow in value by more than ${F.inr(-r.after)} a year to be worth it` : 'you are ahead'}.` : 'The rent covers all the costs, so this home is positively geared.',
          };
        },
        about: 'Negative gearing means the rent is lower than the interest and costs. The loss can lower your tax, but you still lose money each week and hope that the home grows in value. This shows the real weekly cost.', how: 'Loss = rent − interest − costs − depreciation. The tax you save is your tax and Medicare levy without the home, minus your tax with it. Depreciation lowers tax, but no money leaves your pocket.',
        watch: 'Loan repayments above the interest are not counted, because they pay off your debt. The rules change on 1 July 2027: for older homes bought after 7.30pm on 12 May 2026, a loss lowers only income from homes, not your wage. New builds keep the old rule. Tax when you sell changes on the same day.', rel: ['mortgage', 'capital-gains', 'rent-or-buy'],
      },
      {
        id: 'help-debt', cat: 'tax', name: 'HELP debt payoff', d: 'See when your HECS or HELP loan is gone.', icon: ICON.study, q: 'When will my HECS or HELP debt be paid off?',
        f: [money('debt', 'Your debt now', 30000), money('salary', 'Your yearly pay, without super', 85000), money('extra', 'Extra you pay each year', 0, { zero: true }), perc('raise', 'Your pay grows every year by', 3, { zero: true, max: 15 }), perc('grow', 'The debt grows every year by', R.helpGrow, { zero: true, max: 12, help: `In June 2026 it was ${R.helpGrow}%. It follows prices or wages, whichever rose less.` })],
        run(v) {
          const r = M.helpDebt(v), x = M.helpDebt({ ...v, extra: v.extra + 1000 });
          if (r.years === null) return r.first || v.extra ? { err: 'At this pace the debt is not paid off within 50 years. Try a higher pay or an extra payment.' } : { err: `You pay nothing back until you earn more than ${F.inr(R.help.from)} a year. The debt only grows with prices until then.` };
          return {
            main: ['Your debt is gone in', plural(r.years, 'year'), 'x'], rows: [['You pay this year from your wage', r.first, 'inr'], ['Total you pay', r.paid, 'inr'], ['Added by indexation', r.grown, 'inr'], ...(x.years !== null && x.years < r.years ? [['With $1,000 more each year', plural(x.years, 'year'), 'x']] : [])],
            say: `Indexation adds ${F.inr(r.grown)} over the years. That is cheaper than almost any other loan, so clear cards and car loans first. An extra payment helps most if it arrives before 1 June.`, chart: { x: r.points.map((p) => p.year), xl: 'Year', series: [{ n: 'You still owe', d: r.points.map((p) => p.bal) }] },
          };
        },
        about: 'A HELP or HECS loan has no interest, but it grows every 1 June with prices or wages. You pay it back through your tax once you earn enough. This shows the year in which it ends.', how: `Each year the debt grows first, and then your repayment is taken off. You pay ${R.helpRate[0]}% of what you earn above ${F.inr(R.help.from)}, and more on higher pay. We raise the pay limits at the same speed as your pay.`,
        watch: 'The money your employer takes each payday reaches the loan only after your tax return, so indexation is on the bigger amount. Banks count the repayment when you ask for a home loan. If you live overseas, you must still report your income and pay.', rel: ['take-home', 'debt-order', 'budget'],
      },
    ], { rental: ['empty', 'paper'], 'help-debt': ['raise', 'grow'] }],
  };
  const [list, more] = TOOLS[c](); add(list, more);
  // The older tools lead on to these.
  const lead = { in: [['capital-gains', 'property-sale'], ['loan-limit', 'education-loan']], us: [['ira', 'college']], uk: [['pension', 'state-pension'], ['child-benefit', 'maternity']], ca: [['tfsa', 'resp'], ['rrsp', 'rrif'], ['take-home', 'ei']], au: [['mortgage', 'rental'], ['take-home', 'help-debt']] }[c];
  EE.lead.push(...lead);
})();
