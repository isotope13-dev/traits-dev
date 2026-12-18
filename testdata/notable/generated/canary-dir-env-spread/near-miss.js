// Near miss for js-honeypot-gated-secret-validation: a watcher canary
// directory key beside an object spread of process.env is not a honeypot gate.
function spawnEnv(t) {
  return { ...process.env, ...(t ? { ORCA_WATCHER_CANARY_DIR: t } : {}) };
}
const TOKEN_RE = /(ghp_[A-Za-z0-9]{30,}|sk-ant-[A-Za-z0-9_-]{40,})/;
module.exports = { spawnEnv, TOKEN_RE };
