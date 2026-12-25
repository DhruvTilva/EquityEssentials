/* Questions that people in every country ask, with each country's own rules. tools/learn.js adds each topic to the group that is named in `g`.
   `only` picks the words of one country. A country that has no words for a topic does not get it. */
module.exports = (x, c) => {
  const m = x.inr, only = (o) => o[c], IN = c === 'in', US = c === 'us', list = [];
  const add = (cs, t) => { if (cs.split(' ').includes(c)) list.push(t()); };
  const PAY = IN ? 'salary' : 'pay', SLIP = only({ in: 'salary slip', us: 'pay stub', uk: 'payslip', ca: 'pay stub', au: 'payslip' });
  const START = 'start', JOB = only({ in: 'family', us: 'work', uk: 'job', ca: 'job', au: 'job' }), CARD = only({ in: 'cards', us: 'credit', uk: 'credit', ca: 'credit', au: 'credit' }), RENT = only({ in: 'home', us: 'rent', uk: 'rent', ca: 'rent', au: 'rent' });
  const LOST = only({ in: 'lost-your-job', us: 'lost-your-job', uk: 'made-redundant', ca: 'fired-or-laid-off', au: 'lost-my-job' }), SAFE = only({ in: 'emergency-fund', us: 'emergency-fund', uk: 'emergency-savings', ca: 'emergency-savings', au: 'emergency-savings' }), BUDGET = IN ? 'monthly-budget' : 'make-a-budget';

  add('in us uk ca au', () => {
    const [need, saved, once] = only({ in: [38000, 250000, 15000], us: [3300, 14000, 800], uk: [1800, 7000, 300], ca: [3100, 12000, 600], au: [4100, 16000, 700] }), pot = saved - once, n = Math.floor(pot / need);
    return {
      g: JOB, id: 'quit-without-a-job', t: 'Can I afford to leave my job without a new one?', d: 'Count your months before you resign.', find: 'quit resign leave job without another job career break sabbatical how much savings before quitting months survive without salary notice period',
      short: `Add up your savings, take off the one-time costs, and divide by what you must pay each month. With ${m(saved)} saved and ${m(need)} of monthly costs, you have about ${n} months. Aim for at least six.`,
      fig: x.bars([['Savings', saved, m(saved)], ['One-time costs', once, m(once)], [`Six months of costs`, need * 6, m(need * 6)]], `${m(need)} a month of must-pay costs`),
      body: [
        ['What people forget to count', [only({ in: 'Health insurance. Cover from your office usually ends on your last day. See [[/office-health-cover|office health cover]].', us: 'Health insurance. Compare [[/cobra|COBRA]] with the [[/marketplace-insurance|Marketplace]] before your last day.', uk: 'Pension money from your employer, which stops with your pay.', ca: 'Health and dental cover from work, which usually ends with the job.', au: 'Super from your employer and any insurance inside it. Check that the cover does not end.' }), 'Costs that come once a year, such as insurance, school fees and travel.', only({ in: 'Money you must pay if you leave before your notice period ends.', us: 'A bonus or moving money that you must pay back if you leave early.', uk: 'Training costs that your contract says you must pay back.', ca: 'A bonus or training cost that you must pay back if you leave early.', au: 'A bonus or study cost that you must pay back if you leave early.' }), 'The first month in a new job, before the first pay arrives.']],
        ['Can I get help if I resign?', only({ in: 'Do not count on it. Most help for people without work is for those who lost a job, and not for those who left. You keep what you earned: pay for days worked, unused leave as your company allows, and [[gratuity|gratuity]] if you worked there long enough.', us: 'Usually not. Each state has its own rules, but most pay no [[/unemployment-benefits|unemployment benefits]] if you quit without a good reason connected to the work. Ask your state before you resign.', uk: 'Often not at first. If you leave a job by choice without a good reason, [[/universal-credit|Universal Credit]] can be cut for about three months the first time, and longer if it happens again.', ca: 'Usually not. If you leave without just cause, you may not get [[/ei-regular|EI regular benefits]]. Just cause includes reasons such as harassment or unsafe work, but you must show that leaving was the only fair choice.', au: 'You may have to wait longer for [[/jobseeker|JobSeeker]] if you leave by choice. Tell Services Australia the real reason, because some reasons are accepted.' })],
        ['Before you hand in your notice', ['Try living on your must-pay costs for two months, and save the rest.', 'Clear credit cards while you still have a salary.', `Apply for a loan or a rental home before you leave, because both ask for a ${SLIP}.`, 'Ask about unpaid leave, fewer hours or a different role. It may give you the break without the risk.']],
      ],
      avoid: ['Counting retirement money as spending money. Taking it out early can cost tax and years of growth.', 'Resigning in anger. A week’s wait changes nothing, except perhaps your mind.'],
      open: { runway: [{ saved, need, once }] }, tools: ['runway', 'emergency', only({ in: 'gratuity', us: 'job-offer', uk: 'job-offer', ca: 'job-offer', au: 'redundancy' })], next: [LOST, SAFE, only({ in: 'office-health-cover', us: 'cobra', uk: 'leaving-a-job', ca: 'ei-regular', au: 'jobseeker' })],
      src: only({ in: [['Ministry of Labour and Employment', 'https://labour.gov.in/']], us: [['U.S. Department of Labor: Unemployment insurance', 'https://www.dol.gov/general/topic/unemployment-insurance']], uk: [['GOV.UK: Universal Credit sanctions', 'https://www.gov.uk/guidance/universal-credit-sanctions']], ca: [['Canada.ca: EI regular benefits', 'https://www.canada.ca/en/services/benefits/ei/ei-regular-benefit/eligibility.html']], au: [['Services Australia: JobSeeker Payment', 'https://www.servicesaustralia.gov.au/jobseeker-payment']] }),
    };
  });

  add('in us uk ca au', () => {
    const [bal, rate] = only({ in: [30000, 42], us: [2000, 22], uk: [1500, 24], ca: [2000, 20], au: [2500, 20] }), i = Math.round(bal * rate / 1200);
    return {
      g: CARD, id: 'missed-card-payment', t: 'I missed a credit card payment. What should I do?', d: 'Pay today, then make one call.', find: 'missed late credit card payment forgot to pay bill due date passed late fee remove credit score how many days grace',
      short: `Pay at least the minimum today, even if it is only a day late. Then call the bank and ask it to remove the late fee. On ${m(bal)} at ${rate}% a year, one month of interest is about ${m(i)}, so speed matters more than worry.`,
      fig: x.flow([['Pay now', 'At least the minimum. More if you can.'], ['Call', 'Ask to remove the fee.'], ['Automate', 'Set the minimum to be paid each month.']], 'Three steps, about ten minutes'),
      body: [
        ['What a late payment can do', only({
          in: ['Add a late fee, and interest on what you owe. New purchases may lose their interest-free days.', 'Lower your [[/credit-score|credit score]] once the bank reports it.', 'Lead to calls from the bank if it stays unpaid.'],
          us: ['Add a late fee and interest. You may lose your interest-free days on new purchases.', 'Go on your credit report, usually once it is 30 days late. Most bad marks can stay there for {{us-report-years}} years.', 'End a 0% offer early, if the card’s terms say so.'],
          uk: ['Add a late fee and interest.', 'Show on your [[/credit-score|credit file]], where a missed payment normally stays for {{uk-report-years}} years.', 'End a 0% offer early, if the card’s terms say so.'],
          ca: ['Add interest, and perhaps a higher interest rate.', 'End a promotional rate.', 'Lower your [[/credit-score|credit score]]. Late payments can stay on your report for up to {{ca-report-years}} years.', 'Lead the bank to cancel the card, if it keeps happening.'],
          au: ['Add a late fee and interest.', 'Go on your [[/credit-score|credit report]] if you pay more than {{au-late-days}} days after the due date. It stays there for {{au-late-years}} years.', 'Become a default, which is more serious, if a larger bill stays unpaid for {{au-default-days}} days or more.'],
        })],
        ['What to say on the phone', 'Say: “I missed the due date by mistake and paid today. I normally pay on time. Can you remove the late fee?” Many banks do this once for a good customer. If they say no, you have lost nothing.'],
        ['If you do not have the money', only({ in: 'Call before the next due date and ask for a longer plan at a lower rate. Do not take a [[/loan-apps|loan from an app]] to pay the card.', us: 'Ask the card company about a hardship plan. A non-profit credit counselor can help you for little or no money. See [[/pay-off-card-debt|paying off card debt]].', uk: 'Tell the bank that you are struggling. It must treat you fairly. Then talk to a [[/free-debt-help|free debt adviser]].', ca: 'Ask the bank for a lower rate or a longer plan. A non-profit credit counsellor can help. See [[/help-with-debt|help with debt]].', au: 'Ask the bank for a [[/hardship-request|hardship arrangement]]. Free help is on the [[/free-debt-help|National Debt Helpline]].' })],
      ],
      avoid: ['Waiting for the next bill to pay both. The interest and the damage grow each week.', 'Taking cash from the card to pay another bill. It usually costs a fee and interest from the first day.'],
      open: { card: [{ bal, rate }] }, tools: ['card', 'debt-order', 'budget'], next: only({ in: ['credit-card-minimum-due', 'credit-score', 'close-credit-card'], us: ['how-card-interest-works', 'raise-credit-score', 'pay-off-card-debt'], uk: ['minimum-payment', 'improve-credit-score', 'free-debt-help'], ca: ['credit-card-interest', 'improve-credit-score', 'help-with-debt'], au: ['credit-card-interest', 'improve-credit-score', 'hardship-request'] }),
      src: only({ in: [['Reserve Bank of India', 'https://www.rbi.org.in/']], us: [['CFPB: How long information stays on a report', 'https://www.consumerfinance.gov/ask-cfpb/how-long-does-information-stay-on-my-credit-report-en-323/']], uk: [['MoneyHelper: Credit card charges', 'https://www.moneyhelper.org.uk/en/everyday-money/credit/reclaiming-unfair-credit-card-charges']], ca: [['Canada.ca: Paying your credit card', 'https://www.canada.ca/en/financial-consumer-agency/services/credit-cards/pay-off-credit-card.html']], au: [['OAIC: Repayment history and defaults', 'https://www.oaic.gov.au/privacy/your-privacy-rights/credit-reporting/repayment-history-and-defaults']] }),
    };
  });

  add('in us uk', () => {
    const [rent, months, move, set] = only({ in: [22000, 3, 15000, 25000], us: [1600, 1, 1200, 800], uk: [950, 1, 450, 600] }), dep = rent * months, all = rent + dep + move + set;
    return {
      g: RENT, id: 'moving-costs', t: 'How much money do I need to move to a new city?', d: 'Rent, deposit, movers and the first month.', find: 'moving shift new city relocate cost how much money before moving deposit packers movers setup first month another city',
      short: `Plan for about ${(all / rent).toFixed(0)} months of rent in total. With rent of ${m(rent)}, that is around ${m(all)}: the first month, a deposit, the move and things for the home. Then keep one more month of costs for surprises.`,
      fig: x.bars([['First month’s rent', rent, m(rent)], ['Deposit', dep, m(dep)], [IN ? 'Movers and travel' : 'Movers or a van, and travel', move, m(move)], ['Things for the home', set, m(set)]], `An example with rent of ${m(rent)}`),
      body: [
        ['Costs that surprise people', only({
          in: ['A broker’s fee, which is often about one month of rent.', 'A deposit that differs a lot by city. Ask before you plan.', 'New school fees, a gas connection and society charges.', 'Two rents for a few weeks, if the dates do not match.'],
          us: ['An application fee for each apartment, and sometimes a pet fee.', 'Deposits for power or internet if you are new to the company.', 'Two rents for a few weeks, if the dates do not match.', 'A new driver’s license and car registration in a new state.'],
          uk: ['Two rents for a few weeks, if the dates do not match.', 'Council tax from the day you move in.', 'Storage, cleaning and a van at the end of the month, when prices are highest.', 'Travel to viewings.'],
        })],
        ['Is the new job worth the move?', 'A higher salary in a more expensive city can leave you with less. Put both cities into [[job-offer|the job offer tool]] with their rent. It shows what is really left.'],
        ['Before you go', ['Ask the new employer to pay for the move. Some do, but only if you ask before you sign.', 'Stay somewhere cheap for two weeks and see homes yourself.', only({ in: 'Get a written [[/rent-agreement|rent agreement]], and change the address on your bank account and Aadhaar.', us: 'Take photos of the old home when you leave, so that you [[/get-deposit-back|get the deposit back]].', uk: 'Take photos of the old home when you leave, so that you [[/get-deposit-back|get the deposit back]].' })]],
      ],
      avoid: ['Paying a deposit for a home that you or a friend has not seen. Fake listings are common.', 'Moving with only the first month’s money. The first salary may come five or six weeks later.'],
      tools: ['job-offer', 'goal', 'budget'], next: only({ in: ['how-much-rent', 'rent-agreement', 'rent-and-resale-scams'], us: ['how-much-rent', 'rental-scams', 'compare-job-offers'], uk: ['how-much-rent', 'before-you-rent', 'renters-rights'] }),
      src: only({ in: [['UIDAI: Update your Aadhaar', 'https://uidai.gov.in/']], us: [['FMCSA: Protect Your Move', 'https://www.fmcsa.dot.gov/protect-your-move']], uk: [['GOV.UK: Private renting', 'https://www.gov.uk/private-renting']] }),
    };
  });

  add('in uk ca au', () => {
    const net = only({ in: 60000, uk: 2400, ca: 4200, au: 5600 }), lo = net * 0.25, hi = net * (IN ? 0.3 : 0.35);
    return {
      g: RENT, id: 'how-much-rent', t: 'How much rent can I afford?', d: 'Start from what reaches your bank.', find: 'how much rent can i afford percent of salary 30 percent rule rent to income budget share flat',
      short: `Look at your ${PAY} after tax, not before. If ${m(net)} reaches your bank each month, rent of ${m(lo)} to ${m(hi)} leaves room for food, bills and savings. More than that can work, but something else must shrink.`,
      fig: x.split([['Rent', 30], ['Other must-pay costs', 30], ['Wants', 20], ['Savings and debts', 20]], 'One way to split what reaches your bank'),
      body: [
        ['Rent is not the whole price', [only({ in: 'Add society maintenance, electricity, water and the trip to work.', uk: 'Add council tax, energy, water, broadband and the trip to work.', ca: 'Add heat, hydro, internet, parking and tenant insurance, if they are not included.', au: 'Add power, internet, contents insurance and the trip to work.' }), 'A cheaper home far away can cost more than a closer one. Add the travel for a whole month before you compare.', ...(c === 'ca' ? ['Canada’s consumer agency suggests that rent and household costs together stay at or below about {{ca-rent-share}} of your pay before tax.'] : [])]],
        ['A simple test', `Live on the new rent for two months before you move. If the new home costs ${m(only({ in: 6000, uk: 250, ca: 400, au: 500 }))} more, put that amount aside on payday. If you manage without touching it, you can afford the home, and you have saved part of the deposit.`],
        ['When rent takes too much', only({ in: 'Share a flat, look one or two stations further, or ask for a longer agreement at a lower rent. If you pay rent and your salary has HRA, [[/claim-hra|check the tax benefit]].', uk: 'Share a home, look one or two stops further, and check if you can get [[/what-benefits-can-i-get|help with rent]].', ca: 'Share a home, look one or two stops further, or ask the city about lower-cost housing. If you already rent, check the [[/rent-increase|limit on increases]].', au: 'Share a home, look one or two stops further, and check if you can get [[/rent-assistance|Rent Assistance]].' })],
      ],
      avoid: ['Counting a bonus or overtime as rent money. The landlord wants the same amount in a bad month.', only({ in: 'Forgetting that rent often rises by an agreed percentage each year.', uk: 'Forgetting the deposit, which you need before you get the old one back.', ca: 'Signing for a year without reading how you can leave early.', au: 'Forgetting the bond, which you need before you get the old one back.' })],
      tools: ['budget', 'rent-or-buy', only({ in: 'salary', uk: 'take-home', ca: 'take-home', au: 'take-home' })], next: only({ in: ['rent-or-buy', 'rent-deposit-not-returned', 'monthly-budget'], uk: ['before-you-rent', 'rent-increase', 'behind-on-rent'], ca: ['renting-first-time', 'rent-increase', 'cannot-pay-rent'], au: ['renting-first-time', 'rent-increase', 'rent-assistance'] }),
      src: only({ in: [['Ministry of Housing and Urban Affairs', 'https://mohua.gov.in/']], uk: [['GOV.UK: Private renting', 'https://www.gov.uk/private-renting']], ca: [['Canada.ca: Renting your first apartment', 'https://www.canada.ca/en/financial-consumer-agency/services/renting-first-apartment.html']], au: [['Moneysmart: Budget planner', 'https://moneysmart.gov.au/budgeting/budget-planner']] }),
    };
  });

  add('in us uk', () => {
    const [pay, up] = only({ in: [800000, 10], us: [60000, 6], uk: [32000, 5] }), rise = (pay * up) / 100;
    return {
      g: only({ in: 'salary', us: 'work', uk: 'job' }), id: 'ask-for-raise', t: `How do I ask for ${IN ? 'a salary hike' : US ? 'a raise' : 'a pay rise'}?`, d: 'Bring numbers, choose the moment, name an amount.', find: 'ask for raise pay rise salary hike increment negotiate salary what to say boss how much percent',
      short: `Ask for a meeting, show what you did in numbers, and name an amount. A ${up}% rise on ${m(pay)} is ${m(rise)} a year before tax, every year from now on. Few other half-hours pay as well.`,
      fig: x.flow([['Collect', 'Three results, with numbers.'], ['Compare', 'What do similar jobs pay?'], ['Ask', 'Name an amount and stop talking.'], ['Agree', 'Get it in writing, with a date.']], 'Four steps'),
      body: [
        ['What to say', `“In the last year I did A, B and C. Similar jobs here pay between X and Y. I would like my ${PAY} to be Z. Can we agree on that?” Then wait. Silence feels long, but it is not your job to fill it.`],
        ['Choose the moment', ['After a good result, or when your work has grown.', 'Six to eight weeks before the yearly review, while the budget is still open.', 'Not by message, and not on a bad day for the company.']],
        ['If the answer is no', ['Ask what must happen for a yes, and by when. Write it down and send it to your manager.', 'Ask for something else: more days off, a course, a better title or work from home.', 'Look at other jobs. An offer in your hand tells you what you are worth, even if you stay.']],
      ],
      avoid: ['Talking about your rent or loan. Talk about your work.', 'Threatening to leave when you do not mean it.'],
      open: { 'pay-rise': [{ pay, x: up }] }, tools: ['pay-rise', 'job-offer', IN ? 'salary' : 'take-home'], next: only({ in: ['ctc-and-in-hand', 'inflation', 'first-salary'], us: ['compare-job-offers', 'smaller-paycheck', '401k-match'], uk: ['payslip', 'leaving-a-job', 'minimum-wage'] }),
      src: only({ in: [['National Career Service', 'https://www.ncs.gov.in/']], us: [['Bureau of Labor Statistics: Wages by job', 'https://www.bls.gov/oes/earnings.htm']], uk: [['Acas: Asking for a pay rise', 'https://www.acas.org.uk/']] }),
    };
  });

  add('in uk', () => {
    const [was, now, x1] = only({ in: [50000, 65000, 15000], uk: [2100, 2500, 400] });
    return {
      g: START, id: 'spending-creeps-up', t: 'I earn more now. Why is there still nothing left?', d: 'Costs grow quietly with your pay.', find: 'expenses increasing monthly spending more earn more nothing left lifestyle inflation creep money disappears where does my money go cannot save salary increased',
      short: `When pay goes up, costs often follow: a better flat, more orders, one more ${IN ? 'EMI' : 'subscription'}. Nobody decides it, so nobody stops it. Move half of every rise to savings on payday, and you can enjoy the other half without guilt.`,
      fig: x.vs('Without a plan', [`Pay goes from ${m(was)} to ${m(now)} a month`, `Costs grow by ${m(x1)}`, 'Savings stay the same'], 'With a plan', [`Pay goes from ${m(was)} to ${m(now)} a month`, `${m(x1 / 2)} goes to savings on payday`, `${m(x1 / 2)} is yours to spend`]),
      body: [
        ['Find the leak in 20 minutes', ['Open your bank statement from this month and from the same month last year.', 'Write down every regular payment that is new.', 'Mark the ones you would not buy again today. Stop those first.']],
        ['Prices or habits?', `Some of it is not your fault, because [[/${only({ in: 'inflation', uk: 'why-prices-rise' })}|prices rise]] too. If you buy the same things and pay more, it is prices. If you buy more things, it is habit. Only the second one is quick to change.`],
        ['Make it automatic', `Set up a transfer for the day after payday. ${m(x1 / 2)} a month is ${m(x1 * 6)} a year, before any interest. What you do not see in your account, you do not spend.`],
      ],
      avoid: ['Cutting everything at once. It lasts two weeks.', `Taking a new ${IN ? 'EMI' : 'loan'} because the monthly amount looks small. It takes the next rise before you get it.`],
      tools: ['small-costs', 'budget', 'pay-rise'], next: only({ in: ['monthly-budget', 'emergency-fund', 'no-cost-emi'], uk: ['make-a-budget', 'cancel-subscriptions', 'emergency-savings'] }),
      src: only({ in: [['RBI: Financial education', 'https://www.rbi.org.in/']], uk: [['MoneyHelper: Budget planner and other tools', 'https://moneyhelper.org.uk/en/tools-and-calculators']] }),
    };
  });

  add('uk ca au', () => {
    const [rate, more] = only({ uk: [4.75, 200], ca: [4.5, 300], au: [6, 400] });
    return {
      g: 'invest', id: 'overpay-or-invest', t: 'Should I pay off my mortgage early or invest?', d: 'A sure saving against a likely gain.', find: 'pay off mortgage early or invest extra money repay loan or invest overpay mortgage vs investing prepay',
      short: `Extra mortgage money gives you a sure saving at your loan’s rate. Investing may earn more, but nobody can promise it. If your mortgage is at ${rate}%, investments must earn more than that every year, after tax and fees, to win.`,
      fig: x.vs('Extra on the mortgage', ['The saving is certain', 'You are free of the loan sooner', 'The money is hard to get back'], 'Invest it', ['May grow more over many years', 'Can fall just when you need it', 'Easier to take out']),
      body: [
        ['First, three things that come before both', ['Clear credit cards. They cost far more than a mortgage.', `Keep [[/${SAFE}|emergency savings]].`, only({ uk: 'Take all the pension money your employer offers to match. See [[/workplace-pension|workplace pension]].', ca: 'Take all the money your employer offers to match. See [[/workplace-pension|workplace pension]].', au: 'Check that your super is being paid. See [[/super-not-paid|unpaid super]].' })]],
        ['Check the rules of your loan', only({ uk: 'Many fixed deals let you pay only up to 10% extra each year without a charge. Read your offer or ask the lender. See [[/overpay-mortgage|overpaying]].', ca: 'Most mortgages limit how much extra you can pay each year. Going over can mean a [[/mortgage-penalty|penalty]].', au: 'With an [[/offset-or-redraw|offset account]], you save the same interest and can still use the money. Fixed loans often limit extra payments.' })],
        ['You do not have to choose', `Many people split the money. With ${m(more)} extra a month, half can go to the loan and half to investments. You will never be completely wrong.`],
      ],
      avoid: ['Investing money you need within five years.', 'Comparing the loan’s rate with last year’s best fund. Use a careful guess.'],
      tools: ['pay-or-invest', 'mortgage', 'sip'], next: only({ uk: ['overpay-mortgage', 'start-investing', 'emergency-savings'], ca: ['pay-mortgage-faster', 'which-goal-first', 'start-investing'], au: ['pay-off-home-faster', 'offset-or-redraw', 'start-investing'] }),
      src: only({ uk: [['MoneyHelper', 'https://www.moneyhelper.org.uk/en']], ca: [['Canada.ca: Paying down your mortgage faster', 'https://www.canada.ca/en/financial-consumer-agency/services/mortgages/pay-mortgage-faster.html']], au: [['Moneysmart: Pay off your mortgage faster', 'https://moneysmart.gov.au/home-loans/pay-off-your-mortgage-faster']] }),
    };
  });

  add('us ca au', () => {
    const [cost, n, guest, per] = only({ us: [18000, 24, 80, 120], ca: [16000, 24, 70, 120], au: [20000, 24, 80, 130] }), mo = Math.ceil(cost / n / 10) * 10;
    return {
      g: 'family', id: 'wedding-cost', t: 'How do we pay for a wedding without debt?', d: 'Set the amount first, then the guest list.', find: 'wedding cost budget save for marriage how much guests loan pay getting married average engagement',
      short: `Agree on one total before you book anything, and divide it by the months you have. ${m(cost)} in ${n} months is about ${m(mo)} a month together. If that is too much, change the guest list first. It decides most of the bill.`,
      fig: x.bars([[`${guest} guests at ${m(per)} each`, guest * per, m(guest * per)], [`${guest - 20} guests`, (guest - 20) * per, m((guest - 20) * per)], [`${guest - 40} guests`, (guest - 40) * per, m((guest - 40) * per)]], `Food and drinks at ${m(per)} a guest`),
      body: [
        ['An order that works', ['Decide the total, and who pays for which part.', 'Write the guest list. Each guest adds food, a chair, a drink and often a bigger room.', 'Book the place and the food. Then share what is left between photos, clothes and music.', 'Keep 10% unspent for surprises.']],
        ['Ways to pay less', ['Marry on a Friday, a Sunday or in a quiet month.', 'Ask for the full price in writing, with tax, service and tips.', 'Pay deposits by credit card if you clear it in full, because a card can help if a business closes.']],
        ['Before you borrow', `A loan of ${m(cost)} means that you pay for the day for years, with interest. A smaller wedding and a clear start are a better gift to each other. Talk about [[/${only({ us: 'money-in-marriage', ca: 'money-as-a-couple', au: 'couple-money' })}|money as a couple]] first.`],
      ],
      avoid: ['Paying the whole price months before the day. Pay in parts.', 'Counting on gift money to cover the bill.'],
      open: { goal: [{ goal: cost, n: n / 12 }] }, tools: ['goal', 'goal-date', 'budget'], next: only({ us: ['money-in-marriage', 'make-a-budget', 'high-yield-savings'], ca: ['money-as-a-couple', 'make-a-budget', 'high-interest-savings'], au: ['couple-money', 'make-a-budget', 'best-savings-account'] }),
      src: only({ us: [['CFPB: Build a budget', 'https://www.consumerfinance.gov/consumer-tools/']], ca: [['Canada.ca: Making a budget', 'https://www.canada.ca/en/financial-consumer-agency/services/make-budget.html']], au: [['Moneysmart: Plan your spending', 'https://moneysmart.gov.au/budgeting']] }),
    };
  });
  return list;
};
