module.exports = (x) => {
  const m = x.inr;
  return {
    id: 'safe', name: 'Stay safe from scams', text: 'Know the tricks, and act fast if it happens.',
    topics: [
      {
        id: 'scammed-what-to-do', t: 'I was scammed. What should I do first?', d: 'The first hour matters most. Follow these steps.', find: 'got scammed get money back report fraud ftc ic3 police bank wire gift card stolen money',
        short: 'Call your bank or card company now and say “This is fraud. Please stop or reverse it.” Then change your passwords, report it at ReportFraud.ftc.gov, and freeze your credit if you shared personal details.',
        fig: x.flow([['Call the bank', 'The number on your card'], ['Stop contact', 'Do not warn them'], ['Change passwords', 'Email first, then the bank'], ['Report it', 'ReportFraud.ftc.gov and IC3.gov']], 'Do this now, in order'),
        body: [
          ['Your chance by payment type', ['<b>Credit card:</b> good. Dispute the charge.', '<b>Debit card:</b> good, if you are quick.', '<b>Zelle, Cash App or Venmo:</b> ask at once. It is harder if you sent it yourself.', '<b>Wire:</b> ask the bank for a recall. The first 24 to 72 hours count.', '<b>Gift card:</b> call the company on the card and keep the receipt.', '<b>Crypto:</b> report it. Money rarely comes back.']],
          ['Do not feel ashamed', 'About three million people report fraud each year, including doctors, bankers and police. Tell one person you trust today.'],
        ],
        avoid: ['Paying someone who promises to recover your money. It is the second half of the same scam.', 'Deleting messages. They are your proof.'],
        tools: [], next: ['zelle-scams', 'identity-theft', 'freeze-your-credit'], src: [['FTC: Report fraud', 'https://reportfraud.ftc.gov/'], ['FBI: IC3', 'https://www.ic3.gov/']],
      },
      {
        id: 'imposter-scams', t: 'Is this call really from my bank or the government?', d: 'The most reported scam in the country, and how to stop it.', find: 'imposter scam bank fraud department call social security amazon apple caller id fake move money safe account',
        short: 'Hang up and call the number on your card or on the official website. A real bank never asks you to move money to “keep it safe”, and no government office takes gift cards, crypto or cash by courier.',
        fig: x.vs('A real bank', ['Asks whether you made a payment', 'Lets you call back', 'Never needs your code or PIN'], 'A scammer', ['Says your money is in danger', 'Keeps you on the phone', 'Tells you to keep it secret']),
        body: [
          ['Caller ID lies', 'They can show your bank’s real name and number. They may also know your address and part of your account number.'],
          ['One sentence that works', '“I will call you back on the number on my card.” A real employee will say that is fine.'],
          ['Never share a code', 'A code sent to your phone opens your account. Nobody who called you needs it.'],
        ],
        avoid: ['Staying on the line because they say so.', 'Handing cash or gold to a “government agent”.', 'Letting them see your screen.'],
        tools: [], next: ['fake-irs-calls', 'tech-support-scam', 'scammed-what-to-do'], src: [['FTC: Imposter scams', 'https://consumer.ftc.gov/features/imposter-scams']],
      },
      {
        id: 'fake-irs-calls', t: 'Does the IRS call or text people?', d: 'It nearly always starts with a letter.', find: 'irs scam call text refund arrest warrant tax debt social security number suspended gift card',
        short: 'The IRS normally writes first. It does not text or email you about a refund, threaten arrest, or ask for gift cards or crypto. If you are not sure, hang up and log in at IRS.gov.',
        fig: x.vs('Real', ['A letter in the mail', 'Shows in your IRS online account', 'You pay the US Treasury'], 'Fake', ['A text with a link', '“Pay now or be arrested”', 'Gift card, crypto or payment app']),
        body: [
          ['Your Social Security number is “suspended”?', 'That cannot happen. It is always a scam.'],
          ['Stop thieves from filing in your name', 'Get a free Identity Protection PIN from the IRS. Without that six-digit number, nobody can e-file a return with your Social Security number.'],
          ['Report it', 'Send fake IRS emails to phishing@irs.gov. Report calls at tigta.gov.'],
        ],
        avoid: ['Pressing 1 to “speak to an agent”.', 'Paying to make the fear stop.'],
        tools: [], next: ['irs-letter', 'imposter-scams', 'identity-theft'], src: [['IRS: Tax scams', 'https://www.irs.gov/help/tax-scams'], ['IRS: Get a PIN', 'https://www.irs.gov/identity-theft-fraud-scams/get-an-identity-protection-pin']],
      },
      {
        id: 'zelle-scams', t: 'Can I get money back from Zelle, Venmo or Cash App?', d: 'It depends on who pressed “send”.', find: 'zelle scam refund venmo cash app unauthorized marketplace sent money wrong person reg e dispute',
        short: 'If a thief sent it without your permission, the bank must usually refund you, if you report it quickly. If you sent it yourself because of a trick, it is harder, but ask anyway. Banks refund some imposter scams.',
        fig: x.scale([['Within 2 days', 'Lose at most {{us-card-loss}}', 'With a lost or stolen card'], ['Within 60 days of the statement', 'Lose at most {{us-card-loss-late}}', 'So check every month'], ['Later than that', 'Could be all of it', 'For new losses after the 60 days']], 'Federal limits for payments you did not allow'),
        body: [
          ['What to say', 'If someone else got into your account, say “This was an unauthorized transfer. I am disputing it under Regulation E.” Send it in writing too. They normally have 10 business days to look into it, or must credit you while they continue.'],
          ['The bank says no?', 'Complain at consumerfinance.gov/complaint. Companies usually answer within 15 days.'],
          ['Safe use', 'Treat these apps like cash. Use them only for people you know. For a stranger or a shop, use a credit card.'],
        ],
        avoid: ['Paying for a rental, pet, ticket or car this way.', '“Refunding” a stranger who sent you money by mistake. Let your bank do it.'],
        tools: [], next: ['scammed-what-to-do', 'imposter-scams', 'online-shopping-scams'], src: [['CFPB: Fraud and scams', 'https://www.consumerfinance.gov/consumer-tools/fraud/']],
      },
      {
        id: 'identity-theft', t: 'Someone is using my identity. How do I stop it?', d: 'One official website makes your plan and your letters.', find: 'identity theft stolen ssn account opened in my name police report affidavit fraud alert data breach',
        short: 'Go to IdentityTheft.gov. It makes a personal plan, an official report and ready letters. Then call the companies involved, freeze your credit at all three bureaus, and change your passwords.',
        fig: x.flow([['Call the company', 'Close the false account'], ['Report it', 'IdentityTheft.gov'], ['Freeze your credit', 'All three bureaus'], ['Clean the report', 'Send your theft report']], 'The first day'),
        body: [
          ['How will I know?', ['Bills or debt calls for things you never bought.', 'A strange account on your credit report.', 'The IRS says that you already filed.', 'Medical bills for care you did not have.']],
          ['Your data was in a breach?', 'Freeze your credit now, before anything happens. It is free. Take the free monitoring if they offer it, but a freeze is stronger.'],
        ],
        avoid: ['Paying false debts to make them go away.', 'Using one password for email and bank.'],
        tools: [], next: ['freeze-your-credit', 'fix-credit-report', 'fake-irs-calls'], src: [['IdentityTheft.gov', 'https://www.identitytheft.gov/']],
      },
      {
        id: 'fake-jobs', t: 'Is this job offer a scam?', d: 'Real jobs pay you. You never pay them.', find: 'job scam remote work from home text message check deposit equipment task scam telegram whatsapp recruiter',
        short: 'It is a scam if they hire you without a real interview, send you a check to buy equipment, or ask you to pay before you can take out your earnings. Look up the company yourself and call its main number.',
        fig: x.vs('Real', ['An interview by phone, video or in person', 'Email from the company’s own address', 'Asks for tax details after you accept'], 'Fake', ['A text from a stranger', 'Chat only, on WhatsApp or Telegram', 'A check to deposit, or a fee']),
        body: [
          ['The check trick', 'They send a check and ask you to pass on part of the money. Days later the check fails, and you owe the bank all of it.'],
          ['The “task” trick', 'You like videos or rate products, and your “earnings” grow on a screen. Then you must pay in to take them out. The money is not real.'],
          ['The parcel trick', 'Receiving and sending on packages at home usually means stolen goods. You could be in trouble with the law.'],
        ],
        avoid: ['Giving your Social Security number on a first form.', 'Working before you have a signed offer.'],
        tools: ['pay-rate'], next: ['lost-your-job', 'scammed-what-to-do', 'compare-job-offers'], src: [['FTC: Job scams', 'https://consumer.ftc.gov/articles/job-scams']],
      },
      {
        id: 'investment-scams', t: 'How do I spot a crypto or investment scam?', d: 'People lose more to this than to any other fraud.', find: 'crypto scam pig butchering romance whatsapp trading group guaranteed returns fake platform bitcoin atm',
        short: 'If a stranger, an online friend or an ad leads you to a trading site with great profits, it is almost certainly fake. The screen shows gains, but you cannot take the money out without paying more “tax” or “fees”.',
        fig: x.flow([['A friendly message', '“Sorry, wrong number”'], ['Weeks of chat', 'Trust, or love'], ['A small win', 'They let you take out $100'], ['A big deposit', 'Then the money is gone']], 'How it usually goes'),
        body: [
          ['Three checks', ['Look up the person at adviserinfo.sec.gov and the firm at brokercheck.finra.org.', 'Search the site’s name with the word “scam”.', 'Ask yourself: would they still be my friend if I said no?']],
          ['Famous faces', 'Videos of well-known people selling investments are often made by a computer. No one gives away free crypto.'],
          ['Money already stuck?', 'Stop paying. No real broker asks for tax before you can take your money. Read [[/scammed-what-to-do|what to do first]].'],
        ],
        avoid: ['Buying crypto at a machine because someone on the phone told you to.', '“Guaranteed” or “risk-free” returns.', 'Keeping it secret from your family.'],
        tools: [], next: ['scammed-what-to-do', 'start-investing', 'financial-adviser'], src: [['SEC: Avoid fraud', 'https://www.investor.gov/protect-your-investments/fraud/protect-your-money']],
      },
      {
        id: 'text-scams', t: 'Unpaid toll or missed package text: is it real?', d: 'Do not press the link. Check on the real website.', find: 'ezpass toll text usps package smishing link text message fedex unpaid toll dmv',
        short: 'Almost never. Do not press the link or reply. Open the toll agency’s or carrier’s website yourself and look there. Then forward the text to 7726 and delete it.',
        fig: x.vs('How it looks', ['A small amount, such as $6.99', '“Pay today to avoid a late fee”', 'A strange web address'], 'What they want', ['Your card number', 'Your Social Security number', 'The code from your bank']),
        body: [
          ['You already entered your card?', 'Call the card company, cancel the card and ask for a new one. Watch for small test charges.'],
          ['Stop most of them', 'Turn on “filter unknown senders” on your phone. Do not reply STOP to a scam, because it shows that your number is active.'],
        ],
        avoid: ['Thinking a small amount is harmless. They want the card, not the $6.99.', 'Copying the link to open it on a computer.'],
        tools: [], next: ['scammed-what-to-do', 'online-shopping-scams', 'imposter-scams'], src: [['FTC: Spam texts', 'https://consumer.ftc.gov/articles/how-recognize-and-report-spam-text-messages']],
      },
      {
        id: 'online-shopping-scams', t: 'How do I know if an online store is fake?', d: 'Two minutes of checking before you pay.', find: 'fake website store scam facebook marketplace instagram ad did not receive order chargeback seller',
        short: 'Search the store’s name with “reviews” and “scam”, check the web address, and look for a real address and return rules. Pay by credit card, so you can dispute the charge if nothing comes.',
        fig: x.vs('Good signs', ['Known for years', 'Takes credit cards', 'Clear return rules'], 'Warning signs', ['80% off everything', 'Only Zelle, wire, crypto or gift card', 'A new site with a strange address']),
        body: [
          ['Nothing arrived?', 'Ask the seller in writing. Then dispute the charge with your card company, normally within 60 days of the statement.'],
          ['Buying from a person', 'Meet in a public place, such as a police station lot. See and test the item before you pay. Never pay a deposit to “hold” it.'],
          ['Selling something?', 'Do not accept a payment for more than your price, or share a code that a buyer sends you.'],
        ],
        avoid: ['Buying straight from a social media ad.', 'Paying outside the platform to “save the fee”.'],
        tools: [], next: ['zelle-scams', 'text-scams', 'scammed-what-to-do'], src: [['FTC: Shopping online', 'https://consumer.ftc.gov/articles/online-shopping']],
      },
      {
        id: 'rental-scams', t: 'How do I avoid a fake rental listing?', d: 'Never pay for a home you have not seen inside.', find: 'craigslist zillow rental scam fake landlord deposit before viewing keys mail apartment',
        short: 'If the rent is far below others nearby, and the owner cannot meet you, it is probably fake. See the inside, check who owns it on the county website, and never send a deposit by Zelle, wire or gift card first.',
        fig: x.flow([['Copy the address', 'Search it. Is it for sale, or priced differently?'], ['Check the owner', 'County property website'], ['See the inside', 'With the owner or manager'], ['Sign, then pay', 'In a way you can trace']], 'Before you send money'),
        body: [
          ['The usual story', '“I am working abroad, and will mail you the keys.” The photos were copied from a real listing.'],
          ['You paid already?', 'Call your bank now, report the listing to the website, and tell the police.'],
        ],
        avoid: ['Filling in an application with your Social Security number before a visit.', 'Hurrying because “three other people want it”.'],
        tools: [], next: ['get-approved-apartment', 'read-a-lease', 'scammed-what-to-do'], src: [['FTC: Rental scams', 'https://consumer.ftc.gov/articles/rental-listing-scams']],
      },
      {
        id: 'tech-support-scam', t: 'A pop-up says my computer has a virus. What do I do?', d: 'Close it. Do not call the number.', find: 'microsoft virus popup tech support scam remote access anydesk refund scam geek squad invoice email',
        short: 'It is a fake warning. Microsoft, Apple and Google never put a phone number in a pop-up. Close the browser, or switch off the computer. Do not call, and do not let anyone control your screen.',
        fig: x.flow([['Close it', 'Or hold the power button'], ['Do not call', 'The number is theirs'], ['Run your own scan', 'With security software you trust'], ['Let someone in?', 'Go offline and call your bank']], 'What to do'),
        body: [
          ['The “refund” version', 'An email says you paid $399 for antivirus and gives a number to cancel. On the phone they “refund” too much and beg you to send it back. No refund was ever made. They changed what you see on the screen.'],
          ['They were inside your computer?', 'Disconnect it. From another device, change your bank and email passwords. Ask a local repair shop to clean it.'],
        ],
        avoid: ['Searching for a support number and calling the first ad.', 'Buying gift cards for “support”.'],
        tools: [], next: ['imposter-scams', 'scammed-what-to-do', 'identity-theft'], src: [['FTC: Tech support scams', 'https://consumer.ftc.gov/articles/how-spot-avoid-and-report-tech-support-scams']],
      },
      {
        id: 'family-emergency-scam', t: 'My grandchild called and needs bail money. Is it real?', d: 'The voice can be copied. Call them back first.', find: 'grandparent scam ai voice clone emergency bail accident lawyer courier family password',
        short: 'Hang up and call the person on the number you already have. Scammers can copy a voice from a short video online. They say there was an accident or an arrest, and beg you to tell nobody.',
        fig: x.flow([['Stop', 'Fear is their tool'], ['Hang up', 'Even if they cry'], ['Call back', 'On the number you know'], ['Ask someone', 'Another family member']], 'One minute that saves thousands'),
        body: [
          ['Choose a family word', 'Agree on a secret word that only your family knows. No word, no money.'],
          ['Courts do not work this way', 'No real lawyer or police officer sends a courier for cash, or takes gift cards or crypto.'],
          ['Talk about it first', 'Share this page with your parents and grandparents now. People who know the trick rarely fall for it.'],
        ],
        avoid: ['Saying a name first. “Is that you, Jake?” gives them the name.', 'Keeping the call secret.'],
        tools: [], next: ['money-for-parents', 'imposter-scams', 'scammed-what-to-do'], src: [['FTC: Family emergency scams', 'https://consumer.ftc.gov/articles/scammers-use-fake-emergencies-steal-your-money']],
      },
    ],
    guides: ['scam-check'],
  };
};
