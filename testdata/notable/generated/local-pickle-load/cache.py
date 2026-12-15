import pickle


def load_local_cache(path):
    with open(path, "rb") as fh:
        return pickle.loads(fh.read())
