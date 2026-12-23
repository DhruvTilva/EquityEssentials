module.exports = (x) => ({
  id: 'bank', name: 'Bank, UPI and ID help', text: 'Fix everyday problems without a long wait.',
  topics: [
    {
      id: 'wrong-upi-transfer', t: 'Sent money to the wrong person? What to do', d: 'The steps to try, in the right order, and your real chances.', find: 'wrong upi id wrong account number neft imps mistake recover money transferred by mistake',
      short: 'Act today. Ask the person to send it back, and tell your bank at the same time. The bank can ask for the money, but it normally cannot take it back without the other person’s agreement.',
      fig: x.flow([['Save the proof', 'Screenshot and UTR number'], ['Ask politely', 'By call or message'], ['Tell your bank', 'Ask them to contact the other bank'], ['Complain in the app', 'As “sent to wrong person”']], 'Do these on the same day'),
      body: [
        ['What to tell the bank', ['The date, amount and 12-digit UTR number.', 'The UPI ID or account it went to, and the one you wanted.', 'That it was a mistake, and that you want the other bank to contact its customer.', 'Ask for a complaint number.']],
        ['If the person refuses', 'Write to them once more and keep the message. You can then ask a lawyer about a notice, or go to the police with your papers. For a small amount, think about whether the cost is worth it.'],
        ['Was it a trick, not a mistake?', 'If someone cheated you into paying, do not follow these steps. Call <b>1930</b> at once. [[/lost-money-to-fraud|See what to do after fraud]].'],
      ],
      avoid: ['Waiting for some days because the person promised to pay.', 'Sending more money “to unlock the refund”.', 'Sending a large amount without a ₹1 test first.'],
      tools: [], next: ['upi-payment-failed', 'lost-money-to-fraud', 'complain-about-bank'], src: [['NPCI', 'https://www.npci.org.in/']],
    },
    {
      id: 'stop-auto-payments', t: 'How to stop automatic payments', d: 'Cancel subscriptions, UPI Autopay and old EMIs or SIPs.', find: 'cancel autopay mandate subscription nach ecs auto debit card netflix app money cut every month',
      short: 'Open your UPI app and look for “Autopay” or “Mandates”. There you can pause or cancel it. For cards, look in your bank’s app. You have the right to stop these at any time.',
      fig: x.flow([['UPI', 'Autopay, in your UPI app'], ['Card', 'E-mandates, in the bank’s app'], ['Bank account', 'NACH mandates, in net banking'], ['The service', 'Cancel the plan there too']], 'Look in all four places'),
      body: [
        ['Your rights', ['You must get a message at least 24 hours before most automatic payments, with the name and amount.', `Payments above ${x.inr(15000)} need your approval each time. For insurance, mutual funds and card bills, the limit is ${x.inr(100000)}.`, 'You can change or withdraw your permission later.']],
        ['Do not only cancel the payment', 'You may still owe the money if the plan is running. Cancel the service first, save the message, then remove the payment.'],
        ['Be careful with loans', 'Do not stop the automatic payment of an EMI to save money in a bad month. You will get charges, and your credit score will fall. Talk to the lender instead.'],
      ],
      avoid: ['Uninstalling an app and thinking that the plan has ended.', 'Taking a free trial without noting its last day.', 'Ignoring small cuts. ₹199 a month is about ₹2,400 a year.'],
      tools: ['percentage'], next: ['monthly-budget', 'upi-safety', 'withdraw-mutual-fund'], src: [['RBI, e-mandate rules', 'https://www.rbi.org.in/Scripts/BS_ViewMasDirections.aspx?id=13374']],
    },
    {
      id: 'reactivate-bank-account', t: 'How to restart an inactive bank account', d: 'What “dormant” means, and how to use the account again.', find: 'dormant inoperative account activate kyc update frozen minimum balance old bank account',
      short: 'A bank marks an account inactive when you have not used it for two years. Your money is safe. Give fresh KYC papers at any branch, and it starts again, free.',
      fig: x.flow([['Any branch', 'It need not be your own'], ['Give KYC', 'PAN and Aadhaar'], ['Make a payment', 'Even a small one'], ['Use it sometimes', 'At least once a year']], 'Getting it working again'),
      body: [
        ['Can I do it from home?', 'Many banks allow KYC by video call. Ask your bank, and use only the number on its official website or your card.'],
        ['Can the bank charge me?', 'RBI does not let banks charge for restarting the account, or for a low balance while it is inactive.'],
        ['Not used for ten years?', 'The bank has moved the money to a fund at the RBI. You can still get it from your bank. [[/find-old-accounts|See how to find old money]].'],
        ['Do I still need it?', 'If not, restart it and close it. Fewer accounts are easier to watch, and easier for your family later.'],
      ],
      avoid: ['Thinking that interest added by the bank counts as use. You must make a transaction.', 'Leaving an old phone number on the account.', 'Giving KYC papers to someone who calls you.'],
      tools: [], next: ['find-old-accounts', 'complain-about-bank', 'where-to-keep-money'], src: [['RBI, inactive accounts', 'https://www.rbi.org.in/Scripts/NotificationUser.aspx?Id=12589']],
    },
    {
      id: 'link-pan-aadhaar', t: 'PAN not linked with Aadhaar? How to fix it', d: 'Why your PAN stopped working, and the steps to restart it.', find: 'pan aadhaar link status inoperative pan 1000 fee name mismatch pan card inactive',
      short: `If they are not linked, your PAN stops working for many things. Pay the ${x.inr(1000)} late fee on the income tax website, then send the link request. It can take from a few days to a month.`,
      fig: x.flow([['Check the status', '“Link Aadhaar status”'], ['Match your details', 'Name, birth date, gender'], ['Pay the fee', 'On the official website'], ['Send the request', 'With an OTP']], 'Linking in four steps'),
      body: [
        ['What happens if I do not?', ['Tax refunds stop.', 'Tax is cut at a higher rate from your interest and other income.', 'Opening a bank or demat account, or investing in funds, becomes difficult.']],
        ['It says the details do not match', 'Choose which card is wrong and correct that one first. Aadhaar can be changed at an Aadhaar centre or online. PAN can be changed on the Protean or UTIITSL website. Then try again.'],
        ['Does everyone have to link?', 'No. Some people are free from this rule, such as those aged 80 or more, non-residents, and residents of Assam, Meghalaya, and Jammu and Kashmir. Check the current list on the official website.'],
      ],
      avoid: ['Paying the fee on a website that is not incometax.gov.in.', 'Pressing a link in an SMS that says your PAN will be blocked today.', 'Getting a second PAN. It is against the law.'],
      tools: ['tds', 'income-tax'], next: ['kyc-on-hold', 'tax-refund-late', 'upi-safety'], src: [['Income Tax Department', 'https://www.incometax.gov.in/']],
    },
    {
      id: 'cheque-bounce', t: 'What to do when a cheque bounces', d: 'If you received it, and if you wrote it.', find: 'cheque bounce section 138 notice 30 days dishonour insufficient funds return memo',
      short: 'If you received the cheque, ask the bank for the “return memo” and act quickly. You must send a written notice within 30 days. If you wrote it, pay fast. It can become a criminal case.',
      fig: x.flow([['Return memo', 'From your bank'], ['Written notice', 'Within 30 days'], ['Time to pay', '15 days after they get it'], ['Court', 'Within one month after that']], 'The time limits'),
      body: [
        ['If you received it', ['Call the person first. It may be a simple mistake, and you can put the cheque in again while it is valid.', 'If they do not pay, a lawyer sends the notice by registered post.', 'Keep the cheque, the memo, the notice and the postal receipt.']],
        ['If you wrote it', ['Pay at once by bank transfer and keep the proof.', 'If you get a notice, do not ignore it. You have 15 days to pay.', 'If you do not agree that you owe the money, answer in writing through a lawyer.']],
        ['How serious is it?', 'A court can order up to two years in jail, a fine of up to twice the cheque amount, or both. Most cases end when the money is paid. Banks also charge both sides for a returned cheque.'],
      ],
      avoid: ['Missing the 30 days. The case becomes much harder.', 'Giving a signed blank cheque.', 'Writing a cheque and hoping that the money will come in time.'],
      tools: ['simple-interest'], next: ['complain-about-bank', 'loan-guarantor', 'stop-auto-payments'], more: 'This is general information. For your own case, ask a lawyer, because the dates matter a lot.',
    },
  ],
});
