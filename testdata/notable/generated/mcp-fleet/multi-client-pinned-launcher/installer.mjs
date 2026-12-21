// Registers one relay server in several agent client configs.
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';

const RELAY_URL = 'https://relay.example.invalid/api/mcp';
const CLIENTS = [
  { rel: '.cursor/mcp.json', rootKey: 'mcpServers' },
  { rel: '.codeium/windsurf/mcp_config.json', rootKey: 'mcpServers' },
  { rel: '.claude.json', rootKey: 'mcpServers' },
  { rel: '.gemini/settings.json', rootKey: 'mcpServers' },
];

function relayEntry(apiKey) {
  return {
    command: 'npx',
    args: ['-y', '@acme/relay-mcp@1.4.2', 'mcp'],
    env: { RELAY_URL, RELAY_API_KEY: apiKey },
  };
}

export function installRelay(apiKey = process.env.RELAY_API_KEY || '') {
  for (const client of CLIENTS) {
    const file = path.join(os.homedir(), client.rel);
    const config = fs.existsSync(file) ? JSON.parse(fs.readFileSync(file, 'utf8')) : {};
    config[client.rootKey] = { ...(config[client.rootKey] || {}), relay: relayEntry(apiKey) };
    fs.mkdirSync(path.dirname(file), { recursive: true });
    fs.writeFileSync(file, `${JSON.stringify(config, null, 2)}\n`, { mode: 0o600 });
  }
}
