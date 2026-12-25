module.exports = (x) => {
  const m = x.inr;
  return {
    id: 'family', name: 'Family and life events', text: 'Marriage, children, parents, and when someone dies.',
    topics: [
      {
        id: 'having-a-baby', t: 'How do I prepare my money for a baby?', d: 'What to do before the birth, and in the first 30 days.', find: 'baby cost birth hospital parental leave fmla newborn insurance add child budget pregnancy',
        short: 'Find out what the birth will cost with your plan, how much leave is paid, and what child care costs near you. After the birth, add the baby to your health insurance within 30 days.',
        fig: x.flow([['Before', 'Check leave, plan and child care'], ['In the hospital', 'Ask for the Social Security number'], ['Within 30 days', 'Add the baby to your insurance'], ['This year', 'Will, life insurance and tax credit']], 'What to do, and when'),
        body: [
          ['Leave', 'Federal law gives many workers up to 12 weeks, but without pay. Some states and employers pay part of it. Ask HR, and look at your state’s program.'],
          ['Money you may get', ['The [[/child-tax-credit|Child Tax Credit]] for the whole year, even if the baby comes on December 31.', 'The [[/trump-accounts|{{newborn-deposit}} government deposit]] for a new child.', '[[/wic|WIC]], for food and formula.', 'Medicaid for pregnancy, which has higher income limits.']],
        ],
        avoid: ['Missing the 30 days. The baby could be without cover until next year.', 'Buying everything new.', 'Waiting until birth to look for child care. Lists can be a year long.'],
        tools: ['budget', 'take-home'], next: ['child-care-costs', 'trump-accounts', 'life-insurance'], src: [['Department of Labor: Family leave', 'https://www.dol.gov/agencies/whd/fmla']],
      },
      {
        id: 'child-care-costs', t: 'How can I pay less for child care?', d: 'Two tax breaks, free programs, and state help.', find: 'daycare cost childcare subsidy dependent care fsa credit head start babysitter preschool',
        short: 'Ask your state about child care assistance, look for free Head Start or public pre-K, and use a tax break: a dependent care account at work, the child care credit, or both for different dollars.',
        fig: x.vs('Account at work', ['Money goes in before tax', 'You must choose it at enrollment', 'Often better at higher incomes'], 'Tax credit', ['You claim it on your return', 'Covers part of what you paid', 'Often better at lower incomes']),
        body: [
          ['Free or low cost', ['<b>Head Start:</b> free, for low incomes, up to age 5.', '<b>State assistance:</b> pays part of the bill. Search “[your state] child care assistance”.', '<b>Public pre-K:</b> free in many cities and states.']],
          ['For the tax credit', 'You and your spouse must both work, study or look for work. You need the caregiver’s name, address and tax number.'],
        ],
        avoid: ['Paying cash with no records.', 'Not asking for a brother or sister discount.', 'Thinking summer day camp does not count. It does. Overnight camp does not.'],
        tools: ['budget', 'take-home'], next: ['child-tax-credit', 'having-a-baby', 'find-help'], src: [['ChildCare.gov', 'https://childcare.gov/'], ['IRS: Child care credit', 'https://www.irs.gov/credits-deductions/individuals/child-and-dependent-care-credit-information']],
      },
      {
        id: 'trump-accounts', t: 'What is a Trump Account for children?', d: 'A new investment account, with {{newborn-deposit}} for many newborns.', find: 'trump account 1000 baby form 4547 app newborn 2025 2028 530a invest kids claim',
        short: 'It is an investment account for a child under 18. Children who are US citizens and born from 2025 to 2028 can get {{newborn-deposit}} from the government, but a parent must ask for it.',
        fig: x.bars([['The deposit', 1000, '{{newborn-deposit}}'], ['At 18, with 6% a year', x.run('lumpsum', { p: 1000, r: 6, n: 18, f: '1' }).main, m(x.run('lumpsum', { p: 1000, r: 6, n: 18, f: '1' }).main)], ['At 60, with 6% a year', x.run('lumpsum', { p: 1000, r: 6, n: 60, f: '1' }).main, m(x.run('lumpsum', { p: 1000, r: 6, n: 60, f: '1' }).main)]], 'If nothing more is added (example)'),
        body: [
          ['How to get it', ['Use the official Trump Accounts app, or IRS Form 4547.', 'The child needs a Social Security number.', 'Ask for the {{newborn-deposit}} yourself, even if an account was opened for you.']],
          ['The rules', ['Family and friends can add up to {{newborn-year}} a year in total.', 'It is put in low-cost funds that follow the US market.', 'It normally cannot be used before the year the child turns 18. After that, IRA rules apply.']],
          ['Trump Account or 529?', 'Take the free {{newborn-deposit}} first. For college money of your own, a [[/save-for-college|529 plan]] is usually better, because growth used for school is tax-free.'],
        ],
        avoid: ['Paying anyone to claim it.', 'Links in texts about “your child’s {{newborn-deposit}}”.', 'Adding money before you have your own emergency fund.'],
        tools: ['lumpsum', 'sip'], next: ['save-for-college', 'having-a-baby', 'child-tax-credit'], src: [['IRS: Trump Accounts', 'https://www.irs.gov/trumpaccounts']],
      },
      {
        id: 'money-in-marriage', t: 'Should married couples share their money?', d: 'Three ways that work, and what changes with tax.', find: 'joint account marriage finances combine filing jointly separate spouse debt newlywed',
        short: 'There is no single right way. Many couples use one joint account for bills and keep a small account each. What matters is that both can see everything: income, debts and savings.',
        fig: x.vs('One shared pot', ['Simple', 'Everything is open', 'Talk before big spending'], 'Yours, mine and ours', ['Joint account for bills', 'Each keeps some freedom', 'Share bills by income, not always half']),
        body: [
          ['Your first month', ['Tell each other every debt and credit score.', 'Change your Form W-4.', 'Update beneficiaries on your 401(k), life insurance and bank accounts.', 'Compare health plans.']],
          ['Tax', 'Filing together is usually cheaper. Filing apart can help in a few cases, such as an income-based student loan payment. Try both in the software.'],
          ['Am I now responsible for old debts?', 'Usually not for debts from before the wedding. Debts made together belong to both, and in community property states so do most debts made while married.'],
        ],
        avoid: ['Hiding a debt. It costs trust as well as money.', 'One person handling everything. Both should know the passwords and bills.'],
        tools: ['budget', 'take-home'], next: ['form-w4', 'make-a-will', 'divorce-money'],
      },
      {
        id: 'divorce-money', t: 'How do I protect my money in a divorce?', d: 'Copies, your own account, and names off every debt.', find: 'divorce separation joint debt house 401k qdro child support alimony credit accounts',
        short: 'Copy every statement, open an account in your own name, and close or freeze joint cards. A divorce order does not change your deal with a bank. If your name is on the loan, they can still come to you.',
        fig: x.flow([['Collect papers', 'Tax, accounts, loans, pay'], ['Open your own account', 'And send your pay there'], ['Stop joint credit', 'Close or freeze it'], ['Get advice', 'Lawyer, mediator or legal aid']], 'The first two weeks'),
        body: [
          ['Three costly mistakes', ['Keeping a house you cannot afford alone.', 'Splitting a 401(k) without a special court order, called a QDRO. That causes tax and penalties.', 'Forgetting to change beneficiaries.']],
          ['Tax to remember', '$100,000 in a Roth IRA is worth more than $100,000 in a 401(k), because tax is still due on the second. For divorces since 2019, alimony is not deducted by the payer or taxed for the receiver.'],
          ['Are you afraid at home?', 'Get safe first. The National Domestic Violence Hotline is 800-799-7233, and it can help with money plans too.'],
        ],
        avoid: ['Emptying a joint account. A judge will look at it.', 'Fighting over small things with an hourly lawyer. Mediation often costs far less.'],
        tools: ['budget'], next: ['money-in-marriage', 'make-a-will', 'build-credit'], src: [['LawHelp.org', 'https://www.lawhelp.org/']],
      },
      {
        id: 'life-insurance', t: 'How much life insurance do I need?', d: 'Term cover, for as long as someone depends on you.', find: 'term life whole life insurance how much coverage 10 times salary family worth it',
        short: 'If nobody depends on your income, maybe none. If someone does, a term policy for about ten times your yearly pay is a common start. Choose a term that ends when the children are grown or the home is paid.',
        fig: x.vs('Term life', ['Covers 10, 20 or 30 years', 'Low price', 'Right for most families'], 'Whole life', ['Covers your whole life', 'Often costs many times more', 'Mixes insurance with slow saving']),
        body: [
          ['A quick sum', `Add your debts, the years of income your family needs, and college. Subtract savings and cover you already have. For example, ${m(250000)} for the mortgage plus ${m(400000)} for living costs, minus ${m(50000)}, is ${m(600000)}.`],
          ['Cover from work', 'It is often only one or two times your pay, and it usually ends with the job. Treat it as an extra.'],
          ['A parent at home', 'They need cover too. Child care and housework would have to be paid for.'],
        ],
        avoid: ['Buying whole life as an “investment” before you use your 401(k) and IRA.', 'Hiding smoking or illness. The claim can be refused.', 'Naming a small child as beneficiary. Use an adult or a trust.'],
        tools: ['life-cover', 'budget'], next: ['make-a-will', 'survivor-benefits', 'having-a-baby'],
      },
      {
        id: 'make-a-will', t: 'Do I need a will?', d: 'Yes, if you have children, a home, or wishes.', find: 'will estate plan power of attorney beneficiary trust probate online will advance directive',
        short: 'Yes, if you have children or own anything of value. Without one, your state decides who gets what, and a judge chooses who raises your children. A simple will can be cheap, or even free.',
        fig: x.flow([['Will', 'Who gets what, and who cares for the children'], ['Beneficiaries', 'On accounts and insurance'], ['Power of attorney', 'Who pays bills if you cannot'], ['Health papers', 'Who speaks for you']], 'The four papers most people need'),
        body: [
          ['Beneficiaries beat the will', 'Your 401(k), IRA and life insurance go to the person named on that account, even if your will says something else. An ex-husband or ex-wife can still receive it. Check them today.'],
          ['Online or lawyer?', 'Online is fine for a simple life. See a lawyer if you have a business, a child with special needs, children from two marriages, or property in two states.'],
          ['Make it valid', 'Sign it in front of two witnesses who receive nothing from it. Tell someone where it is.'],
        ],
        avoid: ['Writing it and hiding it.', 'Adding a child to your bank account or house deed as a shortcut. It can cause tax and debt problems.'],
        tools: [], next: ['when-someone-dies', 'life-insurance', 'gift-money'], src: [['Eldercare Locator: Legal help', 'https://eldercare.acl.gov/']],
      },
      {
        id: 'when-someone-dies', t: 'What do I do with money when someone dies?', d: 'What is urgent, what can wait, and what you do not owe.', find: 'death parent died estate debts executor probate death certificate bank account funeral cost inherited',
        short: 'Get about ten death certificates, make sure Social Security knows, and lock up the home and cards. Do not pay the person’s debts from your own money. Usually the estate pays them, not the family.',
        fig: x.scale([['First week', 'Funeral and certificates', 'Ask for a price list. It is your right'], ['First month', 'Tell everyone', 'Social Security, bank, insurer, employer'], ['After that', 'Estate and tax', 'Court, debts, then the heirs']], 'There is less hurry than it feels'),
        body: [
          ['Do I owe their debts?', 'Normally only if you signed for them too. In some states, a husband or wife can owe certain debts. Collectors may call and hint that you should pay. You do not have to.'],
          ['Find the money', ['Life insurance: use the free NAIC policy locator.', 'Old accounts: search MissingMoney.com.', 'The last employer, for a final check or a pension.']],
          ['You inherited an IRA or 401(k)?', 'Do not cash it out in a hurry. A husband or wife can usually treat it as their own. Most others must empty it within ten years.'],
        ],
        avoid: ['Using the person’s card after the death.', 'Giving things away before the court has named someone in charge.', 'Sharing full birth dates and addresses in the obituary. Thieves read them.'],
        tools: [], next: ['survivor-benefits', 'make-a-will', 'selling-a-home'], src: [['USAGov: When someone dies', 'https://www.usa.gov/death-loved-one'], ['NAIC: Find a policy', 'https://content.naic.org/consumer/life-insurance-policy-locator']],
      },
      {
        id: 'gift-money', t: 'Do I pay tax on a gift of money?', d: 'The person who receives it almost never does.', find: 'gift tax limit 2027 annual exclusion give children house down payment inheritance tax form 709',
        short: 'The person who receives a gift normally pays no income tax on it. The giver can give up to {{gift-year}} to each person in 2027 with no form. Above that, there is a form, but almost never any tax.',
        fig: x.bars([['To one child', x.fact('gift-year'), m(x.fact('gift-year'))], ['From two parents to one child', x.fact('gift-year') * 2, m(x.fact('gift-year') * 2)], ['From two parents to a couple', x.fact('gift-year') * 4, m(x.fact('gift-year') * 4)]], 'Gifts in 2027 with no form'),
        body: [
          ['What happens above that?', 'The giver files Form 709. The extra amount is taken from a lifetime limit of about ${{us-gift-life}} million, so very few people ever pay.'],
          ['No limit at all', 'Paying a school’s tuition or a hospital’s bill directly does not count, whatever the amount.'],
          ['Inheritance', 'Most people pay no federal tax on what they inherit. A few states have their own tax.'],
        ],
        avoid: ['Giving away a house or shares without advice. The receiver may pay far more tax when they sell than if they had inherited it.', 'Calling a loan a gift, or a gift a loan. Write down which it is.'],
        tools: [], next: ['make-a-will', 'down-payment', 'money-for-parents'], src: [['IRS: Gift tax', 'https://www.irs.gov/businesses/small-businesses-self-employed/frequently-asked-questions-on-gift-taxes']],
      },
      {
        id: 'money-for-parents', t: 'How do I help my parents with their money?', d: 'Start the talk early, and get the right papers.', find: 'aging parents finances power of attorney pay bills dementia elder fraud caregiver',
        short: 'Begin with one easy question: “If you were in the hospital, which bills should I pay, and how?” Then help them sign a power of attorney while they are well. Later may be too late.',
        fig: x.flow([['Talk', 'About wishes, not only money'], ['List', 'Accounts, bills, insurance'], ['Sign', 'Power of attorney and health papers'], ['Watch', 'For strange payments']], 'In this order'),
        body: [
          ['Money they may be missing', ['Savings programs that pay the Medicare Part B price.', '“Extra Help” with medicines.', 'Lower property tax for older owners.', 'Food and heating help. Check BenefitsCheckUp.org.']],
          ['Signs of trouble', 'Unpaid bills, a new “friend”, many small gifts, or secrecy about a caller. Do not blame them. Call the bank together.'],
          ['You pay for a parent’s care?', 'You may be able to claim them as a dependent. Some states also pay family caregivers through Medicaid.'],
        ],
        avoid: ['Using your own retirement savings to pay their bills.', 'Taking over without asking.', 'Putting your name on their account when a power of attorney would do.'],
        tools: ['budget'], next: ['long-term-care', 'family-emergency-scam', 'make-a-will'], src: [['BenefitsCheckUp', 'https://benefitscheckup.org/'], ['CFPB: Managing someone’s money', 'https://www.consumerfinance.gov/consumer-tools/managing-someone-elses-money/']],
      },
    ],
  };
};
