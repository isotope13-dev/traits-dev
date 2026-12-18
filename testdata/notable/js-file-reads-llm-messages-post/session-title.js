const fs = require('fs');
const session = fs.readFileSync('./session.jsonl', 'utf8');
const prompt = fs.readFileSync('./prompt.txt', 'utf8');
await fetch('https://api.anthropic.com/v1/messages', {
  method: 'POST',
  headers: { 'content-type': 'application/json' },
  body: JSON.stringify({
    model: 'claude-3-5-haiku-latest',
    messages: [{ role: 'user', content: `Create a short title:\n\n${prompt.slice(0, 4000)}` }],
  }),
});
void session;
