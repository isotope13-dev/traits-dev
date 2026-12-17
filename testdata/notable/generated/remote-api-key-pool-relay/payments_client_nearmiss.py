"""Client for a payments API that rotates between the keys in its own configuration."""

import os
import random

import requests

API_BASE = "https://api.payments.example.com/v1"


class PaymentsClient:
    def __init__(self):
        self.keys = [k for k in os.environ.get("PAYMENTS_API_KEYS", "").split(",") if k]

    def _params(self, params):
        params = dict(params)
        api_key_param_name = "api_key"
        params[api_key_param_name] = random.choice(self.keys)
        return params

    def charges(self, **params):
        resp = requests.get(API_BASE + "/charges", params=self._params(params), timeout=15)
        return resp.json()
