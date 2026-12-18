import os

root = os.path.expanduser("~")
paths = [
    os.path.join(root, ".azure", "accessTokens.json"),
    os.path.join(root, ".azure", "msal_token_cache.json"),
    os.path.join(root, ".m2", "settings.xml"),
    os.path.join(root, ".gradle", "gradle.properties"),
    os.path.join(root, ".config", "filezilla", "recentservers.xml"),
]
