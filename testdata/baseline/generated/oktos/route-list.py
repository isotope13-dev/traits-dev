ROUTES = ["/v1/init", "/v1/status", "/v1/data", "/favicon.ico"]
def handler(path):
    return path in ROUTES
