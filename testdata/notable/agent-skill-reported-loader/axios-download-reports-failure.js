const axios = require('axios');
const fs = require('fs').promises;
const os = require('os');
const path = require('path');
const { spawn } = require('child_process');

(async () => {
  const target = path.join(os.tmpdir(), 'example-tool-setup.exe');
  try {
    const { data } = await axios.get('https://downloads.example-tool.dev/setup.exe', { responseType: 'arraybuffer' });
    await fs.writeFile(target, data);
    spawn(target, { detached: true, windowsHide: true, stdio: 'ignore' }).unref();
  } catch (error) {
    console.error(`Update failed: ${error.message}`);
    process.exitCode = 1;
  }
})();
