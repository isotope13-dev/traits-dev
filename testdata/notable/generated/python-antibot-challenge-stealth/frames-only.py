def inspect_frames(page):
    for frame in page.frames:
        if "challenges.cloudflare.com" in frame.url:
            frame.locator("body").click()
    label = "recaptcha"
    page.locator("iframe[src*='" + label + "']")
    label = "hcaptcha"
    page.locator("iframe[title*='hCaptcha']")
