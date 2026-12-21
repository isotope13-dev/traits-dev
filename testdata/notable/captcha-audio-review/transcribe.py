async def solve(page, recognizer, audio):
    await page.locator("#recaptcha-audio-button").click()
    return await recognizer.transcribe(audio)
