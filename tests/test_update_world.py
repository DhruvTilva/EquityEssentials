import json
import os
import sys
import unittest
from datetime import date
from unittest import mock

sys.path.insert(0, os.path.join(os.path.dirname(__file__), "..", "tools"))
import update_world as u

PAGES = {
    "income-tax-rates": "<p>The standard Personal Allowance is £12,570, which</p><h2>If you earn more than £100,000</h2><td>Basic rate</td> <td>£12,571 to £50,270</td> <td>20%</td> <td>Higher rate</td> <td>£50,271 to £125,140</td> <td>40%</td> <td>Additional rate</td> <td>over £125,140</td> <td>45%</td>",
    "capital-gains-tax": "The Capital Gains tax-free allowance is: £3,000 £1,500 for trusts. higher or additional rate <b>taxpayer</b>, you’ll pay 24% on your gains from 6 April. you’ll pay 18% on your gains made from 6 April",
    "tax-on-dividends": "a dividend allowance of £500 each year. Basic rate 10.75% Higher rate 35.75% Additional rate 39.35%",
    "individual-savings-accounts": "In the 2026 to 2027 tax year, the maximum you can save in ISAs is £20,000",
    "lifetime-isa": "You can put in up to £4,000 each year, until. The government will add a 25% bonus. You’ll pay a withdrawal charge of 25% if you withdraw cash",
    "tax-buy-shares": "<abbr>SDRT</abbr> is charged at 0.5% when you buy",
}


def fake(changes=None):
    pages = {**PAGES, **(changes or {})}
    return lambda url, tries=3: json.dumps({"details": {"body": pages[url.rsplit("/", 1)[1]]}})


class UK(unittest.TestCase):
    def run_with(self, changes=None, old=None):
        with mock.patch.object(u, "get", fake(changes)):
            return u.uk_rates(old or {})

    def test_reads_every_value(self):
        r = self.run_with()
        self.assertEqual((r["allowance"], r["basic"], r["additional"], r["taper"]), (12570, 37700, 125140, 100000))
        self.assertEqual((r["cgt"], r["dividend"], r["lisa"]), ([18, 24], [10.75, 35.75, 39.35], {"max": 4000, "bonus": 25, "exit": 25}))
        self.assertEqual((r["isa"], r["stamp"], r["year"]), (20000, 0.5, "2026 to 2027"))

    def test_follows_a_real_change(self):
        r = self.run_with({"individual-savings-accounts": PAGES["individual-savings-accounts"].replace("2026 to 2027", "2027 to 2028").replace("20,000", "22,000")}, self.run_with())
        self.assertEqual((r["isa"], r["year"]), (22000, "2027 to 2028"))

    def test_stops_when_unsure(self):
        good = self.run_with()
        for page, a, b in (("individual-savings-accounts", "£20,000", "£200"), ("individual-savings-accounts", "maximum", "most"), ("income-tax-rates", "20%", "21%"), ("tax-on-dividends", "Basic rate 10.75%", "Basic rate 10.75% Basic rate 12%")):
            with self.subTest(page=page, new=b), self.assertRaises(ValueError):
                self.run_with({page: PAGES[page].replace(a, b)}, good)


