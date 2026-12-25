module.exports = (x) => {
  const L = 100000, fee = 1000000, share = x.fact('pro-share') / 100, tax = (income) => x.run('income-tax', { income, salaried: 'no', less: 0 }).main;
  const bill = x.run('gst', { a: 20000, rate: '18' }), flat = x.run('flat-rate', { p: 500000, r: 12, n: 3 });
  return {
    id: 'business', name: 'Freelance and small business', text: 'Tax, GST, bills, loans and getting paid.',
    topics: [
      {
        id: 'freelancer-tax', t: 'How do freelancers pay income tax?', d: 'The simple method, the dates and the return form.', find: 'freelancer freelance tax 44ada presumptive section 58 self employed consultant 50% itr-4 upwork youtube tuition doctor designer',
        short: 'You pay tax on your profit, not on everything you receive. Many professionals can use a simple method: {{pro-share}} of what they receive counts as profit, and they need not keep detailed accounts.',
        fig: x.bars([['You received', 2 * fee, x.inr(2 * fee)], ['Counted as profit', 2 * fee * share, x.inr(2 * fee * share)], ['Tax, new regime', tax(2 * fee * share), x.inr(tax(2 * fee * share))]], 'A professional on the simple method, with no other income'),
        body: [
          ['Who can use the simple method?', ['<b>Professionals</b> such as doctors, lawyers, engineers, architects, accountants, interior designers and technical consultants, with up to {{pro-limit}} a year, if almost all of it comes by bank.', '<b>Other small businesses</b> with sales up to {{shop-limit}}, if almost all of it comes by bank. For them, {{pro-online}} of bank payments and {{pro-cash}} of cash counts as profit.', 'If your real profit is higher, you must report the higher amount.']],
          ['If your costs are high', 'Use the normal method. Subtract real costs such as software, internet, travel and part of the rent. You then need proper accounts, and sometimes an audit.'],
          ['What to do in a year', ['Put aside part of every payment for tax.', 'Check that the TDS cut by clients shows in your tax statement.', 'Pay [[/advance-tax-dates|advance tax]] by 15 March on the simple method, or in four parts otherwise.', 'File ITR-4 for the simple method, or ITR-3. The usual last date is 31 August.']],
          ['Does GST apply too?', 'That is a different tax. See [[/gst-registration|when you need GST]].'],
        ],
        avoid: ['Thinking that TDS was your full tax.', 'Leaving the simple method after one year without advice. You may not be allowed back for 5 years.', 'Mixing client money and house money in one account.'],
        tools: ['self-employed', 'income-tax', 'advance-tax'], next: ['gst-registration', 'separate-business-money', 'which-itr-form'], more: 'Not sure if your work counts as a “profession”? Writers, tutors and online creators often fall under the business rule. Ask an accountant once, before your first return.', src: [['Income Tax Department, simple method', 'https://www.incometaxindia.gov.in/documents/d/guest/faqs-on-tax-on-presumptive-taxation-scheme']],
      },
      {
        id: 'gst-registration', t: 'When do you need a GST number?', d: 'The limits, the exceptions and how to get one free.', find: 'gst registration limit 20 lakh 40 lakh gstin online seller amazon flipkart meesho documents new business number apply',
        short: 'Usually when your yearly sales go above {{gst-services}} for services, or {{gst-goods}} if you sell only goods. Some states have lower limits, and some sellers need it from the first rupee.',
        fig: x.vs('Usually needed', ['Services above {{gst-services}} a year', 'Goods above {{gst-goods}} a year', 'Goods sold to another state', 'You want to charge GST to companies'], 'Usually not needed', ['You are below the limit', 'You sell only GST-free things, such as fresh vegetables', 'You have only a salary']),
        body: [
          ['Selling online', 'If you sell goods on a shopping site and stay below the limit, you may sell inside your own state without GST, after a short enrolment on the GST website. To sell to other states, you need a GST number.'],
          ['How to get it', ['Go to gst.gov.in and choose “New registration”. It is free.', 'Keep PAN, Aadhaar, a photo, bank details and proof of address ready.', 'Confirm your Aadhaar when it asks. A small, low-risk business can get the number in about 3 working days.', 'Answer any question from the officer before the date shown.']],
          ['Should you register early?', 'It helps if your customers are companies, because they can claim back the GST you charge. But you must then file returns even in a month with no sales.'],
          ['The simple scheme', 'A shop with sales up to {{gst-simple}} can choose the “composition scheme”. You pay a small part of sales, often {{composition-rate}}, but you cannot charge GST on the bill or sell to other states.'],
        ],
        avoid: ['Charging GST without a GST number. It is illegal.', 'Lending your PAN or number to a friend’s business.', 'Paying an agent who says the government fee is high. There is none.'],
        tools: ['gst', 'percentage'], next: ['gst-returns', 'make-an-invoice', 'udyam-registration'], src: [['GST website', 'https://www.gst.gov.in/']],
      },
      {
        id: 'gst-returns', t: 'What do you file for GST, and when?', d: 'The two forms, the dates and the nil return.', find: 'gstr-1 gstr-3b due date qrmp quarterly return nil return late fee input tax credit cancel gst',
        short: 'Most businesses file two forms: one lists your sales, and the other shows the tax to pay. A small business can file them every three months. You must file even when you sold nothing.',
        fig: x.flow([['Make bills', 'All month'], ['List the sales', 'GSTR-1, by the 11th'], ['Check the credit', 'GST that you paid to suppliers'], ['Pay and file', 'GSTR-3B, by the 20th']], 'One month in GST. The dates are in the next month'),
        body: [
          ['Filing every three months', 'With sales up to {{gst-quarter}} a year, you can choose quarterly filing. You still pay the tax each month, by the 25th. The sales form is due on the 13th after the quarter, and the other on the 22nd or 24th, depending on your state.'],
          ['What is input tax credit?', `If you charge ${x.inr(3600)} GST and paid ${x.inr(1000)} GST to your suppliers for the business, you pay only ${x.inr(2600)}. Your supplier must have reported the bill, or the credit does not show.`],
          ['No sales this month?', 'File a “nil return”. It takes a minute and can be done by SMS.'],
          ['Closed the business?', 'Apply to cancel the GST number on the website and file the final return. Until then, late fees can keep growing.'],
        ],
        avoid: ['Forgetting nil returns. Each late day has a fee, and your number can be cancelled.', 'Claiming credit for personal shopping.', 'Spending the GST you collected. It is not your money.'],
        tools: ['gst'], next: ['gst-registration', 'make-an-invoice', 'separate-business-money'], src: [['GST website', 'https://www.gst.gov.in/']],
      },
      {
        id: 'make-an-invoice', t: 'What must you write on a bill or invoice?', d: 'A simple list, with and without GST.', find: 'invoice format gst bill hsn sac code number freelancer proforma receipt template',
        short: 'Your name, the customer’s name, a number, the date, what you sold and the amount. With a GST number, you also add the GST number, a code for the item and the tax.',
        fig: x.bars([['Your price', 20000, x.inr(20000)], ['GST at {{in.gst}}', bill.rows.GST, x.inr(bill.rows.GST)], ['The customer pays', bill.main, x.inr(bill.main)]], 'A bill with GST'),
        body: [
          ['On every bill', ['Your name, address and phone or email.', 'The customer’s name and address.', 'A bill number that goes up by one each time, and the date.', 'What you sold, how many, and the price.', 'The total, the last date to pay, and your bank or UPI details.']],
          ['If you have a GST number, add', ['Your GST number, and the customer’s if they have one.', 'The HSN code for goods, or SAC code for services.', 'The rate, and the tax as CGST and SGST in your state, or IGST for another state.', 'The state where the customer is.']],
          ['If you do not have one', 'Do not write any GST on the bill. Call it a “bill of supply” or simply an invoice, and keep a copy.'],
        ],
        avoid: ['Using the same bill number twice.', 'Changing an old bill. Make a credit note or a new bill.', 'Starting big work without a written price.'],
        tools: ['gst', 'percentage'], next: ['customer-not-paying', 'gst-registration', 'foreign-clients'], src: [['GST website', 'https://www.gst.gov.in/']],
      },
      {
        id: 'foreign-clients', t: 'Paid by a client outside India? What to do', d: 'Getting the money, the papers to keep, and GST.', find: 'export of services lut fira firc paypal wise payoneer dollar payment upwork foreign client gst zero rated',
        short: 'Get the money into your Indian bank account through a proper channel and keep the proof. You pay normal income tax on it. GST can be zero, but only with the right papers.',
        fig: x.flow([['Send the invoice', 'In dollars or another currency'], ['Get paid', 'Bank transfer or a payment service'], ['Keep the proof', 'The bank’s advice, called FIRA'], ['Report it', 'In your tax return']], 'From invoice to tax return'),
        body: [
          ['Compare what really reaches you', ['Ask for the exchange rate as well as the fee. A poor rate often costs more.', 'Compare the final rupee amount on the same day.', 'For large amounts, ask your bank for a better rate.']],
          ['And GST?', 'Below {{gst-services}} a year in most states, you usually do not need a GST number. With one, work for a foreign client can be charged at 0% if you file a form called LUT every year before you bill, and get paid in foreign money.'],
          ['Tax in the other country', 'Some clients cut tax there. If so, ask for a certificate. You may be able to reduce your Indian tax by that amount.'],
        ],
        avoid: ['Taking payment through a friend’s account abroad.', 'Keeping money in a payment app and not reporting it.', 'Accepting crypto because it looks simpler. Its tax is much higher.'],
        tools: ['income-tax', 'gst', 'advance-tax'], next: ['freelancer-tax', 'make-an-invoice', 'gst-registration'], src: [['GST website', 'https://www.gst.gov.in/']],
      },
      {
        id: 'udyam-registration', t: 'What is Udyam registration, and is it worth it?', d: 'A free certificate for small businesses, and what it gives.', find: 'msme registration udyam certificate free online udyog aadhaar small business benefits micro',
        short: 'It is a free government certificate that says you are a small business. It helps with bank loans, government schemes and late-paying customers. You need only Aadhaar and PAN, and it takes a few minutes.',
        fig: x.vs('What it gives', ['Easier access to small business loans', 'Help when a customer pays late', 'Some government schemes and tenders'], 'What it does not do', ['It is not a GST number', 'It is not a loan', 'It does not reduce income tax']),
        body: [
          ['Who can get it?', 'Almost any business, even one person working from home. With sales up to {{micro-sales}} a year, you are usually a “micro” business. Shops and traders can join too, but mainly for bank loans.'],
          ['How to get it', ['Open udyamregistration.gov.in. Check the address, because many copies charge money.', 'Enter your Aadhaar number and confirm the OTP.', 'Enter PAN, bank details and what your business does.', 'Download the certificate. You do not upload any papers.']],
          ['Keep it correct', 'Update it if your address, work or bank account changes. The numbers for sales come from your tax and GST returns.'],
        ],
        avoid: ['Paying any website for it. It is free.', 'Making two registrations for one business.', 'Sharing the Aadhaar OTP with a caller who offers to “renew” it.'],
        tools: ['loan-limit'], next: ['business-loan', 'customer-not-paying', 'mudra-loan'], src: [['Udyam registration', 'https://udyamregistration.gov.in/']],
      },
      {
        id: 'business-loan', t: 'How to choose a loan for your small business', d: 'Which kind fits, what the bank asks, and the real cost.', find: 'business loan without collateral cgtmse overdraft working capital term loan machine msme loan rate documents mudra',
        short: 'Use a term loan for a machine or shop, and an overdraft for daily stock and salaries. Always compare the real yearly rate, because a “flat” rate looks much cheaper than it is.',
        fig: x.bars([['Rate you are told', 12, '12% flat'], ['Real yearly rate', flat.main, x.num(flat.main, 1) + '%']], `A loan of ${x.inr(500000)} for 3 years`),
        body: [
          ['Match the loan to the need', ['<b>Machine, vehicle or shop:</b> a term loan with a fixed EMI.', '<b>Stock, wages, waiting for customers to pay:</b> an overdraft or cash credit. You pay interest only on what you use.', '<b>A small first loan:</b> see [[/mudra-loan|Mudra loans]].']],
          ['No property to give as security?', 'A government fund can guarantee loans up to {{guarantee}} for small businesses. You do not apply to the fund. Ask your bank for a loan “under CGTMSE”. There is a yearly fee, and you must still repay everything.'],
          ['What the bank wants to see', ['Six to twelve months of bank statements.', 'Income tax returns, and GST returns if you have them.', 'Udyam certificate, PAN and Aadhaar.', 'A short plan: what you will buy, and how it will earn the EMI.']],
          ['Before you sign', 'Ask for the total amount you will repay, all fees, and the cost of closing early.'],
        ],
        avoid: ['Using a costly app loan for a long-term need.', 'Borrowing on a day when sales are at their best, and forgetting the slow months.', 'Paying anyone “advance fees” to get a loan passed.'],
        tools: ['flat-rate', 'emi', 'loan-limit'], next: ['mudra-loan', 'udyam-registration', 'loan-rejected'], src: [['JanSamarth, government loans', 'https://www.jansamarth.in/']],
      },
      {
        id: 'which-business-type', t: 'Which type of business should you start?', d: 'Sole owner, partnership, LLP or company, in plain words.', find: 'proprietorship llp private limited opc partnership register company startup which is better small business liability',
        short: 'Working alone with little risk? Start as a sole owner: it is cheap and simple. Choose an LLP or a company when you have partners, bigger risks or outside investors.',
        fig: x.scale([['Alone, low risk', 'Sole owner', 'You and the business are one'], ['With partners', 'LLP', 'Your own money is safer'], ['Raising money', 'Private limited', 'More rules and yearly costs']], 'From simple to serious'),
        body: [
          ['What “limited” means', 'If a limited business fails, you normally lose only what you put in. A sole owner may have to pay business debts from personal savings. But if you sign a personal guarantee for a loan, you are not protected.'],
          ['How they differ', ['<b>Sole owner:</b> taxed like a person. No yearly company forms.', '<b>Partnership:</b> easy to start, but each partner can be held responsible for all debts.', '<b>LLP:</b> safer for partners, with forms to file every year.', '<b>One person company:</b> limited, for one owner.', '<b>Private limited:</b> best for investors. It needs an auditor and more paperwork.']],
          ['Can you change later?', 'Yes. Many businesses start with a sole owner and change when they grow. It costs some money and work, but less than running a company you do not need.'],
        ],
        avoid: ['Opening a company only because it sounds bigger.', 'Starting with a friend without a written agreement.', 'Stopping work and forgetting to close the company. Late fees keep growing.'],
        tools: ['income-tax'], next: ['separate-business-money', 'udyam-registration', 'gst-registration'], src: [['Ministry of Corporate Affairs', 'https://www.mca.gov.in/']],
      },
      {
        id: 'separate-business-money', t: 'How to keep business money and home money apart', d: 'A simple system for one person or a small shop.', find: 'current account business account pay yourself salary bookkeeping cash flow profit small shop records',
        short: 'Open a second account only for the business. All sales go in and all business bills go out from there. Then pay yourself a fixed amount each month.',
        fig: x.split([['Business costs', 50], ['Pay yourself', 25], ['Tax', 15], ['Safety money', 10]], 'One way to divide what comes in. Your numbers will be different'),
        body: [
          ['The simple system', ['Use one account for the business and one for home.', 'Move money to your home account on a fixed day, like a salary.', 'Put aside money for tax and GST in a third account or a short FD.', 'Write down sales and costs every day. A notebook is fine.']],
          ['Do you need a current account?', 'For a registered business, or many payments a day, yes. Banks do not like heavy business use of a savings account. Ask about the minimum balance and cash charges before you choose.'],
          ['Profit is not the money in the bank', 'You may have a full account because you have not paid your supplier yet. Once a month, count: sales, minus costs, minus what you still owe.'],
          ['How much safety money?', 'Try to keep enough for three months of rent, wages and EMIs.'],
        ],
        avoid: ['Paying school fees from the shop’s cash box without a note.', 'Buying more stock every time the account looks full.', 'Keeping GST money with your own.'],
        tools: ['emergency', 'percentage', 'gst'], next: ['freelancer-tax', 'emergency-fund', 'customer-not-paying'],
      },
      {
        id: 'customer-not-paying', t: 'A customer is not paying your bill? What to do', d: 'Polite steps first, then the free official help.', find: 'delayed payment msme samadhaan odr 45 days recover money client not paying legal notice invoice overdue interest',
        short: 'Send a written reminder with the bill and a clear date. If you have Udyam registration, the law can help: a buyer must pay a small maker or service business within {{pay-days}} days at most.',
        fig: x.flow([['Remind', 'In writing, with the bill'], ['Final date', 'One clear last date'], ['Official complaint', 'On the MSME website'], ['Legal help', 'A notice or a court case']], 'Go one step at a time'),
        body: [
          ['What the law says', ['With a written agreement, the date can be at most {{pay-days}} days after they accept the work.', 'Without one, it is 15 days.', 'After that, the buyer owes high interest, counted every month.', 'It covers micro and small businesses that make things or give services. Pure traders are usually not covered.']],
          ['How to complain', ['Get your Udyam certificate, ideally before you do the work.', 'Open the MSME online dispute website, odr.msme.gov.in.', 'Add the bill, the order and proof that they received the work.', 'A state council first tries to settle it, and can then decide.']],
          ['Stop it happening again', ['Take part of the money before you start.', 'Write the payment date on every quote and bill.', 'Stop new work while an old bill is unpaid.']],
        ],
        avoid: ['Relying only on phone calls. Keep it in writing.', 'Threatening people online.', 'Waiting for years. Legal claims have a time limit, usually three years.'],
        tools: ['simple-interest'], next: ['make-an-invoice', 'udyam-registration', 'cheque-bounce'], src: [['MSME dispute website', 'https://odr.msme.gov.in/']],
      },
    ],
  };
};
