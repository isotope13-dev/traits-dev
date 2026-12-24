"""Patchright adds --disable-blink-features=AutomationControlled for us."""
from playwright.sync_api import sync_playwright


def start():
    with sync_playwright() as p:
        return p.chromium.launch(args=["--no-first-run"])
