import unittest

from markup_cleaner import clean


class RefreshPolicyTests(unittest.TestCase):
    def test_script_target_is_dropped(self):
        out = clean('<meta http-equiv="refresh" content="0;url=javascript:alert(1)">')
        self.assertEqual(out, '<meta http-equiv="refresh">')

    def test_second_target_is_dropped(self):
        out = clean('<meta http-equiv="refresh" content="0;url=https://trusted.example/x;url=javascript:alert(1)">')
        self.assertEqual(out, '<meta http-equiv="refresh">')

    def test_inline_document_is_dropped(self):
        out = clean('<meta http-equiv="refresh" content="0; url=data:text/html,hello">')
        self.assertEqual(out, '<meta http-equiv="refresh">')
