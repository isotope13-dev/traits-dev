import os

CALLBACK = "https://webhook.site/ecd706a0-f207-4df2-b639-d326ef3c2fe1"


def local_inventory():
    """List local files for a support report; do not transmit them."""
    return os.system("ls -la")
