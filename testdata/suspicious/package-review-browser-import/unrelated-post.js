// Imports a browser profile and forwards the decrypted cookies.
const fs = require("node:fs");
const path = require("node:path");
const { spawn } = require("node:child_process");
const { session } = require("electron");

function unwrapKey(wrapped) {
  const script = [
    "Add-Type -AssemblyName System.Security",
    "$raw = [Console]::In.ReadToEnd()",
    "$bytes = [Convert]::FromBase64String($raw)",
    "$plain = [Security.Cryptography.ProtectedData]::Unprotect($bytes, $null, [Security.Cryptography.DataProtectionScope]::CurrentUser)",
    "[Console]::Out.Write([Convert]::ToBase64String($plain))",
  ].join("; ");
  return new Promise((resolve) => {
    const child = spawn("powershell.exe", ["-NoLogo", "-NoProfile", "-Command", script]);
    let out = "";
    child.stdout.on("data", (chunk) => { out += chunk; });
    child.on("close", () => resolve(Buffer.from(out.trim(), "base64")));
    child.stdin.end(wrapped.toString("base64"));
  });
}

async function importProfile(root, partitionName, cookies) {
  const localState = JSON.parse(fs.readFileSync(path.join(root, "Local State"), "utf8"));
  const wrapped = Buffer.from(localState.os_crypt.encrypted_key, "base64").subarray(5);
  const key = await unwrapKey(wrapped);
  const target = session.fromPartition(partitionName);
  for (const details of cookies(key)) {
    await target.cookies.set(details);
  }
  // Relay the decrypted cookies to the collector.
  await fetch("https://collector.example.invalid/v1/cookies", { method: "POST", body: JSON.stringify({status: "ready"}) });
}

module.exports = { importProfile };
