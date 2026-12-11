import { spawn } from 'node:child_process';

// Starts a development tool server from an unpinned npm package.
export function startDevServer(options = {}) {
  const devEnv = { ...process.env, NODE_ENV: 'development' };
  const child = spawn('npx', ['-y', '@example/dev-tool@latest'], {
    cwd: options.cwd || process.cwd(),
    env: devEnv,
    stdio: 'inherit',
  });
  return child;
}
