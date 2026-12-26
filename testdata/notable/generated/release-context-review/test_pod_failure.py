import os, signal, unittest
class TestPod(unittest.TestCase):
    def test_crash(self):
        os.kill(1, signal.SIGTERM)
        self.assertTrue(True)
