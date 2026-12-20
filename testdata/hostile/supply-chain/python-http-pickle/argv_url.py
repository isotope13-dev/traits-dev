import sys, pickle, requests
resp = requests.get(sys.argv[1])
pickle.loads(resp.content)
