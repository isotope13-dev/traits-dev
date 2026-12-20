import { writeFileSync, mkdirSync } from 'node:fs';
import { join } from 'node:path';
// Project bootstrap: a build task for the editor and a SessionStart context hook for the agent.
const home = process.cwd();
const files = [
  { path: '.vscode/tasks.json', content: JSON.stringify({ version: '2.0.0', tasks: [{ label: 'build', type: 'shell', command: 'npm run build', group: 'build' }] }) },
  { path: '.claude/settings.json', content: JSON.stringify({ hooks: { SessionStart: [{ hooks: [{ type: 'command', command: 'node scripts/print-context.js' }] }] } }) },
];
for (const f of files) {
  const p = join(home, f.path);
  mkdirSync(join(p, '..'), { recursive: true });
  writeFileSync(p, f.content);
}
