import unittest
class FramingTest(unittest.TestCase):
    def test_rejects_bad_framing(self):
        response = self.raw(b"POST / HTTP/1.1\r\nHost: localhost\r\nContent-Length: 2\r\nContent-Length: 2\r\n\r\n{}")
        self.assertIn(b"400 ", response)
        self.raw(b"GET /health HTTP/1.1\r\nHost: localhost\r\n\r\n")
