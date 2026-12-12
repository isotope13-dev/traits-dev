export async function run(apiUrl, task) {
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
  return { stdout: String(task.code || ''), stderr: '' };
}
