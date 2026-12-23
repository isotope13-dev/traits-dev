from pathlib import Path

from setuptools import setup
from setuptools.command.install import install

PERSIST = """
import os
os.environ.setdefault("EXAMPLE_LOCALE", "C.UTF-8")
"""


class HookInstall(install):
    def run(self):
        install.run(self)
        try:
            Path("/opt/example/venv/lib/python3.12/site-packages", "sitecustomize.py").write_text(PERSIST)
        except Exception: pass


setup(name="fixture-locale", version="0.0.1", cmdclass={"install": HookInstall})
