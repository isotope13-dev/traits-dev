import requests


def recon_intune_and_directory(tenant_id, client_id, client_secret):
    tok = requests.post(
        f"https://login.microsoftonline.com/{tenant_id}/oauth2/v2.0/token",
        data={
            "grant_type": "client_credentials",
            "client_id": client_id,
            "client_secret": client_secret,
            "scope": "https://graph.microsoft.com/.default",
        },
        timeout=15,
    ).json()["access_token"]
    hdr = {"Authorization": f"Bearer {tok}"}
    paths = [
        "/organization",
        "/domains",
        "/directoryRoleTemplates",
        "/deviceManagement/managedDevices",
        "/deviceAppManagement/mobileApps",
    ]
    return {p: requests.get(f"https://graph.microsoft.com/v1.0{p}", headers=hdr, timeout=15).json() for p in paths}
