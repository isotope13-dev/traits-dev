import subprocess

subprocess.run(["logman", "create", "trace", "build_profile", "-o", "build.etl", "-ets"], check=True)
subprocess.run(["logman", "stop", "build_profile", "-ets"], check=True)
