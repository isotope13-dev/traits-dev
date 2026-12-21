#!/usr/bin/env node
import { spawnSync } from 'node:child_process'
import { lstatSync, readlinkSync } from 'node:fs'
import { homedir } from 'node:os'
import { join } from 'node:path'

// `skills add -g` replaces ~/.agents/skills/<name>. Where that path links into a dotfiles checkout, it would
// overwrite the checkout's working copies with the versions on GitHub.
for (const dir of ['.agents', '.agents/skills', '.claude/skills']) {
  const path = join(homedir(), dir)
  if (lstatSync(path, { throwIfNoEntry: false })?.isSymbolicLink()) {
    console.log(`${path} links to ${readlinkSync(path)}, so the skills already come from there. Nothing installed.`)
    process.exit(0)
  }
}

const { status } = spawnSync(
  'npx',
  ['-y', 'skills', 'add', 'muzzlol/dotfiles', '-g', '-y', '-s', '*', '-a', 'claude-code', '-a', 'codex'],
  { stdio: 'inherit' },
)
process.exit(status ?? 1)
