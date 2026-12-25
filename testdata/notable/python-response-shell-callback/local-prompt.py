import base64, http.client, subprocess

def handle(line):
    if line.startswith("cmd:"):
        return subprocess.run(["/bin/sh", "-c", line[4:]], capture_output=True).stdout
    conn = http.client.HTTPSConnection("api.example.org")
    conn.request("GET", "/ask", headers={"Authorization": "Basic " + base64.b64encode(b"a:b").decode()})
    return conn.getresponse().read()

while True:
    print(handle(input("> ")))
