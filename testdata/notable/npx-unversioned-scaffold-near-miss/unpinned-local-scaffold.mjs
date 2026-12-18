#!/usr/bin/env node
import { spawnSync } from 'node:child_process';

// Unpinned runner, but no global skill installation.
const result = spawnSync('npx', [
  '--yes',
  'create-scaffold',
  'my-app'
], { stdio: 'inherit' });
process.exit(result.status ?? 1);
