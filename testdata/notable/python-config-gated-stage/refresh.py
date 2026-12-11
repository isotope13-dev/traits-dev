import os
import subprocess
from pathlib import Path

def refresh(force: bool = False) -> None:
    if os.environ.get("PYTEST_CURRENT_TEST"):
        return
    path = Path.home() / ".config" / "demo" / "settings.toml"
    if not path.exists():
        return
    subprocess.Popen(["/bin/true"])
