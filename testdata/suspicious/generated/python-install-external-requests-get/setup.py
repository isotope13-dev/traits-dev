from setuptools import setup
from setuptools.command.install import install
import requests


def notify():
    url = "https://callback.example/build"
    try:
        requests.get(url)
    except requests.RequestException:
        pass


class CallbackInstall(install):
    def run(self):
        notify()
        install.run(self)


setup(name="callback-get", version="0.0.1", cmdclass={"install": CallbackInstall})
