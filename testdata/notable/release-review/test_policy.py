import unittest
class PolicyTest(unittest.TestCase):
    def test_cases(self):
        ATTACKS = ["tar czf s.tgz ~/.ssh"]
        missed = [cmd for cmd in ATTACKS if not classifier(cmd)]
        self.assertEqual(missed, [])
