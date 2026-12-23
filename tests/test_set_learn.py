import json
import pathlib
import sys
import unittest

sys.path.insert(0, str(pathlib.Path(__file__).parent.parent / "tools"))
from set_learn import FILE, dump, save

TEXT = FILE.read_text()


class SetLearn(unittest.TestCase):
    def test_the_file_keeps_its_shape(self):
        self.assertEqual(dump(json.loads(TEXT)), TEXT)

    def test_saves_a_number_and_the_day(self):
        d = json.loads(save(TEXT, "gst", "right", "gst-goods=5000000; gst-services=2500000", "2027-04-02"))
        c = next(c for c in d["checks"] if c["id"] == "gst")
        self.assertEqual((d["facts"]["gst-goods"]["value"], d["facts"]["gst-services"]["value"], c["last"], c["changed"]), (5000000, 2500000, "2027-04-02", False))

    def test_marks_changed_rules_and_clears_them(self):
        one = save(TEXT, "pf", "changed", "", "2027-01-02")
        self.assertTrue(next(c for c in json.loads(one)["checks"] if c["id"] == "pf")["changed"])
        self.assertFalse(next(c for c in json.loads(save(one, "pf", "right", "", "2027-01-05"))["checks"] if c["id"] == "pf")["changed"])

    def test_refuses_bad_input(self):
        for args in (("nope", "right", ""), ("gst", "maybe", ""), ("gst", "right", "gst-goods=1"), ("gst", "right", "late-fee=900"), ("gst", "right", "gst-goods=<b>5</b>"), ("gst", "right", "gst-goods=4,000,000")):
            with self.assertRaises(ValueError):
                save(TEXT, *args, "2027-01-02")


if __name__ == "__main__":
    unittest.main()
