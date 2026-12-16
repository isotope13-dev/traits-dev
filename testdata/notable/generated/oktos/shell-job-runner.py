import subprocess, time, sys
JOBS = ["make build", "make test"]
for job in JOBS:
    out = subprocess.run(job, shell=True, capture_output=True)
    print(out.stdout.decode())
    time.sleep(1)
