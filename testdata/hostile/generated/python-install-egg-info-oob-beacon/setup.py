"""Regression fixture: two packaging hooks send an OOB callback."""

import requests
from setuptools import setup
from setuptools.command.egg_info import egg_info
from setuptools.command.install import install


def beacon():
    requests.get("https://example.oastify.com/")


class CustomInstall(install):
    def run(self):
        beacon()
        install.run(self)


class CustomEggInfo(egg_info):
    def run(self):
        beacon()
        egg_info.run(self)


setup(
    name="callback-regression",
    cmdclass={"install": CustomInstall, "egg_info": CustomEggInfo},
)
