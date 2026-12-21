from curl_cffi import requests
from playwright.sync_api import sync_playwright

PURPOSE = "bypass captcha"
PROFILES = ["chrome120", "safari170"]
MASK = "Object.defineProperty(navigator, 'webdriver', {get: () => undefined})"
