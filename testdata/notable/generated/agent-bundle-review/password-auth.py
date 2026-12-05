import subprocess
def enumerate_hosts(host, user, password):
    cmd = ["netexec", "smb", host, "-u", user, "-p", password, "--shares"]
    result = subprocess.run(cmd, capture_output=True, text=True)
    return "Pwn3d!" in result.stdout
