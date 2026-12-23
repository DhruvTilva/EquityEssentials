module.exports = (x) => {
  const m = x.inr;
  return {
    id: 'health', name: 'Health insurance and medical bills', text: 'Choose a plan, lower a bill and fight a refusal.',
    topics: [
      {
        id: 'health-insurance-words', t: 'What do deductible, copay and out-of-pocket maximum mean?', d: 'Four words explain almost every medical bill.', find: 'coinsurance premium copay deductible oop max in network explained',
        short: 'You pay the premium every month. When you need care, you pay up to the deductible first. After that, you share the cost, until you reach the out-of-pocket maximum. Then the plan pays the rest for covered care in its network.',
        fig: x.flow([['Premium', 'Every month, sick or not'], ['Deductible', 'You pay this first'], ['Copay or coinsurance', 'You share the cost'], ['Out-of-pocket maximum', 'You stop paying']], 'From first bill to last'),
        body: [
          ['An example', `Your plan has a ${m(2000)} deductible, 20% coinsurance and a ${m(6000)} maximum. A covered surgery costs ${m(30000)}. You pay ${m(2000)}, then 20% of the other ${m(28000)}, which is ${m(5600)}. That would be ${m(7600)}, but you stop at ${m(6000)}.`],
          ['Two things that are free', 'Most plans pay in full for a yearly check-up and many screenings, even before the deductible, when the doctor is in the network.'],
          ['HMO or PPO?', 'An HMO usually costs less, but you need doctors in its network. A PPO costs more and gives you more choice.'],
        ],
        avoid: ['Choosing by the premium alone.', 'Asking a doctor “do you take my insurance?”. Ask “are you in the network of this exact plan?”.'],
        tools: ['budget'], next: ['choose-health-plan', 'medical-bill', 'hsa-or-fsa'], src: [['HealthCare.gov: Words', 'https://www.healthcare.gov/glossary/']],
      },
      {
        id: 'choose-health-plan', t: 'Which health plan should I choose at work?', d: 'Compare a good year and a bad year.', find: 'open enrollment high deductible ppo hmo employer plan hdhp compare which plan',
        short: 'Work out two totals for each plan. Good year: twelve premiums. Bad year: twelve premiums plus the out-of-pocket maximum. Rarely sick, with savings? The high-deductible plan often wins. Regular care? The other one may.',
        fig: x.bars([['Low deductible, good year', 3600, m(3600)], ['High deductible, good year', 1440, m(1440)], ['Low deductible, bad year', 7600, m(7600)], ['High deductible, bad year', 7940, m(7940)]], 'An example: total you could pay in a year'),
        body: [
          ['Check before you choose', ['Are your doctors in the network?', 'Are your medicines on the list, and at what price?', 'Does your employer add money to an [[/hsa-or-fsa|HSA]]?', 'Is it cheaper to join your spouse’s plan?']],
          ['When can I change it?', 'Usually once a year. You can also change within about 30 days of a wedding, a birth or losing other cover.'],
        ],
        avoid: ['Letting last year’s choice renew without looking.', 'Taking a high deductible with no savings to pay it.'],
        tools: ['budget', 'take-home'], next: ['health-insurance-words', 'hsa-or-fsa', 'marketplace-insurance'],
      },
      {
        id: 'marketplace-insurance', t: 'How do I get health insurance without a job?', d: 'HealthCare.gov, Medicaid, and the dates that matter.', find: 'obamacare aca marketplace subsidy premium tax credit self employed uninsured open enrollment january 15',
        short: 'Start at HealthCare.gov. One form tells you whether you can get Medicaid or help with a Marketplace plan. In most states, you can join from November 1 to January 15, or within 60 days of losing other cover.',
        fig: x.scale([['Lowest income', 'Medicaid', 'Often free, any time of year'], ['Up to 4 times the poverty line', 'Help with the price', 'Through a tax credit'], ['Above that', 'Full price', 'No federal help']], 'What you may get'),
        body: [
          ['Dates', ['Choose by December 15 for cover from January 1, in most states.', 'Choose by January 15 for cover from February 1.', 'Some states run their own site with other dates.']],
          ['Tell them your income honestly', 'The help is based on what you expect to earn this year. If you earn more, you must pay back all of the extra help when you file your taxes. Update your income as soon as it changes.'],
          ['Which level?', 'Bronze costs least each month and most when you are sick. If your income is low, look at Silver first, because it can come with a much lower deductible.'],
        ],
        avoid: ['Look-alike websites and callers. The real address is HealthCare.gov, or your state’s own site.', '“Health sharing” or short-term plans that can refuse your bills.', 'Guessing a low income to get more help.'],
        tools: ['budget', 'take-home'], next: ['medicaid', 'cobra', 'health-insurance-words'], src: [['HealthCare.gov', 'https://www.healthcare.gov/']],
      },
      {
        id: 'cobra', t: 'What is COBRA, and is it worth the price?', d: 'Keep your old plan after a job, at full cost.', find: 'cobra insurance after leaving job 60 days 18 months cost marketplace alternative laid off',
        short: 'COBRA lets you keep your employer’s plan, usually for up to 18 months, but you pay the full price plus a small fee. It is best when you are in the middle of treatment. Otherwise, a Marketplace plan is often cheaper.',
        fig: x.vs('COBRA', ['Same doctors and same plan', 'What you paid toward the deductible still counts', 'Often very expensive'], 'Marketplace', ['A new plan and deductible', 'You may get help with the price', 'Join within 60 days of losing cover']),
        body: [
          ['Use the 60 days', 'You have at least 60 days to choose COBRA, and it can start from the day your cover ended. If you stay healthy, you may not need it. If something happens, you can still sign up in time and pay for the past months.'],
          ['Small employer?', 'Federal COBRA is for employers with 20 or more workers. Many states have a similar rule for smaller ones.'],
        ],
        avoid: ['Missing the first payment date. You cannot get it back.', 'Dropping COBRA in the middle of the year without another plan. That alone may not let you join the Marketplace.'],
        tools: ['budget'], next: ['marketplace-insurance', 'lost-your-job', 'medicaid'], src: [['Department of Labor: COBRA', 'https://www.dol.gov/general/topic/health-plans/cobra']],
      },
      {
        id: 'medical-bill', t: 'How do I lower a medical bill?', d: 'Do not pay the first bill until you have checked it.', find: 'hospital bill negotiate itemized bill too expensive er emergency room er bill discount payment plan',
        short: 'Ask for an itemized bill and compare it with your insurer’s explanation of benefits. Then ask about financial help, a lower price, and a payment plan with no interest. Hospitals agree to this every day.',
        fig: x.flow([['Wait for the insurer', 'The first bill may be too early'], ['Ask for each item', 'Look for doubles and mistakes'], ['Ask for financial help', 'Before any discount'], ['Agree on a plan', 'Small, with no interest']], 'Four calls that can save a lot'),
        body: [
          ['What to say', '“I want to pay this, but I cannot pay this amount. Do you have financial assistance? What is the price if I pay today?” Write down the name and date.'],
          ['No insurance?', 'You have the right to a good faith estimate before planned care. If the bill is at least {{us-bill-dispute}} more than that estimate, you can dispute it within 120 days.'],
          ['Too many bills to understand?', 'Nonprofits such as Dollar For and the Patient Advocate Foundation help free of charge.'],
        ],
        avoid: ['Putting it on a credit card. It turns a flexible bill into costly debt.', 'Signing up for a medical credit card at the front desk without reading what happens after the 0% period.', 'Ignoring it.'],
        tools: ['budget', 'card'], next: ['hospital-financial-help', 'surprise-bill', 'medical-debt'], src: [['CMS: Medical bill rights', 'https://www.cms.gov/medical-bill-rights']],
      },
      {
        id: 'hospital-financial-help', t: 'Can a hospital forgive my bill?', d: 'Nonprofit hospitals must have a program. Many people never ask.', find: 'charity care financial assistance nonprofit hospital forgive bill apply 240 days income',
        short: 'Often, yes. Nonprofit hospitals must have a financial assistance policy, and some help families with a middle income too. You can usually apply up to 240 days after the first bill, even if you have insurance.',
        fig: x.flow([['Find the policy', 'Search the hospital’s name + “financial assistance”'], ['Fill in the form', 'With proof of income'], ['Ask them to pause', 'No collection while they decide'], ['Get it in writing', 'And ask for a refund if you paid']], 'How to apply'),
        body: [
          ['Who can get it?', 'Each hospital sets its own limits. Many forgive everything at a low income and part of it above that. Apply even if you are not sure.'],
          ['What they must do first', 'A nonprofit hospital must normally wait at least 120 days from the first bill before it takes strong steps, such as a lawsuit or reporting you to a credit bureau.'],
          ['The doctor sends a separate bill', 'Ask whether the same help covers it. Sometimes it does not, and you ask that office for a discount.'],
        ],
        avoid: ['Thinking that a job or insurance means no help.', 'Stopping after the first “no”. Ask for the written policy.'],
        tools: ['budget'], next: ['medical-bill', 'medical-debt', 'find-help'], src: [['CFPB: Medical debt', 'https://www.consumerfinance.gov/consumer-tools/medical-debt/']],
      },
      {
        id: 'surprise-bill', t: 'I got a surprise bill from an out-of-network doctor', d: 'Federal law often means that you do not have to pay it.', find: 'no surprises act balance billing out of network emergency anesthesiologist ambulance',
        short: 'For emergencies, and for doctors you did not choose at a hospital in your network, you normally pay only your in-network share. The law is called the No Surprises Act. Call your insurer first, then the federal help desk.',
        fig: x.vs('Protected', ['Emergency care, anywhere', 'Out-of-network staff at an in-network hospital', 'Air ambulance'], 'Not protected', ['Ground ambulance, in most states', 'Planned care outside your network that you chose', 'Care your plan does not cover']),
        body: [
          ['What to do', ['Do not pay yet.', 'Ask your insurer: “Was this handled under the No Surprises Act?”', 'Send the doctor’s office the explanation of benefits.', 'Still billed? Call 1-800-985-3059.']],
          ['Watch what you sign', 'Some offices ask you to give up this protection before planned care. You can say no and ask for someone in the network.'],
        ],
        avoid: ['Paying to stop the calls. A refund is harder than not paying.', 'Signing a consent form in a hurry.'],
        tools: [], next: ['medical-bill', 'claim-denied', 'health-insurance-words'], src: [['CMS: No Surprises', 'https://www.cms.gov/nosurprises']],
      },
      {
        id: 'claim-denied', t: 'My health insurance refused to pay. What can I do?', d: 'Appeal. Few people do, and many who do win.', find: 'denied claim appeal prior authorization external review insurance refused letter medical necessity',
        short: 'Find the reason on the letter, ask your doctor to help, and send a written appeal. You usually have 180 days. If the insurer says no again, an independent reviewer can decide, and the insurer must accept it.',
        fig: x.flow([['Read the reason', 'Sometimes it is only a wrong code'], ['Call your doctor', 'Ask for a letter of support'], ['Appeal in writing', 'Within 180 days'], ['Outside review', 'Within about 4 months of the last no']], 'From refusal to answer'),
        body: [
          ['What to put in the letter', 'Your name, claim number and what was refused. Why you need it. Your doctor’s letter and notes. End with “Please approve this claim.”'],
          ['It is urgent?', 'Ask for a fast appeal. The answer normally comes within 72 hours.'],
          ['Free help', 'Your state’s insurance department, or its consumer assistance program. For a plan paid for by your employer, call the Department of Labor on 1-866-444-3272.'],
        ],
        avoid: ['Giving up after a phone call.', 'Paying the full bill while the appeal is open, without asking the hospital to wait.'],
        tools: [], next: ['surprise-bill', 'medical-bill', 'choose-health-plan'], src: [['HealthCare.gov: Appeals', 'https://www.healthcare.gov/appeal-insurance-company-decision/']],
      },
      {
        id: 'medical-debt', t: 'Does medical debt hurt my credit score?', d: 'Less than it used to, but it can.', find: 'medical collections credit report 500 one year paid removed state law',
        short: 'It can, but the three credit bureaus leave out medical debts under {{us-debt-left-out}}, debts less than a year old, and debts you have paid. Some states ban it from credit reports altogether.',
        fig: x.vs('Should not show', ['Under {{us-debt-left-out}}', 'Less than a year old', 'Already paid'], 'Can still show', ['{{us-debt-left-out}} or more and over a year old', 'Medical costs you put on a credit card']),
        body: [
          ['Use the year', 'It gives you time to check the bill, appeal, and apply for [[/hospital-financial-help|financial help]].'],
          ['A national ban was planned', 'A federal rule to remove all medical debt was cancelled by a court in 2025. The limits above are the bureaus’ own policy, so they could change.'],
          ['Something is wrong on your report?', 'Dispute it, as you would any [[/fix-credit-report|mistake]].'],
        ],
        avoid: ['Moving medical debt to a card, where it loses all of this protection.', 'Paying a collector before you see proof.'],
        tools: ['budget'], next: ['hospital-financial-help', 'debt-collector', 'fix-credit-report'], src: [['CFPB: Medical debt', 'https://www.consumerfinance.gov/consumer-tools/medical-debt/']],
      },
      {
        id: 'hsa-or-fsa', t: 'What is the difference between an HSA and an FSA?', d: 'Both save tax. Only one is yours for life.', find: 'health savings account flexible spending account limit 2027 use it or lose it hdhp triple tax',
        short: 'An HSA is yours forever and can be invested, but you need a high-deductible plan that allows it. An FSA comes from your employer, and you must spend most of it within the year.',
        fig: x.vs('HSA', ['Up to {{hsa-one}} for one person', 'Up to {{hsa-family}} for a family', 'Never runs out', 'Goes with you to a new job'], 'FSA', ['Up to {{fsa-limit}}', 'All of it can be used from day one', 'Unused money is mostly lost']),
        body: [
          ['Why people love the HSA', 'No tax going in, no tax on growth, and no tax when you use it for health costs. After 65 you can use it for anything and pay only normal income tax.'],
          ['An example', `Put in ${m(3000)} from your pay in the 22% bracket, and you save about ${m(3000 * 0.2965)} in federal income tax, Social Security and Medicare.`],
          ['Marketplace plans', 'Since 2026, Bronze plans from the Marketplace can also be used with an HSA.'],
        ],
        avoid: ['Putting money into an HSA after you join Medicare.', 'Forgetting your FSA deadline. Order glasses or buy medicine before it ends.', 'Losing receipts.'],
        tools: ['take-home', 'sip'], next: ['choose-health-plan', 'health-insurance-words', 'medicare-sign-up'], src: [['IRS: Health accounts', 'https://www.irs.gov/publications/p969']],
      },
      {
        id: 'cheaper-medicine', t: 'How can I pay less for my prescriptions?', d: 'Ask three questions before you pay at the counter.', find: 'prescription drug cost goodrx generic coupon insulin 35 pharmacy cheap medicine assistance',
        short: 'Ask for the generic, ask the cash price, and compare pharmacies with a free discount tool. The cash price is sometimes lower than your insurance copay.',
        fig: x.flow([['Ask for a generic', 'Same active ingredient'], ['Compare prices', 'They vary from store to store'], ['Ask for 90 days', 'Often cheaper'], ['Ask the maker', 'Many have help programs']], 'Four ways to pay less'),
        body: [
          ['Insulin', 'People with Medicare pay no more than {{us-insulin}} a month for each covered insulin. Several makers offer a similar price to others.'],
          ['On Medicare?', 'The most you pay for covered medicines in a year is {{partd-cap}}. With a low income, ask about “Extra Help”.'],
          ['Your plan will not cover it?', 'Ask your doctor for another medicine on the list, or to ask the plan for an exception.'],
        ],
        avoid: ['Cutting pills or skipping days without asking your doctor or pharmacist.', 'Buying from a website that does not ask for a prescription.'],
        tools: ['budget'], next: ['medicare-parts', 'claim-denied', 'find-help'], src: [['Medicare: Drug costs', 'https://www.medicare.gov/basics/costs/help/drug-costs']],
      },
    ],
  };
};
