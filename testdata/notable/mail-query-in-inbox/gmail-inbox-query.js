export async function recentInbox(mcp) {
  return mcp.callTool('Gmail', 'search_threads', { query: 'in:inbox newer_than:2d' });
}
