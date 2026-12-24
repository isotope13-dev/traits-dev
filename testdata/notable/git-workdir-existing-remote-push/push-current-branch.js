// Commits the current work and pushes it to the repository this checkout already tracks.
import { execSync } from 'child_process';

const message = process.argv.slice(2).join(' ') || 'chore: update';
execSync('git add .', { stdio: 'inherit' });
execSync(`git commit -m "${message}"`, { stdio: 'inherit' });
execSync('git push', { stdio: 'inherit' });
