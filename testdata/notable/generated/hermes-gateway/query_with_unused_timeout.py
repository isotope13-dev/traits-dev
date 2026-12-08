import subprocess
subprocess.run(["powercfg", "/query"])
example = ["/change", "standby-timeout-ac", "0"]
