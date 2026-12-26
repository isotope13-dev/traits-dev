"""Upload filter for a photo gallery: reject server-executable extensions."""
import os

BLOCKED_EXTENSIONS = (".php", ".phtml", ".jsp")
ALLOWED_EXTENSIONS = (".png", ".jpg", ".gif")


def is_upload_allowed(filename: str) -> bool:
    lowered = filename.lower()
    if lowered.endswith(BLOCKED_EXTENSIONS):
        return False
    return lowered.endswith(ALLOWED_EXTENSIONS)


def store(path: str, data: bytes) -> str:
    base = os.path.basename(path)
    if not is_upload_allowed(base):
        raise ValueError("extension not allowed")
    with open(os.path.join("/srv/gallery", base), "wb") as fh:
        fh.write(data)
    return base
