import subprocess
subprocess.run(["powercfg", "/change", "hibernate-timeout-dc", "0"])
