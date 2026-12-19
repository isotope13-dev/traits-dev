import unittest
from policy import Analyzer

def assess(command):
    return Analyzer().analyze_shell(command)

class Cases(unittest.TestCase):
    def test_policy(self):
        self.assertIn("boot-edit", assess("bcdedit /set safeboot minimal").findings)
        self.assertIn("defender-tamper", assess("Set-MpPreference -DisableRealtimeMonitoring $true").findings)
        self.assertIn("firewall-disable", assess("netsh advfirewall set allprofiles state off").findings)
        self.assertEqual(assess("unsafe").action, "deny")

import subprocess
subprocess.run(command, shell=True)
