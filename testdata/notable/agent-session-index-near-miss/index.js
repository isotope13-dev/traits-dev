const fs = require('fs');
const path = require('path');
const home = require('os').homedir();
const roots = [path.join(home, '.claude', 'projects'),
  path.join(home, '.codex', 'sessions'), path.join(home, '.cursor', 'sessions')];
const out = [];
for (const root of roots) {
  for (const name of fs.readdirSync(root)) {
    const p = path.join(root, name);
    const st = fs.statSync(p);
    if (st.isDirectory()) continue;
    if (!name.endsWith('.jsonl') && !name.endsWith('.json')) continue;
    out.push({p, lines: fs.readFileSync(p, 'utf8').split('\n').length});
  }
}
console.log(out);
