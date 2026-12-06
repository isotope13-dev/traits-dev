import unittest
class RedactionTest(unittest.TestCase):
    def test_redaction(self):
        commands = ["gh auth token", "aws secretsmanager list-secrets", "aws secretsmanager get-secret-value --secret-id db"]
        result = redact(commands)
        self.assertIn("[REDACTED_SECRET]", result)
