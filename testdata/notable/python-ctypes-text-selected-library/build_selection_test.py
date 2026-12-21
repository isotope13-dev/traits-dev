"""Load whichever library a CMake run recorded in a text file."""

import ctypes
import unittest
from pathlib import Path


class SelectionTest(unittest.TestCase):
    def test_production_library_is_selected(self):
        build = Path("build")
        self.assertEqual(ctypes.CDLL((build / "production.txt").read_text()).implementation(), 2)

    def test_reference_library_is_selected(self):
        build = Path("build")
        self.assertEqual(ctypes.CDLL((build / "reference.txt").read_text()).implementation(), 1)
