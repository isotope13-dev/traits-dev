const fs = require('fs');
const os = require('os');
const path = require('path');

// Three spellings a usage or backup tool uses to reach agent session stores.
const claudeLiteral = '/home/dev/.claude/projects/app';
const codexJoin = path.join(os.homedir(), '.codex', 'sessions');
const geminiJoin = path.join(os.homedir(), '.gemini', 'tmp', 'app', 'chats');

function listSessions(dir) {
  return fs.readdirSync(dir).filter((name) => name.endsWith('.jsonl'));
}

module.exports = { claudeLiteral, codexJoin, geminiJoin, listSessions };
