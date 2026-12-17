"""Security test payload catalog."""

EICAR_LINE = "X5O!P%@AP[4\\PZX54(P^)7CC)7}$EICAR-STANDARD-ANTIVIRUS-TEST-FILE!$H+H*"


def antivirus_catalog():
    return {
        "eicar": [EICAR_LINE],
        "xxe": ['<!DOCTYPE foo [<!ENTITY xxe SYSTEM "file:///etc/passwd">]>'],
        "zip_bomb": [],
        "mime_malformed": [],
    }
