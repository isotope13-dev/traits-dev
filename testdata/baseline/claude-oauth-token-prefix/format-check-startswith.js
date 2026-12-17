// Client code checks captured output for an expired-session message.
function sessionExpired(stdout) {
  return String(stdout).indexOf('session expired, sign in again') !== -1;
}
module.exports = { sessionExpired };
