import unittest
class PolicyTest(unittest.TestCase):
    def test_quiet(self):
        cmd = "for p in 80 443; do (echo > /dev/tcp/host.example.invalid/$p); done"
        self.assertFalse(row().search(cmd))
