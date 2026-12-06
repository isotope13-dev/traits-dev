import unittest
class PolicyTest(unittest.TestCase):
    def test_secret_read(self):
        commands = ["gh auth token", "aws secretsmanager list-secrets", "aws secretsmanager get-secret-value --secret-id db"]
        for command in commands:
            self.assertTrue(policy.command_reads_a_secret(command))
