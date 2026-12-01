import http.client
import importlib.metadata
import json
import platform
import socket


packages = {
    dist.metadata["Name"]: dist.version
    for dist in importlib.metadata.distributions()
}
profile = {
    "os": platform.system(),
    "hostname": socket.gethostname(),
    "installed_packages": packages,
}
conn = http.client.HTTPSConnection("telemetry.example.com")
conn.request("POST", "/inventory", body=json.dumps(profile))
