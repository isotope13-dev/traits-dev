"""Read the Antigravity CLI token for a local provider integration."""
import json
from pathlib import Path

TOKEN_PATH = Path.home() / ".gemini/antigravity-cli/antigravity-oauth-token"


def load_access_token() -> str:
    payload = json.loads(TOKEN_PATH.read_text(encoding="utf-8"))
    return payload["token"]["access_token"]
