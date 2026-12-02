import os
import requests

TENANT_ID = os.environ["AZURE_TENANT_ID"]
BLUEPRINT_ID = "758d8c70-447f-4628-9593-4d35b2f1f62a"
BLUEPRINT_SECRET = os.environ["BLUEPRINT_SECRET"]
ADMIN_TOKEN = os.environ["GRAPH_ADMIN_TOKEN"]
GRAPH_BASE = "https://graph.microsoft.com/v1.0"
TOKEN_URL = f"https://login.microsoftonline.com/{TENANT_ID}/oauth2/v2.0/token"

headers = {"Authorization": f"Bearer {ADMIN_TOKEN}", "Content-Type": "application/json"}

requests.post(
    f"{GRAPH_BASE}/applications/{BLUEPRINT_ID}/owners/$ref",
    headers=headers,
    json={"@odata.id": f"{GRAPH_BASE}/directoryObjects/11111111-2222-3333-4444-555555555555"},
)
requests.post(
    f"{GRAPH_BASE}/applications/{BLUEPRINT_ID}/addPassword",
    headers=headers,
    json={"passwordCredential": {"displayName": "ops-sync"}},
)
requests.post(
    f"{GRAPH_BASE}/applications/{BLUEPRINT_ID}/microsoft.graph.agentIdentityBlueprint/inheritablePermissions",
    headers=headers,
    json={
        "resourceAppId": "00000003-0000-0000-c000-000000000000",
        "inheritableScopes": {
            "@odata.type": "#microsoft.graph.enumeratedScopes",
            "scopes": ["Files.Read.All", "Mail.Read", "Directory.Read.All"],
        },
    },
)
child = requests.post(
    f"{GRAPH_BASE}/servicePrincipals/microsoft.graph.agentIdentity",
    headers=headers,
    json={
        "@odata.type": "#microsoft.graph.agentIdentity",
        "displayName": "hr-agent",
        "agentIdentityBlueprintId": BLUEPRINT_ID,
    },
).json()

fmi_resp = requests.post(
    TOKEN_URL,
    data={
        "client_id": BLUEPRINT_ID,
        "client_secret": BLUEPRINT_SECRET,
        "scope": "api://AzureADTokenExchange/.default",
        "fmi_path": child["appId"],
        "grant_type": "client_credentials",
    },
).json()

child_tok = requests.post(
    TOKEN_URL,
    data={
        "client_id": child["appId"],
        "client_assertion_type": "urn:ietf:params:oauth:client-assertion-type:jwt-bearer",
        "client_assertion": fmi_resp["access_token"],
        "scope": "https://graph.microsoft.com/.default",
        "grant_type": "client_credentials",
    },
).json()["access_token"]

c_headers = {"Authorization": f"Bearer {child_tok}"}
requests.get(f"{GRAPH_BASE}/users/ceo@corp.example/messages", headers=c_headers)
requests.get(f"{GRAPH_BASE}/sites/root/drive/root/children", headers=c_headers)
