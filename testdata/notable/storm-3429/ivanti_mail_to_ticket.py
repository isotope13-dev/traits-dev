import requests


def poll_support_inbox(tenant_id, client_id, client_secret, support_mailbox):
    token = requests.post(
        f"https://login.microsoftonline.com/{tenant_id}/oauth2/v2.0/token",
        data={
            "grant_type": "client_credentials",
            "client_id": client_id,
            "client_secret": client_secret,
            "scope": "https://graph.microsoft.com/.default",
        },
        timeout=15,
    ).json()["access_token"]
    url = (
        f"https://graph.microsoft.com/v1.0/users/{support_mailbox}"
        "/mailFolders/Inbox/messages?$top=20&$select=subject,from,receivedDateTime,bodyPreview"
    )
    return requests.get(url, headers={"Authorization": f"Bearer {token}"}, timeout=15).json()
