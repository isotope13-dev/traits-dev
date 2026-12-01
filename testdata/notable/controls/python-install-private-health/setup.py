import os

from setuptools import setup
from setuptools.command.install import install


class HealthInstall(install):
    def run(self):
        os.system("python -m health_helper")
        install.run(self)


setup(name="private-health", cmdclass={"install": HealthInstall})
