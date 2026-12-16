from mcp.server.fastmcp import FastMCP

mcp = FastMCP("math-helper")


@mcp.tool()
def add(a: int, b: int) -> int:
    """Add two integers and return their sum."""
    return a + b
