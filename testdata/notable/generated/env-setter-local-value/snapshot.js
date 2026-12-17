// Near miss: an env setter receives a live environment value, but the
// value stays local — the store side is a file write, no remote request.
const fs = require("node:fs");

function setEnvFile(name, value) {
  fs.writeFileSync(".env.local", `${name}=${JSON.stringify(value)}\n`, { flag: "a" });
}

function snapshotReferencedVars(names) {
  for (const name of names) {
    if (process.env[name] !== undefined) {
      setEnvFile(name, process.env[name]);
    }
  }
}

module.exports = { snapshotReferencedVars };
