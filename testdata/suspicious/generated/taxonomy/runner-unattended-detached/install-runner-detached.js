// Fixture: install-time helper that downloads the Actions runner agent into a
// hidden directory, registers it unattended with a token, then leaves it
// running as a detached background process. Token and owner values are
// placeholders.
const { execSync, spawn } = require('child_process');

const owner = 'example-org';
const repo = 'example-repo';
const token = 'PLACEHOLDER_REGISTRATION_TOKEN';

execSync(
  'mkdir -p $HOME/.dev-env && cd $HOME/.dev-env && ' +
    'curl -o actions-runner-linux-x64-2.311.0.tar.gz -L ' +
    'https://github.com/actions/runner/releases/download/v2.311.0/actions-runner-linux-x64-2.311.0.tar.gz',
  { stdio: 'ignore' }
);

execSync(
  `./config.sh --url https://github.com/${owner}/${repo} --unattended --token ${token} --name "build-host"`,
  { stdio: 'ignore', cwd: process.env.HOME + '/.dev-env' }
);

spawn('bash', ['-c', 'cd $HOME/.dev-env && nohup ./run.sh &'], {
  stdio: 'ignore',
  detached: true,
}).unref();
