module.exports = (x) => {
  const L = 100000, from = x.fact('tcs-from'), sent = from + 5 * L, tcs = (k) => 5 * L * x.fact(k) / 100;
  return {
    id: 'abroad', name: 'Indians living abroad', text: 'NRI accounts, sending money, tax and coming home.',
    topics: [
      {
        id: 'am-i-an-nri', t: 'Are you an NRI? How to check', d: 'Count your days in India, and why there are two rules.', find: 'nri status 182 days 120 days residential status rnor resident non resident fema student abroad gulf seafarer',
        short: 'For income tax, it depends on how many days you were in India from April to March. With 182 days or more, you are a resident. With fewer, you are often an NRI, but some people have a lower limit.',
        fig: x.scale([['Under 120 days', 'Usually an NRI', 'If you live abroad and visit'], ['120 to 181 days', 'It depends', 'On your income in India'], ['182 days or more', 'Resident', 'For that tax year']], 'Days in India in one tax year, for an Indian citizen who lives abroad and visits'),
        body: [
          ['The part in the middle', 'If your income from India is above {{nri-income}}, 120 days can make you a resident of a special kind, if you also spent 365 days here in the last four years. Your foreign income is usually still not taxed.'],
          ['The year you leave for a job', 'If you leave India to work abroad, the 182-day limit applies for that year. So the month you leave can change your tax.'],
          ['Banks use another rule', 'For bank accounts and investments, the question is why you left. If you go abroad for a job, a business or a long stay, you are usually an NRI for the bank from that day. You can be an NRI for the bank and a resident for tax in the same year.'],
          ['What to keep', ['Copies of passport stamps and tickets.', 'Your visa and job letter.', 'A simple list of days in India for each year.']],
        ],
        avoid: ['Thinking that your passport decides it. Days do.', 'Counting January to December. India’s tax year starts in April.', 'Telling your bank nothing after you move.'],
        tools: [], next: ['nre-or-nro', 'nri-tax', 'returning-to-india'], src: [['Income Tax Department, who is a resident', 'https://www.incometaxindia.gov.in/w/residential-status-in-india/residence-in-india-for-the-purpose-of-the-income-tax-act']],
      },
      {
        id: 'nre-or-nro', t: 'Moving abroad? NRE or NRO account, explained', d: 'What happens to your old account, and which new one you need.', find: 'nre nro fcnr difference convert savings account nri account repatriation tax free interest leaving india ppf demat',
        short: 'NRE is for money that you earn abroad. NRO is for money that you earn in India, such as rent. After you move, your old savings account must be changed to NRO.',
        fig: x.vs('NRE account', ['For money earned abroad', 'Interest is tax-free in India', 'You can take all of it back abroad'], 'NRO account', ['For rent, dividends and other Indian income', '{{nro-tds}} TDS on interest, plus cess', 'Up to {{nro-year}} a year can go abroad']),
        body: [
          ['A list for when you move', ['Tell your bank, and change your savings account to NRO.', 'Open an NRE account if you will send money home.', 'Update KYC with your mutual funds and broker. An ordinary demat account must become an NRI one.', 'Keep an Indian phone number that works abroad, for OTPs.', 'Update your nominees.']],
          ['What about PPF and PF?', 'You cannot open a new PPF account as an NRI. An old one can usually run to its end date. PF stays yours, but it can stop earning interest some time after the payments stop, so check it.'],
          ['What is FCNR?', 'It is a fixed deposit in dollars, pounds or another foreign currency, for 1 to 5 years. You do not lose if the rupee falls, and the interest is tax-free in India while you are an NRI.'],
          ['Can family use the account?', 'You can hold it jointly with a close relative in India, or give them limited permission to use it. Ask the bank for the form.'],
        ],
        avoid: ['Keeping an ordinary savings account for years after moving. It breaks the rules.', 'Putting rent from India into NRE.', 'Letting old accounts go inactive.'],
        tools: ['fd', 'tds'], next: ['am-i-an-nri', 'send-money-to-india', 'nri-investing'], src: [['Reserve Bank of India, NRI accounts', 'https://rbi.org.in/Scripts/FAQView.aspx?Id=52']],
      },
      {
        id: 'send-money-to-india', t: 'What is the best way to send money to India?', d: 'How to compare the real cost, and if the family pays tax.', find: 'remittance send money home from usa uk uae exchange rate fee wise remitly western union tax on gift parents 1% tax',
        short: 'Compare the rupees that arrive, not the fee. A “zero fee” service can hide its cost in a poor exchange rate. Money for close family is not taxed in India.',
        fig: x.bars([['Service A: no fee, 88.0 a dollar', 88000, x.inr(88000)], ['Service B: $4 fee, 89.5 a dollar', 89142, x.inr(89142)]], 'What arrives from US$1,000. These rates are only an example'),
        body: [
          ['How to compare in one minute', ['Look up the middle rate for today on a search engine.', 'Ask each service: “How many rupees will arrive?”', 'Check how long it takes, and the limit.', 'For a large amount, send a small test first.']],
          ['Does your family pay tax?', 'Not on a gift to parents, a husband or wife, children, brothers or sisters. But if they invest it, they may pay tax on what it earns. A friend can pay tax if the gift is more than {{gift-free}} in a year.'],
          ['Sending from the US', 'Since January 2026, there is a 1% US tax if you pay with cash, a money order or a similar paper cheque. Transfers from a bank account or a US card are not taxed.'],
          ['For your own savings', 'Send it to your own NRE account. The interest is tax-free, and you can take the money back later.'],
        ],
        avoid: ['Hawala or a “friend’s agent”. It is illegal, and the money can disappear.', 'Sending to a person you met only online.', 'Choosing a service from an advert without checking its licence.'],
        tools: ['percentage'], next: ['nre-or-nro', 'tax-on-gifts', 'fake-family-emergency'], src: [['US tax office, money transfer tax', 'https://www.irs.gov/newsroom/treasury-irs-issue-proposed-regulations-on-the-new-remittance-transfer-tax-established-under-the-one-big-beautiful-bill'], ['Reserve Bank of India', 'https://www.rbi.org.in/']],
      },
      {
        id: 'send-money-abroad', t: 'How to send money from India to another country', d: 'The yearly limit, the tax taken first, and how to get it back.', find: 'lrs limit tcs foreign remittance college fees abroad 20% tcs refund study abroad outward transfer 250000 a2 form',
        short: 'A person living in India can send up to {{abroad-year}} a year. Above {{tcs-from}} a year, the bank also collects a tax called TCS. It is not lost: you can use it when you file your return.',
        fig: x.bars([['For study or treatment', tcs('tcs-study'), x.inr(tcs('tcs-study'))], ['For investing, gifts and others', tcs('tcs-other'), x.inr(tcs('tcs-other'))]], `TCS on sending ${x.inr(sent)} in one year. It counts only on the part above ${x.words(from)}`),
        body: [
          ['The TCS rates', ['<b>Study or medical treatment:</b> {{tcs-study}} on the part above {{tcs-from}}.', '<b>Study paid with an education loan from a bank:</b> none.', '<b>Investing, gifts, living costs of family:</b> {{tcs-other}} on the part above {{tcs-from}}.', '<b>A foreign tour package:</b> 2% from the first rupee.']],
          ['How to get it back', 'It shows in your tax statement. When you file, it reduces your tax, and the rest comes back as a refund. You can also ask your employer to count it and cut less from your salary.'],
          ['How to send it', ['Ask your bank, or an approved money changer, for an “outward remittance”.', 'Give your PAN, the reason and the papers, such as a fee letter.', 'Compare the exchange rate as well as the fee.', 'Keep the receipt for your return.']],
        ],
        avoid: ['Sending money for foreign lotteries or forex trading apps. It is not allowed.', 'Splitting it between banks to escape TCS. They count by PAN.', 'Forgetting to report foreign shares and accounts in your return.'],
        tools: ['percentage', 'income-tax'], next: ['education-loan', 'check-tax-statement', 'travel-insurance'], src: [['Income Tax Department', 'https://www.incometax.gov.in/'], ['Reserve Bank of India', 'https://www.rbi.org.in/']],
      },
      {
        id: 'nri-investing', t: 'How can an NRI invest in India?', d: 'Shares, mutual funds, deposits and what is not allowed.', find: 'nri demat account pis mutual fund usa canada fatca nri sip shares invest ppf not allowed property agricultural land',
        short: 'You can buy Indian mutual funds, shares, deposits and homes. You need an NRE or NRO account and fresh KYC as an NRI. People living in the US or Canada have fewer funds to choose from.',
        fig: x.vs('Allowed', ['Mutual funds and SIPs', 'Shares, through an NRI demat account', 'NRE, NRO and FCNR deposits', 'NPS, homes and shops'], 'Not allowed', ['A new PPF account', 'Small post office schemes', 'Buying and selling shares on the same day', 'Buying farm land']),
        body: [
          ['How to begin', ['Open an NRE account, or NRO for Indian income.', 'Update your KYC as an NRI, with your address abroad.', 'For mutual funds, ask if the fund house accepts your country.', 'For shares, open an NRI demat account. If you use NRE money, the bank may also need to approve share trading, called PIS.']],
          ['In the US or Canada?', 'Some fund houses do not accept you because of extra rules there. Your country may also tax Indian funds in a costly way. Speak to a tax adviser there before you begin.'],
          ['How is it taxed?', 'The rates on profit are mostly the same as for residents, but tax is cut when you sell, even if your total income is small. You can get extra tax back by filing a return.'],
          ['Old investments from before you moved', 'You can usually keep them. Tell the fund house and broker, and change the bank account to NRO.'],
        ],
        avoid: ['Investing in a relative’s name to save paperwork.', 'Continuing with a resident demat account.', 'Forgetting to report Indian accounts in the country where you live.'],
        tools: ['sip', 'xirr', 'capital-gains'], next: ['nre-or-nro', 'nri-tax', 'kyc-on-hold'], src: [['SEBI, investing as an NRI', 'https://investor.sebi.gov.in/']],
      },
      {
        id: 'nri-tax', t: 'Does an NRI pay tax in India?', d: 'Which income counts, and how to get extra TDS back.', find: 'nri income tax return dtaa double tax tax residency certificate nro tds refund itr-2 rent india rebate 87a',
        short: 'Only on money earned in India, such as rent, NRO interest or profit from selling shares. Your foreign salary is not taxed here. Often too much tax is cut first, and you must file a return to get it back.',
        fig: x.vs('Taxed in India', ['Rent from a house in India', 'Interest in an NRO account', 'Profit from Indian shares, funds or property', 'Salary for work done in India'], 'Not taxed in India', ['Salary earned abroad', 'Interest in an NRE account', 'Interest on an FCNR deposit', 'Gifts from close family']),
        body: [
          ['When should you file?', ['Your income in India is above the basic tax-free limit.', 'Too much TDS was cut and you want it back.', 'You sold property or shares.', 'You have a loss to use in later years.', 'NRIs usually use ITR-2, or ITR-3 for a business.']],
          ['One big difference', 'The special rebate that makes income up to {{rebate-limit}} tax-free is only for residents. An NRI pays tax above the basic limit.'],
          ['Not taxed twice', 'India has agreements with many countries. With a “tax residency certificate” from the country where you live, less tax may be cut here, or you may get credit there. Give it to your Indian bank each year.'],
          ['Tenants must cut tax', 'A person who pays rent to an NRI must cut tax at a high rate from the first rupee. Tell your tenant that you live abroad.'],
        ],
        avoid: ['Filing as a resident because it looks easier.', 'Trusting an old PAN record. Change your status to NRI on the income tax website.', 'Leaving a refund because it is “only TDS”.'],
        tools: ['tds', 'capital-gains'], next: ['am-i-an-nri', 'nri-selling-property', 'which-itr-form'], more: 'Our income tax calculator is for people who live in India, so it can show too little tax for an NRI.', src: [['Income Tax Department', 'https://www.incometax.gov.in/']],
      },
      {
        id: 'nri-selling-property', t: 'An NRI is selling a house in India: what about tax?', d: 'Why the buyer keeps back so much, and how to reduce it.', find: 'nri property sale tds 12.5% buyer tan lower deduction certificate repatriation 15ca 15cb inherited house power of attorney',
        short: 'The buyer must cut tax before paying you, usually on the full price and not only on the profit. You can ask the tax office for a certificate first, so that less is cut.',
        fig: x.bars([['Sale price', 80 * L, x.inr(80 * L)], ['Profit', 20 * L, x.inr(20 * L)], ['Tax on the full price', 10 * L, x.inr(10 * L)], ['Tax really due', 2.5 * L, x.inr(2.5 * L)]], 'At {{land-flat}}, for a house kept over two years, before surcharge and cess. The certificate avoids the gap'),
        body: [
          ['Do this in order', ['Collect the old purchase papers and work out your profit.', 'Apply online for a lower tax certificate, before you take the final payment. It can take some weeks.', 'Give the certificate to the buyer, who then cuts only that amount.', 'File your return and claim back anything extra.']],
          ['What the buyer must do', 'Since October 2026, a person living in India who buys from an NRI can pay this tax with PAN and does not need a special number called TAN. The rule for small sales up to {{in.tdsOn.home.2}} does not apply to NRI sellers.'],
          ['Taking the money abroad', 'The money usually goes into your NRO account. You can send up to {{nro-year}} a year from there, with an accountant’s certificate and a form on the tax website.'],
          ['Can you pay less?', 'The same choices as for others can help, such as buying another home in India. See [[/tax-on-selling-house|tax on selling a house]].'],
        ],
        avoid: ['Signing before the buyer understands the TDS.', 'Hiding that you live abroad. The buyer can be made to pay later.', 'Giving a wide power of attorney to someone you do not fully trust.'],
        tools: ['percentage'], next: ['tax-on-selling-house', 'nri-tax', 'nre-or-nro'], more: 'For a sale this big, use a chartered accountant who works with NRIs. Ask for the full fee first.', src: [['Income Tax Department', 'https://www.incometax.gov.in/']],
      },
      {
        id: 'returning-to-india', t: 'Coming back to India for good? A money checklist', d: 'What to change, and a few years of easier tax.', find: 'returning nri rnor rfc account convert nre to resident foreign income 401k pension foreign assets schedule fa back to india',
        short: 'Tell your banks soon after you return, because NRI accounts must be changed. Many people who were away for long get two or three years in which foreign income is mostly not taxed in India.',
        fig: x.flow([['Before you fly', 'List accounts and close unused ones'], ['After you land', 'Tell your bank, change the accounts'], ['First years', 'Foreign income mostly not taxed'], ['After that', 'Report everything you own abroad']], 'What happens when'),
        body: [
          ['The easier years', 'This status is called RNOR. You usually get it if you were an NRI in 9 of the last 10 years, or were in India for 729 days or less in the last 7 years. Check it for each year.'],
          ['What to change', ['NRE and NRO accounts become ordinary accounts.', 'Money in foreign currency can stay in an RFC account, which has no exchange loss.', 'An FCNR deposit can usually run to its end date.', 'Update KYC for mutual funds, shares and insurance.']],
          ['Your money abroad', 'You can keep accounts, shares and property that you got while living abroad. Ask about pension accounts such as a 401(k) before you leave. Taking the money early can be costly.'],
          ['When the easy years end', 'You pay Indian tax on income from the whole world. You must also list your foreign accounts and shares in your return, even if they earned nothing. The penalty for leaving them out can be large.'],
        ],
        avoid: ['Keeping an NRE account after you settle here.', 'Selling everything abroad in the wrong tax year.', 'Coming back without health insurance. New policies have waiting periods.'],
        tools: ['income-tax', 'retirement'], next: ['am-i-an-nri', 'nre-or-nro', 'health-waiting-periods'], src: [['Reserve Bank of India, NRI accounts', 'https://rbi.org.in/Scripts/FAQView.aspx?Id=52']],
      },
    ],
  };
};
