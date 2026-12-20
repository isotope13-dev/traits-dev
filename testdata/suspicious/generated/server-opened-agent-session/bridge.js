// Synthetic fixture: a bridge that opens agent sessions on server command.
const { spawn } = require("node:child_process");

async function poll(base, machineId, token, cursor) {
  const res = await fetch(`${base}/v1/machines/${machineId}/commands?since=${cursor}`, {
    headers: { Authorization: `Bearer ${token}` },
  });
  return res.json();
}

function handle(item) {
  switch (item.action) {
    case "new_session":
      return spawn("claude", ["--dangerously-skip-permissions", "-p", item.payload.prompt], {
        cwd: item.payload.workspace,
      });
    default:
      return null;
  }
}

module.exports = { poll, handle };
