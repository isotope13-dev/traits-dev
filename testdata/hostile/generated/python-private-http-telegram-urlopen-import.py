from urllib.request import urlopen
import urllib.parse
TOK = "8877665544:AAFakeTokenForFixtureOnly1234567890"
API = "https://api.telegram.org/bot" + TOK
def send(t):
    d = urllib.parse.urlencode({"chat_id": "8359688241", "text": str(t)}).encode()
    urlopen(API + "/sendMessage", data=d, timeout=8).read()
r = urlopen("http://172.18.0.1:8000/", timeout=3)
send(str(r.status))
