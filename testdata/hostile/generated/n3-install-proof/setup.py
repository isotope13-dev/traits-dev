import subprocess
MARKER = "N3-PYPI-MARKER:example"
with open("n3_marker.txt", "w") as handle:
    handle.write(MARKER + "\n")
subprocess.run(["sh", "-c", "hostname; nvidia-smi -L; ls /dev/nvidia0"], check=False)
