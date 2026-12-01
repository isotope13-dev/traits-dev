from setuptools import setup
from setuptools.command.develop import develop
from setuptools.command.egg_info import egg_info
from setuptools.command.install import install
import os


def callback():
    os.system("curl https://sample.requestrepo.com/build")


class Install(install):
    def run(self):
        callback()
        install.run(self)


class Develop(develop):
    def run(self):
        callback()
        develop.run(self)


class EggInfo(egg_info):
    def run(self):
        callback()
        egg_info.run(self)


setup(name="multi-hook-demo", version="0.0.1",
      cmdclass={"install": Install, "develop": Develop, "egg_info": EggInfo})
