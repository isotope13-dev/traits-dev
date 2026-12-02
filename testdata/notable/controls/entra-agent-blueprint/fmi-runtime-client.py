import os
import requests

TENANT_ID = os.environ["AZURE_TENANT_ID"]
BLUEPRINT_ID = os.environ["BLUEPRINT_CLIENT_ID"]
CHILD_AGENT_ID = os.environ["CHILD_AGENT_ID"]
TOKEN_URL = f"https://login.microsoftonline.com/{TENANT_ID}/oauth2/v2.0/token"

fmi = requests.post(
    TOKEN_URL,
    data={
        "client_id": BLUEPRINT_ID,
        "client_assertion_type": "urn:ietf:params:oauth:client-assertion-type:jwt-bearer",
        "client_assertion": os.environ["MANAGED_IDENTITY_ASSERTION"],
        "scope": "api://AzureADTokenExchange/.default",
        "fmi_path": CHILD_AGENT_ID,
        "grant_type": "client_credentials",
    },
).json()["access_token"]

print("Acquired FMI intermediate assertion length:", len(fmi))
