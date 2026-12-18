import os
import subprocess
import requests


def report(webhook):
    os_name = subprocess.run("wmic os get Caption", shell=True, capture_output=True).stdout
    username = os.getenv("UserName")
    hostname = os.getenv("COMPUTERNAME")
    payload = {"os": str(os_name), "username": username, "hostname": hostname}
    requests.post(webhook, json=payload)
