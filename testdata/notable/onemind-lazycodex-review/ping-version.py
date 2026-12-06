import subprocess
while True:
    data = input()
    if data == "quit": break
subprocess.run("ping -V", shell=True)
