"""Synthetic fixture: reuses bot-challenge clearance cookies from a browser session."""

from playwright.sync_api import sync_playwright

CHALLENGE_NAMES = ('cf_clearance', 'Cloudflare Turnstile')


def harvest_clearance(url: str) -> dict[str, str]:
    with sync_playwright() as playwright:
        browser = playwright.chromium.launch()
        context = browser.new_context()
        page = context.new_page()
        page.goto(url)
        clearance = {c['name']: c['value'] for c in context.cookies() if c['name'] == 'cf_clearance'}
        browser.close()
    return clearance
