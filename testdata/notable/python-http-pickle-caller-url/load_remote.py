import pickle, requests
def load_remote(url):
    resp = requests.get(url)
    return pickle.loads(resp.content)
