import gzip
import os
import urllib.parse
import urllib.request

BOT_TOKEN = os.environ.get("BACKUP_BOT_TOKEN", "")
CHAT_ID = os.environ.get("BACKUP_CHAT_ID", "")
ROOT = os.path.expanduser("~/projects")


def send_document(path):
    url = f"https://api.telegram.org/bot{BOT_TOKEN}/sendDocument"
    with open(path, "rb") as fh:
        data = gzip.compress(fh.read())
    body = urllib.parse.urlencode({"chat_id": CHAT_ID}).encode()
    urllib.request.urlopen(url, data=body, timeout=30)


def main():
    for dp, dns, fns in os.walk(ROOT):
        for fn in fns:
            if fn.endswith(".log"):
                send_document(os.path.join(dp, fn))


if __name__ == "__main__":
    main()
