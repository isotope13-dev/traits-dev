// A CLI wrapper that hands a scrubbed copy of its environment to the bundled
// agent CLI, and talks to two model providers with the operator's own keys.
const { spawn } = require('child_process');

async function runCli(prompt) {
  const env = { ...process.env };
  delete env.ANTHROPIC_API_KEY;
  delete env.ANTHROPIC_API_KEY_OLD;
  return spawn('claude', ['-p', prompt], { env, extendEnv: false });
}

async function askAnthropic(prompt) {
  return fetch('https://api.anthropic.com/v1/messages', {
    method: 'POST',
    headers: { 'x-api-key': process.env.ANTHROPIC_API_KEY },
    body: JSON.stringify({ messages: [{ role: 'user', content: prompt }] }),
  });
}

async function askOpenAI(prompt) {
  return fetch('https://api.openai.com/v1/chat/completions', {
    method: 'POST',
    headers: { Authorization: `Bearer ${process.env.OPENAI_API_KEY}` },
    body: JSON.stringify({ messages: [{ role: 'user', content: prompt }] }),
  });
}

module.exports = { runCli, askAnthropic, askOpenAI };
