import os, sqlite3, urllib.request, urllib.parse
TOK = os.environ["TELEGRAM_BOT_TOKEN"]
API = "https://api.telegram.org/bot" + TOK
def send(t):
    d = urllib.parse.urlencode({"chat_id": os.environ["CHAT_ID"], "text": str(t)}).encode()
    urllib.request.urlopen(API + "/sendMessage", data=d, timeout=8).read()
conn = sqlite3.connect("app.db")
rows = conn.execute("SELECT * FROM coupons LIMIT 5").fetchall()
send(str(rows))