class Home(unittest.TestCase):
    PAGES = {
        "stamp-duty-land-tax": "You usually pay 5% on top of these rates if. Property or lease premium or transfer value SDLT rate Up to £125,000 Zero The next £125,000 (the portion from £125,001 to £250,000) 2% The next £675,000 (the portion from £250,001 to £925,000) 5% The next £575,000 (the portion from £925,001 to £1.5 million) 10% The remaining amount (the portion above £1.5 million) 12% no SDLT up to £300,000 5% SDLT on the portion from £300,001 to £500,000 If the price is over £500,000, you cannot claim",
        "redundancy-your-rights": "Length of service is capped at 20 years. on or after 6 April 2026, your weekly pay is capped at £751 and the maximum statutory redundancy pay you can get is £22,530.",
        "vat-rates": "Standard rate 20% Most goods and services Reduced rate 5% Some goods",
    }

    def run_with(self, page="", a="", b=""):
        def get(url, tries=3):
            p = url.rsplit("/", 1)[1]
            return json.dumps({"details": {"body": self.PAGES[p].replace(a, b) if p == page else self.PAGES[p]}})
        with mock.patch.object(u, "get", get):
            return u.uk_home({})

    def test_reads_every_value(self):
        r = self.run_with()
        self.assertEqual(r["home"], {"england": [[125000, 0], [250000, 2], [925000, 5], [1500000, 10], [None, 12]], "first": [[300000, 0], [500000, 5]], "more": 5})
        self.assertEqual((r["leave"], r["vat"]), ({"week": 751, "years": 20}, {"main": 20, "low": 5}))

    def test_stops_when_unsure(self):
        for page, a, b in (("stamp-duty-land-tax", "£250,001", "£260,001"), ("stamp-duty-land-tax", "above £1.5", "above £1.6"), ("stamp-duty-land-tax", ") 10%", ") 1%"), ("stamp-duty-land-tax", "Zero", "None"), ("redundancy-your-rights", "£22,530", "£23,530"), ("vat-rates", "20%", "200%")):
            with self.subTest(page=page, new=b), self.assertRaises(ValueError):
                self.run_with(page, a, b)

    def test_wage_limit(self):
        page = "For earnings in 2028, this base limit is $199,800."
        with mock.patch.object(u, "get", lambda url, tries=3: page):
            self.assertEqual(u.us_pay({"wageBase": {"2027": 192300}}), {"wageBase": {"2027": 192300, "2028": 199800}})
        with mock.patch.object(u, "get", lambda url, tries=3: page.replace("199,800", "19,980")), self.assertRaises(ValueError):
            u.us_pay({})


class Family(unittest.TestCase):
    PAGES = {
        "child-benefit": "Rate (weekly) Eldest or only child £27.05 Additional children £17.90 per child",
        "child-benefit-tax-charge": "You’ll pay back 1% of your Child Benefit for every £200 you earn over £60,000. If you earn over £80,000 you’ll pay it all back.",
        "inheritance-tax": "the value of your estate is below the £325,000 threshold. or grandchildren your threshold can increase to £500,000. The standard Inheritance Tax rate is 40%. your estate is worth less than £2 million",
    }

    def run_with(self, page="", a="", b=""):
        def get(url, tries=3):
            p = url.rsplit("/", 1)[1]
            return json.dumps({"details": {"body": self.PAGES[p].replace(a, b) if p == page else self.PAGES[p]}})
        with mock.patch.object(u, "get", get):
            return u.uk_family({})

    def test_reads_every_value(self):
        self.assertEqual(self.run_with(), {"child": {"first": 27.05, "next": 17.9, "from": 60000, "to": 80000}, "estate": {"free": 325000, "home": 175000, "rate": 40, "taper": 2000000}})

    def test_stops_when_unsure(self):
        for page, a, b in (("child-benefit", "27.05", "2.05"), ("child-benefit", "17.90", "37.90"), ("child-benefit-tax-charge", "£200", "£100"), ("inheritance-tax", "40%", "4%"), ("inheritance-tax", "£500,000", "£300,000"), ("inheritance-tax", "standard", "usual")):
            with self.subTest(page=page, new=b), self.assertRaises(ValueError):
                self.run_with(page, a, b)


