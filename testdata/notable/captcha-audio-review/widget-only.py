async def show(page):
    await page.locator("#recaptcha-audio-button").click()
