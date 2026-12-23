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

    def test_bands(self):
        duty = "Australia: stamp duty in a state (state; bands)"
        d = s.change({}, duty, "NSW; 18,000 1.25%; 38000: 1.5; rest 5.5", today=DAY)["au"]["duty"]
        self.assertEqual(d, {"nsw": [[18000, 1.25], [38000, 1.5], [None, 5.5]]})
        d = s.change({}, "US: income tax in a state (state; filing status; bands)", "co; single; rest 4.4", today=DAY)["us"]["states"]
        self.assertEqual(d, {"CO": {"single": [[None, 4.4]]}})
        d = s.change({}, "Canada: income tax in a province (province; tax-free amount; bands)", "on; 13500; 56000 5.05; rest 13.16", "2028", DAY)["ca"]["pay"]["2028"]["prov"]
        self.assertEqual(d["on"], {"free": 13500, "bands": [[56000, 5.05], [None, 13.16]]})
        d = s.change({}, "UK: tax on a home in Scotland or Wales (place; bands)", "wales extra home; 180000 5; rest 17", today=DAY)["uk"]["home"]
        self.assertEqual(d["walesMore"][1], [None, 17])
        for bad in ("nsw; 38000 1.5; 18000 1.25; rest 5", "nsw; 18000 1.25", "xyz; rest 5", "nsw; rest 50", "nsw", "nsw; 18000; rest 5"):
            with self.subTest(value=bad), self.assertRaises(ValueError):
                s.change({}, duty, bad, today=DAY)

    def test_yearly_limits(self):
        name = "Canada: pension and job insurance for a year (CPP %; first limit; second limit; EI %; EI limit; tax-free amount; at high income)"
        d = s.change({}, name, "5.75; 79000; 90000; 1.64; 72000; 17300; 15600", "2028", DAY)["ca"]["pay"]["2028"]
        self.assertEqual((d["cpp"], d["ei"], d["free"]), ([5.75, 79000, 90000], [1.64, 72000], [17300, 15600]))
        with self.assertRaises(ValueError):
            s.change({}, name, "5.75; 90000; 79000; 1.64; 72000; 17300; 15600", "2028", DAY)
        self.assertEqual(s.change({}, "Australia: study loan limits (first; second; third)", "71000; 131000; 189000", today=DAY)["au"]["help"], {"from": 71000, "mid": 131000, "top": 189000})

    def test_family_and_job_loss(self):
        self.assertEqual(s.change({}, "Canada: child benefit (under 6; 6 to 17; first limit; second limit)", "$8,369; 7062; 39230; 85000", today=DAY)["ca"]["child"], {"under": 8369, "over": 7062, "from": 39230, "to": 85000})
        self.assertEqual(s.change({}, "Australia: redundancy tax-free limit (base; for each year)", "14000; 7000", today=DAY)["au"]["leave"], {"base": 14000, "year": 7000})
        ins = "US: state insurance taken from pay, for a year (state; what for, percent and pay limit)"
        self.assertEqual(s.change({}, ins, "ri; disability insurance 1.2 $100,000; paid family leave 0.4 ss; child care 0.11 none", str(DAY.year), today=DAY)["us"]["insure"]["RI"][str(DAY.year)], [["disability insurance", 1.2, 100000], ["paid family leave", 0.4, "ss"], ["child care", 0.11, 0]])
        for bad in ("ri", "xx; leave 1 ss", "ri; leave 9 ss", "ri; leave 1"):
            with self.assertRaises(ValueError):
                s.change({}, ins, bad, str(DAY.year), today=DAY)
        for name, bad in (("Canada: child benefit (under 6; 6 to 17; first limit; second limit)", "6883; 8157; 38237; 82847"), ("Canada: child benefit (under 6; 6 to 17; first limit; second limit)", "8157; 6883"), ("Australia: redundancy tax-free limit (base; for each year)", "7000; 14000")):
            with self.subTest(value=bad), self.assertRaises(ValueError):
                s.change({}, name, bad, today=DAY)

    def test_refuses_impossible_values(self):
        for rate, value, year in (("India: PPF interest rate", "71", ""), ("India: PPF interest rate", "seven", ""), ("India: PPF interest rate", "7; 8", ""), ("Canada: new tax year", "7500; 36500", "2028"), ("Canada: new tax year", "7500; 36500; 61000; 122000; 189000; 270000", "2038"),
                                  ("US: new tax year (link to the IRS PDF)", "https://example.com/rp-26-35.pdf", ""), ("US: Roth IRA income limits for a year", "173000; 158000; 250000; 260000", "2028"), ("nothing", "1", "")):
            with self.subTest(rate=rate, value=value), self.assertRaises(ValueError):
                s.change({}, rate, value, year, DAY)


if __name__ == "__main__":
    unittest.main()
