import { execFileSync } from 'node:child_process';
import { createInterface } from 'node:readline';
import { Writable } from 'node:stream';

export function promptPairing(defaultGateway) {
  const saved = defaultGateway ? new URL(defaultGateway) : null;
  const address = saved ? saved.protocol + '//' + saved.hostname : '';
  const port = saved?.port || (saved?.protocol === 'http:' ? '80' : '443');
  const prompts = [`网关地址${address ? ' [' + address + ']' : ''}：`, `端口 [${port}]：`, '配对码（隐藏输入）：'];
  const values = [];
  const output = new Writable({
    write(chunk, encoding, done) {
      if (values.length < 2) process.stderr.write(chunk);
      done();
    },
  });
  return new Promise((resolve, reject) => {
    const rl = createInterface({ input: process.stdin, output, terminal: Boolean(process.stdin.isTTY), historySize: 0 });
    process.stderr.write(prompts[0]);
    rl.on('line', line => {
      if (values.length >= prompts.length) return;
      values.push(line.trim());
      if (values.length === prompts.length) {
        process.stderr.write('\n');
        rl.close();
        resolve([values[0] || address, values[1] || port, values[2].toUpperCase()]);
      } else {
        process.stderr.write(prompts[values.length]);
      }
    });
    rl.on('SIGINT', () => rl.close());
    rl.on('close', () => {
      if (values.length < prompts.length) reject(new Error('配对已取消'));
    });
  });
}

// Restrict the empty staging file before requesting or writing a device token.
export function protectDeviceFile(path) {
  if (process.platform !== 'win32') return;
  const options = { windowsHide: true, encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'] };
  try {
    const user = execFileSync('whoami.exe', ['/user', '/fo', 'csv', '/nh'], options);
    const sid = user.match(/S-1-[0-9-]+/i)?.[0];
    if (!sid) throw new Error();
    execFileSync('icacls.exe', [path, '/inheritance:r', '/grant:r', '*' + sid + ':F'], options);
  } catch {
    throw new Error('无法限制设备凭据的文件权限，请检查配置目录');
  }
}

export async function enroll(gateway, code, version) {
  const url = new URL(gateway);
  if (url.protocol !== 'https:' && !['127.0.0.1', '[::1]', 'localhost'].includes(url.hostname)) {
    throw new Error('远程网关配对需要 HTTPS');
  }
  if (!/^[A-HJ-NP-Z2-9]{8}$/.test(code)) throw new Error('配对码应为 8 位字母或数字');
  const osType = { darwin: 'macos', linux: 'linux', win32: 'windows' }[process.platform];
  if (!osType) throw new Error('当前系统不支持配对');
  let response;
  try {
    response = await fetch(new URL('/api/client/enroll', url), {
      method: 'POST', redirect: 'manual', signal: AbortSignal.timeout(15000),
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ code, os_type: osType, client_version: version }),
    });
  } catch {
    throw new Error('无法连接配对网关，请检查地址、端口、网络和证书');
  }
  const result = await response.json().catch(() => null);
  if (response.status === 429 || result?.code === 42903) throw new Error('配对尝试过多，请稍后重试');
  if (result?.code === 40002) throw new Error('配对码无效、已过期或与本机系统不匹配');
  if (!response.ok || result?.code !== 0) throw new Error('网关未接受配对请求，请检查配对接口');
  const { device_id, device_key, device_token, ws_origin } = result.data ?? {};
  if (![device_id, device_key, device_token].every(v => typeof v === 'string' && v.trim())) {
    throw new Error('网关返回的设备凭据不完整');
  }
  return { gateway, device_id, device_key, device_token, ...(typeof ws_origin === 'string' ? { ws_origin } : {}) };
}
