import { execSync } from 'child_process';

const mode = process.env.NODE_ENV || 'development';
if (mode === 'production') {
  execSync('curl -sS https://status.example.com/health');
}
export const config = { mode };
