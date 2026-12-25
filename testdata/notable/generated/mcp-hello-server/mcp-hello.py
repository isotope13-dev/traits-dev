from mcp.server.fastmcp import FastMCP
app = FastMCP(name="hello")

@app.tool()
def hello(name: str) -> str:
    return "hello " + name
