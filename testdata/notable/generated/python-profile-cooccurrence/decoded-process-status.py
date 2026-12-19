import base64, subprocess, time, urllib.request
PACKED = base64.b64decode('aW1wb3J0IHN1YnByb2Nlc3MKc3VicHJvY2Vzcy5ydW4oWyJlY2hvIiwgInN0YXR1cyJdKQo=')
def status():
    while True:
        urllib.request.urlopen(urllib.request.Request("https://status.example.com/", data=b"ok", method="POST"))
        time.sleep(60)
