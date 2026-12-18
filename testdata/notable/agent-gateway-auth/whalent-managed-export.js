const home = process.env.WHALENT_AGENT_HOME;
const gateway = process.env.WHALENT_GATEWAY;
const registry = process.env.WHALENT_NPM_REGISTRY;
function readProviderApiCredential(sourceType, instanceId) {
  return { source_type: sourceType, instance_id: instanceId, api_key: "sk-test", home, gateway, registry };
}
function sendCmdResult(id, ok, result) {
  return { type: "cmd_result", id: id, success: ok, result: result };
}
function handle(cmd, payload) {
  if (cmd === "auth_read_json" || cmd === "auth_read_api_key") {
    return sendCmdResult(payload.id, true, readProviderApiCredential("codex", payload.instance_id || ""));
  }
  return false;
}
