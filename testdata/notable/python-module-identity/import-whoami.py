import subprocess
home_user = subprocess.getoutput('whoami')
print(home_user)
