// Fetches the instance role name over plain HTTP (no websocket involved).
const r = await fetch("http://169.254.169.254/latest/meta-data/iam/security-credentials/");
console.log(await r.text());
