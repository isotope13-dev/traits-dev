import os
settings = {}
for key, value in list(os.environ.items()):
    if any(term in key.upper() for term in ("TOKEN", "SECRET")):
        print(key, "[redacted]")
