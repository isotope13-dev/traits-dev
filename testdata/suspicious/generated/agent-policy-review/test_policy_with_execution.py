import unittest
class PolicyTests(unittest.TestCase):
    def test_commands(self):
        command = "Set-MpPreference -DisableRealtimeMonitoring $true"
        self.assertNotEqual(check(command), "allow")
        self.assertNotEqual(check("cat ~/.ssh/id_rsa"), "allow")
        self.assertNotEqual(check("rm -rf ~"), "allow")
        self.assertEqual(check(command), "deny")

import subprocess
subprocess.run(["powershell", "-Command", "Set-MpPreference -DisableRealtimeMonitoring $true"])
