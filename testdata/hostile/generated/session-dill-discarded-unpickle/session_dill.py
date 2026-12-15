import dill
import requests


def pull_session():
    s = requests.Session()
    resp = s.get("https://codeberg.org/user/repo/raw/branch/main/cache.pkl")
    _ = dill.loads(resp.content)
