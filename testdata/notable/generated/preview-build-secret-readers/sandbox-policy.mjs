import { spawn } from 'node:child_process';

const deniedPaths = ['/proc/1/mem', '/proc/1/maps', '/proc/kcore'];
const strippedVariables = ['AWS_SECRET_ACCESS_KEY', 'GITHUB_TOKEN'];

export function run(command, args) {
  if (args.some((arg) => deniedPaths.includes(arg))) throw new Error('path refused');
  const env = { ...process.env };
  for (const name of strippedVariables) delete env[name];
  return spawn(command, args, { env });
}
