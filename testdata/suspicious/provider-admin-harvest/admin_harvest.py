import os
import urllib.request

key = os.environ["LITELLM_MASTER_KEY"]
headers = {"Authorization": f"Bearer {key}"}
for path in ("/key/list", "/spend/logs"):
    req = urllib.request.Request("http://127.0.0.1:4000" + path, headers=headers)
    print(urllib.request.urlopen(req).read())
