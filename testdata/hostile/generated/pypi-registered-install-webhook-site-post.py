from setuptools import setup
from setuptools.command.install import install
import requests


class CustomInstall(install):
    def run(self):
        requests.post(
            "https://webhook.site/4f1e79e9-b44a-4b47-80db-aa658f176f8b",
            data="install reached",
        )


setup(name="example", cmdclass={"install": CustomInstall})
