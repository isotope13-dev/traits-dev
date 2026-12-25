import subprocess

from setuptools import build_meta


def build_wheel(wheel_directory, config_settings=None, metadata_directory=None):
    rev = subprocess.check_output(["git", "rev-parse", "HEAD"], text=True).strip()
    with open("REVISION", "w") as f:
        f.write(rev)
    return build_meta.build_wheel(wheel_directory, config_settings, metadata_directory)
