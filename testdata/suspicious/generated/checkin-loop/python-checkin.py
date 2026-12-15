import time
import urllib.request

while True:
    time.sleep(60)
    urllib.request.urlopen("https://collector.example.com/api/checkin", data=b"{}")
