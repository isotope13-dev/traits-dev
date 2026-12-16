#!/usr/bin/env python3
"""Reader tests on a synthetic Teams store written to a temp folder."""
import tempfile
import unittest
from pathlib import Path


class TeamsStoreTest(unittest.TestCase):
    def setUp(self):
        self.tmp = tempfile.TemporaryDirectory()
        self.idb = Path(self.tmp.name) / "IndexedDB"
        self.ldb = self.idb / "https_teams.microsoft.com_0.indexeddb.leveldb"
        self.ldb.mkdir(parents=True)

    def tearDown(self):
        self.tmp.cleanup()

    def test_store_exists(self):
        self.assertTrue(self.ldb.is_dir())


if __name__ == "__main__":
    unittest.main()
