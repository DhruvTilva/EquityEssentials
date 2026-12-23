module.exports = (x) => {
  const m = x.inr, C = [['Report fraud: Canadian Anti-Fraud Centre', 'https://antifraudcentre-centreantifraude.ca/report-signalez-eng.htm']];
  return {
    id: 'safe', name: 'Safe from scams', text: 'The tricks they use, and what to do.', guides: ['scam-check'],
    topics: [
      {
        id: 'scammed-now', t: 'I was scammed. What do I do right now?', d: 'The first hour matters most.', find: 'scammed what to do canada report fraud bank get money back e-transfer police anti-fraud centre 1-888-495-8501',
        short: 'Phone your bank straight away with the number on the back of your card. An e-Transfer that nobody has accepted yet can still be cancelled in your app. Next, change your passwords, then tell the police and the Canadian Anti-Fraud Centre: 1-888-495-8501.',
        fig: x.flow([['Bank', 'Now, not tomorrow'], ['Passwords', 'Email first'], ['Credit alert', 'Equifax and TransUnion'], ['Report', 'Police and Anti-Fraud Centre']], 'Do it in this order'),
        body: [
          ['How did you pay?', ['E-Transfer: cancel it in your app if it still says “pending”. If not, call the bank.', 'Credit card: ask for [[/credit-card-chargeback|a chargeback]].', 'Gift card: call the store or the company named on the card, and keep the receipt.', 'Crypto: tell the trading app and the police. It is very hard to get back.']],
          ['You gave them your SIN or ID', 'Ask Equifax and TransUnion for a fraud alert, so nobody can easily borrow in your name. The steps are in [[/identity-theft|someone is using my identity]].'],
          ['Write it down today', 'Save the messages, phone numbers and receipts, and note the time of each call. Ask the police for a file number, because your bank may want it.'],
          ['Watch for the second call', 'Someone may soon offer to get your money back for a fee. That is [[/recovery-scam|another scam]].'],
        ],
        avoid: ['Waiting because you feel ashamed.', 'Sending more money to “unlock” the first.'],
        tools: [], next: ['bank-refused-refund', 'identity-theft', 'recovery-scam'], src: C,
      },
      {
        id: 'spot-a-scam', t: 'How can I tell if it is a scam?', d: 'Four signs that are nearly always there.', find: 'is this a scam signs text phone call gift cards urgent canada post parcel fake message check',
        short: 'They contact you first, they hurry you, they want secrecy, and they want an unusual payment. If you see two of these, stop. Then call the real company on a number that you find yourself.',
        fig: x.flow([['They contact you', 'Call, text, chat'], ['Hurry', '“Today, or else”'], ['Secret', '“Do not tell the bank”'], ['Strange payment', 'Gift cards, crypto']], 'The pattern'),
        body: [
          ['What the real ones never do in Canada', ['The CRA never sends a refund by e-Transfer or text, and never asks for gift cards.', 'Canada Post does not text you a link to pay a fee for a parcel that you did not expect.', 'Your bank never asks for your one-time code, and never sends someone to pick up your card.', 'The police never ask you to pay bail money to a courier.']],
          ['A quick test', 'Say that you will call back. A real company is happy with that. A scammer gets angry, or finds a reason why you cannot hang up.'],
          ['Send it on', 'Forward spam texts to 7726. It is free. You can also [[/scammed-now|report it]], even if you lost nothing.'],
        ],
        avoid: ['Trusting the number on the screen. It can be faked.', 'Pressing a link to “see if it is real”.'],
        tools: [], next: ['bank-call-scam', 'text-scams', 'scammed-now'], src: C,
      },
      {
        id: 'bank-call-scam', t: 'The bank’s fraud team is calling. Is it real?', d: 'Hang up and call the number on your card.', find: 'bank investigator scam call visa mastercard fraud department code courier pick up card seniors help catch',
        short: 'It may be a fake “bank investigator”. A real bank never asks for your PIN or one-time code, never sends someone to pick up your card, and never asks you to help catch a thief.',
        fig: x.vs('A real bank', ['May ask if a payment was yours', 'Is happy if you call back'], 'A fake one', ['Wants a code or PIN', 'Says “stay on the line”', 'Asks you to move money']),
        body: [
          ['How to call back', 'Use another phone, or wait some minutes. On some lines, they can stay connected and pretend to be the bank.'],
          ['You already gave a code?', 'Call the bank at once, and read [[/scammed-now|what to do right now]].'],
        ],
        avoid: ['Letting anyone control your computer or phone.', 'Putting your bank card in an envelope for a “courier”.'],
        tools: [], next: ['scammed-now', 'bank-refused-refund', 'family-scam-help'], src: C,
      },
      {
        id: 'cra-scams', t: 'Is this call or text really from the CRA?', d: 'They do not threaten you with arrest.', find: 'cra scam call arrest warrant text refund e-transfer real cra phone number verify service canada sin suspended',
        short: 'The CRA does call people, but it never threatens arrest, never sends a refund by text or e-Transfer, and never wants gift cards or crypto. Hang up and look in your CRA account.',
        fig: x.vs('Real', ['A letter in your CRA account', 'Asks you to confirm who you are', 'You can call back'], 'Fake', ['Police at your door today', 'A link to “get your refund”', 'Pay with bitcoin']),
        body: [
          ['Check it', 'Ask for the name, phone number and office, hang up, and call 1-800-959-8281.'],
          ['“Your SIN is suspended”', 'That does not exist. A SIN is never suspended.'],
        ],
        avoid: ['Giving your SIN to someone who called you.', 'Clicking on “you have a new benefit”.'],
        tools: [], next: ['spot-a-scam', 'cra-letter', 'identity-theft'], src: [['CRA: Scams and fraud', 'https://www.canada.ca/en/revenue-agency/campaigns/fraud-scams.html']],
      },
      {
        id: 'e-transfer-fraud', t: 'How do I keep my Interac e-Transfers safe?', d: 'Autodeposit is the best lock.', find: 'e-transfer interac fraud intercepted wrong person sent cancel get back autodeposit security question',
        short: 'Turn on Autodeposit, so that nobody can catch money on its way to you. Check the name before you send, because you usually cannot get it back once it has been deposited.',
        fig: x.vs('Safer', ['Autodeposit', 'A strong email password', 'People you know'], 'Risky', ['An easy question', 'The answer in the same email', 'Paying strangers']),
        body: [
          ['Sent to the wrong person?', 'If it has not been deposited, cancel it in your app. If it has, tell the bank and ask the person politely.'],
          ['Someone caught it?', 'If your email was hacked and you did not share the answer, ask the bank for the money back, and use the [[/bank-refused-refund|complaint steps]] if they refuse.'],
        ],
        avoid: ['Using it for a rental or a pet that you have not seen.', 'Links that ask you to “accept” money by signing in to your bank.'],
        tools: [], next: ['bank-refused-refund', 'marketplace-scams', 'scammed-now'], src: [['Interac: Fraud prevention', 'https://www.interac.ca/']],
      },
      {
        id: 'bank-refused-refund', t: 'The bank refused my refund for stolen money', d: 'You can take it further for free.', find: 'bank denied fraud claim unauthorized transaction liability $50 debit card obsi complaint canada refund stolen',
        short: 'If you did not make the payment and kept your PIN safe, you should usually get it back. If the bank says no, use its complaint office. After 56 days, or after its final letter, go to OBSI. It is free.',
        fig: x.flow([['Bank', 'Ask for your refund in writing'], ['Complaint office', 'Ask for the final letter'], ['56 days', 'Or the letter, if earlier'], ['OBSI', 'Within 180 days of the letter']], 'The way up'),
        body: [
          ['Credit cards', 'You normally pay {{ca-card-loss}} at most if someone else used your card without permission.'],
          ['You sent it yourself, but were tricked?', 'It is much harder, because the bank says that you agreed. Still complain, especially if the payments were strange for you and the bank did not stop them.'],
        ],
        avoid: ['Saying that you “may have shared” the PIN if you did not. Be exact.', 'Missing the 180 days.'],
        tools: [], next: ['complain-about-bank', 'scammed-now', 'credit-card-chargeback'], src: [['OBSI', 'https://www.obsi.ca/'], ['FCAC: Unauthorized transactions', 'https://www.canada.ca/en/financial-consumer-agency/services/rights-responsibilities/rights-credit-cards.html']],
      },
      {
        id: 'investment-scams', t: 'Is this investment real?', d: 'The scam that costs Canadians the most.', find: 'investment scam crypto trading platform fake deepfake celebrity ad guaranteed return csa check registration withdraw blocked',
        short: 'If a person or advert promises high, safe returns, it is not real. Look for the firm in the National Registration Search. Fake sites show big profits, and then ask for a “tax” before you can take money out.',
        fig: x.flow([['An advert or a chat', 'A famous face'], ['Small win', 'You can take out $100'], ['Bigger sums', '“Your advisor” calls daily'], ['Blocked', 'Pay a fee to get it']], 'How it goes'),
        body: [
          ['Before you send a dollar', ['Search the firm at the securities regulator.', 'Search the name with the word “warning”.', 'Ask one person who gains nothing from it.']],
          ['Videos can be fake', 'A politician or star who recommends a trading site is made by a computer.'],
        ],
        avoid: ['Paying a fee or tax to get your own money.', 'Bringing in friends for a bonus.'],
        tools: ['cagr'], next: ['recovery-scam', 'scammed-now', 'crypto'], src: [['National Registration Search', 'https://www.securities-administrators.ca/'], ...C],
      },
      {
        id: 'recovery-scam', t: 'Someone says they can get my lost money back', d: 'It is almost always the same thieves.', find: 'recovery scam get money back crypto lawyer agency fee lost investment refund hacker canada',
        short: 'Do not pay. They bought your name from the first scammers. Real police, regulators and OBSI never ask for a fee to give your money back.',
        fig: x.vs('Real help', ['Your bank', 'Police', 'OBSI, free'], 'Fake help', ['Contacts you first', 'Wants a fee or tax', 'Says it found your money']),
        body: [
          ['What really can help', 'Your bank in the first hours, and a [[/credit-card-chargeback|chargeback]] if you paid by card.'],
        ],
        avoid: ['Giving them access to your computer.', '“Hackers” who promise to get crypto back.'],
        tools: [], next: ['scammed-now', 'bank-refused-refund', 'investment-scams'], src: C,
      },
      {
        id: 'grandparent-scam', t: 'A grandchild calls and needs bail money', d: 'Hang up and call them yourself.', find: 'grandparent scam emergency call bail lawyer courier cash voice ai clone family emergency canada',
        short: 'It is a common scam. The voice can even sound right, because computers can copy it. Hang up and call the person on the number that you already have. No court sends someone to pick up cash.',
        fig: x.flow([['“Grandma, it is me”', 'Crying, an accident'], ['A “lawyer”', '“Tell nobody”'], ['Cash', 'A courier comes'], ['Stop', 'Call the family']], 'How it works'),
        body: [
          ['Choose a family word', 'Agree on a secret word today. If the caller does not know it, hang up.'],
          ['The courier is on the way?', 'Do not open. Call 911.'],
        ],
        avoid: ['Guessing the name: “Is that you, Alex?”', 'Lying to the bank about why you need cash.'],
        tools: [], next: ['family-scam-help', 'bank-call-scam', 'scammed-now'], src: C,
      },
      {
        id: 'romance-scam', t: 'I met someone online, and they need money', d: 'Love does not ask for gift cards.', find: 'romance scam online dating never met asks money military doctor abroad crypto pig butchering',
        short: 'If you have never met in person and they ask for money, or teach you to invest, it is a scam. It can go on for months before the first request.',
        fig: x.flow([['Very fast love', 'Every day'], ['No meeting', 'Always a reason'], ['A problem', 'Hospital, customs'], ['Or a tip', '“I made a lot with this”']], 'The pattern'),
        body: [
          ['Test it', ['Search their photo on the internet.', 'Ask for a live video call, and ask them to turn their head.', 'Tell a friend the whole story. See their face.']],
          ['Intimate pictures', 'If someone threatens to share them, do not pay. Stop answering, keep proof, and call the police. For people under 18: Cybertip.ca.'],
        ],
        avoid: ['Receiving money or parcels for them. You could be breaking the law.', 'Keeping it secret.'],
        tools: [], next: ['investment-scams', 'scammed-now', 'money-mule'], src: C,
      },
      {
        id: 'job-scam', t: 'Is this job offer a scam?', d: 'Real jobs pay you, not the other way.', find: 'fake job offer canada work from home deposit cheque buy equipment data entry like videos task scam newcomer lmia',
        short: 'It is a scam if you must pay for training, buy equipment with a cheque that they send, or pay to “unlock” your earnings. Real employers do an interview and do not hire by chat in ten minutes.',
        fig: x.vs('Real', ['An interview', 'A written contract', 'SIN only after you are hired'], 'Fake', ['Hired by text', 'You deposit a cheque', 'You pay for tasks']),
        body: [
          ['The cheque trick', 'The money shows in your account, you send a part on, and days later the cheque is not real. You owe the bank all of it.'],
          ['Paying for a work permit job', 'Selling a job offer is illegal. Report it, and get help from a newcomer agency.'],
        ],
        avoid: ['Sending ID to someone you have not checked.', 'Letting money pass through your account.'],
        tools: [], next: ['money-mule', 'identity-theft', 'wages-not-paid'], src: C,
      },
      {
        id: 'money-mule', t: 'They want to use my account to move money', d: 'It is a crime, even if you did not know.', find: 'money mule use my bank account receive transfer keep percentage students arrested account closed laundering canada',
        short: 'Say no. The money is stolen. Your account can be closed, no bank may want you for years, and you can be charged with a crime.',
        fig: x.flow([['Easy money', '“Keep 10%”'], ['Your account', 'Stolen money comes in'], ['You send it on', 'To them'], ['Police', 'Find you, not them']], 'How it goes'),
        body: [
          ['You already did it?', 'Stop, do not send any more, and tell your bank and the police today. It helps if you come forward yourself.'],
        ],
        avoid: ['Lending your bank card or login to a friend.', 'Opening an account for someone else.'],
        tools: [], next: ['job-scam', 'romance-scam', 'open-bank-account'], src: C,
      },
      {
        id: 'text-scams', t: 'I got a text about a parcel, a toll or a fine', d: 'Do not press the link.', find: 'canada post text scam fake delivery 407 etr parking ticket link sms refund netflix clicked link what to do',
        short: 'Most are fake. Canada Post and toll roads do not ask for your card in a text that you did not expect. Open the real app or website yourself and look there.',
        fig: x.flow([['Do not press', 'Not even “stop”'], ['Look', 'In the real app'], ['Forward', 'To 7726'], ['Delete', 'And block']], 'What to do'),
        body: [
          ['You pressed the link?', 'If you typed nothing, close it and update your phone. If you gave card details, call the bank and block the card.'],
          ['You gave a password?', 'Change it everywhere that you use it, first in your email.'],
        ],
        avoid: ['Paying a small “delivery fee”. They want the card number.', 'One password for everything.'],
        tools: [], next: ['spot-a-scam', 'identity-theft', 'scammed-now'], src: C,
      },
      {
        id: 'identity-theft', t: 'Someone is using my name. What do I do?', d: 'Block new credit, then clean up.', find: 'identity theft canada fraud alert equifax transunion credit freeze sin stolen loan in my name report',
        short: 'Put a fraud alert at Equifax and TransUnion, call each lender where an account was opened, and report it to the police. Ask for a file number, because lenders will want it.',
        fig: x.flow([['Fraud alert', 'Both companies'], ['Lenders', '“This is not mine”'], ['Police report', 'Keep the number'], ['CRA', 'Check your account']], 'The first day'),
        body: [
          ['Can I freeze my credit?', 'In Quebec, yes, for free. Other provinces are different, so ask both companies what they offer.'],
          ['My SIN was stolen', 'Watch your credit and your CRA account. Service Canada gives a new SIN only in a few cases.'],
          ['Letters stop coming?', 'Someone may have moved your mail. Ask Canada Post.'],
        ],
        avoid: ['Carrying your SIN card.', 'Throwing away papers with your name and numbers without cutting them up.'],
        tools: [], next: ['credit-report-mistake', 'scammed-now', 'cra-scams'], src: [['Protect your SIN', 'https://www.canada.ca/en/employment-social-development/services/sin/protection.html'], ...C],
      },
      {
        id: 'marketplace-scams', t: 'How do I buy and sell online safely?', d: 'Meet, look, then pay.', find: 'facebook marketplace kijiji scam e-transfer deposit fake payment email courier safe meet ticket puppy',
        short: 'See the thing before you pay, meet in a public place such as a police station’s safe area, and check in your bank app that the money has really arrived. An email that says “paid” is not proof.',
        fig: x.vs('Good', ['Meet in public', 'Pay when you have seen it', 'Check your bank app'], 'Bad', ['A deposit “to hold it”', '“My mover will pick it up”', 'They paid too much by mistake']),
        body: [
          ['Tickets and pets', 'These have many fakes. Buy tickets only through the official seller, and see the animal at its home.'],
        ],
        avoid: ['Giving someone a code sent to your phone “to check that you are real”.', 'Sending the goods before the money is there.'],
        tools: [], next: ['e-transfer-fraud', 'rental-scam', 'credit-card-chargeback'], src: C,
      },
      {
        id: 'rental-scam', t: 'Is this apartment advert real?', d: 'A low price and a far-away owner.', find: 'rental scam apartment kijiji fake landlord abroad deposit before viewing toronto vancouver student newcomer',
        short: 'Do not pay before you have been inside and have signed. Scammers copy photos of real homes. Search the photos and the address, and ask someone to go there if you are abroad.',
        fig: x.flow([['Search the photos', 'Other adverts?'], ['Go inside', 'Or send a friend'], ['Check the owner', 'ID and papers'], ['Then pay', 'With a receipt']], 'Before you pay'),
        body: [
          ['You are coming from abroad?', 'Book a short stay for the first two weeks, and look for a home when you are here. Your school may have a list.'],
        ],
        avoid: ['Sending your passport and SIN to a stranger.', 'Wiring money or crypto for a deposit.'],
        tools: [], next: ['renting-first-time', 'new-to-canada', 'e-transfer-fraud'], src: C,
      },
      {
        id: 'loan-fee-scam', t: 'They want a fee before they give me the loan', d: 'It is illegal, and there is no loan.', find: 'advance fee loan scam pay first month insurance guaranteed approval bad credit gift card canada illegal',
        short: 'Stop. In Canada, a lender may not ask for a fee before you get a loan. They will invent one more fee after another, and the loan never comes.',
        fig: x.vs('Real lender', ['Takes costs from the loan', 'Has a licence', 'Checks your income'], 'Fake', ['“Pay the insurance first”', '“Everyone is approved”', 'Gmail address']),
        body: [
          ['You already paid?', 'Call your bank, and change the passwords that you gave them. They may have your ID, so set a [[/identity-theft|fraud alert]].'],
        ],
        avoid: ['Giving online banking details for an “instant check” to a firm that you do not know.', 'Paying with e-Transfer or gift cards.'],
        tools: [], next: ['personal-loan', 'no-money-before-payday', 'debt-relief-ads'], src: C,
      },
      {
        id: 'debt-relief-ads', t: 'Are “government debt relief” adverts real?', d: 'There is no special program.', find: 'government debt relief program canada ad new law cut debt 80% facebook debt consultant fee trustee free',
        short: 'The government does not give people money to clear cards. The advert means a consumer proposal, which is real, but only a Licensed Insolvency Trustee can file it. Go to one directly. The first talk is free.',
        fig: x.flow([['Advert', '“New government program”'], ['Consultant', 'Takes a large fee'], ['Trustee', 'You could have called for free']], 'What often happens'),
        body: [
          ['How to check', 'Search the name on the website of the Superintendent of Bankruptcy. If it is not there, the person is not a trustee.'],
        ],
        avoid: ['Paying before anyone has looked at your situation.', 'Advice to stop paying everyone and wait.'],
        tools: [], next: ['help-with-debt', 'consumer-proposal', 'loan-fee-scam'], src: [['Find a trustee', 'https://ised-isde.canada.ca/site/office-superintendent-bankruptcy/en']],
      },
      {
        id: 'door-to-door-contracts', t: 'I signed something at the door. Can I cancel?', d: 'Usually yes, within 10 days.', find: 'door to door sales furnace water heater contract cancel 10 day cooling off ontario notice of security interest hvac scam',
        short: 'In most provinces, you can cancel a contract that you signed at home within 10 days, for any reason. Write to them, and keep proof. In Ontario, selling furnaces, water heaters and similar things at the door without an invitation is not allowed.',
        fig: x.flow([['Write today', 'Email and registered mail'], ['Keep proof', 'Date and copy'], ['Let nobody install', 'Until it is clear'], ['Problem?', 'Consumer office']], 'What to do'),
        body: [
          ['After 10 days?', 'You may still get out if they lied, did not deliver or left out information. Ask the consumer office of your province.'],
          ['A claim on your home', 'Some companies registered one without saying it clearly. Ontario ended this for consumer goods in 2024. If you find an old one, get legal help.'],
        ],
        avoid: ['Showing your power bill to a stranger.', 'Believing that they come from the city or the power company.'],
        tools: [], next: ['cancel-subscriptions', 'lower-energy-bill', 'small-claims'],
      },
      {
        id: 'family-scam-help', t: 'How do I protect my parents from scams?', d: 'Kindness works better than anger.', find: 'elderly parent scam protect trusted contact person bank alerts call block seniors sent money won’t listen',
        short: 'Agree on one rule: “Before you send money, you call me.” Add a trusted contact at the bank and at the investment firm, turn on alerts, and block unknown callers.',
        fig: x.flow([['One rule', 'Call me first'], ['Trusted contact', 'At the bank'], ['Alerts', 'For each payment'], ['Family word', 'For emergencies']], 'Four small steps'),
        body: [
          ['They already send money?', 'Do not shout. Ask: “What would convince you that it is not real?” Then go to the bank together.'],
          ['When they cannot decide any more', 'Use the [[/power-of-attorney|power of attorney]], if there is one.'],
        ],
        avoid: ['Making them feel stupid. They will hide the next one.', 'Taking control of everything at once.'],
        tools: [], next: ['grandparent-scam', 'bank-call-scam', 'power-of-attorney'], src: C,
      },
    ],
  };
};
