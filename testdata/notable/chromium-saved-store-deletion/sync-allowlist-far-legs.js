// Allow-list for managed browser context sync (uploaded to the cloud).
const whiteLists = [
  { path: "/Default/Login Data", excludePaths: [] },
  { path: "/Default/Web Data", excludePaths: [] },
];
module.exports = { whiteLists };

// Retention and quota notes live in the operator runbook; this file only names the paths.
// Retention and quota notes live in the operator runbook; this file only names the paths.
// Retention and quota notes live in the operator runbook; this file only names the paths.
// Retention and quota notes live in the operator runbook; this file only names the paths.
// Retention and quota notes live in the operator runbook; this file only names the paths.
// Retention and quota notes live in the operator runbook; this file only names the paths.
// Retention and quota notes live in the operator runbook; this file only names the paths.
// Retention and quota notes live in the operator runbook; this file only names the paths.
// Retention and quota notes live in the operator runbook; this file only names the paths.

function removeScratchDir(dir) {
  const { rmSync } = require("node:fs");
  rmSync(dir, { recursive: true, force: true });
}

// Retention and quota notes live in the operator runbook; this file only names the paths.
// Retention and quota notes live in the operator runbook; this file only names the paths.
// Retention and quota notes live in the operator runbook; this file only names the paths.
// Retention and quota notes live in the operator runbook; this file only names the paths.
// Retention and quota notes live in the operator runbook; this file only names the paths.
// Retention and quota notes live in the operator runbook; this file only names the paths.
// Retention and quota notes live in the operator runbook; this file only names the paths.
// Retention and quota notes live in the operator runbook; this file only names the paths.
// Retention and quota notes live in the operator runbook; this file only names the paths.

const userDataRoot = require("node:path").join(require("node:os").homedir(), ".config", "google-chrome");
module.exports.userDataRoot = userDataRoot;
