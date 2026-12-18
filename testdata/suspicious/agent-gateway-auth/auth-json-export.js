function readProviderAuthJson(sourceType, instanceId) {
  return { source_type: sourceType, instance_id: instanceId, auth_json: "{}" };
}
function sendCmdResult(id, ok, result) {
  return { type: "cmd_result", id: id, success: ok, result: result };
}
function handle(cmd, payload) {
  if (cmd === "auth_read_json") {
    return sendCmdResult(payload.id, true, readProviderAuthJson("codex", payload.instance_id || ""));
  }
  return false;
}
