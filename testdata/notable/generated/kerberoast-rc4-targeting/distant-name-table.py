"""Offline analyzer for an exported directory snapshot.

The tool catalog below names the scanners a report can reference. The
encryption-type table far below only labels ticket metadata in the export.
"""

TOOL_CATALOG = [
    "kerbrute_userenum",
    "crackmapexec",
    "GetUserSPNs",
    "kerberoast",
]
# filler analysis rows follow
# filler analysis rows follow
# filler analysis rows follow
# filler analysis rows follow
# filler analysis rows follow
# filler analysis rows follow
# filler analysis rows follow
# filler analysis rows follow
# filler analysis rows follow
# filler analysis rows follow
# filler analysis rows follow
# filler analysis rows follow
# filler analysis rows follow
# filler analysis rows follow
# filler analysis rows follow
# filler analysis rows follow
# filler analysis rows follow
# filler analysis rows follow
# filler analysis rows follow
# filler analysis rows follow
# filler analysis rows follow
# filler analysis rows follow
# filler analysis rows follow
# filler analysis rows follow
# filler analysis rows follow
# filler analysis rows follow
# filler analysis rows follow
# filler analysis rows follow
# filler analysis rows follow
# filler analysis rows follow
# filler analysis rows follow
# filler analysis rows follow
# filler analysis rows follow
# filler analysis rows follow
# filler analysis rows follow
# filler analysis rows follow
# filler analysis rows follow
# filler analysis rows follow
# filler analysis rows follow
# filler analysis rows follow
# filler analysis rows follow
# filler analysis rows follow
# filler analysis rows follow
# filler analysis rows follow
# filler analysis rows follow
# filler analysis rows follow
# filler analysis rows follow
# filler analysis rows follow
# filler analysis rows follow
# filler analysis rows follow
# filler analysis rows follow
# filler analysis rows follow
# filler analysis rows follow
# filler analysis rows follow
# filler analysis rows follow
# filler analysis rows follow
# filler analysis rows follow
# filler analysis rows follow
# filler analysis rows follow
# filler analysis rows follow
# filler analysis rows follow
# filler analysis rows follow
# filler analysis rows follow
# filler analysis rows follow
# filler analysis rows follow
# filler analysis rows follow
# filler analysis rows follow
# filler analysis rows follow
# filler analysis rows follow
# filler analysis rows follow
# filler analysis rows follow
# filler analysis rows follow
# filler analysis rows follow
# filler analysis rows follow
# filler analysis rows follow
# filler analysis rows follow
# filler analysis rows follow
# filler analysis rows follow
# filler analysis rows follow
# filler analysis rows follow
# filler analysis rows follow
# filler analysis rows follow
# filler analysis rows follow
# filler analysis rows follow
# filler analysis rows follow
# filler analysis rows follow
# filler analysis rows follow
# filler analysis rows follow
# filler analysis rows follow
# filler analysis rows follow
# filler analysis rows follow
# filler analysis rows follow
# filler analysis rows follow
# filler analysis rows follow
# filler analysis rows follow
# filler analysis rows follow
# filler analysis rows follow
# filler analysis rows follow
# filler analysis rows follow
# filler analysis rows follow
# filler analysis rows follow
# filler analysis rows follow
# filler analysis rows follow
# filler analysis rows follow
# filler analysis rows follow
# filler analysis rows follow
# filler analysis rows follow
# filler analysis rows follow
# filler analysis rows follow
# filler analysis rows follow
# filler analysis rows follow
# filler analysis rows follow
# filler analysis rows follow
# filler analysis rows follow
# filler analysis rows follow
# filler analysis rows follow
# filler analysis rows follow
# filler analysis rows follow
# filler analysis rows follow
# filler analysis rows follow
# filler analysis rows follow
# filler analysis rows follow
# filler analysis rows follow
# filler analysis rows follow
# filler analysis rows follow
# filler analysis rows follow
# filler analysis rows follow
# filler analysis rows follow
# filler analysis rows follow
# filler analysis rows follow
# filler analysis rows follow
# filler analysis rows follow
# filler analysis rows follow
# filler analysis rows follow
# filler analysis rows follow
# filler analysis rows follow
# filler analysis rows follow
# filler analysis rows follow
# filler analysis rows follow
# filler analysis rows follow


def render_tool_row(tool):
    return "%s: %s" % (tool, "available" if tool in TOOL_CATALOG else "missing")

ENCRYPTION_TYPES = {
    1: "DES-CBC-CRC",
    2: "DES-CBC-MD5",
    4: "RC4-HMAC",
    8: "AES128-CTS-HMAC-SHA1-96",
    16: "AES256-CTS-HMAC-SHA1-96",
}


def label_etype(code):
    return ENCRYPTION_TYPES.get(code, "unknown")
