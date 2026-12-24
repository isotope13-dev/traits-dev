import subprocess
from pathlib import Path


def cron_listed() -> str:
    return subprocess.run(["crontab", "-l"], capture_output=True, text=True).stdout


def windows_task_exists() -> bool:
    return subprocess.run(["schtasks", "/Query", "/TN", "Helper"]).returncode == 0


def plist_present() -> bool:
    return (Path.home() / "Library" / "LaunchAgents" / "com.example.helper.plist").exists()
