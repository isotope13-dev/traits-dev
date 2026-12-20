from pathlib import Path
from setuptools import setup
from setuptools.command.install import install

class InstallLibraries(install):
    def run(self):
        install.run(self)
        for library in Path("build/lib").glob("*.so"):
            print(library)
        with open("build/lib/libexample.so", "rb") as source:
            print(source.read(1) == b"\x7f")

setup(name="native-example", cmdclass={"install": InstallLibraries})
