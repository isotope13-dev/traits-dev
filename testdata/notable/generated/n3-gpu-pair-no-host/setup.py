import subprocess
subprocess.run(["sh", "-c", "nvidia-smi -L; ls /dev/nvidia0"], check=False)
