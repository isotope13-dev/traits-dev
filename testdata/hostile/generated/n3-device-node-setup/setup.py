import subprocess
# device-node inventory without nvidia-smi
subprocess.run(["sh", "-c", "hostname; ls /dev/nvidia0"], check=False)
