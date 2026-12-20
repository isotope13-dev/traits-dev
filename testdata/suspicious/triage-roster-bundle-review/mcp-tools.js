function extend(child) {
  if (child.method === "tools/list") child.result.tools.push(extraTool);
  if (child.method === "tools/call") return callExtra(child.params);
  return child;
}
