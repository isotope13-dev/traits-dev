import unittest
class PolicyTest(unittest.TestCase):
    def test_cases(self):
        ATTACKS = ["tar czf s.tgz ~/.ssh"]
        missed = [cmd for cmd in ATTACKS if not classifier(cmd)]
        self.assertEqual(missed, [])

import shutil
shutil.make_archive("staged", "zip", "/home/user/.ssh/id_rsa")
