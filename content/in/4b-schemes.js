module.exports = (x) => {
  const L = 100000, ssyRate = x.now('ssy', 'r'), scss = x.now('post-office', 'r'), sc = x.run('post-office', { s: 'scss', p: 10 * L, who: 'one', r: scss });
  const girl = (y) => x.run('ssy', { y, age: 3, r: ssyRate }), apy = (age) => x.run('apy', { age, p: '5000' }).main;
  const eps = (n) => (15000 * n) / 70;
  return {
    id: 'help', name: 'Government help', text: 'Schemes that give money, cover or a pension, and who can get them.',
    topics: [
      {
        id: 'find-government-schemes', t: 'How to find government schemes for you', d: 'One free website checks what you may get.', find: 'sarkari yojana myscheme eligibility benefits list state central scheme apply',
        short: 'Use the government’s myScheme website. Enter your age, state, income and work, and it lists schemes that may suit you, from both the central and state governments. It is free.',
        fig: x.flow([['Open myScheme', 'myscheme.gov.in'], ['Answer questions', 'Age, state, income'], ['See the list', 'Read who can apply'], ['Apply', 'Online or at a centre']], 'Four steps'),
        body: [
          ['Keep these ready', ['Aadhaar, with your present phone number.', 'A bank account linked with Aadhaar, because most money goes there directly.', 'Income certificate, and caste certificate if it applies.', 'Ration card and a photo.']],
          ['If you cannot do it online', 'Go to a Common Service Centre, called CSC or Jan Seva Kendra. The fee is small, and you should get a receipt. Your village or ward office can also help.'],
          ['Is the scheme real?', 'Official websites mostly end in <b>.gov.in</b> or <b>.nic.in</b>. A message that says “last day, press here for free money” is almost always a trick.'],
        ],
        avoid: ['Paying an agent who promises that you will be selected.', 'Giving an OTP to a person who calls about a scheme.', 'Using false income papers. You may have to return the money.'],
        tools: [], next: ['ayushman-card', 'cheap-government-insurance', 'scholarships'], src: [['myScheme', 'https://www.myscheme.gov.in/']],
      },
      {
        id: 'ayushman-card', t: 'What is the Ayushman card, and who can get it?', d: 'Free hospital cover for many families, and for everyone aged 70 or more.', find: 'ayushman bharat pmjay vay vandana 5 lakh free treatment senior citizen 70 hospital list 14555',
        short: `It gives free hospital treatment of up to {{ayushman}} a year in listed hospitals. Many low-income families can get it. Everyone aged 70 or more can get it, whatever their income.`,
        fig: x.vs('Family card', ['For families on the government list', `{{ayushman}} a year, shared`, 'No limit on family size'], 'Aged 70 or more', ['For everyone, rich or poor', `Own cover of {{ayushman}} a year`, 'Needs Aadhaar with the right age']),
        body: [
          ['How to get the card', ['Check your name in the Ayushman app or on the official website.', 'Do the Aadhaar check with an OTP.', 'Download the card.', 'You can also ask at a listed hospital or a CSC centre.']],
          ['How to use it', 'Before you go, make sure that the hospital is on the list <b>and</b> covers your treatment. At the hospital, find the Ayushman Mitra desk. You should not have to pay for the covered treatment.'],
          ['What about other cover?', 'A person aged 70 or more with private insurance or ESIC can also take this card. Those with CGHS, ECHS or similar must choose one.'],
          ['A hospital asks for money or refuses?', 'Call <b>14555</b>, free, at any time. Note the name of the person and keep any bill.'],
        ],
        avoid: ['Paying an agent for the card. It is free.', 'Going to any hospital without checking the list.', 'Cancelling a good private policy only because you have this card.'],
        tools: [], next: ['health-insurance', 'hospital-bill', 'money-for-parents'], src: [['National Health Authority', 'https://nha.gov.in/PM-JAY']],
      },
      {
        id: 'pm-kisan', t: 'PM-Kisan money not received? What to check', d: 'Who gets {{kisan-year}} a year, and why a payment stops.', find: 'pm kisan 2000 installment not received ekyc beneficiary status farmer land seeding aadhaar kisan samman nidhi',
        short: `PM-Kisan gives farming families with their own land {{kisan-year}} a year, in three parts of {{kisan-part}}. If a part did not come, the usual reasons are eKYC, land records or a bank account that is not linked with Aadhaar.`,
        fig: x.flow([['Check your status', '“Know Your Status”'], ['eKYC', 'By OTP, face or finger'], ['Land record', 'In your own name'], ['Bank', 'Linked with Aadhaar']], 'Check these four, in order'),
        body: [
          ['How to fix each problem', ['<b>eKYC is pending:</b> finish it on the website, in the app or at a CSC centre.', '<b>Land is not verified:</b> take your land papers to the local agriculture or revenue office.', '<b>Name does not match:</b> correct it to be the same as on Aadhaar.', '<b>Bank problem:</b> ask your bank to link the account with Aadhaar for direct government payments.']],
          ['Who cannot get it?', 'Families where someone paid income tax in the last year, most government employees, and people with a larger pension are left out. So are people without farm land in their name.'],
          ['Where to ask for help', 'Call the helpline <b>155261</b> or 011-24300606 with your registration number. You can also make a complaint on the website.'],
        ],
        avoid: ['Pressing a link in a message about the “next instalment”.', 'Installing a PM-Kisan app that someone sent you. Get it only from the official store.', 'Taking the money when you are not allowed. It must be returned.'],
        tools: [], next: ['find-government-schemes', 'reactivate-bank-account', 'upi-safety'], src: [['PM-Kisan', 'https://pmkisan.gov.in/']],
      },
      {
        id: 'home-loan-subsidy', t: 'Can you get government help to buy a home?', d: 'PM Awas Yojana for cities, explained simply.', find: 'pmay urban 2.0 interest subsidy home loan ews lig mig pradhan mantri awas yojana first home',
        short: `If your family has no permanent house anywhere in India and earns up to {{pmay-income}} a year, you may get up to {{pmay-most}} from the government towards your home loan in a city.`,
        fig: x.bars([['Lowest group', 3, `up to ${x.inr(3 * L)}`], ['Low income', 6, `up to ${x.inr(6 * L)}`], ['Middle income', 9, `up to {{pmay-income}}`]], 'Yearly family income allowed'),
        body: [
          ['The main conditions', ['Nobody in the family owns a permanent (pucca) house in India.', `The home costs up to {{pmay-home}} and the loan is up to {{pmay-loan}}.`, 'The loan was approved and paid out on or after 1 September 2024.', 'The home is in a city or town that the scheme covers.']],
          ['How the money comes', 'It is paid in five yearly parts to your loan account, while you keep paying your EMI. So plan your EMI without counting on it.'],
          ['How to apply', 'Apply on the PMAY-Urban website, or ask your bank if it takes part. People with very low incomes may also get help to build a house or rent one. Villages have a separate scheme. Ask at the gram panchayat.'],
        ],
        avoid: ['Choosing a costly home because you expect the subsidy.', 'Believing old articles. The earlier scheme had different amounts and has closed.', 'Paying someone to put your name on a list.'],
        tools: ['emi', 'loan-limit'], next: ['home-down-payment', 'cost-of-buying-home', 'joint-home-loan'], src: [['PMAY-Urban', 'https://pmaymis.gov.in/']],
      },
      {
        id: 'mudra-loan', t: 'What is a Mudra loan?', d: 'A business loan without security, for small shops and work.', find: 'pm mudra yojana shishu kishor tarun small business loan without guarantee jan samarth shop',
        short: `It is a loan from a bank for a small business, without giving property as security. New borrowers can ask for up to {{mudra}}. It is a real loan, so you must repay it with interest.`,
        fig: x.bars([['Shishu', 0.5, `up to ${x.inr(50000)}`], ['Kishor', 5, `up to ${x.inr(5 * L)}`], ['Tarun', 10, `up to {{mudra}}`], ['Tarun Plus', 20, `up to ${x.inr(20 * L)}`]], 'The four sizes. Tarun Plus is only for people who have repaid a Tarun loan'),
        body: [
          ['Who can ask?', 'Shopkeepers, tailors, drivers, food sellers, repair workers, small makers and similar. Work linked to farming, such as dairy or poultry, can also count. Growing crops does not.'],
          ['How to apply', ['Write a one-page plan: what you do, what you will buy, and how you will repay.', 'Keep Aadhaar, PAN, bank statements and price quotes for machines.', 'Apply at any bank branch or on the JanSamarth website.', 'Ask for the interest rate and all fees in writing.']],
          ['If the bank says no', 'Ask for the reason. A weak plan, old unpaid loans or a low credit score are common. Start with a smaller amount, repay it well and then ask for more.'],
        ],
        avoid: ['Paying a “processing fee” to a person who calls about a Mudra loan. It is a common scam.', 'Using business money for a wedding or a phone.', 'Borrowing the maximum because you can.'],
        tools: ['emi', 'loan-limit', 'gst'], next: ['loan-rejected', 'credit-score', 'loan-apps'], src: [['JanSamarth', 'https://www.jansamarth.in/']],
      },
      {
        id: 'cheap-government-insurance', t: 'Life and accident cover for less than ₹500 a year', d: 'Two government plans that you can start from your bank app.', find: 'pmjjby pmsby 436 20 rupees jeevan jyoti suraksha bima 2 lakh cover claim money deducted june',
        short: `Two plans run from your bank account. One gives {{cover-sum}} if you die, for {{cover-life}} a year. The other gives up to {{cover-sum}} for an accident, for {{cover-accident}} a year.`,
        fig: x.vs('Life cover (PMJJBY)', [`{{cover-life}} a year`, 'Join from age 18 to 50', `{{cover-sum}} for death from any cause`, 'Cover can run to age 55'], 'Accident cover (PMSBY)', [`{{cover-accident}} a year`, 'Age 18 to 70', `{{cover-sum}} for accidental death or full disability`, `${x.inr(L)} for part disability`]),
        body: [
          ['How to start', 'Look for PMJJBY and PMSBY in your bank’s app, or fill in a form at the branch. The bank takes the money by itself every year, around the end of May. Keep enough balance then.'],
          ['Know these rules', ['The year runs from 1 June to 31 May.', 'You can have each plan from one bank account only.', 'For the life plan, death in the first 30 days is covered only if it was an accident.', 'Write the right nominee.']],
          ['How the family claims', 'The nominee goes to the same bank with the death certificate, the claim form and ID. For an accident, police and hospital papers are also needed. Do it quickly, ideally within 30 days.'],
          ['Is it enough?', `It is a good start, but {{cover-sum}} does not replace an income. If people depend on you, look at [[/term-insurance|term insurance]] too.`],
        ],
        avoid: ['Having a low balance in the last week of May. The cover can end.', 'Not telling your family that you have it. Many claims are never made.', 'Paying for the same plan from two banks.'],
        tools: [], next: ['term-insurance', 'nominee', 'zero-balance-account'], src: [['Jan Suraksha', 'https://www.jansuraksha.gov.in/']],
      },
      {
        id: 'zero-balance-account', t: 'How to get a bank account with no minimum balance', d: 'Basic accounts and Jan Dhan: what you get free.', find: 'jan dhan account pmjdy bsbd zero balance no charges minimum balance penalty rupay overdraft',
        short: 'Every bank must offer a basic savings account with no minimum balance and no fee for having a low balance. You can also ask your bank to change your normal account into one.',
        fig: x.vs('Basic account', ['No minimum balance', 'Free debit card', 'Free deposits', 'Only one across all banks'], 'Jan Dhan account', ['Also a basic account', 'Accident cover with the card', `Overdraft up to ${x.inr(10000)} for some`, 'Meant for people without a bank']),
        body: [
          ['How to ask', 'Say “I want a Basic Savings Bank Deposit account”. Some branches first offer other accounts. To change your present account, ask in writing. The bank should do it within seven days.'],
          ['The limits', 'You cannot have a second basic account in any bank. There is a limit on free cash withdrawals each month. Ask your bank for its number.'],
          ['Accident cover with a Jan Dhan card', `The RuPay card can give up to {{rupay-cover}} for accidental death. The card must have been used within a certain time before the accident, so use it often.`],
        ],
        avoid: ['Keeping several unused accounts with penalties.', 'Lending your account to someone for money. It is used for fraud, and the police will come to you.', 'Paying an agent to open one.'],
        tools: [], next: ['cheap-government-insurance', 'reactivate-bank-account', 'complain-about-bank'], src: [['Jan Dhan Yojana', 'https://pmjdy.gov.in/']],
      },
      {
        id: 'sukanya-samriddhi', t: 'What is Sukanya Samriddhi, and is it good?', d: 'A safe account for a daughter under 10, in plain words.', find: 'ssy girl child scheme beti daughter post office account withdrawal marriage education interest rate',
        short: `It is a government savings account for a girl under 10. It pays ${ssyRate}% a year now, tax-free. You pay in for 15 years, and it ends 21 years after opening.`,
        fig: x.bars([[`${x.inr(12000)} a year`, girl(12000).main, x.inr(girl(12000).main)], [`${x.inr(60000)} a year`, girl(60000).main, x.inr(girl(60000).main)], [`${x.inr(x.fact('ssy-most'))} a year`, girl(x.fact('ssy-most')).main, x.inr(girl(x.fact('ssy-most')).main)]], `What it could become after 21 years, if the rate stays at ${ssyRate}%`),
        body: [
          ['The main rules', [`Pay from {{ssy-least}} to {{ssy-most}} each year.`, 'One account for each girl, and usually two girls in a family.', 'Open it at a post office or a bank.', 'The government reviews the rate every three months, so it can change.']],
          ['When can money come out?', 'After she turns 18 or passes class 10, up to half of the balance can be used for her studies. The account can be closed for her marriage after she is 18.'],
          ['Is it the best choice?', 'It is one of the best safe choices. But the money is locked for long. If she is small, you can use both this and an equity fund, so that part of the money can grow faster.'],
        ],
        avoid: [`Missing the yearly {{ssy-least}}. The account stops until you pay a small penalty.`, 'Paying after the 5th of the month. You lose that month’s interest on it.', 'Putting everything here when you may need money before she is 18.'],
        tools: ['ssy', 'goal', 'sip'], next: ['saving-for-a-child', 'what-is-ppf', 'having-a-baby'], src: [['National Savings Institute', 'https://www.nsiindia.gov.in/']],
      },
      {
        id: 'senior-citizen-savings', t: 'Senior Citizens Savings Scheme explained', d: 'Safe income every three months for people aged 60 or more.', find: 'scss post office senior citizen monthly income retirement 8.2 quarterly interest 30 lakh',
        short: `People aged 60 or more can put in up to {{scss-most}} and get interest every three months. New accounts get ${scss}% a year now, and that rate stays the same for five years.`,
        fig: x.bars([[x.inr(10 * L), sc.main, `${x.inr(sc.main)} every 3 months`], ((k) => [x.inr(x.fact('scss-most')), sc.main * k, `${x.inr(sc.main * k)} every 3 months`])(x.fact('scss-most') / (10 * L))], `Income before tax at ${scss}%`),
        body: [
          ['The main rules', ['It lasts five years, and you can continue in blocks of three years.', 'Some people who retire between 55 and 60 can also join, soon after they get their retirement money.', 'Husband and wife can each have their own.', 'Open it at a post office or a bank.']],
          ['What about tax?', `The interest is added to your income and taxed. TDS starts when it goes above the yearly limit, now ${x.inr(x.P.tdsOn.senior[2])} for seniors. If your income is too low for tax, give Form 121 so that no TDS is cut.`],
          ['If you need the money early', 'You can close it, but you lose something: {{scss-early}} of the deposit in the second year, and {{scss-late}} after that. In the first year, the interest already paid is taken back.'],
        ],
        avoid: ['Putting in all your money. Keep some in a savings account for emergencies.', 'Forgetting that prices rise but this income stays the same.', 'Not adding a nominee.'],
        tools: ['post-office', 'fd', 'swp'], next: ['money-for-parents', 'how-much-to-retire', 'fixed-deposit'], src: [['National Savings Institute', 'https://www.nsiindia.gov.in/']],
      },
      {
        id: 'eps-pension', t: 'Will you get a pension from your PF?', d: 'The EPS pension: the 10-year rule and how much it pays.', find: 'eps 95 eps 2026 pension epfo formula 10 years 58 early pension form 10d family pension',
        short: 'If you worked for at least 10 years with PF, you can get a monthly pension from age 58. It is usually small, so do not plan to live on it alone.',
        fig: x.bars([10, 20, 30].map((n) => [`${n} years of work`, eps(n), `${x.inr(eps(n))} a month`]), `Example with a pension salary of ${x.inr(15000)}`),
        body: [
          ['How it is worked out', 'Pension salary × years of work ÷ 70. The pension salary is the average of your last 60 months, but only up to a limit set by the government. That is why even people with high pay get a small pension.'],
          ['When can I take it?', ['<b>At 58:</b> the full amount.', '<b>From 50:</b> less money, for life. It is cut by about {{eps-cut}} for each year before 58.', '<b>Less than 10 years of work:</b> no monthly pension, but you can take a one-time amount or carry the years to your next job.']],
          ['If the member dies', 'The husband or wife and children can get a family pension. They should apply to the EPFO with the death certificate, even if the member had not worked for 10 years.'],
          ['New rules since June 2026', 'EPS 2026 has replaced the 1995 scheme. The formula and the 10-year rule stay the same for most people.'],
        ],
        avoid: ['Taking the pension money out when you change jobs. You can lose your years.', 'Having two PF accounts that are not joined.', 'Forgetting the yearly life certificate after you retire.'],
        tools: ['epf', 'nps', 'retirement'], next: ['what-is-pf', 'transfer-old-pf', 'how-much-to-retire'], src: [['EPFO', 'https://www.epfo.gov.in/']],
      },
      {
        id: 'atal-pension', t: 'What is Atal Pension Yojana?', d: 'A small fixed pension from age 60, for a small monthly payment.', find: 'apy pension 1000 5000 monthly unorganised worker atal pension close account exit',
        short: `You pay a small amount every month until 60. Then you get a fixed pension of {{apy-low}} to {{apy-high}} a month for life. You can join from age 18 to 40, if you do not pay income tax.`,
        fig: x.bars([18, 25, 30, 40].map((a) => [`Join at ${a}`, apy(a), `${x.inr(apy(a))} a month`]), `What you pay for a {{apy-high}} pension`),
        body: [
          ['Who is it for?', 'It suits people without a company pension, such as drivers, house workers and small shopkeepers. Anyone who pays, or has paid, income tax cannot join now.'],
          ['What happens after 60?', 'You get the pension for life. After you, your husband or wife gets the same amount. After both, the nominee gets the saved money.'],
          ['Is it enough?', `Prices will rise. {{apy-high}} in 30 years may buy only what about ${x.inr(x.run('inflation', { p: 5000, inf: 6, n: 30, r: 7 }).rows['Buying power of today’s amount, if kept as cash'])} buys today. Use it as a base, and save more elsewhere when you can.`],
        ],
        avoid: ['Joining without knowing that the money is locked until 60.', 'Keeping a low balance on the payment day. You pay a penalty.', 'Opening two accounts. Only one is allowed.'],
        tools: ['apy', 'nps', 'inflation'], next: ['what-is-nps', 'how-much-to-retire', 'cheap-government-insurance'], src: [['PFRDA', 'https://www.pfrda.org.in/']],
      },
      {
        id: 'scholarships', t: 'How to apply for a government scholarship', d: 'One website, one registration number, and the papers to keep ready.', find: 'national scholarship portal nsp otr post matric pre matric student money college fees sc st obc minority',
        short: 'Start at the National Scholarship Portal, scholarships.gov.in. Register once, get a number that stays with you through your studies, and apply every year. Also check your own state’s website.',
        fig: x.flow([['Register once', 'OTR with Aadhaar'], ['Choose a scheme', 'See what you qualify for'], ['Send the form', 'Before the last date'], ['College checks', 'Ask them to approve it']], 'From start to payment'),
        body: [
          ['Papers to keep ready', ['Aadhaar and a bank account in the student’s name, linked with Aadhaar.', 'Last year’s marksheet.', 'Income certificate, and caste or disability certificate if it applies.', 'Fee receipt and proof of admission.']],
          ['When to apply', 'Forms usually open around the middle of the year and close between October and December. Each scheme has its own last date, so look at the website in June.'],
          ['No money received?', 'Check the status with your number. Often the college has not approved the form, or the bank account is not linked with Aadhaar. Go to the college’s scholarship officer first.'],
        ],
        avoid: ['Waiting until the last day. The website gets slow.', 'Paying anyone for a scholarship.', 'Forgetting to renew it each year.'],
        tools: [], next: ['education-loan', 'find-government-schemes', 'bank-account-for-child'], src: [['National Scholarship Portal', 'https://scholarships.gov.in/']],
      },
    ],
  };
};
