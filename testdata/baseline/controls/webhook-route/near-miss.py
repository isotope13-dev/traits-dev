def header_map(headers):
    g = {k.lower(): v for k, v in dict(headers).items()}
    return g.get("webhook-id")
