import subprocess

subprocess.run(["logman.exe", "stop", "EventLog-Security", "-ets"], check=False)
