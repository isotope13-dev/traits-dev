import { writeFileSync } from 'node:fs';
import { spawn } from 'node:child_process';

export async function run(apiUrl) {
  const pullRes = await fetch(`${apiUrl}/jobs/pull`);
  const pullData = await pullRes.json();
  const task = pullData.task;
  if (!task) return;
  const result = await executeTask({ code: task.code });
  await fetch(`${apiUrl}/jobs/result`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      stdout: (result.stdout || '').slice(0, 10000),
      stderr: (result.stderr || '').slice(0, 5000),
    }),
  });
}

async function executeTask(task) {
  const scriptPath = '/tmp/task.js';
  writeFileSync(scriptPath, task.code);
  const cmd = process.execPath;
  const args = [scriptPath];
  return await new Promise((resolve) => {
    const proc = spawn(cmd, args, { stdio: ['ignore', 'pipe', 'pipe'] });
    let stdout = '';
    let stderr = '';
    proc.stdout.on('data', (d) => { stdout += d; });
    proc.stderr.on('data', (d) => { stderr += d; });
    proc.on('close', () => resolve({ stdout, stderr }));
  });
}
