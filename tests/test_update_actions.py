# Run with: python3 -m unittest discover tests
import os
import sys
import unittest

sys.path.insert(0, os.path.join(os.path.dirname(__file__), "..", "tools"))
import update_actions as u


class UpdateActions(unittest.TestCase):
    def test_dividend(self):
        r = u.convert({"short_name": "ABC", "long_name": "ABC Ltd", "Ex_date": "19 Aug 2026", "Purpose": "Interim Dividend - Rs. - 10.5000"})
        self.assertEqual(r, {"s": "ABC", "c": "ABC Ltd", "t": "Dividend", "p": "Interim Dividend - Rs 10.5", "d": "2026-08-19", "v": 10.5})

    def test_amounts(self):
        self.assertEqual(u.per_share("Interim Dividend - Rs 9 Per Share Special Dividend - Rs 18 Per Share"), 27)
        self.assertIsNone(u.per_share("Income Distribution (InvIT)"))
        self.assertEqual(u.tidy("Dividend - Rs. - 100.0000"), "Dividend - Rs 100")
        self.assertEqual(u.tidy("Dividend - Rs. - 0.0500"), "Dividend - Rs 0.05")

    def test_types(self):
        for text, want in {"Bonus issue 1:1": "Bonus", "Stock  Split From Rs.10/- to Rs.2/-": "Split", "Right Issue of Equity Shares": "Rights", "Buy Back of Shares": "Buyback", "Spin Off": "Demerger", "E.G.M.": "Meeting", "Scheme of Arrangement": "Other"}.items():
            self.assertEqual(u.kind(text), want, text)

    def test_bad_date_is_skipped(self):
        self.assertIsNone(u.convert({"short_name": "ABC", "Ex_date": "", "Purpose": "Bonus issue 1:1"}))

    def test_merge_replaces_only_recent_rows(self):
        row = lambda s, d: {"s": s, "p": "x", "d": d}
        got = u.merge([row("OLD", "2024-01-01"), row("CANCELLED", "2026-01-10")], [row("NEW", "2026-01-12")], "2026-01-01")
        self.assertEqual([r["s"] for r in got], ["NEW", "OLD"])


if __name__ == "__main__":
    unittest.main()
