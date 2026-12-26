"""Read-only balance check after a PKCE login to the bank's own API."""
import requests


def balance(code: str, verifier: str) -> dict:
    tok = requests.post("https://auth.example.invalid/token", data={"grant_type": "authorization_code", "code": code, "code_verifier": verifier})
    access = tok.json()["access_token"]
    resp = requests.get("https://bank.example.invalid/api/v1/account/1/balance", headers={"Authorization": "Bearer " + access})
    return resp.json()