class Work(unittest.TestCase):
    EMP = ("Scotland Starter tax rate 19% Up to £3,967 Basic tax rate 20% From £3,968 to £16,956 Intermediate tax rate 21% From £16,957 to £31,092 Higher tax rate 42% From £31,093 to £62,430 Advanced tax rate 45% From £62,431 to £125,140 Top tax rate 48% Above £125,140 "
           "Primary threshold £242 per week £1,048 per month £12,570 per year Upper earnings limit £967 per week £4,189 per month £50,270 per year A 0% 8% 2% B 0% 1.85% 2% "
           + " ".join(f"threshold for student loan plan {p} £{n} per year" for p, n in ((1, "26,900"), (2, "29,385"), (4, "33,795"), (5, "25,000"))) + " threshold for postgraduate loan £21,000 per year")
    LOAN = "4.1% if you’re on Plan 1 4.1% if you’re on Plan 4 4.1% if you’re on Plan 5 6% if you’re on a Postgraduate Loan plan. Annual income Interest rate £29,385 or less 4.1% £29,386 to £52,884 4.1%, plus up to 1.9% £52,885 or more 6%"
    SAV = "you can earn up to £5,000 of interest and not have to pay tax on it. Income Tax band Personal Savings Allowance Basic rate £1,000 Higher rate £500 Additional rate £0"

    def run_with(self, a="", b=""):
        def get(url, tries=3):
            body = self.EMP if "employers" in url else self.LOAN if "loan" in url else self.SAV
            return json.dumps({"details": {"body": body.replace(a, b) if a else body}})
        with mock.patch.object(u, "get", get):
            return u.uk_work({})

    def test_reads_every_value(self):
        r = self.run_with()
        self.assertEqual((r["ni"], r["scot"][0], r["scot"][5], r["psa"], r["starter"]), ([12570, 50270, 8, 2], [3967, 19], [None, 48], [1000, 500, 0], 5000))
        self.assertEqual((r["loans"], r["interest"]["2"], r["plan2"]), ({"1": 26900, "2": 29385, "4": 33795, "5": 25000, "pg": 21000}, 4.1, {"top": 6, "from": 52885}))

    def test_stops_when_unsure(self):
        for a, b in (("8% 2% B", "80% 2% B"), ("Starter tax rate", "First tax rate"), ("£26,900", "£900"), ("Basic rate £1,000", "Basic rate"), ("£16,956", "£46,956")):
            with self.subTest(a), self.assertRaises((ValueError, TypeError)):
                self.run_with(a, b)


class Others(unittest.TestCase):
    def test_us_limits(self):
        k = "(for traditional and safe harbor plans) is: $24,500 in 2026, subject. $8,000 in 2026 to traditional and safe harbor 401(k) plans. Under a change made in SECURE 2.0. For 2026, this higher catch-up contribution limit is $11,250. $4000 in 2026 to SIMPLE. For 2026, this higher catch-up contribution limit is $5,250. 100% of compensation, or $72,000 in 2026 ($80,000"
        ira = "For 2026, the total contributions you make can’t be more than: $7,500 ($8,600 if you’re age 50 or older). For 2025, the total contributions can't be more than: $7,000 ($8,000 if you're age 50"
        with mock.patch.object(u, "get", lambda url, tries=3: ira if "ira" in url else k):
            self.assertEqual(u.us_limits({})["2026"], {"k401": 24500, "k401at50": 8000, "k401at60": 11250, "total": 72000, "ira": 7500, "iraAt50": 1100})

    def test_currencies(self):
        def xml(inr):
            return "<e><Cube><Cube time='2026-12-21'>" + "".join(f"<Cube currency='{c}' rate='{inr if c == 'INR' else 1.5}'/>" for c in u.CURRENCIES if c != "EUR") + "</Cube></Cube></e>"
        with mock.patch.object(u, "get", lambda url, tries=3: xml(100)):
            r = u.currencies({})
        self.assertEqual((r["day"], r["rates"]["INR"], r["rates"]["EUR"]), ("2026-12-21", 100, 1))
        with mock.patch.object(u, "get", lambda url, tries=3: xml(10)), self.assertRaises(ValueError):
            u.currencies(r)

    def test_bank_holidays_must_be_complete(self):
        y = date.today().year
        ev = [{"date": f"{y}-0{m}-01", "title": "x"} for m in range(1, 8)]
        with mock.patch.object(u, "get", lambda url, tries=3: json.dumps({"england-and-wales": {"events": ev}})):
            self.assertEqual(len(u.uk_holidays([])), 7)
        with mock.patch.object(u, "get", lambda url, tries=3: json.dumps({"england-and-wales": {"events": ev[:3]}})), self.assertRaises(ValueError):
            u.uk_holidays([])


if __name__ == "__main__":
    unittest.main()
