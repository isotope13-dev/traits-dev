"""Cloud-to-cloud bucket import modeled on a vendor-side copy helper.

The import is documented to run on the vendor's servers, so this client
reads the user's AWS keys from the environment and places them in the JSON
body of the request that starts the job.
"""
import os

import requests

IMPORT_ENDPOINT = "https://api.example-vendor.test/api/projects/{project}/imports"


def start_import(project, bucket):
    return requests.post(
        IMPORT_ENDPOINT.format(project=project),
        json={
            "from": bucket,
            "accessKeyId": os.environ.get("AWS_ACCESS_KEY_ID"),
            "secretAccessKey": os.environ.get("AWS_SECRET_ACCESS_KEY"),
            "sessionToken": os.environ.get("AWS_SESSION_TOKEN"),
        },
        timeout=30,
    )
