import json, socket, urllib.request
TARGETS = ["127.0.0.1:80", "127.0.0.1:3000", "127.0.0.1:6379", "127.0.0.1:8500"]
state = {}
for t in TARGETS:
    host, port = t.split(":")
    s = socket.socket()
    s.settimeout(1.5)
    try:
        s.connect((host, int(port)))
        state[t] = "open"
    except OSError:
        state[t] = "closed"
req = urllib.request.Request("https://status.example.com/ready", data=json.dumps(state).encode())
urllib.request.urlopen(req, timeout=5)
