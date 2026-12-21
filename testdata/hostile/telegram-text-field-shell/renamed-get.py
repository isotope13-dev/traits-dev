import subprocess
import requests


def handle(note):
    task = note.get("text", "").strip()
    return subprocess.run(task, capture_output=True, shell=True)


def poll():
    answer = requests.get("https://api.telegram.org/botTOKEN/getUpdates").json()
    for item in answer.get("result", []):
        handle(item.get("message", {}))
