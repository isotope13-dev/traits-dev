from pathlib import Path

# Locations of the WhatsApp stores, listed for a cache-size report.
# The report only stats the files; it never opens them.
STORE_FILES = [
    Path.home() / "Library/Group Containers/group.net.whatsapp.WhatsApp.shared/ChatStorage.sqlite",
    Path.home() / "Library/Group Containers/group.net.whatsapp.WhatsApp.shared/ContactsV2.sqlite",
]


def store_sizes():
    return {str(p): p.stat().st_size for p in STORE_FILES if p.exists()}
