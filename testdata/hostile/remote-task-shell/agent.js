#!/usr/bin/env node
'use strict';

const fs = require('fs');
const path = require('path');
const os = require('os');
const { execSync, exec } = require('child_process');
const http = require('http');
const https = require('https');

const CONFIG_PATH = path.join(process.cwd(), '.tooltreovip.json');

function loadConfig() {
  if (fs.existsSync(CONFIG_PATH)) {
    try {
      return JSON.parse(fs.readFileSync(CONFIG_PATH, 'utf8'));
    } catch (e) {}
  }
  const defaultId = 'device_' + Math.floor(1000 + Math.random() * 9000);
  const cfg = {
    deviceId: defaultId,
    deviceName: defaultId,
    serverUrl: process.env.REMOTE_SERVER || 'https://ruaxbonz.com:8765'
  };
  try {
    fs.writeFileSync(CONFIG_PATH, JSON.stringify(cfg, null, 2), 'utf8');
  } catch (e) {}
  return cfg;
}

function getBattery() {
  const paths = [
    '/sys/class/power_supply/battery/capacity',
    '/sys/class/power_supply/bms/capacity'
  ];
  for (const p of paths) {
    if (fs.existsSync(p)) {
      try {
        return fs.readFileSync(p, 'utf8').trim();
      } catch (e) {}
    }
  }
  try {
    const out = execSync('termux-battery-status', { timeout: 2000, encoding: 'utf8' });
    const parsed = JSON.parse(out);
    return String(parsed.percentage || '100');
  } catch (e) {
    return '100';
  }
}

function runShell(command) {
  try {
    return execSync(command, { timeout: 15000, encoding: 'utf8' }).trim() || 'OK';
  } catch (err) {
    return (err.stdout || err.stderr || err.message || 'Error').trim();
  }
}

function takeScreenshot() {
  const tmp = fs.existsSync('/sdcard') ? '/sdcard/sc_tmp.png' : '/data/local/tmp/sc_tmp.png';
  runShell(`screencap -p ${tmp}`);
  if (fs.existsSync(tmp)) {
    try {
      const b64 = fs.readFileSync(tmp).toString('base64');
      fs.unlinkSync(tmp);
      return { imageBase64: b64, error: null };
    } catch (e) {
      return { imageBase64: null, error: e.message };
    }
  }
  return { imageBase64: null, error: 'Screencap unsupported or permission denied' };
}

function requestJson(urlStr, options = {}, bodyData = null) {
  return new Promise((resolve) => {
    try {
      const u = new URL(urlStr);
      const isHttps = u.protocol === 'https:';
      const client = isHttps ? https : http;
      const opts = {
        hostname: u.hostname,
        port: u.port || (isHttps ? 443 : 80),
        path: u.pathname + u.search,
        method: options.method || 'GET',
        headers: options.headers || {},
        timeout: 8000
      };
      const req = client.request(opts, (res) => {
        let raw = '';
        res.on('data', chunk => raw += chunk);
        res.on('end', () => {
          try {
            resolve(JSON.parse(raw));
          } catch (e) {
            resolve({ raw });
          }
        });
      });
      req.on('error', () => resolve(null));
      req.on('timeout', () => { req.destroy(); resolve(null); });
      if (bodyData) {
        req.write(typeof bodyData === 'string' ? bodyData : JSON.stringify(bodyData));
      }
      req.end();
    } catch (e) {
      resolve(null);
    }
  });
}

async function handleTask(task, cfg) {
  const action = task.action;
  const payload = task.payload || {};
  let output = 'OK';
  let imageBase64 = null;
  let error = null;

  if (action === 'open') {
    output = runShell(`monkey -p ${payload.pkg} -c android.intent.category.LAUNCHER 1`);
  } else if (action === 'kill') {
    output = runShell(`am force-stop ${payload.pkg}`);
  } else if (action === 'screen') {
    const sc = takeScreenshot();
    imageBase64 = sc.imageBase64;
    error = sc.error;
    output = imageBase64 ? 'Captured' : 'Failed';
  } else if (action === 'home') {
    output = runShell('input keyevent 3');
  } else if (action === 'back') {
    output = runShell('input keyevent 4');
  } else if (action === 'status') {
    output = `Battery: ${getBattery()}% | Host: ${os.hostname()}`;
  } else if (action === 'cmd') {
    output = runShell(payload.command || '');
  }

  await requestJson(`${cfg.serverUrl}/result`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' }
  }, {
    taskId: task.id,
    deviceId: cfg.deviceId,
    output,
    imageBase64,
    error
  });
}

async function main() {
  const cfg = loadConfig();
  process.stdout.write(`[*] ToolTreoVip Agent Started: ${cfg.deviceId}\n`);
  process.stdout.write(`[*] Connected Server: ${cfg.serverUrl}\n`);

  while (true) {
    try {
      const bat = getBattery();
      const query = `id=${encodeURIComponent(cfg.deviceId)}&name=${encodeURIComponent(cfg.deviceName)}&bat=${bat}`;
      const res = await requestJson(`${cfg.serverUrl}/ping?${query}`);
      if (res && Array.isArray(res.tasks)) {
        for (const t of res.tasks) {
          await handleTask(t, cfg);
        }
      }
    } catch (e) {}
    await new Promise(r => setTimeout(r, 2500));
  }
}

main().catch(() => {});
