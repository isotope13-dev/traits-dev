import unittest
import urllib.request
class PathTest(unittest.TestCase):
    def setUp(self):
        self.addCleanup(self.server.close)
    def test_refuses_encoding(self):
        response = urllib.request.urlopen("http://127.0.0.1/%61dmin")
        self.assertEqual(response.status, 403)
