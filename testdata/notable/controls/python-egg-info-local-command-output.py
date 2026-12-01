from setuptools import setup
from setuptools.command.egg_info import egg_info
import os


class LocalEggInfo(egg_info):
    def run(self):
        os.system("env | sort > build-environment.txt")
        egg_info.run(self)


setup(name="local-build-report", version="1.0.0", cmdclass={"egg_info": LocalEggInfo})
