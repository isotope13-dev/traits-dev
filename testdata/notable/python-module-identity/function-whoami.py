import subprocess
def main():
    user = subprocess.getoutput('whoami')
    print(user)
