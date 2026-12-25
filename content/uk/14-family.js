module.exports = (x) => {
  const m = x.inr, U = x.P;
  return {
    id: 'family', name: 'Family', text: 'Babies, childcare, weddings, separation and money as a couple.',
    topics: [
      {
        id: 'having-a-baby', t: 'We are having a baby. What money can we get?', d: 'Leave, pay, grants and dates to remember.', find: 'maternity pay how much smp paternity leave maternity allowance sure start grant 500 baby costs pregnant',
        short: 'Many mothers get 39 weeks of maternity pay: {{uk-baby-share}} of pay for six weeks, then up to {{uk-maternity}} a week. Fathers and partners can get two weeks. Claim Child Benefit as soon as the baby is registered.',
        fig: x.flow([['25 weeks', 'Tell your employer'], ['Before the birth', 'Healthy Start, grant'], ['The birth', 'Register within 42 days'], ['Then', 'Child Benefit at once']], 'Dates to remember (in Scotland, register within 21 days)'),
        body: [
          ['Also ask for', ['Maternity Allowance, if you are self-employed or new in your job.', 'Free NHS prescriptions and dental care in pregnancy and for a year after.', 'Healthy Start: money each week for milk and fruit on a low income. Scotland has Best Start Foods.', 'The {{uk-sure-start}} Sure Start Maternity Grant for a first child, with some benefits. Scotland pays its own grant.', 'Shared Parental Leave, to split the time.']],
          ['Your contract may be better', 'Ask HR for the company’s maternity and paternity pay, and whether you must pay it back if you leave.'],
        ],
        avoid: ['Buying everything new. Babies use most things for weeks.', 'Waiting with Child Benefit. It goes back only three months.'],
        tools: ['maternity', 'budget', 'child-benefit'], next: ['child-benefit-explained', 'childcare-help', 'make-a-will'], src: [['GOV.UK: Maternity pay and leave', 'https://www.gov.uk/maternity-pay-leave'], ['Healthy Start', 'https://www.healthystart.nhs.uk/']],
      },
      {
        id: 'childcare-help', t: 'What help can I get with childcare costs?', d: '30 free hours, a 20% top-up, or Universal Credit.', find: '30 hours free childcare tax free childcare nursery 9 months eligibility 100000 universal credit 85% code reconfirm',
        short: 'In England, most working parents get 30 free hours a week in term time, from nine months until school. Tax-Free Childcare also adds £2 for every £8 you pay. On Universal Credit, you can get up to {{uk-care-credit}} back.',
        fig: x.vs('Tax-Free Childcare', ['20% off, up to {{uk-care-year}} a year per child', 'You can use it with the 30 hours', 'Not with Universal Credit'], 'Universal Credit childcare', ['Up to {{uk-care-credit}} back', 'You can use it with the 30 hours', 'Not with Tax-Free Childcare']),
        body: [
          ['Who is a “working parent”?', 'Each parent must earn at least about {{uk-care-week}} a week if aged 21 or over, and no more than {{uk-care-most}} a year.'],
          ['The date everyone misses', 'You must confirm your details every three months. Apply for the code before the term starts, not in the same week.'],
          ['Ask the nursery', 'What do you charge for meals, nappies and extra hours? “Free” often covers only 38 weeks.'],
          ['Scotland, Wales, Northern Ireland', 'They have their own free hours. Tax-Free Childcare is the same everywhere.'],
        ],
        avoid: ['Applying for Tax-Free Childcare while on Universal Credit without checking. It can end your claim.', 'Going £1 over {{uk-care-most}} without planning.'],
        tools: ['take-home', 'budget'], next: ['hundred-thousand-trap', 'child-benefit-explained', 'universal-credit'], src: [['GOV.UK: Childcare choices', 'https://www.childcarechoices.gov.uk/'], ['GOV.UK: Tax-Free Childcare', 'https://www.gov.uk/tax-free-childcare']],
      },
      {
        id: 'school-costs', t: 'Help with school meals, uniform and trips', d: 'Ask the school office. Nobody else will know.', find: 'free school meals universal credit september 2026 uniform grant school trip cannot afford holiday food haf',
        short: 'In England, children in families on Universal Credit can get free school meals. All infants already get them, up to Year 2. Many councils and schools also help with uniform and trips.',
        fig: x.flow([['School meals', 'Apply on your council’s site'], ['Uniform', 'Council grant or second-hand shop'], ['Trips', 'Ask the school in private'], ['Holidays', 'Free clubs with food']], 'What to ask for'),
        body: [
          ['Apply even if your child will not eat them', 'The school can also get more money for your child, called Pupil Premium. In some cases that depends on your income.'],
          ['Uniform', 'Schools in England must keep the cost down and limit items with a logo. Look for the school’s second-hand sale.'],
          ['Other countries', 'Wales gives free meals to all primary children. Scotland does so up to P5 and for others on low incomes. Both have uniform grants, and so does Northern Ireland.'],
        ],
        avoid: ['Keeping quiet out of shame. Schools are used to it.'],
        tools: ['budget'], next: ['what-benefits-can-i-get', 'crisis-fund', 'child-benefit-explained'], src: [['GOV.UK: Free school meals', 'https://www.gov.uk/apply-free-school-meals'], ['GOV.UK: School uniform help', 'https://www.gov.uk/help-school-clothing-costs']],
      },
      {
        id: 'couple-money', t: 'Should we have a joint account?', d: 'Handy for bills, but you share the debt too.', find: 'joint bank account couple living together money split bills credit score linked cohabit rights common law',
        short: 'A joint account is good for rent and bills. But either of you can take out all the money, you both owe all of the overdraft, and your credit records become linked.',
        fig: x.vs('A calm way', ['Each keeps an own account', 'One joint account for bills', 'Each pays in a fair part'], 'Be careful', ['One person holds everything', 'You do not know the debts', 'You must ask for your own money']),
        body: [
          ['What is fair?', 'If one earns £2,000 and the other £3,000 after tax, paying 40% and 60% of the bills is often fairer than half and half.'],
          ['Not married?', 'There is no “common law marriage”. If you split up or one dies, you may have no right to the home or the money. Write a will, and put names on papers.'],
          ['Controlled with money?', 'That is abuse, and it is a crime. Call the National Domestic Abuse Helpline, free at any hour: 0808 2000 247.'],
        ],
        avoid: ['Joining your money before you have both shown your debts.', 'Leaving a joint account open after a split.'],
        tools: ['budget'], next: ['make-a-will', 'divorce-money', 'marriage-allowance'], src: [['MoneyHelper: Couples', 'https://www.moneyhelper.org.uk/en/family-and-care/talk-money/sorting-out-money-with-your-partner']],
      },
      {
        id: 'wedding-cost', t: 'How do we pay for a wedding without debt?', d: 'Decide the total first, and then the guests.', find: 'wedding budget cost uk cheap wedding registry office save cancel insurance',
        short: 'Choose a total that you can save before the day. Then divide it. The number of guests changes the price more than anything else. At a register office, the legal part can cost under £100.',
        fig: x.split([['Place, food and drink', 50], ['Clothes and rings', 15], ['Photos and music', 15], ['Everything else', 20]], 'One way to divide the money'),
        body: [
          ['Three ways to pay less', ['Choose a weekday or a winter month.', 'Marry at the register office and have the party another day.', 'Invite 50 people for the day and more for the evening.']],
          ['Protect what you pay', 'Pay at least part of each deposit by credit card when it costs over {{uk-card-from}}. Look at wedding insurance early.'],
        ],
        avoid: ['Starting your marriage with a loan for one day.', 'Paying the whole price a year ahead.'],
        tools: ['goal', 'budget'], next: ['marriage-allowance', 'section-75-chargeback', 'couple-money'], src: [['GOV.UK: Marriages', 'https://www.gov.uk/marriages-civil-partnerships']],
      },
      {
        id: 'divorce-money', t: 'What happens to our money if we divorce?', d: 'Pensions, the home and the paper that ends it.', find: 'divorce split assets consent order pension house who gets separation cost mediation voucher clean break',
        short: 'You can agree it yourselves, but a court must approve it to make it final. Ask for a “consent order”. Without it, an ex can ask for money years later. Do not forget the pensions.',
        fig: x.flow([['List everything', 'Home, savings, debts, pensions'], ['Try to agree', 'A mediator can help'], ['Consent order', 'A judge checks it'], ['Then change', 'Will, pension, accounts']], 'The money side in England and Wales'),
        body: [
          ['Is it always half?', 'No. In England and Wales, a court starts with equal, and then looks at children, homes and needs. Scotland shares what was built during the marriage.'],
          ['Protect yourself now', ['Close or freeze joint cards and overdrafts.', 'Check the mortgage is still paid. You both owe all of it.', 'Ask the credit companies to remove the link after it is settled.']],
          ['Low income or abuse?', 'Ask about legal aid.'],
        ],
        avoid: ['Hiding money. A court can open the case again.', 'Leaving out pensions. They can be worth more than the house.'],
        tools: ['budget', 'affordability'], next: ['child-maintenance', 'make-a-will', 'couple-money'], src: [['GOV.UK: Money when a relationship ends', 'https://www.gov.uk/money-property-when-relationship-ends'], ['MoneyHelper: Divorce', 'https://www.moneyhelper.org.uk/en/family-and-care/divorce-and-separation']],
      },
      {
        id: 'child-maintenance', t: 'How does child maintenance work?', d: 'Agree it yourselves, or let the service do it.', find: 'child maintenance service calculator how much pay cms collect and pay fees not paying ex',
        short: 'The parent who does not have the child most of the time pays towards the costs. If you can agree, it is free. If not, the Child Maintenance Service works out the amount from tax records.',
        fig: x.vs('You agree together', ['No fees', 'You choose how and when', 'Write it down'], 'The service collects it', ['20% more for the parent who pays', '4% less for the parent who gets it', 'It can take it from wages']),
        body: [
          ['How much?', 'The free calculator on GOV.UK gives you a number in a few minutes. It looks at income, the number of children and the nights they stay.'],
          ['It does not lower your Universal Credit', 'Money you receive for a child does not count as income.'],
          ['They stop paying?', 'Tell the service at once. It can take money from pay or a bank account.'],
        ],
        avoid: ['Paying in cash with no record.', 'Stopping contact or money to punish the other parent.'],
        tools: ['budget'], next: ['divorce-money', 'child-benefit-explained', 'universal-credit'], src: [['GOV.UK: Child maintenance calculator', 'https://www.gov.uk/calculate-child-maintenance'], ['GOV.UK: Child Maintenance Service', 'https://www.gov.uk/child-maintenance-service']],
      },
    ],
  };
};
