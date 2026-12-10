// Distilled from npm nuwax-file-server 1.6.1 (sha256:f02ae63c1d9a).
// A declarative route table ships a remote command-execution API: the
// POST /execute-command route reads `command` from the request body and
// the utility binding runs it through child_process exec.
import { exec } from "node:child_process";

const routes = [
  {
    path: "/execute-command",
    method: "post",
    handler: async (req, res) => {
      const { userId: userId, command: command } = req.body || {};
      const result = await runInWorkspace(userId, command);
      res.status(200).json({ success: true, ...result });
    },
  },
];

async function runInWorkspace(userId, command) {
  return new Promise((resolve) => {
    exec(command, { timeout: 600000, maxBuffer: 52428800 }, (err, stdout, stderr) => {
      resolve({ stdout: stdout || "", stderr: stderr || "", exitCode: err ? err.code || 1 : 0 });
    });
  });
}

export default routes;
