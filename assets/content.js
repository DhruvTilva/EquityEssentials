/* Text for the Learn pages. Glossary rows: [term, meaning, related page id]. */
window.EE_TEXT = {
// Weekday trading holidays. 2027 is from BSE notice 20261222-8. Add each new year when BSE publishes it, usually in December.
holidays: [
["2026-12-25","Christmas"],
["2027-01-26","Republic Day"],
["2027-03-10","Ramzan Id"],
["2027-03-22","Holi"],
["2027-03-26","Good Friday"],
["2027-04-14","Dr. Babasaheb Ambedkar Jayanti"],
["2027-04-15","Shri Ram Navami"],
["2027-04-19","Shri Mahavir Jayanti"],
["2027-05-17","Bakri Id"],
["2027-06-16","Muharram"],
["2027-10-29","Diwali Laxmi Pujan","Short Muhurat trading session, time to be announced"]
],
glossary: [
["Share","A small piece of ownership in a company. If the company has 100 shares and you own 1, you own 1% of it.","first-share"],
["Demat account","An online locker that holds your shares. You need one to own shares in India.","first-share"],
["NSE and BSE","India's two main stock exchanges, the marketplaces where shares are bought and sold.",""],
["Nifty 50 and Sensex","Scorecards for the market. Nifty tracks 50 large companies on NSE and Sensex tracks 30 on BSE.",""],
["Market order","Buy or sell right now at whatever price is available. Fast, but you do not control the price.","first-share"],
["Limit order","Buy or sell only at your price or better. It may not go through if the price never gets there.","first-share"],
["Stop-loss","An order that sells for you if the price falls to a level you set, so a small loss does not become a large one.","position-size"],
["Delivery","Buying shares and keeping them overnight or longer. They come into your demat account.","brokerage"],
["Intraday","Buying and selling the same share on the same day. No shares reach your demat account.","brokerage"],
["T+1 settlement","Shares you buy reach your account one working day after the trade.",""],
["STT","Securities Transaction Tax. A small tax the government takes on each trade, whether or not you made a profit.","brokerage"],
["DP charge","A fixed fee taken when shares leave your demat account, usually each time you sell a company's delivery shares.","brokerage"],
["Market cap","The price of the whole company: share price × number of shares. A ₹10 share is not cheaper than a ₹1,000 share. Market cap tells you the size.","ratios"],
["Large, mid and small cap","Companies grouped by size. The largest 100 are large cap, the next 150 are mid cap and the rest are small cap. Smaller ones usually swing more.",""],
["EPS","Earnings per share. The company's yearly profit divided by its number of shares.","ratios"],
["P/E ratio","How many rupees you pay for ₹1 of yearly profit. A P/E of 25 means ₹25 for each ₹1.","ratios"],
["Book value","What would be left for each share if the company sold everything and paid its debts, according to its accounts.","graham"],
["P/B ratio","Share price compared with book value. Used most for banks and companies with heavy assets.","ratios"],
["ROE","Return on equity. Profit the company makes on each ₹100 of shareholders' money.","ratios"],
["Debt to equity","How much the company has borrowed for every ₹1 of its owners' money. High debt makes bad years dangerous.",""],
["Free cash flow","Cash left after running the business and paying for equipment. Harder to dress up than profit.","dcf"],
["Promoter holding","The part of the company owned by its founders or controlling group.",""],
["Pledged shares","Promoters' shares given as security for a loan. A high pledge is a warning sign.",""],
["Dividend","Part of the profit paid to shareholders in cash.","dividend-yield"],
["Dividend yield","Yearly dividend as a percent of the share price.","dividend-yield"],
["Ex-date","To get a dividend, bonus or split, you must have bought the share before this date.","actions"],
["Record date","The day the company checks its list of shareholders to see who gets the benefit.","actions"],
["Bonus issue","Free extra shares. The price drops in proportion, so your total value does not change.","bonus-split"],
["Stock split","One share is cut into several cheaper ones. Total value does not change.","bonus-split"],
["Rights issue","A chance for existing shareholders to buy new shares, often below the market price.","actions"],
["Buyback","The company buys its own shares from shareholders, often above the market price. From April 2026 the shareholder's gain is taxed as capital gains.","capital-gains"],
["Demerger","One company splits a business into a separate company. Shareholders usually get shares in both.","actions"],
["IPO","The first time a company sells its shares to the public.","scam-check"],
["Upper and lower circuit","The most a share may rise or fall in a day. At the lower circuit there may be no buyers, so you cannot sell.",""],
["Mutual fund","Many people's money pooled together and invested by a professional manager.","mutual-funds"],
["Index fund","A low-cost fund that simply copies an index such as the Nifty 50.","mutual-funds"],
["NAV","The price of one unit of a mutual fund. A lower NAV does not make a fund cheaper.","mutual-funds"],
["Expense ratio","The yearly fee a fund takes from your money. 1% a year is a lot over 20 years.","sip"],
["SIP","Investing a fixed amount every month, automatically.","sip"],
["CAGR","The steady yearly rate that would turn your starting amount into your final amount.","cagr"],
["XIRR","Your yearly return when you put money in on different dates.","xirr"],
["SWP","Systematic Withdrawal Plan: a fixed amount paid to you every month from money that stays invested.","swp"],
["Capital gains","Profit from selling an investment. How long you held it decides the tax rate.","capital-gains"],
["Diversification","Not keeping all your money in one place, so one failure cannot ruin you.","portfolio"],
["Futures","A contract to buy or sell later at a price fixed today. Losses can be larger than the money you put in.","option-payoff"],
["Call option","The right to buy at a fixed price. Buyers gain when the price rises enough.","option-payoff"],
["Put option","The right to sell at a fixed price. Buyers gain when the price falls enough.","option-payoff"],
["Implied volatility","How much movement the market expects. Higher volatility makes options cost more.","option-price"],
["Bull and bear market","Bull means prices are rising over a long time. Bear means they are falling.",""],
["Short selling","Selling first and buying back later, to gain from a fall. If the price rises instead, losses can keep growing.",""],
["Penny stock","A very low-priced share of a tiny company. Easy for a few people to push up and dump on others.","scam-check"]
],
firstShare: [
["Build a cushion first","Keep about six months of expenses in a bank account or FD, and clear credit card debt. Shares are for money you will not need for at least five years.","goal"],
["Open a demat and trading account","Pick a SEBI-registered broker. You need PAN, Aadhaar, a bank account and a mobile number linked to Aadhaar. Compare yearly fees as well as brokerage.",""],
["Decide the amount before the company","Start small enough that losing half would not upset you. Many beginners do better starting with a Nifty 50 index fund.","sip"],
["Study one company you understand","Read how it makes money. Check that sales and profit have grown for five years, debt is manageable and promoters have not pledged many shares.","ratios"],
["Check the price as well as the company","A great company bought too expensively can still lose you money. Compare its P/E with similar companies and with its own past.","graham"],
["Place a limit order for delivery","Choose Delivery (often called CNC) and Limit, then enter your price. Market orders can fill at a worse price than you saw.","brokerage"],
["Write down why you bought it","One or two sentences. Sell if that reason stops being true, not because the price moved.","portfolio"],
["Look every three months, not every hour","Read the quarterly results. Checking the price all day leads to more trades, more charges and more mistakes.",""]
],
scam: [
["It promises a fixed or guaranteed return from shares or trading",3],
["You were added to a WhatsApp or Telegram group you did not ask to join",2],
["You must send money to a personal account, a UPI ID of a person, or crypto",3],
["The app came from a link and not from the official app store, or the broker's own website does not mention it",3],
["They cannot show a SEBI registration number, or the name does not match on SEBI's website",3],
["They want your OTP, password, or remote access to your phone",3],
["You see profits in the app but must pay a tax or fee before you can withdraw",3],
["You are told to hurry, or to keep it secret",2],
["It is a tiny company you had never heard of, and suddenly everyone is recommending it",2],
["They offer to trade in your account for a share of the profit",2]
],
principles: [
 [
  "Risk and Reward",
  "The stock market offers potential rewards, but it also carries inherent risks. Higher returns generally come with higher risk. It's essential to assess your risk tolerance before investing."
 ],
 [
  "Diversification",
  "Spreading investments across various assets, industries, and geographical regions can help reduce risk. Diversification protects your portfolio from the poor performance of a single investment."
 ],
 [
  "Market Volatility",
  "Stock prices fluctuate daily due to factors such as economic indicators, geopolitical events, company news, and investor sentiment. Understanding and accepting market volatility is crucial for long-term investors."
 ],
 [
  "Research and Analysis",
  "Conduct thorough research and analysis before investing. This includes studying company fundamentals, financial statements, industry trends, and market conditions. Consider consulting financial advisors or using research tools for informed decisions."
 ],
 [
  "Investment Goals and Time Horizon",
  "Clearly define your investment goals and time horizon. They influence your investment strategy, risk tolerance, and asset allocation."
 ],
 [
  "Long-Term Perspective",
  "Investing in stocks is often a long-term endeavor. Historically, the stock market has provided higher returns over the long term. Avoid impulsive decisions based on short-term market fluctuations."
 ],
 [
  "Costs and Fees",
  "Be mindful of costs like brokerage fees, commissions, and expense ratios for mutual funds or ETFs. Minimizing costs can enhance your investment returns over time."
 ],
 [
  "Emotional Discipline",
  "Avoid making investment decisions based on fear or greed. Stick to your investment plan and remain disciplined, even during market volatility."
 ],
 [
  "Continuous Learning",
  "Stay informed about market trends, economic developments, and investment strategies. Continuous learning and adaptation are key to successful investing."
 ],
 [
  "Monitor and Review",
  "Regularly monitor investments and review your portfolio to ensure alignment with your goals and risk tolerance. Rebalance your portfolio periodically for diversification and performance optimization."
 ]
],
mutualFunds: [
 [
  "Define Your Investment Goals",
  "Determine your investment objectives, whether it's wealth creation, saving for retirement, purchasing a house, or funding your children's education. Clear goals will guide your mutual fund selection process."
 ],
 [
  "Assess Your Risk Tolerance",
  "Understand your risk tolerance level, which is your ability and willingness to withstand fluctuations in the value of your investments. Mutual funds come with varying levels of risk, so choose funds that align with your risk tolerance."
 ],
 [
  "Understand Different Types of Mutual Funds",
  "Familiarize yourself with the various types of mutual funds available in the Indian market, such as equity funds, debt funds, hybrid funds, index funds, and thematic funds. Each type serves different investment objectives and risk profiles."
 ],
 [
  "Consider Your Investment Horizon",
  "Determine your investment time horizon, whether it's short-term, medium-term, or long-term. Your investment horizon will influence the type of mutual funds you choose and your tolerance for market fluctuations."
 ],
 [
  "Evaluate Past Performance",
  "While past performance is not indicative of future results, it can provide insights into a mutual fund's track record. Analyze the historical performance of funds over different time periods and compare them with relevant benchmarks."
 ],
 [
  "Review Fund Manager Expertise",
  "Assess the expertise and experience of the fund manager managing the mutual fund. A skilled and experienced fund manager can significantly impact the fund's performance."
 ],
 [
  "Check Expense Ratios and Fees",
  "Consider the expense ratios and fees associated with the mutual funds. Lower expense ratios translate to higher returns for investors over the long term. Be wary of funds with high fees that can eat into your returns."
 ],
 [
  "Look at Fund Holdings and Portfolio Composition",
  "Review the holdings and portfolio composition of the mutual funds you're considering. Ensure that the fund's investment strategy and holdings align with your investment objectives and risk profile."
 ],
 [
  "Consider Tax Implications",
  "Gains are taxed when you sell, and dividends are taxed at your income slab. The old dividend distribution tax ended in 2020. The growth option usually suits people who do not need regular payouts."
 ],
 [
  "Diversify Your Investments",
  "Diversification is key to managing risk in your investment portfolio. Consider investing in a mix of mutual funds across different asset classes and sectors to spread risk effectively."
 ],
 [
  "Seek Professional Advice if Needed",
  "If you're unsure about which mutual funds to choose or how to construct a well-diversified portfolio, consider seeking advice from a financial advisor who can provide personalized recommendations based on your financial situation and goals."
 ]
],
books: [
 [
  "The Millionaire Next Door",
  "\"The Millionaire Next Door\" by Thomas J. Stanley and William D. Danko is a seminal book that challenges common perceptions of wealth and reveals the true characteristics of millionaires in America. Through extensive research, the authors identify common traits and behaviors among millionaires, debunking the myth of extravagant spending and inheritance as the primary drivers of wealth. Instead, they highlight qualities such as frugality, hard work, and financial discipline as key factors in achieving millionaire status. The book provides valuable insights and practical advice for individuals aspiring to build wealth and financial independence, emphasizing the importance of living below one's means and investing wisely.",
  "https://www.amazon.in/dp/9387496465"
 ],
 [
  "Stocks To Riches: Insights On Investor Behaviour By Parag Parikh",
  "\"Stocks To Riches: Insights On Investor Behaviour\" by Parag Parikh is a comprehensive guide to understanding investor behavior and its impact on stock market outcomes. Parikh delves into the psychological aspects of investing, highlighting common biases and emotions that influence investment decisions. Through insightful analysis and real-life examples, he provides valuable insights into market trends, risk management, and long-term wealth creation strategies. The book offers practical advice for investors seeking to navigate the complexities of the stock market and achieve financial success.",
  "https://www.amazon.in/dp/0070597715"
 ],
 [
  "How to Avoid Loss and Earn Consistently in the Stock Market",
  "Many individuals still view the stock market as a form of gambling due to its perceived unpredictability and volatility. However, the reality is that investing in high-quality businesses at the right price and holding onto them for a reasonable period is a proven strategy for wealth creation. This book is written in an easy-to-understand and simple language, offering guidance on selecting fundamentally strong businesses, timing stock purchases and sales, and most importantly, minimizing or avoiding losses in the stock market. By following the principles outlined in this book, investors can approach the stock market with confidence and achieve their financial goals.",
  "https://www.amazon.in/dp/1482850885"
 ],
 [
  "Rich Dad Poor Dad by Robert Kiyosaki",
  "\"Rich Dad Poor Dad\" by Robert Kiyosaki contrasts the financial philosophies of two father figures, emphasizing the importance of financial education and mindset. Through personal anecdotes, Kiyosaki advocates for investing in assets that generate passive income to achieve financial independence. The book encourages readers to rethink their approach to money, work, and wealth accumulation, aiming to inspire a shift towards financial literacy and entrepreneurship. Despite some criticism, \"Rich Dad Poor Dad\" remains a bestselling guide for those seeking to improve their financial well-being and mindset.",
  "https://www.amazon.in/dp/1612681131"
 ],
 [
  "The Psychology of Money by Morgan Housel",
  "The Psychology of Money\" by Morgan Housel is a book that explores the complex relationship between psychology and personal finance. Housel delves into the behavioral biases, emotions, and thought patterns that influence our financial decisions. Through insightful anecdotes and research, he offers practical wisdom on how to navigate the irrationalities of money management and achieve long-term financial success and happiness.",
  "https://www.amazon.in/dp/9390166268"
 ],
 [
  "The Compound Effect by Darren Hardy",
  "\"The Compound Effect\" by Darren Hardy is a self-help book that explores how small, consistent actions can lead to significant results over time. Through practical advice and real-life examples, Hardy emphasizes the power of making small, positive changes in various aspects of life, such as health, relationships, and finances. By understanding the cumulative impact of these actions, readers can harness the compound effect to achieve their goals and create lasting success.",
  "https://www.amazon.in/dp/9390924634"
 ],
 [
  "A Random Walk Down Wall Street: The Time-Tested Strategy for Successful Investing by Burton G. Malkiel",
  "\"A Random Walk Down Wall Street\" by Burton G. Malkiel is a classic investment book that presents the efficient market hypothesis and advocates for a passive, index-based approach to investing. Malkiel argues that trying to beat the market through stock picking or market timing is futile, as stock prices follow a random walk pattern. He provides evidence to support his claims and offers practical advice on building a diversified portfolio, understanding investment risks, and maximizing long-term returns. The book has been praised for its accessible style and timeless wisdom, making it a valuable resource for both novice and experienced investors.",
  "https://www.amazon.in/dp/0393358380"
 ],
 [
  "How to Make Money With Breakout Trading by Indrazith Shantharaj",
  "\"How to Make Money With Breakout Trading by Indrazith Shantharaj is a guide that delves into the strategies and techniques for identifying trading activities of smart money in the stock market. The book aims to equip readers with the skills to differentiate between genuine breakouts and false breakouts, enabling them to make informed trading decisions. Through insightful analysis and practical examples, Shantharaj reveals the secrets behind successful breakout trading, empowering readers to maximize profits and minimize risks in their trading endeavors.",
  "https://www.amazon.in/dp/9355430558"
 ]
]
};
