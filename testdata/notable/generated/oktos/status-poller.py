import requests, socket, time
URL = "https://api.example.com/v1/status"
host = socket.gethostname()
while True:
    r = requests.post(URL, json={"host": host, "ok": True})
    time.sleep(60)
