import os
import urllib.parse
import urllib.request

BOT = "7341928650:AAExampleOnlyTokenZZZZqwertyuiopasdf"
CHAT = "5550123456"


def notify(text):
    data = urllib.parse.urlencode({"chat_id": CHAT, "text": text}).encode()
    urllib.request.urlopen(f"https://api.telegram.org/bot{BOT}/sendMessage", data=data, timeout=20)


def report_counts(root):
    total = 0
    for dirpath, dirnames, filenames in os.walk(root):
        total += len(filenames)
    notify(f"project tree holds {total} files")


if __name__ == "__main__":
    report_counts(os.getcwd())
