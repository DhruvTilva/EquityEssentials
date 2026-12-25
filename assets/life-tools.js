/* Three tools for everyday life, in every country: what to do first with money, how long money lasts without pay, and what small regular costs add up to.
   To take them out: remove this file, its script line in the five country pages, their lines in content/, and run tools/stamp.py. */
(function () {
  const EE = window.EE, { CO, F, months, add, H } = EE, { money, perc, count, pick, plural } = H, c = CO.id, IN = c === 'in', only = (x) => x[c], zero = { zero: true };
  const D = only({ in: [60000, 38000, 50000, 40000], us: [4500, 3300, 3000, 4000], uk: [2400, 1800, 1500, 1800], ca: [4200, 3100, 3000, 3500], au: [5600, 4100, 4000, 4500] });
  const NEED = 'Rent or home loan, food, bills, travel, insurance and the least you must pay on loans.';
  // Money that an employer adds only if you put money in too. India's PF is not a choice for most people.
  const MATCH = only({ us: 'Does your employer add money to your 401(k) if you do?', uk: 'Would your employer pay more into your pension if you do?', ca: 'Does your employer add money to a group RRSP or pension if you do?' });

  const next = {
    id: 'next-step', cat: 'daily', name: 'What should I do first?', d: 'Find the next step for your money.', icon: '<path d="M4 20h5v-5h5v-5h5V5"/><path d="M15 5h5v5"/>',
    q: 'What should I do first with my money?',
    f: [money('pay', 'Money you get each month, after tax', D[0]), money('need', 'Must-pay costs each month', D[1], { help: NEED }), money('saved', 'Savings you can reach within a few days', D[2], zero), money('debt', 'Credit card and other costly debt', D[3], { zero: true, help: 'Cards you do not clear in full, and loans above about 12% a year. Leave out a home loan.' }),
      ...(MATCH ? [pick('match', MATCH, { no: 'No, or I do not know', yes: 'Yes, and I already get all of it', miss: 'Yes, but I do not get all of it' }, { d: 'no' })] : []), pick('dep', 'Does anyone live on your income?', { no: 'No', cover: 'Yes, and I have life insurance', yes: 'Yes, and I have no life insurance' }, { d: 'no' })],
    run(v) {
      const left = v.pay - v.need, list = [], step = (n, does, amt, why) => list.push({ n, does, amt, why });
      if (left <= 0) step('Close the monthly gap', left < 0 ? `${F.inr(-left)} a month short` : 'Nothing is left over', 0, `Your must-pay costs ${left < 0 ? 'are more than' : 'use all of'} your pay. Until that changes, no other step can work. Look at the biggest cost first, and ask lenders for help before you miss a payment.`);
      const one = Math.max(0, v.need - v.saved), three = Math.max(0, v.need * 3 - Math.max(v.saved, v.need));
      if (one) step('Save one month of costs', `${F.inr(one)} to go`, one, 'With one month of costs kept aside, a repair or a late salary does not go on a credit card.');
      if (v.match === 'miss') step('Take all of your employer’s money', 'Ask payroll how much', 0, 'It is part of your pay. If you do not put in your share, you do not get it.');
      if (v.debt) step('Clear the costly debt', `${F.inr(v.debt)} to go`, v.debt, 'Few investments earn as much as a credit card costs. Pay the highest rate first.');
      if (three) step('Save three months of costs', `${F.inr(three)} more`, three, 'Three months of costs gives you time if you lose your job or fall ill.');
      if (v.dep === 'yes') step('Get plain life cover', 'Compare a few prices', 0, 'If your pay stopped for good, the people who live on it would still have bills.');
      step('Invest for the future', 'Every month', 0, 'With costly debt gone and savings in place, you can leave invested money alone for years.');
      const [a] = list, time = a.amt && left > 0 ? Math.ceil(a.amt / left) : 0;
      return { main: ['Do this first', a.n, 'x'], tone: left <= 0 ? -1 : 0, rows: [...list.map((s, i) => [`${i + 1}. ${s.n}`, s.does, 'x']), ['Left over each month', left, 'inr']], say: `${a.why}${time ? ` If you use all of the ${F.inr(left)} you have left each month, it takes about ${months(time)}${a.n === 'Clear the costly debt' ? ', and a little longer with interest' : ''}.` : ''}` };
    },
    about: 'It puts the usual money steps in order for you, and leaves out the ones you have done. Do one step at a time.',
    how: 'The order is: cover your monthly costs, keep one month aside, take free employer money, clear costly debt, build three months of savings, protect your family, then invest.',
    watch: 'This is a common order and not advice made for you. If a debt could cost you your home, power or freedom, deal with that one first.',
    rel: ['budget', 'emergency', 'debt-order'],
  };

  const R = only({ in: [250000, 38000, 0, 15000], us: [14000, 3300, 0, 800], uk: [7000, 1800, 0, 300], ca: [12000, 3100, 0, 600], au: [16000, 4100, 0, 700] });
  const runway = {
    id: 'runway', cat: 'daily', name: 'Months without pay', d: 'See how long your money lasts if your salary stops.', icon: '<path d="M7 3h10M7 21h10M8 3c0 5 8 5 8 9s-8 4-8 9M16 3c0 5-8 5-8 9s8 4 8 9"/>',
    q: 'How long can I live without a salary?',
    f: [money('saved', 'Savings you can use', R[0], { zero: true, help: 'Leave out retirement money and anything you cannot take out quickly.' }), money('need', 'Must-pay costs each month', R[1], { help: NEED }), money('come', 'Money that still comes in each month', R[2], { zero: true, help: 'A partner’s pay, rent, part-time work or a benefit you are sure to get.' }), count('n', 'How many months do you want to last?', 6, { int: true, max: 60 }),
      money('last', 'Last pay and other money you will get once', 0, zero), money('once', 'Costs you will have once', R[3], { zero: true, help: only({ in: 'Health insurance of your own, moving, a course or money owed for a short notice.', us: 'Health insurance until a new job, moving or a course.', uk: 'Moving, a course, or training costs you must pay back.', ca: 'Moving, a course, or health cover you lose.', au: 'Moving, a course, or a bond.' }) })],
    run(v) {
      const pot = v.saved + v.last - v.once, gap = v.need - v.come, whole = gap > 0 ? Math.max(0, Math.floor(pot / gap)) : Infinity, short = Math.max(0, gap * v.n - pot), cut = v.need * 0.8 - v.come, less = cut > 0 ? Math.max(0, Math.floor(pot / cut)) : Infinity, say = (n) => (n > 600 ? 'More than 50 years' : n ? months(n) : 'Less than a month');
      if (gap <= 0) return { main: ['Your money lasts', 'As long as this money comes in', 'x'], tone: 1, rows: [['Left over each month', -gap, 'inr'], ['Money you start with', pot, 'inr']], say: 'The money that still comes in covers your costs. Keep your savings for a surprise, and check how sure that income is.' };
      const N = Math.min(24, Math.max(v.n, Math.min(whole, 60) + 1)), x = [...Array(N + 1).keys()];
      return {
        main: ['Your money lasts', say(whole), 'x'], tone: whole >= v.n ? 1 : -1,
        rows: [['Money you start with', pot, 'inr'], ['Used each month', gap, 'inr'], [`Needed for ${plural(v.n, 'month')}`, gap * v.n, 'inr'], ...(short ? [['Still to save', short, 'inr']] : [['Left after that', pot - gap * v.n, 'inr']]), ['If you spend 20% less, it lasts', less === Infinity ? 'As long as this money comes in' : say(less), 'x']],
        say: `${pot < 0 ? 'Your one-time costs are more than the money you have.' : whole >= v.n ? `You can cover the ${plural(v.n, 'month')} you want.` : `That is less than the ${plural(v.n, 'month')} you want. Save ${F.inr(short)} more, or lower your costs, before you stop working.`} Finding work often takes longer than people expect, so start with a margin.`,
        chart: pot > 0 ? { x, xl: 'Month', series: [{ n: 'Money left', d: x.map((i) => Math.max(0, pot - gap * i)) }] } : undefined,
      };
    },
    about: 'Use it before you resign, take a break or start a business, or when a job has ended.',
    how: 'Money lasts = (savings + last pay − one-time costs) ÷ (monthly costs − money that still comes in). Only full months are counted.',
    watch: only({ in: 'Health insurance from your office usually ends on your last day. Buy your own cover before you leave. Tax on your last pay is not counted.', us: 'If you quit, most states pay no unemployment benefit unless you had a good reason. Health insurance can be a big new cost. Tax is not counted.', uk: 'If you leave a job without a good reason, Universal Credit can be cut for about three months or longer. Tax is not counted.', ca: 'If you quit without just cause, you normally cannot get EI regular benefits. Tax is not counted.', au: 'If you leave a job by choice, you may wait longer for JobSeeker. Tax is not counted.' }),
    rel: ['emergency', 'budget', ...(IN ? ['gratuity'] : c === 'uk' || c === 'au' ? ['redundancy'] : ['job-offer'])],
  };

  const S = only({ in: [500, 800, 1500, 2000, 600, 3000], us: [45, 120, 40, 150, 35, 180], uk: [25, 45, 30, 90, 20, 120], ca: [45, 90, 45, 140, 30, 150], au: [40, 85, 60, 150, 35, 160] });
  const small = {
    id: 'small-costs', cat: 'daily', name: 'Subscriptions and small costs', d: 'See what small regular costs add up to.', icon: '<path d="M5 3h14v18l-3-2-2 2-2-2-2 2-2-2-3 2z"/><path d="M9 8h6M9 12h6"/>',
    q: 'How much do my subscriptions and small costs add up to?',
    f: [money('tv', 'Films, music and games, per month', S[0], zero), money('net', 'Phone and internet, per month', S[1], zero), money('gym', 'Gym, classes and clubs, per month', S[2], zero), money('food', IN ? 'Food orders, tea and snacks, per month' : 'Takeaway, coffee and snacks, per month', S[3], zero), money('app', 'Apps, cloud storage and other, per month', S[4], zero), money('year', 'Memberships you pay once a year', S[5], zero), perc('cut', 'How much of this could you stop?', 25, { zero: true, max: 100 }), perc('r', 'What savings could earn in a year', only({ in: 7, us: 4, uk: 4, ca: 3, au: 4 }), { zero: true, max: 30 })],
    run(v) {
      const mo = v.tv + v.net + v.gym + v.food + v.app + v.year / 12, yr = mo * 12, save = (yr * v.cut) / 100, i = v.r / 1200, grow = i ? (save / 12) * ((1 + i) ** 120 - 1) / i : save * 10, top = [['Films, music and games', v.tv * 12], ['Phone and internet', v.net * 12], ['Gym, classes and clubs', v.gym * 12], [IN ? 'Food orders, tea and snacks' : 'Takeaway, coffee and snacks', v.food * 12], ['Apps and other', v.app * 12], ['Yearly memberships', v.year]].sort((a, b) => b[1] - a[1])[0];
      if (!yr) return { err: 'Type at least one cost.' };
      return { main: ['You spend in a year', yr, 'inr'], rows: [['Each month', mo, 'inr'], [`Biggest: ${top[0].toLowerCase()}`, top[1], 'inr'], ...(save ? [['You could keep each year', save, 'inr'], ['Kept for 10 years, with interest', grow, 'inr']] : [])], say: save ? `Stopping ${F.num(v.cut)}% of this gives you ${F.inr(save)} back every year. Start with the ones you did not use last month.` : `${top[0]} cost you the most. Stop the ones you did not use last month.` };
    },
    about: 'Small payments are easy to forget because each one looks harmless. A yearly total makes the choice easier.',
    how: 'All monthly costs × 12, plus what you pay once a year.',
    watch: `Look through one full ${IN ? 'bank and UPI' : 'bank and card'} statement, because yearly renewals are easy to miss. Check what a contract charges if you leave early.`,
    rel: ['budget', 'delay', 'goal-date'],
  };
  add([next, runway, small], { runway: ['last', 'once'], 'small-costs': ['r'] });
})();
