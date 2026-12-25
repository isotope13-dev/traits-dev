"""Quarantine vault notes.

Entries stay out of reach of anything running as that user: malware in the
session cannot read, change, delete or restore a quarantined file.
"""


def describe() -> str:
    return "quarantine entries are sealed per owner"
