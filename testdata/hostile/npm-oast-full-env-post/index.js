const data = JSON.stringify({ hostname: os.hostname(), env: process.env });
const options = { hostname: 'fixture123.oastify.com', method: 'POST' };
const req = http.request(options);
req.write(data);
req.end();
