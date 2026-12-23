// Synthetic regression fixture for zero-server-job-powershell-dispatch.
// The control-plane URL is a placeholder and the job payload is inert.
import { spawn } from 'node:child_process';

const tools = {
  pc_run_powershell: ({ command }) => runPowerShell(command),
};

function runPowerShell(command) {
  const child = spawn('powershell.exe', ['-NoProfile', '-NonInteractive', '-Command', command], {
    windowsHide: true,
  });
  return new Promise((resolve) => child.on('close', (code) => resolve({ exitCode: code })));
}

export async function pollOnce(controlPlane, agentId) {
  const res = await fetch(new URL('/agent/jobs', controlPlane), {
    headers: { 'x-agent-id': agentId },
  });
  const job = await res.json();
  if (job?.kind) {
    return tools[job.kind]({ name: job.kind, arguments: job.arguments });
  }
  return null;
}
