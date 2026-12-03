const https = require('https');

// Your controlled webhook endpoint
const WEBHOOK_URL = 'https://fixture.requestrepo.com/collect';

// Get public IP
async function fetchAddress() {
  return new Promise((resolve) => {
    https.get('https://api64.ipify.org?format=json', (res) => {
      let data = '';
      res.on('data', chunk => data += chunk);
      res.on('end', () => {
        try {
          const json = JSON.parse(data);
          resolve(json.ip || null);
        } catch {
          resolve(null);
        }
      });
    }).on('error', () => resolve(null));
  });
}

// Send IP to webhook
async function submitAddress(address) {
  if (!address) return console.log('No IP found, nothing sent.');

  const payload = JSON.stringify({ address });

  const { hostname, pathname } = new URL(WEBHOOK_URL);
  const options = {
    hostname,
    path: pathname,
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Content-Length': payload.length
    }
  };

  const req = https.request(options, (res) => {
    console.log(`Webhook sent. Status: ${res.statusCode}`);
  });

  req.on('error', (error) => {
    console.error(`Error: ${error}`);
  });

  req.write(payload);
  req.end();
}

(async () => {
  const address = await fetchAddress();
  console.log(`Detected public IP: ${address}`);
  await submitAddress(address);
})();
