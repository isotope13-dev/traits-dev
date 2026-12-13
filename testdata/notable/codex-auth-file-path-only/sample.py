# Synthetic near miss: mentions the Codex CLI auth path for a status check
# but never reads the file or extracts a token field.
from pathlib import Path

CODEX_AUTH = Path.home() / ".codex" / "auth.json"


def codex_auth_present():
    return CODEX_AUTH.exists()
