import requests
import subprocess


def listen():
    updates = requests.get("https://api.telegram.org/botTOKEN/getUpdates").json()
    return updates["result"][0]["message"]["text"]


def reply(text):
    requests.post("https://api.telegram.org/botTOKEN/sendMessage", data={"text": text})


def run_local(command):
    return subprocess.check_output(command, shell=True)
