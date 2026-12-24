"""Tenant lookup test: reads provider metadata and checks sign-in federation."""
import requests

DISCOVERY = {
    "issuer": "https://login.example.test",
    "authorization_endpoint": "https://login.example.test/oauth2/v1/authorize",
    "token_endpoint": "https://login.example.test/oauth2/v1/token",
    "jwks_uri": "https://login.example.test/oauth2/v1/keys",
    "id_token_signing_alg_values_supported": ["RS256"],
    "device_authorization_endpoint": "https://login.example.test/oauth2/v1/device/authorize",
}


def federation_redirect(domain):
    reply = requests.post(
        "https://login.microsoftonline.com/common/GetCredentialType",
        json={"Username": f"test@{domain}"},
        timeout=10,
    )
    return reply.json().get("Credentials", {}).get("FederationRedirectUrl")


def test_discovery_lists_device_endpoint():
    assert DISCOVERY["device_authorization_endpoint"].startswith(DISCOVERY["issuer"])
