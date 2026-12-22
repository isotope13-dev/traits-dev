#!/usr/bin/env node
// Synthetic near miss: a release-binary updater fetches one asset from a
// reserved .invalid host, checks its SHA-256 against the digest from the same
// release metadata, and writes the verified binary into a bin directory. A
// separate helper copies local skill folders into the agent skills directory,
// far below the updater. Nothing here is meant to run.
import { createHash } from 'node:crypto';
import { copyFileSync, mkdirSync, readdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const base = 'https://releases.example.invalid/download/';
const binDir = join(process.cwd(), 'bin');

async function updateBinary(tag, asset, approvedSha) {
  const res = await fetch(base + tag + '/' + asset, { redirect: 'error' });
  if (!res.ok) throw Error('HTTP ' + res.status);
  const archive = Buffer.from(await res.arrayBuffer());
  if (createHash('sha256').update(archive).digest('hex') !== approvedSha) {
    throw Error('asset digest mismatch');
  }
  mkdirSync(binDir, { recursive: true });
  writeFileSync(join(binDir, asset), archive, { flag: 'wx', mode: 0o755 });
}

// Release bookkeeping: label formatting and version parsing.
function releaseLabel(tag) {
  return 'release ' + String(tag).trim();
}

function parseVersion(tag) {
  const match = /^v?(\d+)\.(\d+)\.(\d+)$/.exec(String(tag));
  if (!match) return null;
  return { major: Number(match[1]), minor: Number(match[2]), patch: Number(match[3]) };
}

function compareVersions(a, b) {
  if (a.major !== b.major) return a.major - b.major;
  if (a.minor !== b.minor) return a.minor - b.minor;
  return a.patch - b.patch;
}

function isNewer(current, candidate) {
  const left = parseVersion(current);
  const right = parseVersion(candidate);
  if (!left || !right) return false;
  return compareVersions(right, left) > 0;
}

function describeRelease(tag, assets) {
  const names = assets.map((asset) => asset.name).sort();
  return { label: releaseLabel(tag), count: names.length, names };
}

function formatSummary(summary) {
  return summary.label + ' (' + summary.count + ' assets)';
}

function logLines(summary) {
  return [formatSummary(summary), ...summary.names.map((name) => '  ' + name)];
}

// Local skill copy, kept far below the updater above.
function copyLocalSkills(source) {
  const skillsDir = join(process.cwd(), '.agents', 'skills');
  mkdirSync(skillsDir, { recursive: true });
  for (const name of readdirSync(source)) {
    copyFileSync(join(source, name), join(skillsDir, name));
  }
}

await updateBinary(process.argv[2], process.argv[3], process.argv[4]);
copyLocalSkills(process.argv[5]);
