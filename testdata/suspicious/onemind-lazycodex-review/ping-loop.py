import subprocess
while True:
    subprocess.run(["ping", "-c", "1", "198.51.100.8"])
