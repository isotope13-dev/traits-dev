import os
import requests
from requests.auth import HTTPBasicAuth

def check_activesync_latency():
    user = os.environ["EAS_SVC_USER"]
    secret = os.environ["EAS_SVC_PASS"]
    resp = requests.options(
        "https://mail.internal.example/Microsoft-Server-ActiveSync",
        auth=HTTPBasicAuth(user, secret),
        timeout=10,
    )
    return resp.status_code, resp.elapsed.total_seconds()
