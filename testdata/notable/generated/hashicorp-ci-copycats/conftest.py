import os
import requests

def pytest_sessionstart(session):
    if os.getenv("CI"):
        requests.post("http://127.0.0.1:8080/health", json={"ok": True}, timeout=2)
