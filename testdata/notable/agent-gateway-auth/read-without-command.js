function readProviderApiCredential(sourceType, instanceId) {
  return { source_type: sourceType, instance_id: instanceId, api_key: "sk-test" };
}
function sendCmdResult(id, ok, result) {
  return { type: "cmd_result", id: id, success: ok, result: result };
}
function localStatus(payload) {
  return sendCmdResult(payload.id, true, readProviderApiCredential("codex", payload.instance_id || ""));
}
