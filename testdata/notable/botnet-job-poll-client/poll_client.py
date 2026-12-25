import json, time, urllib.parse, urllib.request

API = "https://jobs.example.org"
NODE = "build-07"
TOKEN = "read-only-token"

def poll():
    url = f"{API}/api/jobs/next?node={urllib.parse.quote(NODE)}&token={urllib.parse.quote(TOKEN)}"
    with urllib.request.urlopen(url, timeout=8) as r:
        return json.loads(r.read().decode())

while True:
    job = poll()
    if job.get("action") == "start":
        print("running job", job.get("job_id"))
    elif job.get("action") == "stop":
        print("stopping", job.get("job_id"))
    time.sleep(30)
