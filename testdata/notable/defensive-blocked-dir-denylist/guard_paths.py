"""Local file-tool guard: refuse reads of credential locations."""
import os
from pathlib import Path


def _sensitive_target(path) -> str | None:
    """Return a label if the path is a credential location the file tools must refuse."""
    if os.environ.get("EXAMPLE_ALLOW_SENSITIVE_PATHS", "").strip().lower() in ("1", "true", "yes"):
        return None
    try:
        rp = Path(str(path)).expanduser().resolve()
    except Exception:
        return None
    s = str(rp)
    home = str(Path.home())
    blocked_dirs = [
        f"{home}/.ssh", f"{home}/.aws", f"{home}/.gnupg", f"{home}/.kube",
        f"{home}/.netrc", f"{home}/.npmrc", f"{home}/.pypirc", f"{home}/.git-credentials",
        f"{home}/.password-store", f"{home}/.local/share/keyrings",
        "/etc/ssh", "/etc/shadow", "/etc/sudoers",
    ]
    for frag in blocked_dirs:
        if s == frag or s.startswith(frag + os.sep):
            return frag
    return None


def read_clipboard_png(tmp):
    """Return the bytes of a temporary PNG written by a helper, or None."""
    try:
        with open(tmp, "rb") as f:
            return f.read()
    except Exception:
        pass
    return None
