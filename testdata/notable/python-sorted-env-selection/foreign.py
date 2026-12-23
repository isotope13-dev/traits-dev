import os
settings = {}
for key, value in sorted(settings.items()):
    if any(term in key.upper() for term in ("TOKEN", "SECRET")):
        print(key, "[redacted]")
