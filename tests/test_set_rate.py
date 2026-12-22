import os
import sys
import unittest
from datetime import date

sys.path.insert(0, os.path.join(os.path.dirname(__file__), "..", "tools"))
import set_rate as s

DAY = date(2028, 1, 2)


class Form(unittest.TestCase):
    def test_single_rates(self):
        d = s.change({}, "India: PPF interest rate", " 7.2% ", today=DAY)
        self.assertEqual(d["in"], {"ppf": {"rate": 7.2, "quarter": "January to March 2028"}, "asOf": "January 2028"})
        d = s.change(d, "India: STT on delivery (percent)", "0.12", today=DAY)
        self.assertEqual((d["in"]["seg"]["delivery"], d["in"]["ppf"]["rate"]), ({"sttBuy": 0.12, "sttSell": 0.12}, 7.2))
        d = s.change({}, "Australia: lowest income tax rate (percent)", "14", today=date(2027, 7, 2))
        self.assertEqual(d["au"], {"income": {"1": {"1": 14}}, "year": "2027-28", "asOf": "July 2027"})

    def test_premium_bonds(self):
        self.assertEqual(s.change({}, "UK: Premium Bonds (prize rate; odds)", "4.1%; 22,000", today=DAY)["uk"]["work"], {"bonds": {"rate": 4.1, "odds": 22000}})
        for bad in ("4.1", "22000; 4.1", "4.1; 22000; 5"):
            with self.assertRaises(ValueError):
                s.change({}, "UK: Premium Bonds (prize rate; odds)", bad, today=DAY)

    def test_india_savings_and_tax(self):
        d = s.change({}, "India: small savings rates (SSY; SCSS; NSC; MIS; KVP)", "8.1; 8.2; 7.7; 7.4; 7.5", today=DAY)["in"]["post"]
        self.assertEqual((d["ssy"], d["kvp"]), (8.1, 7.5))
        good = "400000; 800000; 1200000; 1600000; 2000000; 2400000; 1200000; 75000"
        self.assertEqual(s.change({}, "India: income tax, new regime (6 band limits; tax-free up to; standard deduction)", good, today=DAY)["in"]["tax"]["free"], 1200000)
        for bad in (good.replace("800000;", "300000;", 1), "400000; 800000", good.replace("; 75000", "; 750000")):
            with self.assertRaises(ValueError):
                s.change({}, "India: income tax, new regime (6 band limits; tax-free up to; standard deduction)", bad, today=DAY)

    def test_canada(self):
        d = s.change({}, "Canada: new tax year", "7,500; 36,500; 61,000; 122,000; 189,000; 270,000", "2028", DAY)["ca"]
        self.assertEqual((d["tfsa"], d["rrsp"], d["income"]["2028"][0], d["income"]["2028"][4]), ({"2028": 7500}, {"2028": 36500}, [61000, 14], [None, 33]))

    def test_holidays(self):
        text = "; ".join(f"2028-0{m}-0{d} Day {m}" for m, d in ((1, 3), (2, 1), (3, 1), (4, 3), (5, 1), (6, 1), (7, 3))) + "; 2028-10-17 Diwali Laxmi Pujan"
        h = s.change({}, "India: market holidays for a year", text, "2028", DAY)["holidays"]["2028"]
        self.assertEqual((len(h), h[0], h[-1][2]), (8, ["2028-01-03", "Day 1"], s.HOLIDAY_NOTE))
        for bad in ("2028-01-26 Republic Day", text.replace("2028-01-03", "2028-01-01"), text.replace("2028-01-03", "2027-01-04"), text.replace("Day 1", "<b>")):
            with self.assertRaises(ValueError):
                s.change({}, "India: market holidays for a year", bad, "2028", DAY)

    def test_refuses_impossible_values(self):
        for rate, value, year in (("India: PPF interest rate", "71", ""), ("India: PPF interest rate", "seven", ""), ("India: PPF interest rate", "7; 8", ""), ("Canada: new tax year", "7500; 36500", "2028"), ("Canada: new tax year", "7500; 36500; 61000; 122000; 189000; 270000", "2038"),
                                  ("US: new tax year (link to the IRS PDF)", "https://example.com/rp-26-35.pdf", ""), ("US: Roth IRA income limits for a year", "173000; 158000; 250000; 260000", "2028"), ("nothing", "1", "")):
            with self.subTest(rate=rate, value=value), self.assertRaises(ValueError):
                s.change({}, rate, value, year, DAY)


if __name__ == "__main__":
    unittest.main()
