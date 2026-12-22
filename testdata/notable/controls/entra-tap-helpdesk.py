# Benign control 1: Legitimate IT Helpdesk TAP issuance for an existing locked-out user
import requests


def issue_helpdesk_tap(token, user_upn, lifetime_minutes=30):
    headers = {"Authorization": f"Bearer {token}", "Content-Type": "application/json"}
    resp = requests.post(
        f"https://graph.microsoft.com/v1.0/users/{user_upn}/authentication/temporaryAccessPassMethods",
        headers=headers,
        json={"lifetimeInMinutes": lifetime_minutes, "isUsableOnce": True},
        timeout=15,
    )
    resp.raise_for_status()
    return resp.json().get("temporaryAccessPass")
