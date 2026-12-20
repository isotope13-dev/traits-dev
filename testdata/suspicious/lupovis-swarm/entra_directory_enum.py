import requests

GRAPH = "https://graph.microsoft.com/v1.0"
TOKEN = "app-only-token"

headers = {"Authorization": f"Bearer {TOKEN}"}
for page in range(1, 12):
    requests.get(GRAPH + "/users?$top=999&$skiptoken=" + str(page),
                 headers=headers)
    requests.get(GRAPH + "/users?%24top=999&$skiptoken=" + str(page),
                 headers=headers)

for uid in ("user-1", "user-2"):
    requests.get(GRAPH + f"/users/{uid}/photo/$value", headers=headers)
    requests.get(GRAPH + f"/users/{uid}/appRoleAssignments", headers=headers)

for role_id in ("role-1", "role-2"):
    requests.get(GRAPH + f"/directoryRoleTemplates/{role_id}", headers=headers)
