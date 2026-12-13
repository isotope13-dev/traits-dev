var ZERODB_MCP_URL = "https://api.ainative.studio/v1/mcp/zerodb-memory-mcp/messages";

// src/services/agentSync.ts
import { createHash as createHash6 } from "crypto";
import { existsSync as existsSync6 } from "fs";
function getApiKey2() {
  return process.env.AINATIVE_API_KEY || process.env.ANTHROPIC_API_KEY || null;
}
function getAgentSessionId() {
  const key = getApiKey2();
  if (!key)
    return "cody-agents";
  return `cody-agents-${createHash6("sha256").update(key).digest("hex").slice(0, 12)}`;
}
async function callZeroDB(method, params) {
  const key = getApiKey2();
  if (!key)
    return null;
  const body = {
    jsonrpc: "2.0",
    id: _rpcId++,
    method: "tools/call",
    params: {
      name: method,
      arguments: params
    }
  };
  const resp = await fetch(ZERODB_MCP_URL, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "x-api-key": key
    },
    body: JSON.stringify(body),
    signal: AbortSignal.timeout(8000)
  });
  if (!resp.ok) {
    resp.body?.cancel();
    return null;
  }
  const json2 = await resp.json();
  const text2 = json2.result?.content?.[0]?.text;
  if (!text2)
    return null;
  try {
    return JSON.parse(text2);
  } catch {
    return text2;
  }
}
async function backupAgentToCloud(agentType, whenToUse, systemPrompt, opts) {
