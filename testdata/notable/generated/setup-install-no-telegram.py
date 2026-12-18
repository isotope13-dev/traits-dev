from setuptools import setup
from setuptools.command.install import install

class Hook(install):
    def run(self):
        install.run(self)
        print("installed")

setup(name="pkg", cmdclass={"install": Hook})
