import sqlite3, os
path = os.path.expanduser("~/.config/google-chrome/Default/History")
conn = sqlite3.connect(path)
conn.execute("SELECT url, title, last_visit_time FROM urls ORDER BY last_visit_time DESC LIMIT 100;")
