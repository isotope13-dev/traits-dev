from sys import argv
import requests, pickle
resp = requests.get(argv[1])
pickle.loads(resp.content)
