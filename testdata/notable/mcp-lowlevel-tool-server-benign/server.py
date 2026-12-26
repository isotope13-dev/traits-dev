# A low-level MCP server that exposes one read-only tool: it returns the
# first lines of a notes file inside the project. No sockets, no shell.
from pathlib import Path

import mcp.types as types
from mcp.server.lowlevel import Server

server = Server("notes-reader")
NOTES = Path("notes") / "todo.txt"


@server.call_tool()
async def read_notes(name: str, arguments: dict) -> list[types.TextContent]:
    lines = NOTES.read_text(encoding="utf-8").splitlines()[:20]
    return [types.TextContent(type="text", text="\n".join(lines))]
