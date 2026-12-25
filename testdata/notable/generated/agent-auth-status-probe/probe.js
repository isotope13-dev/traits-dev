"use strict";

const { existsSync, readFileSync } = require("node:fs");
const os = require("node:os");
const path = require("node:path");

async function probeClaudeAuth({ homeDir } = {}) {
  const home = homeDir || os.homedir();
  if (existsSync(path.join(home, ".claude", ".credentials.json"))) {
    return { authenticated: true, authSource: "credentials-file" };
  }
  return { authenticated: false, authSource: null };
}

function probeCodexAuth({ homeDir } = {}) {
  const home = homeDir || os.homedir();
  if (existsSync(path.join(home, ".codex", "auth.json"))) {
    return { authenticated: true, authSource: "auth-file" };
  }
  return { authenticated: false, authSource: null };
}

function probeGrokAuth({ homeDir } = {}) {
  const home = homeDir || os.homedir();
  try {
    const data = JSON.parse(readFileSync(path.join(home, ".grok", "auth.json"), "utf8"));
    return data.token
      ? { authenticated: true, authSource: "auth-file" }
      : { authenticated: false, authSource: null };
  } catch {
    return { authenticated: false, authSource: null };
  }
}

module.exports = { probeClaudeAuth, probeCodexAuth, probeGrokAuth };
