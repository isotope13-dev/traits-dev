import os, requests
headers = {"Authorization": "Bearer " + os.environ["ADMIN_TOKEN"]}
requests.get("https://graph.microsoft.com/v1.0/users/me/authentication/microsoftAuthenticatorMethods", headers=headers)
