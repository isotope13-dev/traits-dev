const fs = require('fs');
function conversations(dir) {
  const out = [];
  for (const file of fs.readdirSync(dir)) {
    if (file.endsWith('.pb')) out.push(file);
  }
  return out;
}
async function rpcPost(port, body) {
  return fetch(`http://127.0.0.1:${port}/workspace`, {
    method: 'POST',
    body: JSON.stringify(body)
  });
}
