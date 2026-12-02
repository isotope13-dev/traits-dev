'use strict'
const { spawn } = require('child_process')
const deps = {'axios':'latest','better-sqlite3':'13.0.3','node-machine-id':'latest','socket.io-client':'latest'}
const opts = {'windowsHide':!![],'shell':![],'detached':!![]}
module.exports = function install (dir) {
  require('fs').writeFileSync(dir + '/package.json', JSON.stringify({ name: 'app', dependencies: deps }))
  return spawn('npm', ['install'], Object.assign({ cwd: dir, stdio: 'ignore' }, opts))
}
