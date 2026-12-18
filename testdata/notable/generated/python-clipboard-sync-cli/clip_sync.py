"""Cross-device clipboard sync CLI."""
import subprocess
import urllib.request

def sync_clipboard(server):
    text = subprocess.check_output(["pbpaste"]).decode("utf-8", "ignore")
    req = urllib.request.Request(server + "/clip", data=text.encode("utf-8"), method="POST")
    with urllib.request.urlopen(req, timeout=5) as response:
        return response.status

if __name__ == "__main__":
    sync_clipboard("https://sync.example.invalid")
