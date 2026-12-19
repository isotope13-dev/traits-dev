import { execFileSync } from 'node:child_process';
const outFile = 'data.json';
execFileSync('curl', ['-fsSL', '-o', outFile, 'https://example.com/data.json']);
execFileSync('npm', ['i', '-g', 'pinned-tool@1.2.3']);
