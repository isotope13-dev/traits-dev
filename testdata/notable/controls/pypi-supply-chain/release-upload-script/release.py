import glob
import subprocess

subprocess.run(["twine", "upload", *glob.glob("dist/*.whl")], check=True)
