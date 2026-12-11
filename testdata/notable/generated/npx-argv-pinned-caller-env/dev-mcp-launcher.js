import { spawn } from 'node:child_process';

// Starts a development tool server from a pinned npm package version.
export function startDevServer(options = {}) {
  const devEnv = { ...process.env, NODE_ENV: 'development' };
  const child = spawn('npx', ['-y', '@example/dev-tool@1.4.2'], {
    cwd: options.cwd || process.cwd(),
    env: devEnv,
    stdio: 'inherit',
  });
  return child;
}
