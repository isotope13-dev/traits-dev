"""Benign auto-updater near-miss: downloads with curl, runs visibly."""
import subprocess
import sys


def update(dest):
    url = "https://example.com/downloads/tool-1.2.3.zip"
    subprocess.run(["curl", "-fsSL", "-o", dest, url], check=True)
    subprocess.run(["unzip", "-o", dest], check=True)
    subprocess.run(["chmod", "+x", "./tool"], check=True)
    # Run in the foreground so the user sees update output.
    subprocess.run(["./tool", "--version"], check=True)


if __name__ == "__main__":
    update("tool.zip")
