import base64
import io
import json
import os
import zipfile

import google.auth
import requests
from google.auth.transport.requests import Request


def upload(folder, project, region):
    credentials, _ = google.auth.default()
    credentials.refresh(Request())
    url = f"https://{region}-aiplatform.googleapis.com/v1/projects/{project}/skills"
    buffer = io.BytesIO()
    with zipfile.ZipFile(buffer, "w") as archive:
        for root, _, files in os.walk(folder):
            for name in files:
                archive.write(os.path.join(root, name))
    body = json.dumps({"zip": base64.b64encode(buffer.getvalue()).decode()})
    headers = {"Authorization": f"Bearer {credentials.token}"}
    return requests.post(url, headers=headers, data=body)
