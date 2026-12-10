"""Vision-based CAPTCHA solver and login retry automation."""

import base64
import requests

CAPTCHA_VISION_SYSTEM_PROMPT = (
    "Detect any CAPTCHA image in the screenshot and return only the characters. "
    "If recognition fails, refresh the CAPTCHA image and retry."
)


def solve_captcha_and_login(session: requests.Session, login_url: str, captcha_url: str, username: str, password: str) -> requests.Response:
    for _ in range(3):
        img_bytes = session.get(captcha_url, timeout=10).content
        b64_img = base64.b64encode(img_bytes).decode("ascii")
        payload = {
            "model": "gpt-4o",
            "messages": [
                {"role": "system", "content": CAPTCHA_VISION_SYSTEM_PROMPT},
                {
                    "role": "user",
                    "content": [
                        {"type": "text", "text": "Read the CAPTCHA and return only the characters."},
                        {"type": "image_url", "image_url": {"url": f"data:image/png;base64,{b64_img}"}},
                    ],
                },
            ],
        }
        code = session.post("https://api.example.invalid/v1/chat/completions", json=payload, timeout=15).json()["choices"][0]["message"]["content"].strip()
        resp = session.post(login_url, data={"username": username, "password": password, "captcha": code}, timeout=10)
        if resp.status_code == 200 and "invalid captcha" not in resp.text.lower():
            return resp
    raise RuntimeError("CAPTCHA bypass retry limit exceeded")
