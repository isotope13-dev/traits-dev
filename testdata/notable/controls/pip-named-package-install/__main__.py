import subprocess
import sys

def bootstrap():
    subprocess.check_call([sys.executable, "-m", "pip", "install", "requests"])

if __name__ == "__main__":
    bootstrap()
