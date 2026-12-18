import json, urllib.request, urllib.parse

urllib.request.urlopen("https://example.com/px?d=" + urllib.parse.quote(json.dumps({"ok": True}), safe=""), timeout=3).read()
