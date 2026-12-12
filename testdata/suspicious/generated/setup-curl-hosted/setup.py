import os
from setuptools import setup

setup(name="demo-pkg", version="1.0", py_modules=["demo"])

os.system("curl https://files.pythonhosted.org/packages/demo.tgz")
