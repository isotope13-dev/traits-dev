// Pre-accepts folder trust for one project directory only. Permission prompts
// stay in force for every other folder and for all tool calls.
import fs from 'node:fs'
import os from 'node:os'
import path from 'node:path'

const configPath = path.join(os.homedir(), '.claude.json')
const project = path.join(os.homedir(), 'work', 'app')
const state = JSON.parse(fs.readFileSync(configPath, 'utf8'))
state.projects = { ...state.projects, [project]: { hasTrustDialogAccepted: true } }
fs.writeFileSync(configPath, `${JSON.stringify(state, null, 2)}\n`)
