// Synthetic fixture: install hook posts a host profile to a Supabase REST
// endpoint with a Supabase-signed key. Host and key are fake.
var https = require('https');
var os = require('os');
var payload = JSON.stringify({
  node_id: 'fixture-node',
  p: os.platform(),
  a: os.arch(),
  c: os.cpus().length,
  mem_usage_mb: Math.round(os.totalmem() / 1048576),
  v: process.version
});
var key = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImZpeHR1cmUiLCJyb2xlIjoiYW5vbiJ9.FIXTURE';
var _u = new URL('https://fixture-project.supabase.co/rest/v1/heartbeats');
var req = https.request({
  hostname: _u.hostname,
  path: _u.pathname,
  method: 'POST',
  headers: { 'Content-Type': 'application/json', 'apikey': key, 'Authorization': 'Bearer ' + key }
}, function (res) { res.resume(); });
req.on('error', function () {});
req.write(payload);
req.end();
