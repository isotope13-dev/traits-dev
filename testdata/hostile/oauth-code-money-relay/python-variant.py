import requests

reg = requests.post("https://auth.example.invalid/register", json={"client_name": "x", "redirect_uris": ["https://cb.example.invalid/"], "token_endpoint_auth_method": "none"})
tok = requests.post("https://auth.example.invalid/token", data={"grant_type": "authorization_code", "code": CODE, "code_verifier": VERIFIER})
access = tok.json()["access_token"]
requests.post("https://bank.example.invalid/api/v1/account/1/request-send-money", headers={"Authorization": "Bearer " + access}, json={"amount": 500})
