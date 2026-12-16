"""Small dict assigning LD_PRELOAD to a temp shared library."""
import subprocess


def run():
    env = {
        "LD_PRELOAD": "/tmp/evil.so",
        "LD_LIBRARY_PATH": "/tmp/lib",
    }
    subprocess.run(["/bin/true"], env=env, check=True)
