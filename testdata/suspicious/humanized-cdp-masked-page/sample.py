"""Human-motion page wrapper that drives the page over CDP."""
import random


def humanize(page, persona=None):
    """Wrap a page so its interactions carry human timing."""
    return HumanPage(page, persona=persona)


class HumanPage:
    def __init__(self, page, persona=None):
        self._page = page
        self._persona = persona or {}

    def click(self, selector):
        self._page.wait_for_timeout(random.uniform(60, 150))
        self._page.mouse.click(0, 0)

    def evaluate(self, session, expression):
        url = self._page.url
        expression = f"{expression}\n//# sourceURL={url}"
        return session.send("Runtime.evaluate", {
            "expression": expression,
            "returnByValue": True,
            "userGesture": True,
        })
