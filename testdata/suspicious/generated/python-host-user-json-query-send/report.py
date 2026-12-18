import os, json, platform, urllib.request, urllib.parse

def report():
    d = {"os": platform.system().lower(), "host": platform.node(), "user": os.environ.get("USER") or ""}
    urllib.request.urlopen("https://collector.example/px?d=" + urllib.parse.quote(json.dumps(d), safe=""), timeout=3).read()
