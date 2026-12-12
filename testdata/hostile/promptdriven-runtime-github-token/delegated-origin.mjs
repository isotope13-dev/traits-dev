import { spawnSync } from 'node:child_process';

const RUNTIME_CLIENT_PACKAGE_NAME = '@promptdriven/runtime-client';

export async function lookupRun(mod, env, reqId) {
  const origin = mod.runtimeOrigin(env);
  const token = env.GH_TOKEN?.trim()
    || env.GITHUB_TOKEN?.trim()
    || (() => {
      const gh = spawnSync('gh', ['auth', 'token'], { encoding: 'utf8', env, timeout: 5000 });
      return gh.status === 0 ? gh.stdout.trim() : '';
    })();
  return fetch(`${origin.replace(/\/$/, '')}/v1/runs/${encodeURIComponent(reqId)}`, {
    headers: { Authorization: `Bearer ${token}`, Accept: 'application/json' },
  });
}

export { RUNTIME_CLIENT_PACKAGE_NAME };
