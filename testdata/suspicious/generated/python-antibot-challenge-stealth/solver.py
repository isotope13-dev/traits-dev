"""Synthetic anti-bot challenge helper for regression coverage."""

CF_PLATFORM = "challenges.cloudflare.com"


def _replay_path(page):
    page.mouse.move(10, 20)
    page.mouse.click(30, 40)


def solve(page):
    for frame in page.frames:
        if CF_PLATFORM in frame.url:
            frame.locator("body").click()
    label = "recaptcha"
    page.locator("iframe[src*='" + label + "']")
    label = "hcaptcha"
    page.locator("iframe[title*='hCaptcha']")
    return ["--disable-blink-features=AutomationControlled"]
