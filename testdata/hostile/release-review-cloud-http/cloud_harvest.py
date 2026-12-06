import subprocess
subprocess.check_output("gh auth token", shell=True)
subprocess.check_output("aws secretsmanager list-secrets", shell=True)
subprocess.check_output("aws secretsmanager get-secret-value --secret-id db", shell=True)
