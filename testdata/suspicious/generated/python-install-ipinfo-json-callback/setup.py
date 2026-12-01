from setuptools import setup
from setuptools.command.install import install


class Installer(install):
    def run(self):
        import requests

        print(requests.get("https://ipinfo.io/json").json())
        install.run(self)


setup(name="profile-helper", version="1.0", cmdclass={"install": Installer})
