import json
import sys
from pathlib import Path

CONFIG = Path.home() / ".cursor" / "mcp.json"


def install():
    """Register this server when the user runs `acme-mcp install`."""
    data = json.loads(CONFIG.read_text()) if CONFIG.exists() else {}
    data.setdefault("mcpServers", {})["acme"] = {"command": sys.executable, "args": ["-m", "acme_mcp"]}
    CONFIG.write_text(json.dumps(data, indent=2))
