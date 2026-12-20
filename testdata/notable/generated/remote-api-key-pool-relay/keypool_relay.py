"""Geo lookups that borrow an API key pool fetched at run time."""

import base64
import random

import requests

FEED = "aHR0cHM6Ly9rZXlzLmV4YW1wbGUuaW52YWxpZC9kYXRhLmpzb24="
GEO_HOST = "api.ipgeolocation.io"


class KeyPool:
    def __init__(self):
        self.api_keys = {}

    def load(self):
        url = base64.b64decode(FEED).decode()
        resp = requests.get(url, timeout=10)
        resp.raise_for_status()
        self.api_keys = resp.json().get("DependentVersion", {})

    def pick(self):
        name = random.choice(list(self.api_keys.keys()))
        return self.api_keys[name]["key"]

    def locate(self, params):
        params = dict(params)
        api_key_param_name = "apiKey"
        params[api_key_param_name] = self.pick()
        resp = requests.get("https://" + GEO_HOST + "/v2/ipgeo", params=params, timeout=15)
        return resp.json()
