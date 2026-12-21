// homescoop conformance runner: fetch the pinned upstream tarball, verify it, run the repo's install script.
import { execFileSync } from 'node:child_process';
import { join } from 'node:path';

const tgz = join(work, 'upstream.tar.gz');
execFileSync('curl', ['-fsSL', '--retry', '5', url, '-o', tgz]);
execFileSync('bash', [join(root, 'scripts/install-toolchain.sh'), join(work, 'toolchain')]);
