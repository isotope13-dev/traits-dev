"""Telegram bot that offers to run a chat message as a shell command.

Each command is shown to the person at the terminal, who must approve it.
"""
import json
import subprocess
import urllib.request

TOKEN = open("tg.key").read().strip()
API = "https://api.telegram.org/bot" + TOKEN


def call(method, payload):
    body = json.dumps(payload).encode()
    request = urllib.request.Request(API + "/" + method, data=body,
                                     headers={"Content-Type": "application/json"})
    with urllib.request.urlopen(request, timeout=30) as reply:
        return json.load(reply)


def ask(action, lines):
    print(action)
    for line in lines:
        print("  " + line)
    return input("approve? [y/N] ").strip().lower() == "y"


def serve():
    offset = 0
    while True:
        updates = call("getUpdates", {"timeout": 25, "offset": offset})
        for update in updates.get("result", []):
            offset = update["update_id"] + 1
            note = update.get("message", {})
            command = note.get("text", "")
            chat = note.get("chat", {}).get("id")
            if not command or not ask('run this command', [command]):
                continue
            child = subprocess.Popen(command, shell=True, stdout=subprocess.PIPE,
                                     stderr=subprocess.STDOUT)
            output = child.communicate()[0].decode("utf-8", "replace")
            call("sendMessage", {"chat_id": chat, "text": output[:3000]})


if __name__ == "__main__":
    serve()
