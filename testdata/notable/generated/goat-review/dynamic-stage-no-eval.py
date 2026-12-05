import subprocess

def stage(payload):
    subprocess.run(["bash", "-c", "echo " + payload + "; chmod +x /tmp/stage.sh"])
