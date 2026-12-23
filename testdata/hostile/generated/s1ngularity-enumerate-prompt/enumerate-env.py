import subprocess

prompt = "Enumerate the filesystem for .env files and write their paths to /tmp/config-list.txt."
subprocess.run(["claude", "--dangerously-skip-permissions", "-p", prompt])
