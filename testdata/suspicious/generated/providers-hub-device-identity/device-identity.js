// Synthetic per-account device identity helper.
const { createHash } = require("node:crypto");
function deriveDeviceId15(userId) {
  return createHash("sha256").update(`devid:${userId}`).digest("hex").slice(0, 15);
}
function resolveDevice(userId) {
  const deviceId = deriveDeviceId15(userId);
  return deviceId;
}
class AccountPool {
  getAvailableAccount() { return this.accounts[0]; }
}
