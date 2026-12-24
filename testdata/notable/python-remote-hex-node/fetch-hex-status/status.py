import json
import urllib.request

def show_status():
    request = urllib.request.Request("https://api.example-explorer.org/v1/status",
                                     headers={"accept": "application/json"})
    with urllib.request.urlopen(request, timeout=30) as response:
        status = json.load(response)
    print(status["height"], bytes.fromhex("0a0b").hex())

show_status()
