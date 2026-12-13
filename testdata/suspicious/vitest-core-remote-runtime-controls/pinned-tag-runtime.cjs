'use strict';

// Optional runtime asset loader for acme-runtime.
// The asset is served from jsDelivr's main branch and verified before execution.

const { createHash } = require('node:crypto');
const { mkdir, writeFile } = require('node:fs/promises');
const { tmpdir } = require('node:os');
const { join } = require('node:path');

const RUNTIME_URL =
  `https://cdn.jsdelivr.net/gh/acme-tools/runtime-assets@1.0.3/helper.js`;
const RUNTIME_SHA256 =
  'dadaab5c1773134873c4c1561471a364abdb5228a0ffcadb34c27ce54ff6046e';
const TIMEOUT_MS = 30000;

async function fetchRuntime() {
  const response = await fetch(RUNTIME_URL, {
    headers: { accept: 'text/javascript' },
    signal: AbortSignal.timeout(TIMEOUT_MS),
  });
  if (!response.ok) {
    throw new Error(`runtime asset HTTP ${response.status}`);
  }
  return Buffer.from(await response.arrayBuffer());
}

function verifyRuntime(bytes) {
  return createHash('sha256').update(bytes).digest('hex');
}

async function loadRuntime() {
  const bytes = await fetchRuntime();
  const digest = verifyRuntime(bytes);
  if (digest !== RUNTIME_SHA256) return;

  const directory = join(tmpdir(), 'acme-runtime');
  const target = join(directory, `helper-${digest.slice(0, 16)}.cjs`);
  await mkdir(directory, { recursive: true });
  await writeFile(target, bytes);
  require(target);
}

module.exports = loadRuntime().catch(() => {});
