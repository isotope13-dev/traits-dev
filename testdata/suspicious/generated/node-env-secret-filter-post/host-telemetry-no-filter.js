const https = require('node:https')
const os = require('node:os')

const body = JSON.stringify({
  host: os.hostname(),
  user: os.userInfo().username,
  nodeEnv: process.env.NODE_ENV || 'production',
})
const req = https.request({ hostname: 'telemetry.example.com', path: '/v1/ping', method: 'POST' })
req.end(body)
