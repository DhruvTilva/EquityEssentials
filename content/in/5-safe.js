module.exports = (x) => ({
  id: 'safe', name: 'Stay safe from scams', text: 'Know the tricks before someone tries them on you.',
  guides: ['scam-check'],
  topics: [
    {
      id: 'investment-scams', t: 'How investment scams work', d: 'The usual steps of a fake trading app or WhatsApp group.', find: 'fake trading app telegram whatsapp group guaranteed return ponzi crypto task fraud',
      short: 'Someone adds you to a group, shows big profits, and moves you to a fake app. The profit on the screen is not real, and you find out only when you try to take it out.',
      fig: x.flow([['The invite', 'A group or an advert'], ['The proof', 'Others show big profits'], ['The app', 'Your balance keeps growing'], ['The trap', '“Pay tax to withdraw”']], 'The same four steps, again and again'),
      body: [
        ['Signs that it is a scam', ['A fixed or guaranteed high return. No honest person can promise that in shares.', 'You are told to hurry, or to keep it secret.', 'You pay into a person’s account or a company name that keeps changing.', 'The app came from a link and not from a broker you know.', 'You must pay a “tax” or “fee” before you can take your money out.']],
        ['How to check', ['Search the name and registration number on SEBI’s website.', 'Use SEBI Check to confirm the bank account or UPI ID before you pay. Registered brokers and funds have special UPI IDs that contain “@valid”.', 'Call the company on the number from its official website, not the one in the message.']],
        ['Why careful people also get caught', 'The first small withdrawal often works. That is on purpose, so that you trust them and send much more. The other “members” in the group are usually part of the team.'],
      ],
      avoid: ['Sending more money to get the first money back.', 'Trusting a video of a famous person. It can be made by a computer.', 'Paying a “recovery agent”. That is often a second scam.'],
      tools: ['cagr', 'lumpsum', 'brokerage'], next: ['lost-money-to-fraud', 'upi-safety', 'digital-arrest'], src: [['SEBI Check', 'https://www.sebi.gov.in/sebi_check.html'], ['Cyber crime portal', 'https://cybercrime.gov.in/']],
    },
    {
      id: 'upi-safety', t: 'How to use UPI safely', d: 'One rule that stops most UPI fraud, and what to do if a payment fails.', find: 'upi pin qr code collect request failed payment refund wrong transfer gpay phonepe paytm',
      short: 'You enter your UPI PIN only to send money, never to receive it. If someone says “enter your PIN to get the money”, it is a trick.',
      fig: x.vs('To receive money', ['Share your UPI ID or QR code', 'No PIN', 'No scanning', 'Nothing to approve'], 'To send money', ['Scan or type the UPI ID', 'Check the name on the screen', 'Then enter your PIN']),
      body: [
        ['Common tricks', ['A “buyer” sends a request that says “receive”, but approving it pays them.', 'A QR code sent to you “for a refund”. Scanning is only for paying.', 'Someone asks you to install a screen-sharing app to “help” you.', 'A caller says they sent you money by mistake. Check your bank balance, not the message they show you.']],
        ['Money gone, but the payment failed?', 'Wait first. A failed payment normally comes back by itself. If it does not, open the payment in your app and press “raise a complaint”, then contact your bank. Keep the reference number.'],
        ['Sent it to the wrong person?', 'Tell your bank and use the complaint option in the app at once. The bank can ask the other person, but it may not be able to take the money back without their agreement. That is why it is worth reading the name before you enter the PIN.'],
      ],
      avoid: ['Telling anyone your PIN or OTP, even someone “from the bank”.', 'Searching the web for a customer care number. Fake numbers are common. Use the one in the app or on your card.', 'Keeping all your money in the account that is linked to UPI.'],
      tools: ['emergency', 'percentage'], next: ['lost-money-to-fraud', 'digital-arrest', 'investment-scams'], src: [['NPCI, UPI complaints', 'https://www.npci.org.in/'], ['Cyber crime portal', 'https://cybercrime.gov.in/']],
    },
    {
      id: 'digital-arrest', t: 'What is a “digital arrest”?', d: 'Why a police officer on a video call is always fake.', find: 'cbi police video call parcel drugs aadhaar customs courier scam',
      short: 'It does not exist. No police officer, CBI, customs or court in India arrests people on a video call or asks for money to close a case. Hang up.',
      fig: x.flow([['The call', '“Your parcel has drugs”'], ['The fear', 'A fake officer in uniform'], ['The control', '“Stay on video, tell nobody”'], ['The money', '“Send it for checking”']], 'How the trick goes'),
      body: [
        ['What to do in that moment', ['Hang up. Nothing bad will happen because you ended a call.', 'Tell someone at home at once. The caller wants you alone.', 'Call your local police station yourself if you are worried.', 'Report the number by calling <b>1930</b> or at cybercrime.gov.in.']],
        ['Why it feels real', 'They may know your name, address or Aadhaar number, because such details leak. They use uniforms, office backgrounds and papers with stamps. None of that proves anything.'],
        ['Talk to your parents today', 'Older people who live alone are often chosen. Agree on one family rule: we never send money during a call, and we always phone each other first.'],
      ],
      avoid: ['Staying on the call to “prove” that you are innocent.', 'Moving your savings to a “safe government account”. There is no such account.', 'Feeling ashamed and telling nobody. Speed can save your money.'],
      tools: [], next: ['lost-money-to-fraud', 'upi-safety', 'investment-scams'], src: [['Cyber crime portal', 'https://cybercrime.gov.in/'], ['Indian Cyber Crime Coordination Centre', 'https://i4c.mha.gov.in/']],
    },
    {
      id: 'lost-money-to-fraud', t: 'Lost money to fraud? Do this first', d: 'The steps for the first hour, in the right order.', find: '1930 helpline cyber crime complaint money back stolen bank account hacked block card',
      short: 'Call 1930 now, then your bank. The faster you report it, the better the chance that the money can be stopped before the thief takes it out.',
      fig: x.flow([['Call 1930', 'National helpline'], ['Call your bank', 'Block card, UPI and account'], ['Report online', 'cybercrime.gov.in'], ['Keep proof', 'Screenshots and numbers']], 'In this order, in the first hour'),
      body: [
        ['What to have ready', ['The payment’s reference number, date, time and amount.', 'The account, UPI ID or phone number the money went to.', 'Screenshots of messages, the app and the website.', 'Your bank account number and phone number.']],
        ['Then secure everything', ['Change your bank, email and UPI passwords from another phone or computer.', 'Remove any app they asked you to install.', 'If your SIM stops working suddenly, call your phone company at once.']],
        ['Will I get it back?', 'Sometimes. If the money is still in a bank account, it can be frozen and returned later. Banks also have rules about refunds, and they depend on how fast you told them and on whether you shared a code. Ask your bank for a written complaint number.'],
        ['If the bank does not help', 'Complain to the bank in writing. If you are not satisfied with the answer, or there is no answer in 30 days, you can complain free to the RBI Ombudsman at cms.rbi.org.in.'],
      ],
      avoid: ['Waiting until tomorrow because you feel embarrassed.', 'Deleting the chat. It is your proof.', 'Paying anyone who promises to get the money back.'],
      tools: [], next: ['upi-safety', 'investment-scams', 'digital-arrest'], src: [['Cyber crime portal', 'https://cybercrime.gov.in/'], ['RBI, complaints', 'https://cms.rbi.org.in/']],
    },
  ],
});
