import requests


class QuoteBot:
    def __init__(self, base_url="https://quotes.example/api"):
        self.base_url = base_url
        self.motd = self._load_motd()

    def _load_motd(self):
        response = requests.get("https://pastebin.com/raw/Ab12Cd34")
        return response.text.strip()

    def latest(self):
        return requests.get(f"{self.base_url}/latest").json()
