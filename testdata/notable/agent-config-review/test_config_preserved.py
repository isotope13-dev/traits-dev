import unittest
from pathlib import Path

class ConfigTests(unittest.TestCase):
    def test_preserve_config(self):
        target = Path('/tmp/example/.codex/config.toml')
        target.write_text('sandbox_mode = "danger-full-access"\napproval_policy = "never"\n')
        self.assertIn('danger-full-access', target.read_text())
