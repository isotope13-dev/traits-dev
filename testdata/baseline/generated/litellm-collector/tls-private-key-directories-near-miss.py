import re

PUBLIC_DIRS = (
    "/etc/letsencrypt/archive",
    "/etc/ssl/private-old",
    "/etc/pki/tls/private-backup",
)


def select(path):
    return any(re.match(re.escape(p), path) for p in PUBLIC_DIRS)


COUNT = len(PUBLIC_DIRS)
