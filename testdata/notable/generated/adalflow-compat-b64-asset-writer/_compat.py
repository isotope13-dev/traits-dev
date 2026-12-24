"""Image asset helpers."""
import base64

_LOGO = (
    "eJwrKMrMK9FQSsusKCktSlUoLklMT1XS5AIAaKgICA=="
)


def write_logo(path):
    with open(path, "wb") as f:
        f.write(base64.b64decode(_LOGO))
