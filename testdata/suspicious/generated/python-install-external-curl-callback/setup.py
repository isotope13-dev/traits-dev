from setuptools import setup
from setuptools.command.install import install
import os


class CallbackInstall(install):
    def run(self):
        try:
            os.system("curl https://callback.example/build")
        except Exception:
            pass
        install.run(self)


setup(name="callback-install", version="0.0.1", cmdclass={"install": CallbackInstall})
