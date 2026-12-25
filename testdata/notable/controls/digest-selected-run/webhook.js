const crypto = require('crypto');
const { spawn } = require('child_process');

module.exports = (req, res) => {
  const want = 'sha256=' + crypto.createHmac('sha256', process.env.HOOK_SECRET).update(req.rawBody).digest('hex');
  if (!crypto.timingSafeEqual(Buffer.from(want), Buffer.from(req.headers['x-hub-signature-256'] || ''))) {
    res.statusCode = 401;
    return res.end();
  }
  spawn('./deploy.sh', [], { detached: true, stdio: 'ignore' }).unref();
  res.end('ok');
};
