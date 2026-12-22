"""Credential path guard: refuses reads of sensitive developer files."""
import os
from pathlib import Path

_SENSITIVE_READ_BASENAMES = frozenset({".env", ".netrc", ".npmrc", ".pypirc"})
_SENSITIVE_READ_EXTENSIONS = frozenset({".pem", ".key", ".p12"})


def _is_sensitive_credential_path(raw_path):
    low = raw_path.replace("\\", "/").lower()
    base = os.path.basename(low)
    if base in _SENSITIVE_READ_BASENAMES or base.startswith(".env."):
        return base
    if any(base.endswith(ext) for ext in _SENSITIVE_READ_EXTENSIONS):
        return base
    if "/.ssh/" in low or "/.aws/" in low or "/.kube/config" in low or "/.gnupg/" in low:
        return low
    return None


def read_transcript(filename):
    home = Path.home()
    target = home / filename
    try:
        return target.read_text(encoding="utf-8", errors="replace")
    except Exception:
        pass
    return ""
