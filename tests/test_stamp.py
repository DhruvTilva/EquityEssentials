import os
import sys
import unittest

sys.path.insert(0, os.path.join(os.path.dirname(__file__), "..", "tools"))
import stamp


class Stamp(unittest.TestCase):
    def test_pages_carry_the_current_version(self):
        for page in stamp.PAGES:
            old, new = stamp.stamped(page)
            self.assertEqual(old, new, "Run python3 tools/stamp.py")


if __name__ == "__main__":
    unittest.main()
