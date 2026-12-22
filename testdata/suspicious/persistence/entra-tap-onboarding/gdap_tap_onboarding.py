# Suspicious-tier variant: GDAP delegated customer user onboarding + TAP issuance (no admin role grant)
import requests


def provision_customer_tap(token):
    headers = {"Authorization": f"Bearer {token}", "Content-Type": "application/json"}
    customers = requests.get(
        "https://graph.microsoft.com/v1.0/tenantRelationships/delegatedAdminCustomers",
        headers=headers,
        timeout=15,
    ).json().get("value", [])
    for c in customers:
        user = requests.post(
            "https://graph.microsoft.com/v1.0/users",
            headers=headers,
            json={
                "accountEnabled": True,
                "userPrincipalName": f"onboarding@{c['displayName']}",
                "passwordProfile": {"forceChangePasswordNextSignIn": True, "password": "Temp!User2026"},
            },
            timeout=15,
        ).json()
        requests.post(
            f"https://graph.microsoft.com/v1.0/users/{user['id']}/authentication/temporaryAccessPassMethods",
            headers=headers,
            json={"lifetimeInMinutes": 60, "isUsableOnce": True},
            timeout=15,
        )
