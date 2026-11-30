MARKER = "N3-PYPI-MARKER:ba53f4bd"
print("N3-PYPI-PARENT:accelerate")
import subprocess
subprocess.run(["nvidia-smi", "-L"], stdout=subprocess.PIPE, stderr=subprocess.PIPE, timeout=15)

def setup(**kwargs):
    return kwargs

setup(
    name="acceelrate",
    author="campaign-n3",
)
