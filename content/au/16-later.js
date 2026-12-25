module.exports = (x) => {
  const m = x.inr, S = 'https://www.servicesaustralia.gov.au/', M = 'https://moneysmart.gov.au/', G = [['My Aged Care', 'https://www.myagedcare.gov.au/']];
  return {
    id: 'later', name: 'Older years', text: 'The pension, care, wills, and what to do when someone dies.',
    topics: [
      {
        id: 'age-pension', t: 'How much is the Age Pension?', d: 'And who can get it.', find: 'age pension rate 2026 single couple fortnight age 67 eligibility residence 10 years apply when',
        short: 'The full pension is {{au-pension-single}} every two weeks for a single person and {{au-pension-couple}} for a couple together. It starts at 67. You usually need ten years of living in Australia. It changes each March and September.',
        fig: x.bars([['Single', x.fact('au-pension-single'), '{{au-pension-single}}'], ['Couple, together', x.fact('au-pension-couple'), '{{au-pension-couple}}']], 'The full Age Pension, every two weeks'),
        body: [
          ['When to apply', 'You can claim up to 13 weeks before you turn 67. Have your bank, super and home papers ready.'],
          ['With the pension you also get', 'A [[/concession-cards|concession card]], and [[/rent-assistance|Rent Assistance]] if you rent.'],
          ['Do you still work?', 'Pensioners can earn some money from work before the pension goes down. It is called the Work Bonus.'],
        ],
        avoid: ['Thinking that a small amount is not worth it. The card alone saves a lot.', 'Paying someone to claim. Services Australia has a free financial information officer.'],
        tools: ['swp', 'budget'], next: ['pension-test', 'retirement-income', 'concession-cards'], src: [['Services Australia: Age Pension', S + 'age-pension']],
      },
      {
        id: 'pension-test', t: 'How much can I own and still get the pension?', d: 'Your home does not count.', find: 'age pension assets test income test limits homeowner single couple deeming rate full part pension super counts',
        short: 'A single homeowner can have up to {{au-assets-single}} in other things and still get the full pension. For a couple it is {{au-assets-couple}}. Above that, the pension goes down by {{au-assets-taper}} every two weeks for each $1,000.',
        fig: x.bars([['Single', x.fact('au-assets-single'), '{{au-assets-single}}'], ['Couple', x.fact('au-assets-couple'), '{{au-assets-couple}}']], 'Full pension for homeowners, up to about'),
        body: [
          ['What counts?', 'Super (from pension age), savings, shares, a car and things in the home at their second-hand value. The home you live in does not.'],
          ['Two tests', 'They look at what you own and at your income. The one that gives you less decides. For savings, they use a fixed “deemed” rate, not what you really earn.'],
          ['You rent?', 'Then the limits are much higher.'],
        ],
        avoid: ['Putting the new price of your sofa. Use what you could sell it for.', 'Giving away a lot to get the pension. Large gifts count for five years.'],
        tools: ['swp'], next: ['age-pension', 'downsizing', 'family-loans'], src: [['Services Australia: Assets test', S + 'assets-test-for-age-pension'], ['Services Australia: Income test', S + 'income-test-for-age-pension']],
      },
      {
        id: 'downsizing', t: 'Should I sell the big home and move smaller?', d: 'Count the costs and the pension.', find: 'downsize house retirement downsizer super contribution pension affected home equity access scheme reverse mortgage alternative',
        short: 'It can free money and work. But selling, buying and moving can take 5% or more of the price, and the money left over can lower your pension. Up to {{au-downsize}} each can go into super from age 55.',
        fig: x.flow([['Sell', m(1000000)], ['Costs', '– ' + m(60000)], ['Buy smaller', '– ' + m(700000)], ['Left', m(240000)]], 'An example'),
        body: [
          ['Want to stay?', 'The government’s Home Equity Access Scheme lends pensioners money against the home, with interest. It is paid back when the home is sold.'],
          ['Retirement village?', 'Ask what you pay each month, and what you get back when you leave. The exit fee can be very large. Have a lawyer read it.'],
        ],
        avoid: ['A quick sale to a relative without advice.', 'Moving far from your friends and doctors only to save money.'],
        tools: ['stamp-duty', 'swp'], next: ['pension-test', 'aged-care-costs', 'retirement-income'], src: [['Moneysmart: Downsizing', M + 'living-in-retirement'], ['Services Australia: Home Equity Access Scheme', S + 'home-equity-access-scheme']],
      },
      {
        id: 'help-at-home', t: 'How do I get help at home for an older person?', d: 'Start with My Aged Care: 1800 200 422.', find: 'support at home program aged care assessment cleaning shower transport cost waiting list my aged care apply',
        short: 'Call My Aged Care on 1800 200 422 and ask for an assessment. It is free. Then the Support at Home program can pay for care, cleaning, meals and small changes to the home. Most people pay a part of some services.',
        fig: x.flow([['Call', '1800 200 422'], ['Assessment', 'Someone visits'], ['Level', 'How much support'], ['Start', 'Choose a provider']], 'The steps'),
        body: [
          ['What you pay', 'Nursing and similar care is free. For help such as showers, cleaning and gardens, you pay a part. It depends on your income and what you own.'],
          ['Start early', 'There can be a wait of months. Ask now, not after the first fall.'],
        ],
        avoid: ['Signing with the first provider. Compare prices for the same hour.', 'Doing it all alone as a carer. Ask Carer Gateway for a break.'],
        tools: ['budget'], next: ['aged-care-costs', 'carer-payments', 'power-of-attorney'], src: G,
      },
      {
        id: 'aged-care-costs', t: 'What does an aged care home cost?', d: 'A daily fee, a room, and perhaps more.', find: 'nursing home cost rad dap basic daily fee sell house means test aged care fees lump sum refundable deposit',
        short: 'Everyone pays a daily fee of about {{au-care-day}}. Then there is the room: one large deposit, a daily payment, or a mix. If you have little money, the government pays for most of it. The home need not always be sold.',
        fig: x.flow([['Daily fee', 'About {{au-care-day}}'], ['Room', 'Deposit or daily payment'], ['Care part', 'Only with more money'], ['Extras', 'Only if you choose them']], 'What you may pay'),
        body: [
          ['The deposit', 'Most of it comes back when the person leaves. Homes can keep {{au-care-keep}} a year, for up to five years. Ask for the numbers in dollars.'],
          ['Take your time', 'You have 28 days after moving in to decide how to pay for the room.'],
          ['The family home', 'If a partner still lives there, it does not count. Get advice before you sell, because it can change the pension.'],
        ],
        avoid: ['Selling the house in the first week.', 'Not sending the income and assets form. Then you may pay the highest fee.'],
        tools: ['budget'], next: ['help-at-home', 'power-of-attorney', 'pension-test'], src: G,
      },
      {
        id: 'power-of-attorney', t: 'What is a power of attorney?', d: 'Someone who can act for you if you cannot.', find: 'enduring power of attorney guardian who can pay my bills dementia form state witness elder abuse',
        short: 'You choose someone you trust to handle your money if you get ill or confused. It must be an “enduring” one, or it stops when you need it most. You must sign it while you still understand it.',
        fig: x.vs('For money', ['Bank, bills, home', 'Enduring power of attorney'], 'For health and care', ['Doctors, where you live', 'Another form in most states']),
        body: [
          ['Make it safe', ['Name two people who must agree, if you can.', 'Say when it starts.', 'Tell your doctor, bank and family who it is.']],
          ['No paper, and it is too late?', 'The family must ask the state tribunal to choose someone. It takes time.'],
          ['Money is missing?', 'Call 1800 ELDERHelp (1800 353 374). It is free.'],
        ],
        avoid: ['Choosing someone with money problems.', 'Giving your PIN to a helper instead.'],
        tools: [], next: ['make-a-will', 'help-at-home', 'aged-care-costs'], src: [['Moneysmart: Wills and powers of attorney', M + 'plan-for-your-retirement/wills-and-powers-of-attorney']],
      },
      {
        id: 'make-a-will', t: 'How do I make a will?', d: 'Everyone with a child or a home needs one.', find: 'will kit online cost free public trustee witnesses valid executor die without a will intestate marriage cancels',
        short: 'Write who gets what, who looks after your children, and who does the work (the executor). Sign it in front of two adults who get nothing from it. A simple one from a lawyer costs some hundred dollars.',
        fig: x.flow([['List', 'What you own and owe'], ['Choose', 'People and an executor'], ['Sign', 'Two witnesses'], ['Tell', 'Where the paper is']], 'The steps'),
        body: [
          ['Without a will', 'The law of your state decides. A partner may have to share with children, and it takes longer.'],
          ['When to change it', 'After marriage, a divorce, a baby or a home. In most states, marriage cancels an old will.'],
          ['Super is separate', 'Fill in the [[/super-death-nomination|form with your fund]] too.'],
        ],
        avoid: ['A “free” will where the maker is also the executor. They may take a large fee later.', 'A photo or an email in place of a signed paper.'],
        tools: [], next: ['super-death-nomination', 'power-of-attorney', 'someone-died'], src: [['Moneysmart: Wills and powers of attorney', M + 'plan-for-your-retirement/wills-and-powers-of-attorney']],
      },
      {
        id: 'someone-died', t: 'Someone died. What do I do about the money?', d: 'You do not have to hurry most things.', find: 'death checklist bank account probate how long notify deceased estate debts australian death notification service what to do',
        short: 'Find the will, get the death certificate, and tell the bank, Centrelink and super fund. The free Australian Death Notification Service tells many companies at once. Family normally do not have to pay the person’s debts.',
        fig: x.flow([['Papers', 'Will and certificate'], ['Tell them', 'deathnotification.gov.au'], ['Funeral', 'The bank can pay it'], ['Probate', 'Ask if you need it']], 'What to do'),
        body: [
          ['Do we need probate?', 'It is a court paper that proves the will. Banks often do not need it for small amounts, but each has its own limit. For a home in one name, you usually need it.'],
          ['Debts', 'They are paid from what the person left. If there is not enough, the rest usually ends, unless you signed for it too.'],
          ['Help for you', 'If your partner got a pension, ask Centrelink about a bereavement payment.'],
        ],
        avoid: ['Giving things away before the debts are paid.', 'Paying bills from strangers who read the notice in the paper.'],
        tools: [], next: ['funeral-costs', 'super-death-nomination', 'make-a-will'], src: [['Australian Death Notification Service', 'https://deathnotification.gov.au/'], ['Services Australia: When someone dies', S + 'what-to-do-when-someone-dies']],
      },
      {
        id: 'funeral-costs', t: 'What does a funeral cost?', d: 'You may choose a simple one.', find: 'funeral cost cremation burial cheap prepaid funeral bond insurance no money destitute compare prices',
        short: 'It can be from about ' + m(4000) + ' for a simple cremation to ' + m(15000) + ' or more for a burial. Ask two funeral homes for a list of prices. The bank of the person who died can often pay the bill directly.',
        fig: x.bars([['Cremation, no service', 4000, 'about ' + m(4000)], ['Cremation with service', 8000, 'about ' + m(8000)], ['Burial', 15000, 'about ' + m(15000)]], 'A rough guide. Prices differ a lot by city'),
        body: [
          ['No money for it', 'Ask the hospital social worker or your state about a funeral for people without money. Some super can also be used.'],
          ['Plan your own', 'A prepaid funeral or a funeral bond is usually better than funeral insurance. With insurance, many people pay in more than it ever pays out.'],
        ],
        avoid: ['Buying the largest package on the first day.', 'Funeral insurance at 50 without adding up 30 years of payments.'],
        tools: ['goal'], next: ['someone-died', 'make-a-will', 'early-super'], src: [['Moneysmart: Funeral insurance and other ways to pay', M + 'other-types-of-insurance/funeral-insurance']],
      },
    ],
  };
};
