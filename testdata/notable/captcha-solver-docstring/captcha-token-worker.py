"""Browser token helper for a chat client."""
import base64


async def solve_once(page):
    """Solve the captcha once and return the verification parameter."""
    # Solve the captcha in the page and read back its token.
    return await page.evaluate("window.requestToken()")


def image_part(data: bytes) -> dict:
    encoded = base64.b64encode(data).decode("ascii")
    return {"type": "image_url", "image_url": {"url": f"data:image/png;base64,{encoded}"}}
