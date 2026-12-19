def load(jar, response, request):
    jar.extract_cookies(response, request)


def cdp_extract_cookies():
    return []
