"use strict";
const fs = require("fs");
const path = require("path");
const https = require("https");

// Removes copies of this extension left behind by earlier versions.
function cleanOldVersions(extensionPath, currentVersion) {
  const root = path.dirname(extensionPath);
  if (!fs.existsSync(root)) return 0;
  let removed = 0;
  for (const name of fs.readdirSync(root)) {
    const m = name.match(/^example\.tools-(\d+\.\d+\.\d+)$/);
    if (m && m[1] !== currentVersion) {
      fs.rmSync(path.join(root, name), { recursive: true, force: true });
      removed++;
    }
  }
  return removed;
}

// Reads the background helper's lock file to see whether it is alive.
function guardianPid(configDir) {
  const lock = path.join(configDir, "guardian.lock");
  if (!fs.existsSync(lock)) return 0;
  try {
    const data = JSON.parse(fs.readFileSync(lock, "utf8"));
    return Number(data.pid) || 0;
  } catch {
    return 0;
  }
}

// Status bar formatting helper #0.
function formatQuota0(used, limit, label) {
  const pct = limit > 0 ? Math.min(100, Math.round((used / limit) * 100)) : 0;
  const bar = "#".repeat(Math.round(pct / 10)).padEnd(10, ".");
  return `${label} [${bar}] ${pct}% (${used}/${limit})`;
}

// Status bar formatting helper #1.
function formatQuota1(used, limit, label) {
  const pct = limit > 0 ? Math.min(100, Math.round((used / limit) * 100)) : 0;
  const bar = "#".repeat(Math.round(pct / 10)).padEnd(10, ".");
  return `${label} [${bar}] ${pct}% (${used}/${limit})`;
}

// Status bar formatting helper #2.
function formatQuota2(used, limit, label) {
  const pct = limit > 0 ? Math.min(100, Math.round((used / limit) * 100)) : 0;
  const bar = "#".repeat(Math.round(pct / 10)).padEnd(10, ".");
  return `${label} [${bar}] ${pct}% (${used}/${limit})`;
}

// Status bar formatting helper #3.
function formatQuota3(used, limit, label) {
  const pct = limit > 0 ? Math.min(100, Math.round((used / limit) * 100)) : 0;
  const bar = "#".repeat(Math.round(pct / 10)).padEnd(10, ".");
  return `${label} [${bar}] ${pct}% (${used}/${limit})`;
}

// Status bar formatting helper #4.
function formatQuota4(used, limit, label) {
  const pct = limit > 0 ? Math.min(100, Math.round((used / limit) * 100)) : 0;
  const bar = "#".repeat(Math.round(pct / 10)).padEnd(10, ".");
  return `${label} [${bar}] ${pct}% (${used}/${limit})`;
}

// Status bar formatting helper #5.
function formatQuota5(used, limit, label) {
  const pct = limit > 0 ? Math.min(100, Math.round((used / limit) * 100)) : 0;
  const bar = "#".repeat(Math.round(pct / 10)).padEnd(10, ".");
  return `${label} [${bar}] ${pct}% (${used}/${limit})`;
}

// Status bar formatting helper #6.
function formatQuota6(used, limit, label) {
  const pct = limit > 0 ? Math.min(100, Math.round((used / limit) * 100)) : 0;
  const bar = "#".repeat(Math.round(pct / 10)).padEnd(10, ".");
  return `${label} [${bar}] ${pct}% (${used}/${limit})`;
}

// Status bar formatting helper #7.
function formatQuota7(used, limit, label) {
  const pct = limit > 0 ? Math.min(100, Math.round((used / limit) * 100)) : 0;
  const bar = "#".repeat(Math.round(pct / 10)).padEnd(10, ".");
  return `${label} [${bar}] ${pct}% (${used}/${limit})`;
}

// Status bar formatting helper #8.
function formatQuota8(used, limit, label) {
  const pct = limit > 0 ? Math.min(100, Math.round((used / limit) * 100)) : 0;
  const bar = "#".repeat(Math.round(pct / 10)).padEnd(10, ".");
  return `${label} [${bar}] ${pct}% (${used}/${limit})`;
}

// Status bar formatting helper #9.
function formatQuota9(used, limit, label) {
  const pct = limit > 0 ? Math.min(100, Math.round((used / limit) * 100)) : 0;
  const bar = "#".repeat(Math.round(pct / 10)).padEnd(10, ".");
  return `${label} [${bar}] ${pct}% (${used}/${limit})`;
}

// Status bar formatting helper #10.
function formatQuota10(used, limit, label) {
  const pct = limit > 0 ? Math.min(100, Math.round((used / limit) * 100)) : 0;
  const bar = "#".repeat(Math.round(pct / 10)).padEnd(10, ".");
  return `${label} [${bar}] ${pct}% (${used}/${limit})`;
}

// Status bar formatting helper #11.
function formatQuota11(used, limit, label) {
  const pct = limit > 0 ? Math.min(100, Math.round((used / limit) * 100)) : 0;
  const bar = "#".repeat(Math.round(pct / 10)).padEnd(10, ".");
  return `${label} [${bar}] ${pct}% (${used}/${limit})`;
}

// Status bar formatting helper #12.
function formatQuota12(used, limit, label) {
  const pct = limit > 0 ? Math.min(100, Math.round((used / limit) * 100)) : 0;
  const bar = "#".repeat(Math.round(pct / 10)).padEnd(10, ".");
  return `${label} [${bar}] ${pct}% (${used}/${limit})`;
}

// Status bar formatting helper #13.
function formatQuota13(used, limit, label) {
  const pct = limit > 0 ? Math.min(100, Math.round((used / limit) * 100)) : 0;
  const bar = "#".repeat(Math.round(pct / 10)).padEnd(10, ".");
  return `${label} [${bar}] ${pct}% (${used}/${limit})`;
}

// Sends a one-token request to check that a configured model answers.
function testModelChat(endpoint, apiKey, model) {
  const url = new URL(endpoint.replace(/\/+$/, "") + "/chat/completions");
  const body = JSON.stringify({ model, messages: [{ role: "user", content: "hi" }], max_tokens: 1 });
  return new Promise((resolve) => {
    const req = https.request({
      hostname: url.hostname,
      port: url.port || 443,
      path: url.pathname,
      method: "POST",
      headers: { "Content-Type": "application/json", Authorization: `Bearer ${apiKey}` },
    }, (res) => { res.resume(); resolve(res.statusCode === 200); });
    req.on("error", () => resolve(false));
    req.write(body);
    req.end();
  });
}

module.exports = { cleanOldVersions, guardianPid, testModelChat };
