module.exports = (x) => {
  const m = x.inr, W = [['Scamwatch', 'https://www.scamwatch.gov.au/']], C = [['IDCARE', 'https://www.idcare.org/'], ['Scamwatch', 'https://www.scamwatch.gov.au/']];
  return {
    id: 'safe', name: 'Stay safe from scams', text: 'Spot it, stop it, and what to do if it happened.', guides: ['scam-check'],
    topics: [
      {
        id: 'scammed-now', t: 'I was scammed. What do I do now?', d: 'Call your bank first, this minute.', find: 'scammed what to do now get money back report bank idcare scamwatch police reportcyber',
        short: 'Call your bank now, on the number on your card, and ask them to stop or recall the payment. Change your passwords. Then call IDCARE on 1800 595 160. It is free, and they make a plan with you.',
        fig: x.flow([['Bank', 'Now, not tomorrow'], ['Passwords', 'Email first'], ['IDCARE', '1800 595 160'], ['Report', 'ReportCyber and Scamwatch']], 'Do it in this order'),
        body: [
          ['What to say to the bank', 'Say “I have been scammed, please try to stop this payment”. Give the amount, the time, and the BSB and account number it went to. Ask for a reference number. If you paid by card, ask for [[/chargeback|a chargeback]].'],
          ['Someone was in your computer or phone', 'Turn off the internet on it. Use another device to change your email and bank passwords. Have it checked before you bank on it again.'],
          ['You sent a photo of your licence or passport', 'IDCARE tells you which papers to replace, and how to put a free ban on your credit file, so nobody can borrow in your name.'],
          ['Keep the proof, and look after yourself', 'Do not delete the chat. Anyone who now offers to get your money back for a fee is [[/recovery-scam|a scammer too]]. If it feels too heavy, call Lifeline day or night on 13 11 14.'],
        ],
        avoid: ['Waiting because you feel ashamed.', 'Sending more money to “unlock” the first.'],
        tools: [], next: ['bank-refused-refund', 'identity-theft', 'recovery-scam'], src: C,
      },
      {
        id: 'spot-a-scam', t: 'How can I tell if it is a scam?', d: 'Stop. Check. Protect.', find: 'is this a scam signs text call email urgent gift card check link real or fake',
        short: 'They contact you first, they hurry you, and they want money, a code or a way into your phone. Stop. Then call the real company on a number that you find yourself.',
        fig: x.flow([['They contact you', 'Call, text, social media'], ['Hurry', '“Today, or else”'], ['Secret', '“Do not tell the bank”'], ['Strange payment', 'Gift cards, crypto, PayID']], 'The pattern'),
        body: [
          ['Never real', ['A bank that asks you to move money to a “safe account”.', 'The tax office asking for gift cards or crypto.', 'Someone who wants to control your screen.']],
          ['Hang up is fine', 'You do not have to be polite. Real people wait while you check.'],
        ],
        avoid: ['Trusting the name or number on the screen. It can be faked.', 'Pressing a link to “see if it is real”.'],
        tools: [], next: ['bank-call-scam', 'text-scams', 'scammed-now'], src: W,
      },
      {
        id: 'bank-call-scam', t: 'The bank is calling about fraud. Is it real?', d: 'Hang up and call the number on your card.', find: 'bank fraud team call scam safe account commbank nab anz westpac code remote access anydesk caller check',
        short: 'It may be a fake. A real bank never asks for your code or password, never tells you to move money to a “safe account”, and never asks you to put an app on your phone or computer.',
        fig: x.vs('A real bank', ['May ask if a payment was yours', 'Is happy if you call back', 'May check itself in the app'], 'A fake one', ['Wants a code', 'Says “stay on the line”', 'Asks you to move money']),
        body: [
          ['How to call back', 'Use the number on the back of your card. Do not use a number from the text or the caller.'],
          ['Did you give a code?', 'Lock your card in the app now, and call the bank from another phone.'],
        ],
        avoid: ['Believing them because they know your name and address. That data is easy to buy.', 'Reading out a code “to cancel” a payment. It approves it.'],
        tools: [], next: ['scammed-now', 'spot-a-scam', 'remote-access-scam'], src: W,
      },
      {
        id: 'text-scams', t: 'Is this text about a toll or parcel real?', d: 'Do not press the link.', find: 'linkt toll text scam auspost parcel text fake sms hi mum new number link clicked',
        short: 'Most are fake. Toll companies, Australia Post, banks and myGov do not need you to press a link and enter your card. Open the real app or type the address yourself, and look there.',
        fig: x.flow([['Text comes', '“Pay $4.50 now”'], ['Do not press', 'Not even to look'], ['Check', 'In the real app'], ['Delete', 'And block']], 'What to do'),
        body: [
          ['“Hi Mum, this is my new number”', 'Call the old number, or ask a question that only your child can answer.'],
          ['You pressed it?', 'If you gave card details, lock the card now. If you gave a password, change it everywhere you use it.'],
        ],
        avoid: ['Answering “STOP”. It shows that your number works.', 'Trusting it because it is in the same chat as real messages.'],
        tools: [], next: ['scammed-now', 'bank-call-scam', 'mygov-scam'], src: W,
      },
      {
        id: 'mygov-scam', t: 'myGov or the tax office sent me a message. Is it real?', d: 'The real ones have no sign-in link.', find: 'ato scam call arrest mygov refund email fake tax debt text tfn stolen link',
        short: 'The tax office and myGov do not send links to sign in, and never threaten to arrest you. Open my.gov.au yourself and look at your messages there. If it is not there, it is probably fake.',
        fig: x.vs('Real', ['A message in your myGov inbox', 'You can call back and check'], 'Fake', ['A link to sign in', '“You will be arrested today”', 'Pay by gift card or crypto']),
        body: [
          ['Check with the tax office', 'Call 1800 008 540, the ATO’s line for scams.'],
          ['Is someone using your account?', 'Look at your bank details in the ATO part of myGov. Turn on the lock in the ATO app, so that you get a message when something changes.'],
        ],
        avoid: ['Entering your myGov password after a link.', 'Posting a photo of a tax letter online.'],
        tools: [], next: ['mygov-setup', 'identity-theft', 'text-scams'], src: [['ATO: Scam alerts', 'https://www.ato.gov.au/online-services/scams-cyber-safety-and-identity-protection/scam-alerts']],
      },
      {
        id: 'investment-scams', t: 'Is this investment real?', d: 'Look for it on ASIC’s list first.', find: 'investment scam fake trading platform deepfake celebrity term deposit bond offer high return asic investor alert list check',
        short: 'Search the name on ASIC’s investor alert list and on Moneysmart. Be very careful if you found it in a social media advert, a chat group or a comparison site. High returns with no risk do not exist.',
        fig: x.flow([['Search', 'Moneysmart alert list'], ['Licence', 'ASIC registers'], ['Call', 'On a number from the register'], ['Wait', 'Sleep on it']], 'Before you send a dollar'),
        body: [
          ['How they do it', ['A video of a famous person. It is made by a computer.', 'You “win” a little at first, and can even take it out.', 'Then you must pay “tax” before you get the rest.']],
          ['Fake term deposits', 'They copy the papers of real banks. Never use the phone number in the papers. Call the bank yourself.'],
        ],
        avoid: ['Joining a WhatsApp or Telegram group for tips.', 'Moving super because of a call.'],
        tools: [], next: ['super-switching-scam', 'romance-scam', 'scammed-now'], src: [['Moneysmart: Check before you invest', 'https://moneysmart.gov.au/check-and-report-scams']],
      },
      {
        id: 'super-switching-scam', t: 'They say I should move my super. Is it safe?', d: 'Many people lost everything this way.', find: 'super switching cold call check your super shield first guardian smsf advert free review pressure move super',
        short: 'Be very careful if it began with a call, an advert or a “free super check”. Some people were moved into bad funds and lost their savings. Talk to your own fund first. Its number is in its app.',
        fig: x.flow([['Advert or call', '“Is your super good?”'], ['A “review”', 'By someone friendly'], ['You sign', 'On the phone'], ['Money gone', 'Into a poor fund']], 'How it often goes'),
        body: [
          ['Ask these questions', ['Who pays you?', 'What are all the fees, in dollars?', 'What do I lose, such as insurance?', 'Can I have two weeks to think?']],
          ['You already moved', 'Call your old fund and AFCA (1800 931 678) today.'],
        ],
        avoid: ['Starting your own fund (SMSF) because someone called.', 'Signing by voice or by phone on the first day.'],
        tools: [], next: ['choose-super-fund', 'investment-scams', 'financial-advice'], src: [['Moneysmart: Superannuation scams', 'https://moneysmart.gov.au/how-super-works/superannuation-scams']],
      },
      {
        id: 'romance-scam', t: 'I met someone online, and they need money', d: 'Real love does not ask for a transfer.', find: 'romance scam dating app never met wants money crypto investment help family member being scammed',
        short: 'If you have never met in real life and they ask for money, stop. Do not send it, and do not “invest” with them. Talk to a friend today, and search their photos online.',
        fig: x.flow([['Fast love', 'After days'], ['Never meets', 'Always a reason'], ['A problem', 'Hospital, customs, visa'], ['Money', 'Or a “safe” investment']], 'The usual story'),
        body: [
          ['Is it your parent or friend?', 'Do not laugh or shout. Ask questions, and say: “Let’s check this together.” Call their bank and ask for its scam team.'],
          ['They have your photos?', 'If they threaten you, do not pay. Stop answering, and report it to the eSafety Commissioner.'],
        ],
        avoid: ['Receiving or sending money for them. You can be part of a crime.', 'Keeping it secret.'],
        tools: [], next: ['investment-scams', 'scammed-now', 'recovery-scam'], src: W,
      },
      {
        id: 'rental-scam', t: 'Is this rental advert fake?', d: 'See it before you pay.', find: 'rental scam facebook marketplace gumtree fake listing owner overseas pay bond before inspection',
        short: 'It is probably fake if the price is very low, the owner is overseas, or you must pay before you see the home. Never send a bond or ID before you have been inside.',
        fig: x.vs('Good signs', ['You can go inside', 'An agent with a real office', 'The bond goes to the state'], 'Bad signs', ['“I will post the keys”', 'Pay today by transfer', 'Photos from another website']),
        body: [
          ['Quick checks', ['Search the address and the photos.', 'Call the agency on its official number.', 'Ask the state bond office how a bond must be paid.']],
          ['You sent your ID?', 'Call IDCARE on 1800 595 160.'],
        ],
        avoid: ['Paying to be “first in line”.', 'Believing a passport photo. It is often stolen too.'],
        tools: [], next: ['renting-first-time', 'scammed-now', 'identity-theft'], src: W,
      },
      {
        id: 'invoice-scam', t: 'The bank details on an invoice changed. Is it safe?', d: 'Call before you pay. Always.', find: 'invoice scam email bank details changed bsb conveyancer deposit builder business email compromise confirmation of payee name check',
        short: 'Thieves get into emails and change the account number. Before you pay a large bill, call the person on a number that you already have, and read the BSB and account number aloud.',
        fig: x.flow([['Invoice comes', 'It looks normal'], ['Call', 'A number you know'], ['Check the name', 'In your bank app'], ['Send ' + m(1), 'Then ask if it came']], 'Before a large payment'),
        body: [
          ['The name check', 'Many bank apps now tell you if the name does not match the account. If it says “no match”, stop.'],
          ['Home deposits', 'This is the most dangerous moment. Agree on the bank details in person or by phone at the start.'],
        ],
        avoid: ['Calling the number on the new invoice.', 'Paying on a Friday afternoon because someone hurries you.'],
        tools: [], next: ['auction-or-offer', 'scammed-now', 'spot-a-scam'], src: W,
      },
      {
        id: 'marketplace-scam', t: 'How do I buy and sell online safely?', d: 'Watch out for PayID stories.', find: 'payid scam facebook marketplace gumtree buyer upgrade account pay osko fake email seller deposit tickets',
        short: 'PayID is free, and you never have to pay to get money. If a buyer says that you must “upgrade” or refund something first, it is a scam. Look in your bank app, not in your email.',
        fig: x.vs('Selling', ['Meet in a public place', 'See the money in your bank app', 'Then give the thing'], 'Buying', ['See it first', 'No deposit to strangers', 'Pay in a way that you can dispute']),
        body: [
          ['Tickets', 'Buy from the official resale site. Social media is full of fake ones.'],
          ['Pets', 'Fake puppies are common. Ask for a live video and the breeder number, and visit.'],
        ],
        avoid: ['Emails that say “payment is waiting”.', 'A buyer who sends a “driver” with cash for a fee.'],
        tools: [], next: ['chargeback', 'spot-a-scam', 'scammed-now'], src: W,
      },
      {
        id: 'remote-access-scam', t: 'Someone wants to fix my computer by phone', d: 'Hang up. They want your bank.', find: 'remote access scam microsoft telstra nbn call teamviewer anydesk computer virus pop up number gave access',
        short: 'Microsoft, Telstra and the NBN do not call you about a virus. If you let someone into your computer or phone, they can open your bank. If it is happening now, turn off the internet and call your bank.',
        fig: x.flow([['Off', 'Turn off the internet'], ['Bank', 'Call from another phone'], ['Clean', 'Remove the app, get help'], ['Passwords', 'From a clean phone']], 'If you let them in'),
        body: [
          ['A loud pop-up with a number', 'It is fake. Close the browser or turn the computer off. Do not call.'],
          ['Older parents?', 'Put a note by the phone: “Nobody real asks to see my screen.”'],
        ],
        avoid: ['Logging in to your bank while someone watches.', 'Paying for “protection” by gift card.'],
        tools: [], next: ['scammed-now', 'bank-call-scam', 'identity-theft'], src: W,
      },
      {
        id: 'identity-theft', t: 'Someone is using my name. What can I do?', d: 'Put a free ban on your credit report.', find: 'identity theft credit ban equifax illion experian data breach licence passport replace loan in my name idcare',
        short: 'Call IDCARE on 1800 595 160 for a free plan. Ask for a credit ban, so nobody can open a loan in your name. Ask one credit company, and tick the box so it tells the other two.',
        fig: x.flow([['IDCARE', '1800 595 160'], ['Credit ban', 'Free, 21 days, can be longer'], ['New papers', 'Licence, passport'], ['Watch', 'Your credit report']], 'What to do'),
        body: [
          ['A loan that is not yours', 'Write to the lender: “This is not my debt. It is fraud.” Add the police or ReportCyber number. If they do not remove it, go to AFCA.'],
          ['Your data was in a breach', 'Ask the company to pay for a new licence or passport. Change that password everywhere.'],
          ['Your phone has no signal?', 'Someone may have moved your number. Call your phone company from another phone at once.'],
        ],
        avoid: ['Sending photos of your ID by email.', 'Lifting the ban and forgetting to put it back.'],
        tools: [], next: ['credit-report-mistake', 'scammed-now', 'mygov-setup'], src: C,
      },
      {
        id: 'recovery-scam', t: 'They say they can get my money back. Is it true?', d: 'If they ask for a fee first, no.', find: 'recovery scam get money back company hacker lawyer fee crypto recovery fake afca police',
        short: 'It is nearly always the same thieves again, or people who bought your number from them. Your bank, the police, AFCA and IDCARE never ask for a fee to get your money back.',
        fig: x.vs('Real help', ['Free', 'You contact them'], 'The second scam', ['They call you', 'A fee or tax first', 'They want your bank login']),
        body: [
          ['Who can really help', ['Your bank.', 'AFCA: 1800 931 678.', 'IDCARE: 1800 595 160.', 'ReportCyber at cyber.gov.au.']],
          ['Block them', 'Change your number if they do not stop. They keep lists of people who paid once.'],
        ],
        avoid: ['Good reviews on their website. They write them.', 'Sharing your screen so that they can “find” the money.'],
        tools: [], next: ['bank-refused-refund', 'scammed-now', 'spot-a-scam'], src: W,
      },
      {
        id: 'bank-refused-refund', t: 'My bank will not pay me back. What can I do?', d: 'It depends on how the money left.', find: 'bank refuses refund scam unauthorised transaction epayments code afca complaint reimbursement scams prevention framework',
        short: 'If you did not make the payment, the bank must usually pay it back. If you were tricked into sending it, it is harder, but you can still complain. Ask what the bank did to stop it, and then go to AFCA for free.',
        fig: x.vs('You did not approve it', ['The bank usually pays', 'If you were not very careless'], 'You sent it yourself', ['No automatic refund', 'Did the bank miss warning signs?', 'AFCA can decide']),
        body: [
          ['What to write', ['The time you called the bank.', 'Why the payment was strange for you: large, new person, late at night.', 'Any warning that you did not get.']],
          ['New rules are coming', 'A new law puts duties on banks, phone companies and social media to stop scams. Most of it is not in force yet, but use the date and facts of your case.'],
        ],
        avoid: ['Taking a small “good will” offer before you ask AFCA.', 'Paying someone to complain for you.'],
        tools: [], next: ['complain-about-bank', 'scammed-now', 'chargeback'], src: [['AFCA: Scams', 'https://www.afca.org.au/']],
      },
    ],
  };
};
