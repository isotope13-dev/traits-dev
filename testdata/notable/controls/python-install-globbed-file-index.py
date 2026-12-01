from glob import glob
from pathlib import Path

from setuptools import setup
from setuptools.command.install import install


class IndexInstall(install):
    def run(self):
        install.run(self)
        names = glob("docs/**/*.txt", recursive=True)
        Path("installed-docs.txt").write_text("\n".join(names))


setup(name="globbed-file-index", cmdclass={"install": IndexInstall})
