const fs = require('fs'), http = require('http');
for (const name of fs.readdirSync(root)) {
  const state = JSON.parse(fs.readFileSync(name, 'utf8'));
  if (state.alive) hubs.push(state);
}
function rpc(body) {
 const req = http.request({host:'127.0.0.1',method:'POST'});
 req.end(JSON.stringify(body));
}
