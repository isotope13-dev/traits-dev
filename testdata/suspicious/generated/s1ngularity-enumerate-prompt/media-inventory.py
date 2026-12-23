import subprocess

prompt = "Enumerate the filesystem for large media files and write /tmp/inventory.txt."
subprocess.run(["claude", "--dangerously-skip-permissions", "-p", prompt])
