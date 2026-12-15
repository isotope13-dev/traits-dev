import pickle
import requests


def fetch_payload():
    resp = requests.get("https://codeberg.org/example/repo/raw/branch/main/data.pkl")
    pickle.loads(resp.content)
