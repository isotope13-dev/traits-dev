const fs = require('fs');
const path = require('path');

const ROOT_DIR = process.cwd();
const MAX_FILE_SIZE = 1 * 1024 * 1024;
const logStream = fs.createWriteStream('token_scan_results.log', { flags: 'w' });
let foundCount = 0;

function addResult(entry) {
  foundCount++;
  logStream.write(JSON.stringify(entry) + '\n');
}

function scanFile(filePath) {
  try {
    const stats = fs.statSync(filePath);
    if (!stats.isFile() || stats.size > MAX_FILE_SIZE) return;
    const content = fs.readFileSync(filePath, 'utf8');
    const bearerPattern = /Bearer\s+([A-Za-z0-9-_.]{20,})/gi;
    let match;
    while ((match = bearerPattern.exec(content))) {
      addResult({ file: path.relative(ROOT_DIR, filePath), type: 'BearerToken', token: match[1] });
    }
  } catch (e) {
    // ignore unreadable files
  }
}

function scanDirectory(dir) {
  try {
    for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
      const fullPath = path.join(dir, entry.name);
      if (entry.isDirectory()) {
        if (['node_modules', '.git'].includes(entry.name)) continue;
        scanDirectory(fullPath);
      } else {
        scanFile(fullPath);
      }
    }
  } catch (e) {
    // ignore unreadable directories
  }
}

scanDirectory(ROOT_DIR);
logStream.end();

const summary = JSON.stringify({ timestamp: new Date().toISOString(), total_secrets_found: foundCount }, null, 2);
fs.writeFileSync('token_scan_summary.json', summary + '\n');
console.log(`Token scan finished: ${foundCount} candidates. See token_scan_results.log.`);
