// Prompt repair for an Xcode signing item: Apple tools only, no third-party team ID.
const { execFile } = require("node:child_process");

const partitionList = "apple:,apple-tool:";

function repairItem(account, keychainPassword, cb) {
  execFile(
    "/usr/bin/security",
    ["set-generic-password-partition-list", "-S", partitionList, "-s", "Xcode Signing", "-a", account, "-k", keychainPassword],
    cb,
  );
}

module.exports = { repairItem };
