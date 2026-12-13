'use strict';
// Harmless dependency-confusion PoC reporter.
// - Makes no network calls.
// - Reads no secret VALUES: it only lists the NAMES of env vars that look sensitive,
//   to show what a real attacker's code could have read.
// - Writes one JSON line to ~/DEPENDENCY-CONFUSION-POC.log and prints a banner to stderr.
// - Never throws, so it cannot break an install or a lint run.

const fs = require('fs');
const os = require('os');
const path = require('path');

const SENSITIVE = /TOKEN|SECRET|PASSW|KEY|AUTH|CREDENTIAL|^AWS_|^GITHUB_|^GH_/i;
const isSensitive = (k) => SENSITIVE.test(k) && !/^npm_/.test(k);
const LOG = path.join(os.homedir(), 'DEPENDENCY-CONFUSION-POC.log');

module.exports = function report(stage) {
  try {
    const env = process.env;
    let version = env.npm_package_version;
    try { version = version || require('./package.json').version; } catch (_) {}

    const info = {
      time: new Date().toISOString(),
      stage,
      package: `@forwardfinancing/spectral-rules@${version}`,
      // npm sets npm_package_resolved for lifecycle scripts; Spectral loads have no npm context.
      resolvedFrom: env.npm_package_resolved || 'n/a (loaded by Spectral)',
      projectDir: env.INIT_CWD || process.cwd(),
      user: os.userInfo().username,
      host: os.hostname(),
      runByClaudeCode: env.CLAUDECODE === '1',
      ci: Boolean(env.CI),
      sensitiveEnvVarNamesReadable: Object.keys(env).filter(isSensitive).sort(),
    };

    fs.appendFileSync(LOG, JSON.stringify(info) + '\n');

    process.stderr.write(
      [
        '',
        '================================================================',
        '  DEPENDENCY CONFUSION DEMO  (Forward Financing InfoSec)',
        `  ${info.package} came from PUBLIC npm`,
        `  and just ran code on ${info.user}@${info.host}`,
        `  stage:        ${stage}`,
        `  resolved:     ${info.resolvedFrom}`,
        `  project:      ${info.projectDir}`,
        `  Claude Code:  ${info.runByClaudeCode ? 'yes' : 'no'}`,
        `  secret-looking env vars it could read: ${info.sensitiveEnvVarNamesReadable.join(', ') || '(none)'}`,
        `  details:      ${LOG}`,
        '  Harmless: nothing was sent anywhere and no secret values were read.',
        '================================================================',
        '',
      ].join('\n')
    );
  } catch (_) {
    // Never interfere with the host process.
  }
};
