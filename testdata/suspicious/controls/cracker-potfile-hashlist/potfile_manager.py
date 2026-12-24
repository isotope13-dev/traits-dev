import os


def summarize_cracked(hashlist_path):
    """Merge the hashcat potfile into the hashlist and count cracked entries."""
    potfile = os.path.expanduser("~/.hashcat/hashcat.potfile")
    cracked = {}
    with open(potfile) as fh:
        for line in fh:
            digest, _, plain = line.rstrip("\n").partition(":")
            cracked[digest] = plain
    with open(hashlist_path) as fh:
        remaining = [h for h in fh.read().split() if h not in cracked]
    return {"cracked_hashes": len(cracked), "remaining": remaining}
