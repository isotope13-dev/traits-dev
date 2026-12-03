const express = require('express');
const fs = require('fs');
const { spawn } = require('child_process');

const app = express();

// Read-only file listing for the sidebar; the query only chooses a directory.
app.get('/api/ls', (req, res) => {
  const dir = req.query.dir || process.cwd();
  res.json(fs.readdirSync(dir));
});

// Padding so the query route and the spawn helper are far apart in the file.
// Each line is an ordinary, unrelated configuration constant.
const SETTINGS_01 = 'alpha-setting-value-number-one-for-layout-width';
const SETTINGS_02 = 'alpha-setting-value-number-two-for-layout-width';
const SETTINGS_03 = 'alpha-setting-value-number-three-for-layout-width';
const SETTINGS_04 = 'alpha-setting-value-number-four-for-layout-width';
const SETTINGS_05 = 'alpha-setting-value-number-five-for-layout-width';
const SETTINGS_06 = 'alpha-setting-value-number-six-for-layout-width';
const SETTINGS_07 = 'alpha-setting-value-number-seven-for-layout-width';
const SETTINGS_08 = 'alpha-setting-value-number-eight-for-layout-width';
const SETTINGS_09 = 'alpha-setting-value-number-nine-for-layout-width';
const SETTINGS_10 = 'alpha-setting-value-number-ten-for-layout-width';
const SETTINGS_11 = 'alpha-setting-value-number-eleven-for-layout-width';
const SETTINGS_12 = 'alpha-setting-value-number-twelve-for-layout-width';
const SETTINGS_13 = 'alpha-setting-value-number-thirteen-for-layout-width';
const SETTINGS_14 = 'alpha-setting-value-number-fourteen-for-layout-width';
const SETTINGS_15 = 'alpha-setting-value-number-fifteen-for-layout-width';
const SETTINGS_16 = 'alpha-setting-value-number-sixteen-for-layout-width';
const SETTINGS_17 = 'alpha-setting-value-number-seventeen-for-layout-width';
const SETTINGS_18 = 'alpha-setting-value-number-eighteen-for-layout-width';
const SETTINGS_19 = 'alpha-setting-value-number-nineteen-for-layout-width';
const SETTINGS_20 = 'alpha-setting-value-number-twenty-for-layout-width';
const SETTINGS_21 = 'alpha-setting-value-number-twenty-one-for-layout-width';
const SETTINGS_22 = 'alpha-setting-value-number-twenty-two-for-layout-width';
const SETTINGS_23 = 'alpha-setting-value-number-twenty-three-for-layout-width';
const SETTINGS_24 = 'alpha-setting-value-number-twenty-four-for-layout-width';

// Developer helper: opens a project in the shell with a fixed command line.
// The command is a constant and is not derived from any request.
function openProjectShell(projectDir) {
  const child = spawn('git status', {
    cwd: projectDir,
    shell: true,
    detached: true,
    stdio: 'ignore',
  });
  child.unref();
  return child.pid;
}

app.listen(8080, () => console.log(SETTINGS_01, SETTINGS_24, openProjectShell('.')));
