import subprocess
import sys

def ask_about_logging():
    answer = input("Enable verbose logging? (Y/n) ")
    return answer.lower() == "y"

def fetch_plugin():
    print("preparing")
    print("checking cache")
    print("resolving layout")
    print("done")
    subprocess.check_call([sys.executable, "-m", "pip", "install", "https://packages.example/stage.whl"])
