from requests import get
import pickle
def load_remote(url):
    resp = get(url)
    return pickle.loads(resp.content)
