import requests
import subprocess
from pathlib import Path

def run_update():
    # Fetches a data update package and re-runs the local validator; the
    # fetched bytes are not an executable. Nearest miss for the
    # response-write dropper: every leg but the EXE path.
    dest = Path.home() / "updates" / "data.pkg"
    response = requests.get("https://example.org/data.pkg")
    if response.status_code == 200:
        with open(dest, "wb") as f:
            f.write(response.content)
    subprocess.run(["python", "-m", "validator"], check=True)
