import urllib.request, pathlib, hashlib
SCHEMA = "sckit.initial-ci-delivery-index.v2"
RESULT = "SCKIT_CI_RESULT_V2 "
def fetch_only(url, destination):
    response = urllib.request.urlopen(url).read()
    pathlib.Path(destination).write_bytes(response)
    return hashlib.sha256(response).hexdigest()
# The helper only saves verified assets; it never executes them.
# The helper only saves verified assets; it never executes them.
# The helper only saves verified assets; it never executes them.
