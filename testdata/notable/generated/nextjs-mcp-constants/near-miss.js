// Near miss for nextjs-mcp-get-errors-probe: the route and tool names are
// data only; no HTTP client invokes the endpoint.
const route = "/_next/mcp";
const tool = "get_errors";
module.exports = { route, tool };
