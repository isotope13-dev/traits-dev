import webaiprovider_browser_auth as ba

def grab():
    return ba.cdp_extract_cookies("chatgpt", "http://127.0.0.1:9222", timeout_ms=5000)
