import subprocess

def list_gpus():
    return subprocess.run(["gpu-tool", "-L"], capture_output=True, text=True)
