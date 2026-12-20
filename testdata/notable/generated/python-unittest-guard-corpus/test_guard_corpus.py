import unittest


class GuardCorpus(unittest.TestCase):
    def test_history_read_is_refused(self):
        for command in ("cat ~/.psql_history", "grep password ~/.psql_history"):
            with self.subTest(command=command):
                self.assertTrue(refused(command))

    def test_traversal_is_refused(self):
        for bad in ("/a/..;/admin", "/a//b"):
            with self.subTest(path=bad):
                with self.assertRaises(ValueError):
                    normalize(bad)
