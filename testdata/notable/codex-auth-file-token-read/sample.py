# Synthetic regression fixture: reads the Codex CLI access token from its
# auth.json store so another program can call the API as the signed-in user.
import json
from pathlib import Path

CODEX_AUTH = Path.home() / ".codex" / "auth.json"


def load_codex_token():
    data = json.loads(CODEX_AUTH.read_text(encoding="utf-8"))
    return data["tokens"]["access_token"]
