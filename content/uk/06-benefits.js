module.exports = (x) => {
  const m = x.inr, U = x.P, cb = x.run('child-benefit', { kids: 2, income: 40000 }), f = x.fact;
  return {
    id: 'benefits', name: 'Benefits and help', text: 'Universal Credit, PIP, carers and extra help with bills.',
    topics: [
      {
        id: 'what-benefits-can-i-get', t: 'What benefits can I get?', d: 'A free check takes ten minutes, even if you work.', find: 'benefits calculator entitledto turn2us am i entitled missing out low income working help',
        short: 'Use a free, private calculator, such as Turn2us, entitledto or Policy in Practice. You need your income, rent, savings and council tax. Many people who work, own a home or have retired can get something.',
        fig: x.flow([['Get your numbers', 'Pay, rent, savings'], ['Use a calculator', 'No name needed'], ['Claim', 'Mostly on GOV.UK'], ['Ask for the extras', 'Council tax, water, broadband']], 'What to do'),
        body: [
          ['One claim opens other doors', 'Universal Credit or Pension Credit can also bring free school meals, help with council tax, cheaper broadband, free prescriptions and dental care, and the [[/winter-help|Warm Home Discount]].'],
          ['Not a UK citizen?', 'If your visa says “no recourse to public funds”, claiming can harm your stay. Get advice from Citizens Advice first.'],
        ],
        avoid: ['Paying someone to claim for you.', 'Thinking “I earn too much” without checking.', 'Waiting. Most benefits are not paid for the past.'],
        tools: ['budget', 'child-benefit'], next: ['universal-credit', 'lower-council-tax', 'pip'], src: [['GOV.UK: Benefits calculators', 'https://www.gov.uk/benefits-calculators'], ['Turn2us', 'https://www.turn2us.org.uk/']],
      },
      {
        id: 'universal-credit', t: 'How much is Universal Credit, and how is it worked out?', d: 'A basic amount, plus extras, minus part of your pay.', find: 'uc universal credit amount standard allowance taper 55p work allowance rent housing element children payment calculator',
        short: 'A single person aged 25 or over gets {{uk-uc-single}} a month before extras. You can get more for children, rent, childcare, illness or caring. As you earn more, it goes down slowly.',
        fig: x.bars([['Single, under 25', f('uk-uc-young'), '{{uk-uc-young}}'], ['Single, 25 or over', f('uk-uc-single'), '{{uk-uc-single}}'], ['Couple, one 25 or over', f('uk-uc-couple'), '{{uk-uc-couple}}'], ['Extra for each child', f('uk-uc-child'), '{{uk-uc-child}}']], 'Basic amounts each month'),
        body: [
          ['If you work', 'You lose {{uk-uc-taper}}p for each £1 of take-home pay. If you have a child or cannot work much because of your health, you can first earn {{uk-work-low}} a month (or {{uk-work-high}} with no help for rent) before it goes down.'],
          ['An example', `You have no children and take home £400 this month. {{uk-uc-taper}}% of £400 is ${m(4 * x.fact('uk-uc-taper'))}, so your payment is ${m(4 * x.fact('uk-uc-taper'))} lower. You are still ${m(400 - 4 * x.fact('uk-uc-taper'))} better off than without the work.`],
          ['More children', 'Since April 2026, there is no two-child limit. You can get the child amount for each child.'],
          ['What can go wrong', 'Paid twice in one month, for example before Christmas? Your next payment may be very low. Ask your work coach what to do.'],
        ],
        avoid: ['Moving from old benefits without advice, if you did not get a letter that tells you to.', 'Not telling them about changes. You will have to pay it back.'],
        tools: ['take-home', 'budget'], next: ['universal-credit-first-payment', 'savings-and-benefits', 'help-to-save'], src: [['GOV.UK: Universal Credit', 'https://www.gov.uk/universal-credit']],
      },
      {
        id: 'universal-credit-first-payment', t: 'How do I live until my first Universal Credit payment?', d: 'It takes about five weeks. Plan for them.', find: 'universal credit five week wait advance payment first payment how long claim landlord',
        short: 'The first payment comes about five weeks after you claim. You can ask for an advance and may get it within days, but it is a loan. You pay it back from later payments.',
        fig: x.flow([['Day 1', 'Claim online'], ['Week 1', 'Meeting at the jobcentre'], ['Month 1', 'They look at your income'], ['Week 5', 'First payment']], 'The first five weeks'),
        body: [
          ['Before you take the full advance', 'Ask what each payment will be when they take the loan back. Take only what you need.'],
          ['Tell people now', ['Your landlord: show the claim.', 'Your council: ask for help with council tax and the crisis fund.', 'Your energy company: ask for a later date.']],
          ['Rent', 'It comes to you with the rest, and you pay the landlord. If that worries you, ask for it to go straight to the landlord.'],
        ],
        avoid: ['Waiting to claim until your last pay has gone. The five weeks start only when you claim.', 'Leaving an account half made. You have 28 days to finish.'],
        tools: ['budget'], next: ['universal-credit', 'crisis-fund', 'behind-on-rent'], src: [['GOV.UK: Universal Credit', 'https://www.gov.uk/universal-credit/how-youre-paid']],
      },
      {
        id: 'savings-and-benefits', t: 'Can I have savings and still get benefits?', d: '{{uk-save-low}} and {{uk-save-high}} are the numbers to know.', find: 'savings limit universal credit 16000 6000 capital rules inheritance lump sum redundancy',
        short: 'For Universal Credit, savings under {{uk-save-low}} change nothing. From {{uk-save-low}} to {{uk-save-high}} you get a little less. Above {{uk-save-high}} you usually get nothing. A couple’s savings count together.',
        fig: x.scale([['Up to {{uk-save-low}}', 'No change', 'Your payment is the same'], ['{{uk-save-low}} to {{uk-save-high}}', 'A little less', '{{uk-save-step}} for each £250'], ['Over {{uk-save-high}}', 'Usually nothing', 'Some benefits still pay']], 'Savings and Universal Credit'),
        body: [
          ['An example', `With ${m(x.fact('uk-save-low') + 1000)}, you are £1,000 over. That is four lots of £250, so you get £${(4 * x.fact('uk-save-step')).toFixed(2)} less a month.`],
          ['Does not count', 'The home you live in, your things, and a pension pot you have not touched before State Pension age.'],
          ['Savings do not matter at all for', 'Child Benefit, PIP, Attendance Allowance, Carer’s Allowance and the State Pension.'],
        ],
        avoid: ['Giving money away to get under the limit. They can act as if you still had it.', 'Forgetting savings in a child’s or partner’s name when they ask.'],
        tools: ['budget'], next: ['universal-credit', 'help-to-save', 'pension-credit'], src: [['GOV.UK: Universal Credit', 'https://www.gov.uk/universal-credit/eligibility']],
      },
      {
        id: 'pip', t: 'What is PIP, and how do I claim it?', d: 'Not about your illness, but about your day.', find: 'personal independence payment how to fill in form points assessment daily living mobility rates adp scotland',
        short: 'PIP helps with the extra costs of a long illness or disability. You can work and have savings. They look at how hard everyday tasks are for you, not at the name of your illness.',
        fig: x.bars([['Daily living, lower', f('uk-pip-daily'), '{{uk-pip-daily}}'], ['Daily living, higher', f('uk-pip-daily-more'), '{{uk-pip-daily-more}}'], ['Getting around, lower', f('uk-pip-move'), '{{uk-pip-move}}'], ['Getting around, higher', f('uk-pip-move-more'), '{{uk-pip-move-more}}']], 'Each week. You can get one from each pair'),
        body: [
          ['How to fill in the form', ['Describe a bad day, not your best one.', 'Can you do it safely, well, again and again, and in a normal time? If not, say so.', 'Give real examples: “I dropped a hot pan twice last month.”', 'Send copies of letters from doctors. Keep a copy of the form.']],
          ['Scotland', 'You claim Adult Disability Payment instead, from Social Security Scotland.'],
          ['Over State Pension age?', 'Look at Attendance Allowance.'],
        ],
        avoid: ['Writing “I manage” when it takes pain or help.', 'Missing the date on the form. Call if you need more time.'],
        tools: [], next: ['benefit-refused', 'carers', 'attendance-allowance'], src: [['GOV.UK: PIP', 'https://www.gov.uk/pip'], ['Citizens Advice: PIP form', 'https://www.citizensadvice.org.uk/benefits/sick-or-disabled-people-and-carers/pip/help-with-your-claim/']],
      },
      {
        id: 'benefit-refused', t: 'My benefit was refused. How do I appeal?', d: 'Many people win. It costs nothing.', find: 'mandatory reconsideration appeal tribunal pip refused universal credit sanction decision wrong one month',
        short: 'Ask for a “mandatory reconsideration” within one month of the letter. If the answer is still no, appeal to an independent tribunal, again within one month. Many people win there.',
        fig: x.flow([['Read the letter', 'Which points are wrong?'], ['Ask them to look again', 'Within one month'], ['Appeal', 'Free, within one month'], ['The hearing', 'Phone, video or in person']], 'What to do'),
        body: [
          ['What helps most', 'New proof, such as a letter from someone who sees you every day. Say which answer is wrong and why, one by one.'],
          ['Late?', 'You can still ask, up to 13 months, if you have a good reason, such as illness.'],
          ['A sanction on Universal Credit', 'You can challenge it in the same way, and ask for a hardship payment.'],
        ],
        avoid: ['Giving up after the first no. Most people do, and that is why they lose.', 'Starting a new claim when you should appeal.'],
        tools: [], next: ['pip', 'universal-credit', 'free-debt-help'], src: [['GOV.UK: Challenge a decision', 'https://www.gov.uk/mandatory-reconsideration'], ['Citizens Advice', 'https://www.citizensadvice.org.uk/benefits/']],
      },
      {
        id: 'carers', t: 'I look after someone. What can I get?', d: 'Money, pension credits and a real limit on pay.', find: 'carers allowance earnings limit overpayment 35 hours look after parent carer support payment scotland',
        short: 'Carer’s Allowance is {{uk-carer}} a week if you care for someone for 35 hours or more and they get a disability benefit. You can earn up to {{uk-carer-earn}} a week. One pound more, and you lose it all for that week.',
        fig: x.scale([['Up to the limit', 'Full payment', 'You keep it all'], ['£1 over', 'Nothing', 'And you must pay it back']], 'Your weekly pay after tax, pension and care costs'),
        body: [
          ['The trap', 'Overtime, a bonus or a pay rise can take you over the limit. Tell the Carer’s Allowance Unit at once. Many carers got a large bill years later.'],
          ['Do you get a State Pension?', 'Then you may not get the money, but claim it anyway. It can raise your Pension Credit.'],
          ['Also ask for', ['A free carer’s assessment from the council.', 'Up to one week of unpaid carer’s leave a year from your job.', 'In Scotland: Carer Support Payment.']],
        ],
        avoid: ['Claiming without asking the person you care for. Some of their own benefits can go down.'],
        tools: ['take-home', 'budget'], next: ['pip', 'attendance-allowance', 'state-pension-gaps'], src: [['GOV.UK: Carer’s Allowance', 'https://www.gov.uk/carers-allowance'], ['Carers UK', 'https://www.carersuk.org/']],
      },
      {
        id: 'attendance-allowance', t: 'What is Attendance Allowance?', d: 'Help for older people that many never claim.', find: 'attendance allowance over 66 pension age disability help at home dementia elderly parent form',
        short: 'It is for people over State Pension age who need help with washing, dressing, eating or staying safe. It pays {{uk-pip-daily}} or {{uk-pip-daily-more}} a week. Income and savings do not matter.',
        fig: x.vs('Lower amount', ['You need help in the day', 'Or during the night'], 'Higher amount', ['You need help day and night', 'Or you may have 12 months or less to live']),
        body: [
          ['You do not need a carer', 'It is about the help you need, even if nobody gives it to you now. You can spend the money on anything.'],
          ['It can bring more', 'It can open Pension Credit, a lower council tax, and Carer’s Allowance for the person who helps you.'],
          ['Call first', 'If you ask for the form by phone and send it back within six weeks, they pay you from the day of the call. In Scotland it is Pension Age Disability Payment.'],
        ],
        avoid: ['Being too proud to write down the hard parts.', 'Waiting. You must have needed the help for six months, so start the form now.'],
        tools: [], next: ['pension-credit', 'carers', 'care-home-costs'], src: [['GOV.UK: Attendance Allowance', 'https://www.gov.uk/attendance-allowance'], ['Age UK', 'https://www.ageuk.org.uk/']],
      },
      {
        id: 'child-benefit-explained', t: `Should I claim Child Benefit if I earn over ${m(x.P.child.from)}?`, d: 'Yes, claim it, even if you choose no payments.', find: 'high income child benefit charge 60000 80000 claim national insurance credits newborn back date',
        short: `Yes. You lose part of the money when one parent earns over ${m(U.child.from)}, and all of it at ${m(U.child.to)}. But the claim also protects your State Pension if you stay at home.`,
        fig: x.bars([['One child', U.child.first * 52, m(U.child.first * 52)], ['Two children', (U.child.first + U.child.next) * 52, m((U.child.first + U.child.next) * 52)], ['Three children', (U.child.first + U.child.next * 2) * 52, m((U.child.first + U.child.next * 2) * 52)]], 'In a year, before any charge'),
        body: [
          ['Whose income counts?', `Only the higher one of the two. Two parents on ${m(55000)} each keep it all.`],
          ['A pension payment can help', `Money you put into a pension lowers the income that counts. If you earn ${m(65000)} and put ${m(5000)} in, you can keep all of it.`],
          ['How to pay the charge', 'You can now pay it through your tax code. You do not need a tax return only for this.'],
          ['New baby?', 'Claim at once. It is only paid back for three months.'],
        ],
        avoid: ['Not claiming at all. A parent with no pay can lose years of State Pension.', 'Forgetting to tell HMRC if a child of 16 or over stays at school.'],
        tools: ['child-benefit', 'take-home'], next: ['childcare-help', 'having-a-baby', 'state-pension-gaps'], src: [['GOV.UK: Child Benefit', 'https://www.gov.uk/child-benefit'], ['GOV.UK: The charge', 'https://www.gov.uk/child-benefit-tax-charge']],
      },
      {
        id: 'crisis-fund', t: 'How do I get emergency money from the council?', d: 'For food, heating, a cooker or rent. You do not pay it back.', find: 'crisis and resilience fund household support fund council emergency grant discretionary housing payment food vouchers welfare fund',
        short: 'In England, ask your council for the Crisis and Resilience Fund. It replaced the Household Support Fund in April 2026. Each council has its own rules and form. You do not need to get benefits.',
        fig: x.vs('It can help with', ['Food and heating', 'A bed, cooker or fridge', 'A gap in your rent', 'A move after a crisis'], 'It usually cannot', ['Pay cards and loans', 'Pay you every month', 'Decide in one minute']),
        body: [
          ['Where to ask', ['England: search for your council’s name and “crisis fund”.', 'Scotland: Scottish Welfare Fund.', 'Wales: Discretionary Assistance Fund.', 'Northern Ireland: Discretionary Support.']],
          ['Help them say yes', 'Say what happened, what you need this week, and what you have already tried. Send a bank statement.'],
        ],
        avoid: ['Texts with a link that promise a “cost of living payment”. They are scams.', 'Waiting for the last day. Some councils run out of money.'],
        tools: ['budget'], next: ['no-money-before-payday', 'winter-help', 'behind-on-rent'], src: [['GOV.UK: Find your council', 'https://www.gov.uk/find-local-council']],
      },
      {
        id: 'winter-help', t: 'What help is there with heating in winter?', d: 'Three payments with similar names.', find: 'winter fuel payment warm home discount cold weather payment eligibility 35000 income pensioners 2026 2027',
        short: 'Winter Fuel Payment is for people over State Pension age. The Warm Home Discount takes {{uk-warm-home}} off your electricity bill if your income is low. Cold Weather Payments come when it freezes for a week.',
        fig: x.bars([['Winter Fuel Payment, up to', 300, '£300'], ['Warm Home Discount', 150, '£150'], ['Cold Weather Payment, each cold week', 25, '£25']], 'What each one gives'),
        body: [
          ['Winter Fuel Payment', 'For winter 2026 to 2027, it is for people born on or before 27 June 1960. It usually comes by itself. If your own income is over {{uk-winter-limit}}, HMRC takes it back through tax.'],
          ['Warm Home Discount', 'For people with Pension Credit or a low-income benefit. In England and Wales, it usually comes by itself.'],
          ['Scotland', 'You get Pension Age Winter Heating Payment and Winter Heating Payment instead.'],
        ],
        avoid: ['Any text that says “apply now for your winter payment”. Real ones do not come that way.', 'Not turning the heating on because of fear of the bill. Ask your supplier for help instead.'],
        tools: ['budget'], next: ['pension-credit', 'cannot-pay-energy-bill', 'cut-energy-bill'], src: [['GOV.UK: Winter Fuel Payment', 'https://www.gov.uk/winter-fuel-payment'], ['GOV.UK: Warm Home Discount', 'https://www.gov.uk/the-warm-home-discount-scheme']],
      },
    ],
  };
};
