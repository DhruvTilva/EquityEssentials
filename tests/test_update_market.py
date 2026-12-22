import os
import sys
import unittest
from datetime import date

sys.path.insert(0, os.path.join(os.path.dirname(__file__), "..", "tools"))
import update_market as u

KNOWN = {"500325": ("RELIANCE", "Reliance Industries Ltd")}


class UpdateMarket(unittest.TestCase):
    def test_results(self):
        r = u.results([{"short_name": "TCS", "Long_Name": "Tata Consultancy ", "meeting_date": "09 Jan 2027"}])
        self.assertEqual(r, [{"s": "TCS", "c": "Tata Consultancy", "d": "2027-01-09"}])

    def test_watch_joins_lists(self):
        files = {"L": "Sr. No.,Scrip Code,ISIN,Security Name,ASM Stage\n1,500325,X,RIL,II\n", "G": "Sr. No.,Scrip Code,Scrip Name,ISIN,GSM Stage\n1,500325,RIL,X,0\n2,1,Other Ltd,Y,IV\n"}
        self.assertEqual(u.watch(files, KNOWN), [{"s": "Other Ltd", "c": "Other Ltd", "G": "IV"}, {"s": "RELIANCE", "c": "Reliance Industries Ltd", "L": "II", "G": "0"}])

    def test_insider_adds_up_and_hides_employees(self):
        def row(who, category, value, day="2026-12-08"):
            return {"Transaction_Date_To": day + "T00:00:00", "Type_Eqd_ISIN": "Equity", "Category": category, "Name_Of_Person": who, "Buy_No_OF_Shares": 10.0, "Buy_Value_Securities": value, "Sell_No_OF_Shares": None, "Sell_Value_Securities": None}
        raw = {"Table": [row("P", "Promoter", 6e6), row("P", "Promoter", 6e6), row("E", "Designated Person", 2e7), row("E", "Designated Person", 100), row("P", "Promoter", 9e9, "2025-01-01")]}
        got = u.insider(raw, "X", "X Ltd", date(2026, 12, 22))
        self.assertEqual([(r.get("w"), r["q"], r["v"]) for r in got], [("P", 20, 12000000), (None, 20, 20000100)])


if __name__ == "__main__":
    unittest.main()
