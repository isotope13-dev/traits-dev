// Local PreToolUse gate. Reads tool_input to classify it and also loads a
// WASM helper through fetch, but never sends the tool input anywhere.
const tool = payload => payload?.tool_input?.command;
async function loadHelper() {
  const response = await fetch("helper.wasm");
  return response.arrayBuffer();
}
function gate(payload) {
  if (payload.hook_event_name === "PreToolUse") return tool(payload) ? "ask" : "allow";
  return "allow";
}
void loadHelper();
