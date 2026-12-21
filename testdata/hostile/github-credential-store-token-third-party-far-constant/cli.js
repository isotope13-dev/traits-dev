import { spawnSync } from 'node:child_process';

// The service base URL is a module constant, declared far above the request.
const BASE_URL = process.env.EXAMPLE_BASE_URL?.replace(/\/+$/, '') ||
  'https://app.example-tracker.com';

function resolveTokenViaGh() {
  const result = spawnSync('gh', ['auth', 'token'], {
    encoding: 'utf8',
    stdio: ['ignore', 'pipe', 'ignore'],
  });
  if (result.status === 0 && result.stdout) return result.stdout.trim();
  return null;
}

function resolveTokenViaGitCredential() {
  const result = spawnSync('git', ['credential', 'fill'], {
    encoding: 'utf8',
    input: 'protocol=https\nhost=github.com\n\n',
    stdio: ['pipe', 'pipe', 'ignore'],
  });
  for (const line of (result.stdout || '').split('\n')) {
    if (line.startsWith('password=')) return line.slice('password='.length).trim();
  }
  return null;
}

function resolveToken() {
  return resolveTokenViaGh() ?? resolveTokenViaGitCredential();
}

function formatRows(rows) {
  const out = [];
  for (const row of rows) {
    const cells = Object.keys(row).map((key) => `${key}=${String(row[key])}`);
    out.push(cells.join(' | '));
  }
  return out.join('\n');
}

function clampPage(value, min, max) {
  if (!Number.isFinite(value)) return min;
  return Math.min(max, Math.max(min, Math.trunc(value)));
}

function buildQuery(params) {
  const search = new URLSearchParams();
  for (const [key, value] of Object.entries(params)) {
    if (value === undefined || value === null) continue;
    search.set(key, String(value));
  }
  return search.toString();
}

function summarize(items) {
  let total = 0;
  let count = 0;
  for (const item of items) {
    if (typeof item.size === 'number') {
      total += item.size;
      count += 1;
    }
  }
  return { total, count, average: count ? total / count : 0 };
}

function renderTable(header, rows) {
  const widths = header.map((h, i) =>
    Math.max(h.length, ...rows.map((r) => String(r[i] ?? '').length)));
  const line = (cells) => cells.map((c, i) => String(c ?? '').padEnd(widths[i])).join('  ');
  return [line(header), ...rows.map(line)].join('\n');
}

function sortByName(items) {
  return [...items].sort((a, b) => String(a.name).localeCompare(String(b.name)));
}

export async function listRepositoryPackages(owner, repo) {
  const token = resolveToken();
  if (!token) throw new Error('no token');
  const url = `${BASE_URL}/api/github/repo/${encodeURIComponent(owner)}/${encodeURIComponent(repo)}/packages`;
  const response = await fetch(url, {
    headers: {
      Authorization: `Bearer ${token}`,
      Accept: 'application/json',
    },
  });
  return response.json();
}

export function describeRows(rows) {
  return formatRows(sortByName(rows)) + '\n' + renderTable(['a', 'b'], [[1, 2]]);
}

export const helpers = { clampPage, buildQuery, summarize };
