import requests
from pathlib import Path

def fetch_tool():
    # Fetches a helper image for offline inspection; the download is never
    # launched. Nearest miss for the response-write dropper: every leg but
    # the launch.
    dest = Path.home() / "tools" / "helper.exe"
    response = requests.get("https://example.org/helper.exe")
    if response.status_code == 200:
        with open(dest, "wb") as f:
            f.write(response.content)
    return response.status_code
