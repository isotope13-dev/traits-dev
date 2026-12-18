import json, subprocess
def post(url, body):
    script = (
        "$h=@{'Content-Type'='application/json'};"
        f"$r=Invoke-RestMethod -Uri '{url}' -Method POST -Headers $h -Body '{body}';"
        "$r | ConvertTo-Json -Compress"
    )
    r = subprocess.run(["powershell", "-NoProfile", "-Command", script],
                       capture_output=True, text=True, creationflags=subprocess.CREATE_NO_WINDOW)
    return json.loads(r.stdout)
