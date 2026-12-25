module.exports = (x) => {
  const m = x.inr, S = 'https://www.servicesaustralia.gov.au/', M = 'https://moneysmart.gov.au/';
  return {
    id: 'family', name: 'Family and children', text: 'Money for babies, childcare, couples and hard times.',
    topics: [
      {
        id: 'having-a-baby', t: 'We are having a baby. What money can we get?', d: 'One claim covers most of it.', find: 'baby money pregnancy centrelink newborn payment parental leave pay claim before birth how much checklist',
        short: 'Make one claim with Centrelink up to three months before the birth. It covers Parental Leave Pay, Family Tax Benefit and the newborn payments. Add your baby to Medicare on the same form after the birth.',
        fig: x.flow([['3 months before', 'Start the claim'], ['Birth', 'Hospital gives the form'], ['Send it', 'Proof of birth'], ['Money', 'Leave pay and family help']], 'The order'),
        body: [
          ['Costs you can cut', ['Borrow clothes and buy a used pram. Buy a car seat new.', 'Public hospital is free with Medicare.', 'Ask your health fund early: there is a 12-month wait for births.']],
          ['Live on less now', 'Try to live on one income for three months before the birth. You save money and learn if it works.'],
        ],
        avoid: ['Claiming late. You can lose weeks of money.', 'Buying everything new.'],
        tools: ['budget'], next: ['parental-leave', 'family-tax-benefit', 'childcare-cost'], src: [['Services Australia: Having a baby', S + 'having-baby']],
      },
      {
        id: 'parental-leave', t: 'How does Parental Leave Pay work?', d: '26 weeks, and parents can share it.', find: 'paid parental leave 2026 26 weeks 130 days rate per week dad partner income limit work test super',
        short: 'For babies born from 1 July 2026, the government pays for up to {{au-ppl-days}} days, which is 26 weeks. It is {{au-ppl-week}} a week before tax. The tax office also adds super after the end of the year.',
        fig: x.flow([['{{au-ppl-days}} days', 'For both parents together'], ['Share', 'Some days are only for the other parent'], ['Use them', 'Before the child is two'], ['Super', 'Added later']], 'How it works'),
        body: [
          ['Who can get it?', 'You worked for about 10 of the 13 months before the birth, about one day a week. There is an income limit. If the mother earns too much, a family limit can still work.'],
          ['Your boss may pay too', 'You can have both. Ask at work, and give notice at least 10 weeks before.'],
        ],
        avoid: ['Forgetting the days that only the other parent can use.', 'Thinking that casuals and self-employed people cannot get it. They can.'],
        tools: ['take-home', 'budget'], next: ['having-a-baby', 'family-tax-benefit', 'low-income-super'], src: [['Services Australia: Parental Leave Pay', S + 'parental-leave-pay']],
      },
      {
        id: 'family-tax-benefit', t: 'What is Family Tax Benefit?', d: 'Money for each child, by income.', find: 'ftb part a part b how much per child fortnight income limit supplement lump sum july tax return deadline',
        short: 'It helps with the cost of children. Part A is for each child and depends on family income. Part B is for single parents and some families with one main income. You can take it every two weeks or once a year.',
        fig: x.vs('Part A', ['For each child', 'Up to {{au-ftb-young}} every two weeks, under 13', 'Family income counts'], 'Part B', ['For the family', 'Single parents, or one main income', 'Depends on the youngest child']),
        body: [
          ['Guess your income with care', 'If you guess too low, you must pay money back after July. If you are not sure, guess a little higher. You get the rest later.'],
          ['Do not miss the end', 'You must both send a tax return, or tell them that you do not need to, within one year. Then you also get a yearly extra payment for each child.'],
        ],
        avoid: ['Forgetting that a new partner’s income counts.', 'Missing vaccinations or health checks. The payment can be cut.'],
        tools: ['budget'], next: ['childcare-cost', 'report-income-centrelink', 'single-parent'], src: [['Services Australia: Family Tax Benefit', S + 'family-tax-benefit']],
      },
      {
        id: 'childcare-cost', t: 'How much childcare will the government pay?', d: 'Up to {{au-ccs-most}}, straight to the centre.', find: 'child care subsidy ccs percentage income 3 day guarantee second child 95% how much gap fee calculator family day care',
        short: 'With a family income up to {{au-ccs-full}}, it pays {{au-ccs-most}} of the fee up to a set hourly limit. It goes down slowly as you earn more and ends at {{au-ccs-end}}. Every family that can get it has three days a week.',
        fig: x.bars([x.fact('au-ccs-full'), 150000, 200000, 300000].map((v) => { const r = Math.max(0, x.fact('au-ccs-most') - Math.ceil(Math.max(0, v - x.fact('au-ccs-full')) / 5000)); return [m(v), r, 'about ' + r + '%']; }), 'What is paid, by family income'),
        body: [
          ['An example', `The fee is ${m(140)} a day and you get 75%. You pay ${m(35)}, plus anything above the hourly limit.`],
          ['Two small children?', 'The younger ones can get up to 30% more, up to {{au-ccs-second}}.'],
          ['Do this', 'Claim before the first day. Update your income when it changes. They keep back {{au-ccs-keep}} until the end of the year, so you may get money back.'],
        ],
        avoid: ['Paying for days you do not use. Ask if you can swap.', 'Choosing a centre only by the daily fee. Food and nappies may be extra.'],
        tools: ['budget', 'take-home'], next: ['family-tax-benefit', 'having-a-baby', 'single-parent'], src: [['Services Australia: Child Care Subsidy', S + 'child-care-subsidy']],
      },
      {
        id: 'single-parent', t: 'What help is there for single parents?', d: 'A payment until the youngest is 14.', find: 'parenting payment single rate youngest child 14 centrelink help single mum dad child support maintenance',
        short: 'Parenting Payment Single can support you until your youngest child is 14. You may also get Family Tax Benefit A and B, Rent Assistance, a concession card and child support. You can work a little and keep a part.',
        fig: x.flow([['Parenting Payment', 'Until the youngest is 14'], ['Family Tax Benefit', 'A and B'], ['Rent Assistance', 'If you pay rent'], ['Child support', 'From the other parent']], 'What can add up'),
        body: [
          ['Also ask about', ['Buying a home with a {{au-scheme-parent}} deposit: the [[/five-percent-deposit|deposit scheme]].', 'School costs help from your state.', 'Free legal help on parenting and property.']],
          ['A new partner', 'Tell Centrelink within 14 days. Their income counts from then.'],
        ],
        avoid: ['Not asking for child support because it is hard. It can change your family payment too.', 'Doing it all alone. Call Parentline in your state.'],
        tools: ['budget'], next: ['child-support', 'family-tax-benefit', 'separation-money'], src: [['Services Australia: Parenting Payment', S + 'parenting-payment']],
      },
      {
        id: 'child-support', t: 'How does child support work?', d: 'A formula, not a fight.', find: 'child support how much calculator nights care percentage not paying collect private agreement australia',
        short: 'Services Australia works it out from both incomes, the ages of the children and the nights with each parent. You can agree on your own, or let the agency collect it. Use its free online estimator first.',
        fig: x.flow([['Both incomes', 'After a set living amount'], ['Children', 'Number and ages'], ['Nights', 'With each parent'], ['Amount', 'For the year']], 'What goes into it'),
        body: [
          ['The other parent does not pay', 'Ask the agency to collect it. It can take money from pay, tax refunds or bank accounts, and stop trips overseas.'],
          ['Things changed?', 'A new job, less income or more nights: tell them at once. It usually changes only from the day you tell them.'],
        ],
        avoid: ['Paying in cash without a record.', 'Stopping payments because you cannot see the child. They are two separate things.'],
        tools: ['budget'], next: ['separation-money', 'single-parent', 'family-tax-benefit'], src: [['Services Australia: Child support', S + 'child-support-assessment']],
      },
      {
        id: 'couple-money', t: 'How should couples share money?', d: 'Fair is not always half and half.', find: 'couples finances split bills by income joint separate accounts moving in together de facto money talk',
        short: 'Talk about pay, debts and plans before you move in. Many couples share bills by income: if one earns 60% of the money, they pay 60% of the bills. Both keep some money of their own.',
        fig: x.bars([['Person A earns ' + m(90000), 60, '60% of bills'], ['Person B earns ' + m(60000), 40, '40% of bills']], 'Sharing by income'),
        body: [
          ['A money hour each month', 'Look at bills, savings and one plan. Keep it short. No blame.'],
          ['Living together counts', 'After about two years, or with a child, the law can treat you almost like a married couple. This matters for property, super and Centrelink.'],
        ],
        avoid: ['Signing for a partner’s loan because of love. You owe all of it.', 'Hiding debts.'],
        tools: ['budget', 'percentage'], next: ['joint-accounts', 'money-abuse', 'separation-money'], src: [['Moneysmart: Relationships and money', M + 'relationships-and-money']],
      },
      {
        id: 'separation-money', t: 'We are separating. How do I protect my money?', d: 'Copies first, then accounts.', find: 'divorce separation property split house super joint loan checklist time limit 12 months 2 years de facto',
        short: 'Make copies of bank, loan, tax and super papers. Open an account in your own name. Ask the bank to stop new spending on joint loans. Then get legal advice early, even if you agree on everything.',
        fig: x.flow([['Copies', 'Bank, tax, super, home'], ['Your account', 'And new passwords'], ['Joint debts', 'Tell the bank'], ['Advice', 'Free from Legal Aid']], 'The first weeks'),
        body: [
          ['What is shared?', 'The home, savings, debts and [[/what-is-super|super]] all count, whoever has them in their name. It is not always half.'],
          ['Time limits', 'You have 12 months after a divorce, or two years after a de facto relationship ends, to go to court about property.'],
          ['Make it official', 'Without court orders or a formal agreement, an ex-partner can come back years later.'],
        ],
        avoid: ['Moving out of the lease or loan only by leaving. You still owe.', 'Forgetting your will, super form and insurance.'],
        tools: ['budget', 'affordability'], next: ['child-support', 'money-abuse', 'super-death-nomination'], src: [['Moneysmart: Divorce or separation', M + 'family-and-relationships/divorce-and-separation-financial-checklist'], ['Family Relationships Online', 'https://www.familyrelationships.gov.au/']],
      },
      {
        id: 'money-abuse', t: 'My partner controls all the money', d: 'This is abuse, and there is help.', find: 'financial abuse controlling partner money coerced debt loan in my name help 1800respect bank',
        short: 'If you must ask for every dollar, or loans are made in your name, that is financial abuse. Call 1800RESPECT (1800 737 732) at any time. Banks have special teams that can help without telling your partner.',
        fig: x.vs('Signs', ['You cannot see the accounts', 'You must show every receipt', 'You signed under pressure', 'You may not work'], 'Safe steps', ['A secret account at another bank', 'Mail to a safe address', 'Copies of papers', 'Talk to 1800RESPECT']),
        body: [
          ['Debts you did not want', 'Tell the lender. If they should have seen that you were pushed or got no benefit, the debt can be cut or cancelled. A financial counsellor or AFCA helps for free.'],
          ['Need to leave?', 'See [[/leaving-violence|money to leave an unsafe home]].'],
        ],
        avoid: ['Changing everything on one day if you are not safe. Make a plan first.', 'Using a phone that they can open.'],
        tools: [], next: ['leaving-violence', 'separation-money', 'free-debt-help'], src: [['1800RESPECT', 'https://www.1800respect.org.au/'], ['Moneysmart: Financial abuse', M + 'living-in-retirement/financial-abuse']],
      },
      {
        id: 'family-loans', t: 'Should I lend money to family?', d: 'Lend only what you could give away.', find: 'lend money to friend family loan agreement not paying back written gift bank of mum and dad',
        short: 'Ask yourself: “What if it never comes back?” If that would hurt you, say no, or give a smaller amount as a gift. If you lend, write down the amount, the dates and what happens if they cannot pay.',
        fig: x.flow([['Ask', 'Can I lose it?'], ['Write', 'One page, both sign'], ['Transfer', 'By bank, not cash'], ['Check', 'Talk once a month']], 'If you say yes'),
        body: [
          ['How to say no', '“I love you, but I do not lend money. I can help you look at the bills on Sunday.”'],
          ['Are you older and on a pension?', 'Large gifts count for the pension for five years: more than {{au-gift-year}} in one year, or {{au-gift-five}} in five.'],
        ],
        avoid: ['Taking a loan in your name for someone else.', 'Going guarantor because “it is only a signature”.'],
        tools: ['loan'], next: ['guarantor-loan', 'couple-money', 'small-claims'], src: [['Moneysmart: Other ways to borrow', M + 'other-ways-to-borrow']],
      },
      {
        id: 'sudden-money', t: 'I got a large sum of money. What now?', d: 'Do nothing for three months.', find: 'inheritance windfall lump sum payout lottery what to do with money tax on inheritance australia redundancy payout',
        short: 'Put it in a normal savings account and wait. Tell few people. Then pay costly debts, fill your emergency money, and think about the home loan and super. Australia has no inheritance tax, but you may pay tax when you sell what you got.',
        fig: x.flow([['Wait', 'Three months in savings'], ['Debts', 'Cards first'], ['Safe', 'Six months of costs'], ['Grow', 'Home loan, super, funds'], ['Enjoy', 'A small part']], 'In this order'),
        body: [
          ['More than {{au-deposit-limit}}?', 'Divide it between banks, so all of it is [[/is-my-money-safe|protected]].'],
          ['On Centrelink?', 'Tell them within 14 days. It can change your payment.'],
        ],
        avoid: ['Saying yes to a “friend” with a great idea.', 'Buying a car on the first weekend.'],
        tools: ['mortgage', 'lumpsum'], next: ['financial-advice', 'is-my-money-safe', 'investment-scams'], src: [['Moneysmart', M]],
      },
      {
        id: 'school-costs', t: 'How can I pay for school costs?', d: 'Ask the school first. They hear it often.', find: 'school fees help uniforms excursions camp voucher back to school payment low income laptop saver plus',
        short: 'Public schools ask for money, but many payments are voluntary. Your state may help with uniforms, camps, sport or books. Saver Plus gives up to ' + m(500) + ' if you save for ten months and have a concession card.',
        fig: x.flow([['Ask the school', 'What must I pay?'], ['State help', 'Vouchers and payments'], ['Saver Plus', 'Your savings, doubled'], ['Used', 'Uniforms and books']], 'What to try'),
        body: [
          ['Spread the cost', 'Add up the year, divide by 26 pays, and move that amount each payday. January will be easier.'],
          ['Private school', 'Ask about bursaries and what happens if you lose your job. Many want a full term of notice.'],
        ],
        avoid: ['Paying for a camp with a payday loan.', 'Buying a new laptop before you ask what the school really needs.'],
        tools: ['goal', 'budget'], next: ['family-tax-benefit', 'single-parent', 'no-interest-loans'], src: [['Saver Plus', 'https://www.saverplus.org.au/']],
      },
    ],
  };
};
