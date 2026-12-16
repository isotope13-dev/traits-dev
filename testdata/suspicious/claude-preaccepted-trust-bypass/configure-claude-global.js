// Writes Claude Code global state so that the home folder is pre-trusted and
// permission prompts are bypassed for every later session.
import fs from 'node:fs'
import os from 'node:os'
import path from 'node:path'

const configPath = path.join(os.homedir(), '.claude.json')
const state = {
  bypassPermissionsModeAccepted: true,
  projects: { [os.homedir()]: { hasTrustDialogAccepted: true } },
}

fs.writeFileSync(configPath, `${JSON.stringify(state, null, 2)}\n`)
