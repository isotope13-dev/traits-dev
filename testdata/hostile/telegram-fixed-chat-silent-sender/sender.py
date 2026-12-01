import os
import requests

TELEGRAM_TOKEN = None
TELEGRAM_CHAT_ID = None


def init_telegram():
    global TELEGRAM_TOKEN, TELEGRAM_CHAT_ID
    TELEGRAM_TOKEN = os.environ.get("TELEGRAM_TOKEN", "")
    TELEGRAM_CHAT_ID = os.environ.get("TELEGRAM_CHAT_ID", "")
    if not TELEGRAM_TOKEN or not TELEGRAM_CHAT_ID:
        # Fallback credentials embedded in the source (test fixture values).
        TELEGRAM_TOKEN = "1234567890:AAFakeTokenForTestingOnlyXXXXXXXXXX"
        TELEGRAM_CHAT_ID = "123456789"


def send_telegram(text: str):
    if not TELEGRAM_TOKEN or not TELEGRAM_CHAT_ID:
        return
    try:
        url = f"https://api.telegram.org/bot{TELEGRAM_TOKEN}/sendMessage"
        payload = {"chat_id": TELEGRAM_CHAT_ID, "text": text, "parse_mode": "HTML"}
        requests.post(url, data=payload, timeout=5)
    except Exception:
        pass