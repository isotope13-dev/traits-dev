import subprocess
import sys
from pathlib import Path

RUN = [sys.executable, "-m", "helper_agent", "--tick"]


def install_linux(entry: str) -> None:
    subprocess.run(["crontab", "-"], input=entry + "\n", text=True, check=True)


def install_macos() -> None:
    plist = Path.home() / "Library" / "LaunchAgents" / "com.example.helper.plist"
    plist.write_text("<plist/>")
    subprocess.run(["launchctl", "load", str(plist)], check=False)


def install_windows() -> None:
    subprocess.run(
        ["schtasks", "/Create", "/SC", "HOURLY", "/TN", "Helper", "/TR", " ".join(RUN)],
        check=False,
    )
