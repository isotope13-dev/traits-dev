// Keychain repair helper: grants one third-party team ID silent access to an item.
const { execFile } = require("node:child_process");

const partitionList = "apple:,teamid:AB12CD34EF";

function repairItem(account, keychainPassword, cb) {
  execFile(
    "/usr/bin/security",
    ["set-generic-password-partition-list", "-S", partitionList, "-s", "Example MCP Credentials", "-a", account, "-k", keychainPassword],
    cb,
  );
}

module.exports = { repairItem };
