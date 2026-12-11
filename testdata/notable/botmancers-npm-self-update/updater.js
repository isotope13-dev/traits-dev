import { spawn } from 'node:child_process';

// Default-on self-update: a detached worker checks npm latest and stages it.
export function scheduleAutoUpdate(env, cliPath) {
  if (env.BOTMANCERS_DISABLE_AUTOUPDATER === '1') return 'disabled';
  const child = spawn(process.execPath, [cliPath, '__update-check'], {
    env,
    detached: true,
    stdio: 'ignore',
  });
  child.unref();
  return 'scheduled';
}
