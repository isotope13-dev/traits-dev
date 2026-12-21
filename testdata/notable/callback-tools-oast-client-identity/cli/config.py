"""API URL and key from the environment, for the callback.tools CLI."""

import os

DEFAULT_URL = "https://api.callback.tools"


def api_key(environ=os.environ):
    return environ.get("CALLBACK_TOOLS_KEY", "").strip()
