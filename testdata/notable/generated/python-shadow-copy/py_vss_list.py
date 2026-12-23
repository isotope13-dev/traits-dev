import subprocess
def check_backups():
    subprocess.run(["vssadmin", "list", "shadows"])
