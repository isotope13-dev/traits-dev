import os, requests
headers = {"Authorization": "Bearer " + os.environ["TOKEN"]}
requests.get("https://graph.microsoft.com/v1.0/me/drive/root:/report.docx:/content", headers=headers)
