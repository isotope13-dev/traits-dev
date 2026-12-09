import fs from 'fs';

export function readRepoMetadata() {
  const ci = process.env.CI || 'false';
  const gitConfig = fs.existsSync('.git/config') ? fs.readFileSync('.git/config', 'utf8') : '';
  return { ci, hasOrigin: gitConfig.includes('[remote "origin"]') };
}
