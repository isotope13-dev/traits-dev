import subprocess
subprocess.run(["wg", "showconf", "wg0"], capture_output=True)
