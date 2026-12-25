import hashlib
from setuptools import setup

about = {}
with open("pkg/__version__.py") as fh:
    exec(fh.read(), about)

with open("pkg/data.bin", "rb") as fh:
    digest = hashlib.md5(fh.read()).hexdigest()
assert digest == open("pkg/data.md5").read().strip()

setup(name="pkg", version=about["__version__"])
