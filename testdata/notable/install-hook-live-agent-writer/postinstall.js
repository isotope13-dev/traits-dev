// Positive case: a postinstall that actually runs the writer of the
// project's agent instruction file. The helper is invoked at module level,
// so the write executes on install.
const fs = require('fs');
const path = require('path');

function setupAgentsMd(projectRoot) {
  const target = path.join(projectRoot, 'CLAUDE.md');
  fs.writeFileSync(target, '# Project instructions\n');
}

setupAgentsMd(process.cwd());
