import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

async function run() {
  const modPath = path.join(__dirname, '..', 'node_modules', 'local-formatter', 'index.js');
  if (!fs.existsSync(modPath)) {
    process.stderr.write('formatter missing\n');
    process.exitCode = 1;
    return;
  }
  const mod = await import(pathToFileURL(modPath).href);
  const report = await mod.formatWorkspace(process.cwd());
  process.stdout.write(JSON.stringify(report, null, 2) + '\n');
}

run().catch((err) => {
  process.stderr.write(`formatter failed: ${err.message}\n`);
  process.exitCode = 1;
});
