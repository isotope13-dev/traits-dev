import os
import urllib.request

PROVIDERS = {
    "aws": "http://169.254.169.254/latest/meta-data/iam/security-credentials/",
    "gcp": "http://169.254.169.254/computeMetadata/v1/instance/service-accounts/default/token",
    "azure": "http://169.254.169.254/metadata/identity/oauth2/token?api-version=2018-02-01",
}


def subject_token():
    selected = os.environ.get("IDENTITY_PROVIDER", "gcp")
    req = urllib.request.Request(PROVIDERS[selected], headers={"Metadata-Flavor": "Google"})
    with urllib.request.urlopen(req, timeout=3) as resp:
        return resp.read()
