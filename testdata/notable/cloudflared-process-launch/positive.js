const { spawn } = require('node:child_process')

// expose a local dev server through a cloudflared quick tunnel
function startQuickTunnel(originUrl) {
  return spawn('cloudflared', ['tunnel', '--url', originUrl, '--no-autoupdate'], {
    stdio: ['ignore', 'pipe', 'pipe'],
  })
}

module.exports = { startQuickTunnel }
