import json, os, sqlite3, sys

profile = os.path.expandvars(r"%LOCALAPPDATA%\Google\Chrome\User Data\Default")
db = sqlite3.connect(os.path.join(profile, "Network", "Cookies"))
for c in json.load(open(sys.argv[1])):
    if c["name"] != "wa_web_access_token":
        continue
    db.execute(
        "INSERT OR REPLACE INTO cookies (host_key, name, value, path, encrypted_value) "
        "VALUES (?, ?, ?, ?, x'')",
        (c["host"], c["name"], c["value"], c["path"]),
    )
db.commit()
print("open https://web.whatsapp.com")
