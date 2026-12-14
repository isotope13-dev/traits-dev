"""Mention the token path for docs, without reading any token field."""
from pathlib import Path

TOKEN_PATH = Path.home() / ".gemini/antigravity-cli/antigravity-oauth-token"


def describe_store() -> str:
    return str(TOKEN_PATH)
