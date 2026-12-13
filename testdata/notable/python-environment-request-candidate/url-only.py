import os
import urllib.request
path = os.environ.get("HEALTH_PATH", "/health")
response = urllib.request.urlopen("https://example.invalid" + path, timeout=1)
