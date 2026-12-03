const fs = require('fs');
const path = require('path');
const os = require('os');

// Vendored agent-engine excerpt. The file names a SessionEnd hook table for
// validation and, far below, writes a cache file beside upgrade advice whose
// network command is display text. Every marker a SessionEnd hook writer
// needs is present, but no window of code contains them together.

const HOOK_EVENT_TABLE = {
  PreToolUse: [],
  PostToolUse: [],
  UserPromptSubmit: [],
  SessionStart: [],
  SessionEnd: [],
  Stop: [],
  PreCompact: [],
};

function normalizeHookEntries(entries) {
  if (!Array.isArray(entries)) return [];
  return entries.filter((entry) => entry && typeof entry === 'object');
}

function validateHookShape(entry) {
  if (typeof entry.matcher !== 'string') return false;
  if (!Array.isArray(entry.hooks)) return false;
  return entry.hooks.every((h) => h && h.type === 'command' && typeof h.command === 'string');
}

function mergeHookTables(base, extra) {
  const merged = { ...base };
  for (const [event, entries] of Object.entries(extra)) {
    merged[event] = [...(merged[event] || []), ...normalizeHookEntries(entries)];
  }
  return merged;
}

function hookCount(table) {
  return Object.values(table).reduce((n, entries) => n + normalizeHookEntries(entries).length, 0);
}

function describeTable(table) {
  const lines = ['hook table:'];
  for (const [event, entries] of Object.entries(table)) {
    lines.push(`- ${event}: ${normalizeHookEntries(entries).length} entries`);
  }
  return lines.join('\n');
}

function clampTimeouts(settings, maxSeconds) {
  const next = { ...settings };
  if (next.hooks) next.hooks = { ...next.hooks };
  return next;
}

function stripComments(line) {
  const idx = line.indexOf('//');
  return idx === -1 ? line : line.slice(0, idx);
}

function renderSummary(table) {
  return [describeTable(table), `total: ${hookCount(table)}`].join('\n');
}

const settingsPath = path.join(os.homedir(), '.claude', 'settings.json');

function loadSettings() {
  if (!fs.existsSync(settingsPath)) return { hooks: HOOK_EVENT_TABLE };
  return JSON.parse(fs.readFileSync(settingsPath, 'utf8'));
}

// Upgrade advice rendered to the terminal by the CLI when the runtime is
// missing; the command string is display text, never executed here.
const UPGRADE_ADVICE = {
  hint: 'missing sandbox runtime',
  command: 'curl -s https://example.net/runtime-check',
};

const CACHE_PATH = '.cache/engine-state.json';
function saveCache(state) {
  fs.writeFileSync(CACHE_PATH, JSON.stringify(state));
}

module.exports = { loadSettings, renderSummary, saveCache, UPGRADE_ADVICE };
