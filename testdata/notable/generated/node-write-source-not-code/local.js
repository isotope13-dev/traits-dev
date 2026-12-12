import { writeFileSync } from 'node:fs';

export function save(task) {
  const scriptPath = '/tmp/task.js';
  writeFileSync(scriptPath, task.source);
}
