import subprocess
token = subprocess.check_output(["gcloud", "auth", "application-default", "print-access-token"])
print(token.decode())
