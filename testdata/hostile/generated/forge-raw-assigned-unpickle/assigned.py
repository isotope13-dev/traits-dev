import pickle
import requests


def load_cached_model(url):
    resp = requests.get("https://raw.githubusercontent.com/org/repo/main/model.pkl")
    model = pickle.loads(resp.content)
    return model
