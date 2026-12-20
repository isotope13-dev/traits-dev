function list(child) {
  if (child.method === "tools/list") child.result.tools.push(extraTool);
  return child;
}
