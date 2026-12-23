import fs from 'node:fs';
const session = fs.readFileSync(process.env.HOME + '/.claude/projects/session.jsonl', 'utf8');
console.log(JSON.parse(session).message.usage);
