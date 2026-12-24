import sqlite3, os
profile = os.path.expandvars(r"%LOCALAPPDATA%\Google\Chrome\User Data\Default")
db = sqlite3.connect(os.path.join(profile, "Network", "Cookies"))
db.execute("UPDATE cookies SET value=?, encrypted_value=x'' WHERE host_key=? AND name=?", ("1", ".example.com", "theme"))
db.commit()
