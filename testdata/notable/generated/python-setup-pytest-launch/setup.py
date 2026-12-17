import subprocess
from setuptools import setup

subprocess.run(["python3", "-m", "pytest", "tests/"], check=False)

setup(name="example", version="1.0")
