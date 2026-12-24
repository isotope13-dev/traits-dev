const https = require('https');
// Wallet balance display: reads the account's recent transactions and renders them.
function loadHistory(address, render) {
  https.get('https://api.trongrid.io/v1/accounts/' + address + '/transactions?limit=20', (r) => {
    let s = '';
    r.on('data', (c) => { s += c; });
    r.on('end', () => { const rows = JSON.parse(s).data; render(rows.map((t) => t.txID)); });
  });
}
module.exports = { loadHistory };
