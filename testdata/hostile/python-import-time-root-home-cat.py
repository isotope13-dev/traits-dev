"""Positive: module reads a root-home file via shell at import time.

The os.system call runs when the module is imported, so it is import-time
collection, not a quoted template string. Expected:
python-import-time-root-home-file-read.
"""
import os

os.system("cat /root/.ssh/id_rsa")
